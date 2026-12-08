# CreanovasLP — Meta Conversions API bridge

A small Cloudflare Worker that sends `InitiateCheckout` (from the landing page CTA clicks) and
`Purchase` (from Hotmart's purchase webhook) events to Meta's Conversions API, with the customer
and server-event parameters described in:

- https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/customer-information-parameters
- https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event

It exists because an access token can't live in the public static site — this repo has no other
backend, so the token and the hashing of buyer PII happen here instead.

## Why a separate Worker

There's already a `creanovaslp` Worker serving the static site. This is written as its own
project (`creanovaslp-capi`) so it can be deployed independently without touching that one. If you'd
rather fold it into the existing Worker instead (same-origin `/track` and `/hotmart` routes, no CORS
to think about), copy `src/*.js` into that project and merge the `fetch` handler's routing — the
code is written as plain functions (`handleTrack`, `handleHotmart`) to make that easy.

## Parameter mapping

| Meta parameter | Hashing | Where it comes from |
|---|---|---|
| `em` | required | `data.buyer.email` from the Hotmart webhook |
| `ph` | required | `data.buyer.checkout_phone_code` + `data.buyer.checkout_phone` — **verify this against a real test delivery** (see below), it may need adjusting per country |
| `fn` / `ln` | required | `data.buyer.first_name` / `data.buyer.last_name` |
| `external_id` | recommended | a UUID generated client-side, round-tripped through Hotmart's `sck` checkout param |
| `client_ip_address` | do not hash | the IP of the `/track` request (the visitor's own browser hitting the Worker) — **not** Hotmart's server IP |
| `client_user_agent` | do not hash | the visitor's `User-Agent`, captured the same way |
| `fbc` / `fbp` | do not hash | read client-side from the cookies the Parameter Builder library sets (see the landing page's `<head>`) |
| `event_source_url` | — | the landing page URL at the moment of the CTA click |
| `event_id` | — | `external_id-InitiateCheckout` for the click event; the Hotmart `transaction` id for Purchase (lets you add a browser-side Purchase pixel event later without double counting) |
| `action_source` | — | `"website"` when we matched the sale back to a browser session via `sck`; `"system_generated"` when we couldn't (so we're not misrepresenting provenance) |
| `custom_data.value` / `.currency` / `.order_id` | — | `data.purchase.price.value` / `.currency_value` / `data.purchase.transaction` |

Fields not listed (`ge`, `db`, `ct`, `st`, `zp`, `country`, `subscription_id`, `fb_login_id`,
`lead_id`, app-only fields like `anon_id`/`madid`) aren't populated: Hotmart's webhook doesn't
reliably supply them for this product, and sending a hashed empty/guessed value is worse than
omitting the field.

## One-time setup

1. **KV namespace** — already created: `creanovaslp-capi-checkout-sessions`
   (id `a167d20d7d8c408d89d04419942234de`), bound as `CAPI_KV` in `wrangler.toml`.
2. **Install deps & login**
   ```bash
   cd capi-worker
   npm init -y && npm install --save-dev wrangler
   npx wrangler login
   ```
3. **Secrets** (never commit these — set them directly on Cloudflare):
   ```bash
   npx wrangler secret put META_ACCESS_TOKEN
   npx wrangler secret put HOTMART_HOTTOK
   ```
   - `META_ACCESS_TOKEN`: Meta Events Manager → your Pixel (`1700778161539075`) → Settings →
     Conversions API → Generate access token (System User token).
   - `HOTMART_HOTTOK`: shown when you create the Webhook in Hotmart (Ferramentas → Webhook).
4. **Deploy**
   ```bash
   npx wrangler deploy
   ```
   This prints the Worker's `*.workers.dev` URL (or your custom route, if you add one under
   `[[routes]]` in `wrangler.toml`).
5. **Point Hotmart at it**: Hotmart → Ferramentas → Webhook → register the Worker URL + `/hotmart`,
   event "Compra aprovada" (Purchase approved). Keep "Sent posts" open on your first real/test sale —
   that's where you confirm the field names in `src/hotmart.js` actually match your account's payload
   (Hotmart's own public docs page 403s automated tools, so this was built from the documented schema
   plus cross-checked third-party integrations, not a payload pulled live from your account).
6. **Wire up the landing page**: in `index.html`, set `CAPI_WORKER_URL` (search for that constant) to
   `https://<your-worker>/track` once you know it.
7. **Test before going live**: uncomment `META_TEST_EVENT_CODE` in `wrangler.toml` with the code from
   Meta Events Manager's Test Events tab, redeploy, click through a CTA and run a sandbox Hotmart
   purchase, and confirm both `InitiateCheckout` and `Purchase` show up there with the fields you
   expect. Remove the test code before going live.

## Routes

- `POST /track` — body `{ event_name: "InitiateCheckout" | "Lead", external_id, fbc, fbp, event_source_url }`
- `POST /hotmart` — Hotmart's raw webhook body; verified via the `X-HOTMART-HOTTOK` header
