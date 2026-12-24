# Bluewaters Pods — Direct-Booking Homepage Preview

Single-page marketing homepage preview for **Bluewaters Pods** (`38 Hong Kong Street, Singapore 059677`, near Clarke Quay & Chinatown), designed to pair with their existing **Cloudbeds** PMS and booking engine. This repo is **not** a replacement PMS.

## Stack

- React 18 + Vite 6 + TypeScript + Tailwind CSS
- Pure inline SVG / CSS gradient artwork with explicit aspect ratios (zero broken offline media)
- GPU-composited motion (`transform`, `opacity`) with `prefers-reduced-motion` support

## Local Development

```bash
npm install
npm run dev
```

Build & typecheck:

```bash
npm run typecheck
npm run build
```

## Cloudbeds Configuration (`src/integrations/cloudbeds.ts`)

Set the environment variable when ready to connect the live Cloudbeds property:

```env
VITE_CLOUDBEDS_PROPERTY_CODE=YOUR_LIVE_CODE
```

Until configured, the adapter operates safely in preview mode:
- Displays **no** fabricated room counts, nightly rates, or unverified house rules.
- Falls back cleanly to `https://hotels.cloudbeds.com/reservation/{PROPERTY_CODE}`.
- To embed the official widget inside `BookingModal`, whitelist both your staging and production domains under **Cloudbeds PMS → Settings → Booking Engine → Customize → Embed / Allowed Domains**.

---

## Rollout Scope

### Phase 1 — Preview + Cloudbeds Embed + FAQ Bot (Current)
- Dark editorial direct-booking homepage preview with sticky nav, hero booking bar, pod showcase (`Solo Pod`, `Double / Couples Pod`, `Quiet / Female-Friendly Pod`), interactive guest guides drawer, Direct vs. OTA comparison, FAQ accordion, warm gradient CTA band, and light multi-column footer.
- `src/integrations/cloudbeds.ts` adapter supporting official widget mounting (with domain-whitelisting notes) and hosted fallback URL (`https://hotels.cloudbeds.com/reservation/{PROPERTY_CODE}`).
- Floating AI FAQ chatbot widget backed strictly by the local grounded dataset in `src/data/faqData.ts`, with quick-reply chips, `Continue to Cloudbeds Booking` handoff, and WhatsApp escalation (`+65 8952 9467`).
- Placeholder/unverified metrics and operational policies are explicitly labeled pending owner verification.

### Phase 2 — API / Webhook Sync (After Plan & Credential Verification)
- Confirm Cloudbeds API access tier, OAuth/API credentials, and webhook availability with property management.
- Add a secure server-side backend proxy (never expose Cloudbeds API secrets in the Vite client bundle) to sync live room types (`room_type_id`), availability windows, pricing, and verified guest review metrics.
- Replace Phase 1 draft policy placeholders (`Check-in / Out`, `Luggage Storage`, `Pod Rules`) with owner-approved copy synced from Cloudbeds.
- Optionally upgrade the grounded FAQ assistant to RAG over verified property documentation while preserving strict no-hallucination guardrails and WhatsApp escalation.
