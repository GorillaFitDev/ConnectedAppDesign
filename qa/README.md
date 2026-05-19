# QA

Test strategy across unit, integration, E2E, device-cloud, accessibility, security, performance.

**Driving spec:** [../specs.md](../specs.md) — see §9.3 (test strategy), §9.7 (NFRs), §10 (phase acceptance criteria).

## Deliverables

- `strategy.md` — overall pyramid, coverage targets, ownership.
- `unit-integration.md` — per-service conventions, mocking policy.
- `e2e.md` — critical user journeys: signup → activation → first workout → first social post → subscription → renewal → cancel.
- `mobile-device-cloud.md` — device coverage matrix (iOS, Android), wearable testing, BLE testing for connected devices.
- `accessibility.md` — WCAG 2.2 AA audit plan, screen reader testing, captions verification.
- `security.md` — OWASP Top-10 review checklist, pen test plan and cadence, dependency scanning, secret scanning.
- `performance.md` — load tests for billing, playback start, search, feed, leaderboard. Targets from specs §9.7 (cold start < 2.5s, video start < 2s on 4G, search < 300ms p95).
- `payments-test-plan.md` — Stripe sandbox scenarios: success, decline, 3DS, refund, chargeback, proration, coupon, trial → paid, dunning, cancellation, reactivation.
- `meal-planner.md` — explicit end-to-end test plan for the meal planner. Competitor's is broken; ours ships only when this passes (specs §5.9).
- `connected-device.md` — Phase 3 ingestion scenarios: late, missing, duplicate, out-of-order sessions; reconciliation UX.
- `release-checklist.md` — gates each release must pass before promotion.
