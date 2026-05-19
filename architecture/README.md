# Architecture

System architecture, ADRs, data model, API contracts, and event catalog.

**Driving spec:** [../specs.md](../specs.md) — see §9 (technical approach), §9.6 (data model outline), §9.7 (NFRs).

## Deliverables

- `system-diagram.md` — clients, edge, services, data, integrations.
- `adrs/` — one ADR per §9 decision. Required ADRs at minimum:
  - `0001-service-decomposition.md` (monolith / modular monolith / microservices)
  - `0002-api-style.md` (REST + OpenAPI baseline; GraphQL consideration)
  - `0003-authn-authz.md` (OIDC, JWT, refresh, RBAC, partner token scopes)
  - `0004-video-pipeline.md` (ingest, transcode, ABR, DRM-per-tier, CDN)
  - `0005-live-streaming.md` (vendor or build; low-latency delivery; recording → VOD)
  - `0006-notifications.md` (push, email, SMS fan-out)
  - `0007-search.md` (OpenSearch / Algolia / other) + indexing pipeline
  - `0008-connected-device-ingest.md` (MQTT / WebSocket / HTTPS batch)
  - `0009-leaderboard.md` (streaming vs. batch; weekly refresh; scale plan)
  - `0010-event-vs-rpc-boundaries.md`
- `data-model.md` — entities from specs §9.6 with relationships and key indexes.
- `api/openapi.yaml` — public + internal contracts, versioned.
- `events.md` — event catalog (subscription, device, social, content).
- `nfrs.md` — performance, scalability, availability, security, privacy, accessibility, localization targets from specs §9.7.
- `security-posture.md` — OWASP-Top-10 plan, pen-test plan, SOC2-readiness path.

## Required ADR sections

Context · Decision · Alternatives · Consequences · Status. No decision lands without one.
