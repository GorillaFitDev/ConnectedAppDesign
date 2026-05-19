# Backend

Service plan, repository layout, coding standards, test strategy, CI/CD.

**Driving spec:** [../specs.md](../specs.md) — see §9.1, §9.3, §9.6.

## Deliverables

- `language-framework.md` — choice per service with rationale.
- `repo-layout.md` — monorepo vs. polyrepo; package boundaries.
- `coding-standards.md` — lint, format, type, error-handling conventions.
- `testing-strategy.md` — unit, integration, contract, E2E, load. Coverage targets.
- `ci-cd.md` — pipelines per service; preview environments; release-train cadence.
- `services/` — one folder per service with `README.md` describing responsibilities, owned data, public APIs.
- `migrations.md` — DB migration strategy, rollback plan, zero-downtime requirements.
- `feature-flags.md` — flag system choice and conventions.

## Required services (initial cut, refine in `services/`)

- Identity / Auth
- Subscriptions & Billing (Stripe-backed)
- Entitlements
- Content / Catalog (videos, programs, recipes, articles)
- Playback / Streaming control plane
- Live Sessions
- Notifications (push, email, SMS)
- Social Feed
- Search indexer
- Connected Device Ingest (Phase 3)
- Leaderboard (Phase 3)
- Admin / Back Office API
- Partner API (Phase 2)
