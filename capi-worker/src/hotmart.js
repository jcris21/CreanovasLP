// Hotmart Webhook (Postback) v2 parsing + verification.
// Schema per Hotmart's public docs (developers.hotmart.com/docs/en/2.0.0/webhook/purchase-webhook/)
// and cross-checked against third-party integrations, since that page returns a CloudFront 403
// to automated fetches. VERIFY field names against your own first test delivery in Hotmart's
// dashboard (Ferramentas > Webhook > Sent posts) before relying on this in production.
//
// Expected envelope:
// {
//   "id": "...", "creation_date": 1700000000000, "event": "PURCHASE_APPROVED", "version": "2.0.0",
//   "data": {
//     "product": { "id": 123, "name": "..." },
//     "buyer": { "email", "name", "first_name", "last_name", "checkout_phone", "checkout_phone_code",
//                "document", "address": { "country", "zipcode" } },
//     "purchase": { "transaction", "status", "approved_date",
//                   "price": { "value", "currency_value" },
//                   "offer": { "code" },
//                   "origin": { "sck", "src", "xcod" } },
//     "affiliates": [ ... ]
//   }
// }

const HEADER_NAME = 'X-HOTMART-HOTTOK';

/** Statuses that represent a completed sale worth sending as a Purchase event. */
const PAID_STATUSES = new Set(['APPROVED', 'COMPLETE', 'COMPLETED']);

function verifyHottok(request, env) {
  const got = request.headers.get(HEADER_NAME) || '';
  const expected = env.HOTMART_HOTTOK || '';
  if (!expected) return false; // fail closed if not configured
  // Constant-time-ish compare (lengths differ early-return is fine here; this isn't a
  // high-frequency timing-attack surface, but avoid naive === just as good practice).
  if (got.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

function isPaidPurchase(payload) {
  return (
    (payload.event === 'PURCHASE_APPROVED' || payload.event === 'PURCHASE_COMPLETE') &&
    PAID_STATUSES.has((payload.data && payload.data.purchase && payload.data.purchase.status) || '')
  );
}

/** Pulls the sck we round-tripped through the Hotmart checkout link's `sck` query param. */
function getExternalId(payload) {
  const origin = payload.data && payload.data.purchase && payload.data.purchase.origin;
  return (origin && (origin.sck || origin.src || origin.xcod)) || undefined;
}

export { HEADER_NAME, verifyHottok, isPaidPurchase, getExternalId };
