# Frontend Web

Member web portal + admin back-office portal.

**Driving spec:** [../specs.md](../specs.md) — see §1.3, §5.2 (profile mgmt is web-only), §6 (admin portal), §8 (UX).

## Deliverables

- `framework-choice.md` — Next.js / Remix / SvelteKit / other; rationale (SSR for SEO content hub, RSC, ecosystem).
- `member-portal/`
  - `architecture.md` — routing, state, auth, data fetching.
  - `screens.md` — billing, payment history, profile, subscription mgmt, password/email, cancel, leaderboard opt-in.
  - `playback.md` — web player implementation, ABR, DRM hooks.
  - `seo.md` — public content hub (exercise guides, plans) for organic acquisition — ties to `../growth/`.
- `admin-portal/`
  - `architecture.md`
  - `content-mgmt.md` — upload, attributes, publish/unpublish, scheduling, live sessions, PDF attachments (specs §6.1).
  - `user-mgmt.md` — search, entitlement override with audit log, suspend/reinstate, moderation queue (specs §6.2).
  - `analytics.md` — login history, usage, content views, funnel, retention, conversion, live attendance, notification engagement, CSV export (specs §6.3).
  - `rbac.md` — Admin, Content Manager, Support roles.
- `build-deploy.md` — bundling, CDN, preview environments, env config.
- `accessibility.md` — WCAG 2.2 AA on both portals.
