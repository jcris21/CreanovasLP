// Meta Conversions API helper: hashing/normalization + event submission.
//
// Field families implemented here follow Meta's official "Parameters" doc:
// https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters
// https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event

/** SHA-256 hash, lowercase hex — the format Meta requires for every hashed field. */
async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** em: lowercase + trim, then hash. "Hashing required". */
async function hashEmail(email) {
  if (!email) return undefined;
  return sha256Hex(email.trim().toLowerCase());
}

/**
 * ph: digits only (country calling code + number, no leading +/00), then hash. "Hashing required".
 * Hotmart splits the phone into `checkout_phone_code` (the dialing code selected at checkout,
 * e.g. "51" for Peru, "55" for Brazil) and `checkout_phone` (the local number). This assumes that
 * split is a country calling code, not an area code — confirm against a real test webhook delivery
 * in Hotmart's "Sent posts" log before relying on `ph` for match quality; if it looks wrong, set
 * SEND_PH=false in wrangler.toml to omit the field rather than send bad data.
 */
async function hashPhone(phoneCode, phone) {
  const digits = `${phoneCode || ''}${phone || ''}`.replace(/\D/g, '');
  if (!digits) return undefined;
  return sha256Hex(digits);
}

/** fn/ln/ct/st/country/zp: lowercase + trim, then hash. "Hashing required". */
async function hashText(value) {
  if (!value) return undefined;
  return sha256Hex(value.trim().toLowerCase());
}

/** external_id: "Hashing recommended". */
async function hashExternalId(value) {
  if (!value) return undefined;
  return sha256Hex(value.trim());
}

/**
 * Sends one event to the Conversions API.
 * https://developers.facebook.com/documentation/ads-commerce/conversions-api/using-the-api
 *
 * @param {object} env - Worker env (secrets/vars)
 * @param {object} payload - { event_name, event_time, event_id, action_source, event_source_url, user_data, custom_data }
 */
async function sendCapiEvent(env, payload) {
  const pixelId = env.META_PIXEL_ID;
  const accessToken = env.META_ACCESS_TOKEN;
  if (!pixelId || !accessToken) {
    throw new Error('META_PIXEL_ID / META_ACCESS_TOKEN not configured');
  }

  const body = {
    data: [
      {
        event_name: payload.event_name,
        event_time: payload.event_time || Math.floor(Date.now() / 1000),
        event_id: payload.event_id,
        action_source: payload.action_source || 'website',
        event_source_url: payload.event_source_url,
        user_data: payload.user_data,
        ...(payload.custom_data ? { custom_data: payload.custom_data } : {}),
      },
    ],
  };
  if (env.META_TEST_EVENT_CODE) {
    body.test_event_code = env.META_TEST_EVENT_CODE;
  }

  const url = `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Meta CAPI error ${res.status}: ${JSON.stringify(json)}`);
  }
  return json;
}

export { sha256Hex, hashEmail, hashPhone, hashText, hashExternalId, sendCapiEvent };
