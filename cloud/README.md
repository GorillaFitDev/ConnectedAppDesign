# Cloud

Cloud provider choice, IaC, environments, observability, security posture, disaster recovery.

**Driving spec:** [../specs.md](../specs.md) — see §9.2.

## Deliverables

- `provider-choice.md` — chosen provider with rationale (cost, video tooling, geo, team familiarity).
- `iac/` — Terraform / Pulumi / CDK layout (decide and justify).
- `environments.md` — dev, staging, prod topology and promotion model.
- `observability.md` — logs, metrics, traces, RUM, video QoS dashboards.
- `security.md` — secret management, encryption at rest/in transit, PCI scope minimization via Stripe, GDPR/CCPA stance, data retention schedule.
- `dr.md` — RPO/RTO targets, backup/restore runbook, failover plan.
- `runbooks/` — on-call playbooks per critical service (billing, playback, ingest, auth).
- `cost-model.md` — projected cost at 100K MAU and 1M MAU (per specs §9.7 scalability targets).
