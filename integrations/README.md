# Integrations

External system contracts and failure modes.

**Driving spec:** [../specs.md](../specs.md) — see §5.3, §5.11, §5.12, §9.5.

Each integration needs a **contract doc** (auth, endpoints, data shapes, rate limits, versioning) and a **failure-mode doc** (timeouts, retries, idempotency, fallbacks, user-visible degradation).

## Deliverables

- `stripe/`
  - `contract.md` — products, prices, subscriptions, coupons, webhooks, customer portal usage decision.
  - `failure-modes.md` — webhook gaps, dunning, prorations, refunds, chargebacks.
- `shopify/`
  - `contract.md` — hardware-purchase → membership attribution mechanism (specs §12 open question — propose options).
  - `failure-modes.md`.
- `connected-bow/`
  - `contract.md` — device session data feed, auth, schema.
  - `failure-modes.md` — late/missing/duplicate sessions, reconciliation UX.
- `connected-bells/`
  - `contract.md`
  - `failure-modes.md`
- `notifications/`
  - `push.md` — APNs/FCM provider choice.
  - `email.md` — transactional + marketing provider choice.
  - `sms.md` — provider choice, opt-in compliance.
- `analytics/`
  - `product-analytics.md` — vendor choice (Amplitude/Mixpanel/PostHog/other).
  - `attribution.md` — install attribution for referral / routine deep-link flow.
  - `ab-testing.md` — experimentation framework.
- `partners/` (Phase 2)
  - `public-api.md` — OAuth or API-key auth, OpenAPI, versioning, rate limits.
  - `bmi-scales.md`, `wellhub.md`, `mirror.md`, `peloton.md`, `smart-scales.md` — one per launch partner.
