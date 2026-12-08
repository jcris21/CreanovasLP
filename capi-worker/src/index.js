// CreanovasLP Conversions API bridge.
//
// Two endpoints:
//   POST /track    — called from the landing page on a Hotmart CTA click (InitiateCheckout/Lead).
//                     Stores fbc/fbp/client_ip/client_user_agent in KV, keyed by external_id, so the
//                     later Hotmart Purchase webhook can correlate back to this browser session.
//   POST /hotmart  — Hotmart Webhook (Postback) receiver. Sends a Purchase event to Meta CAPI,
//                     merging in the KV-stored browser data when the sale's `sck` matches a
//                     stored external_id.
//
// See README.md in this folder for deployment, required secrets, and the full parameter mapping.

import { hashEmail, hashPhone, hashText, hashExternalId, sendCapiEvent } from './meta.js';
import { verifyHottok, isPaidPurchase, getExternalId } from './hotmart.js';

const CHECKOUT_TTL_SECONDS = 60 * 60 * 24 * 15; // 15 days: generous for a typical checkout window
const DEDUPE_TTL_SECONDS = 60 * 60 * 24 * 60; // 60 days: Hotmart can retry webhooks; don't double-send

function corsHeaders(env) {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function json(data, status, extraHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...(extraHeaders || {}) },
  });
}

async function handleTrack(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid_json' }, 400, corsHeaders(env));
  }

  const { event_name, external_id, fbc, fbp, event_source_url } = body || {};
  if (!external_id || !event_name) {
    return json({ error: 'missing external_id or event_name' }, 400, corsHeaders(env));
  }
  if (!['InitiateCheckout', 'Lead'].includes(event_name)) {
    return json({ error: 'unsupported event_name' }, 400, corsHeaders(env));
  }

  const clientIp = request.headers.get('CF-Connecting-IP') || undefined;
  const clientUa = request.headers.get('User-Agent') || undefined;

  // Stash this browser session so the eventual Hotmart Purchase webhook can find it via `sck`.
  // Wrapped in try/catch: the free KV plan caps writes at 1,000/day — if that's ever exceeded
  // (e.g. a traffic spike), we'd rather still send the InitiateCheckout event below than fail
  // the whole request over a KV quota error.
  if (env.CAPI_KV) {
    try {
      await env.CAPI_KV.put(
        `checkout:${external_id}`,
        JSON.stringify({ fbc, fbp, client_ip_address: clientIp, client_user_agent: clientUa, event_source_url, ts: Date.now() }),
        { expirationTtl: CHECKOUT_TTL_SECONDS }
      );
    } catch (err) {
      console.error('KV put failed (/track) — continuing without stored correlation:', err);
    }
  }

  try {
    await sendCapiEvent(env, {
      event_name,
      event_id: `${external_id}-${event_name}`,
      action_source: 'website',
      event_source_url,
      user_data: {
        external_id: await hashExternalId(external_id),
        fbc,
        fbp,
        client_ip_address: clientIp,
        client_user_agent: clientUa,
      },
    });
  } catch (err) {
    // Don't fail the beacon over a Meta-side error; log and move on.
    console.error('CAPI send failed (/track):', err);
  }

  return json({ ok: true }, 200, corsHeaders(env));
}

async function handleHotmart(request, env) {
  if (!verifyHottok(request, env)) {
    return json({ error: 'invalid hottok' }, 401);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  if (!isPaidPurchase(payload)) {
    // Not a paid-purchase event (could be cancellation, refund, awaiting payment, etc.) — ack and skip.
    return json({ ok: true, skipped: true }, 200);
  }

  const transaction = payload.data?.purchase?.transaction;
  if (!transaction) {
    return json({ error: 'missing transaction id' }, 400);
  }

  // Idempotency: Hotmart retries webhooks on timeout/non-2xx, don't double-send to Meta.
  const dedupeKey = `sent:${transaction}`;
  if (env.CAPI_KV && (await env.CAPI_KV.get(dedupeKey))) {
    return json({ ok: true, deduped: true }, 200);
  }

  const buyer = payload.data?.buyer || {};
  const purchase = payload.data?.purchase || {};
  const product = payload.data?.product || {};

  const externalId = getExternalId(payload);
  let stored = null;
  if (externalId && env.CAPI_KV) {
    try {
      const raw = await env.CAPI_KV.get(`checkout:${externalId}`);
      if (raw) stored = JSON.parse(raw);
    } catch (err) {
      console.error('KV get failed (/hotmart) — sending Purchase without browser correlation:', err);
    }
  }

  const userData = {
    em: await hashEmail(buyer.email),
    ph: env.SEND_PH === 'false' ? undefined : await hashPhone(buyer.checkout_phone_code, buyer.checkout_phone),
    fn: await hashText(buyer.first_name),
    ln: await hashText(buyer.last_name),
    external_id: externalId ? await hashExternalId(externalId) : undefined,
    fbc: stored?.fbc,
    fbp: stored?.fbp,
    client_ip_address: stored?.client_ip_address,
    client_user_agent: stored?.client_user_agent,
  };

  try {
    await sendCapiEvent(env, {
      event_name: 'Purchase',
      event_id: transaction,
      // Honest about provenance: only call it "website" when we actually matched back to a
      // browser session via sck; otherwise this event is reconstructed purely from the webhook.
      action_source: stored ? 'website' : 'system_generated',
      event_source_url: stored?.event_source_url,
      user_data: userData,
      custom_data: {
        currency: purchase.price?.currency_value,
        value: purchase.price?.value,
        order_id: transaction,
        content_name: product.name,
      },
    });
  } catch (err) {
    console.error('CAPI send failed (/hotmart):', err);
    return json({ error: 'capi_send_failed' }, 502);
  }

  if (env.CAPI_KV) {
    await env.CAPI_KV.put(dedupeKey, '1', { expirationTtl: DEDUPE_TTL_SECONDS });
  }

  return json({ ok: true }, 200);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders(env) });
    }

    if (request.method === 'POST' && url.pathname === '/track') {
      return handleTrack(request, env);
    }

    if (request.method === 'POST' && url.pathname === '/hotmart') {
      return handleHotmart(request, env);
    }

    return json({ error: 'not found' }, 404);
  },
};
