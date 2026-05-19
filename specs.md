# Gorilla Fitness Membership Platform — Product & Engineering Specification

> **Status:** Source-of-truth specification intended to drive a coding agent (and the human team supervising it) to produce the **design, architecture, code, cloud, mobile, and UI/UX deliverables** for the Gorilla Fitness Membership platform.
>
> **Owner:** Gorilla Fitness
> **Last updated:** 2026-05-18
> **Document type:** Scope + competitive analysis, distilled into actionable build inputs.

---

## 1. Project Overview

### 1.1 Purpose
Gorilla Fitness Membership is a subscription-based, connected-fitness platform delivering on-demand video, live classes, structured programs, nutrition/education content, and a social community — all integrated with Gorilla Fitness's connected hardware (Smart/Connected **Gorilla Bow** and **Gorilla Bells**). It tracks individual workouts (exercises, reps, tension, and "Gorilla Bow Energy") and brings members together through shared progress, routines, and challenges.

### 1.2 Product Vision
Become the **"Strava for resistance training"** — an integrated content + community + connected-device experience that turns Gorilla hardware owners into a vocal, retentive community, and turns prospects into paying subscribers via social loops, generous freemium, and word-of-mouth.

### 1.3 In-Scope Surfaces
- **iOS native app** (primary mobile experience)
- **Android native app** (parity with iOS)
- **Web app / member portal** (account management, content browsing, web playback)
- **Admin web portal / back office** (content, users, scheduling, analytics)
- **APIs / ecosystem layer** (Connected Bow & Bells, partners, future integrations)

> A hybrid mobile approach is acceptable if the team validates it does not compromise wearable, streaming, or connected-device UX. **Default recommendation: native iOS + Android.** The architecture team must justify the chosen approach in the deliverables (§9).

### 1.4 Out-of-Scope (for v1)
- Building the Connected Bow/Bells firmware (only consuming its data via API).
- A separate trainer-facing creator tool beyond the admin portal.
- Marketplace/e-commerce checkout (Shopify handles hardware sales; this platform integrates, it does not replace).

---

## 2. Reference Material

- **Membership platform audit:** linked separately ("Current Membership Platform Audit").
- **Competitor likes/dislikes deep-dive:** linked separately.
- **Existing assets:** Stripe account, Shopify store, Connected Bow app (data source).

---

## 3. Target Users & Use Cases

The coding agent must produce a detailed persona doc; the following are inputs.

### 3.1 Primary Personas
1. **Connected Hardware Owner** — owns Gorilla Bow/Bells, expects automatic workout tracking, leaderboard placement, and tailored content.
2. **At-Home Fitness Enthusiast** — no connected hardware (yet), wants on-demand + programs + community accountability.
3. **Beginner / "Get Started" User** — entering free tier, needs onboarding, education, and a clear "Aha" moment quickly.
4. **Coach / Trainer Content Consumer** — follows specific trainers and programs.
5. **Admin / Content Operator** — Gorilla staff using the back-office portal.

### 3.2 Filter / Segmentation Dimensions
Used throughout content surfacing and recommendations:
- Goals (e.g., strength, fat loss, mobility, conditioning)
- Experience level (beginner / intermediate / advanced)
- Equipment owned (Bow, Bells, Handles, none, mixed)
- Time available (filter by duration — see §5.7)
- Muscle groups trained / benefits (searchable; see §5.7)
- Membership tier (locked vs unlocked content)

---

## 4. Subscription Model

### 4.1 Tier Structure (Phase 1 launch)

| Tier | Working Name | Price (USD/mo) | Includes |
|------|--------------|----------------|----------|
| Free | **Get Started** | $0 | Onboarding flow, sample on-demand content, limited preview programs, social feed read access |
| Tier 1 | **Membership** (final name TBD) | $6.99 | All on-demand workouts (Handles, Gorilla Bow, etc.). **Excludes** multi-session programs/packages, recipes, live, and connected Bow features |
| Tier 2 | **Gorilla Bow Membership** (final name TBD) | $14.99 | Tier 1 + Live classes + Programs + Recipes + extra 10% Gorilla Bow hardware discount |
| Tier 3 | **Connected Bow Membership** (top tier — Phase 2/3) | $19.99 | Tier 2 + Connected Bow/Bells data integration + leaderboard + advanced user data |

**Mandatory billing variants for every paid tier:**
- Monthly
- Annual (with discounted effective rate — pricing to be set; competitor reference in §10.3)
- Promotional/coupon discount support
- Renewal handling, dunning, grace periods, cancellation flows

**Pricing strategy guidance (from competitor analysis):**
- Keep paid tier prices competitive with Hevy/Fitbod tier (see §10.3).
- **Evaluate a Lifetime Membership SKU** for hardcore enthusiasts — Hevy's experience shows this builds brand love and referral volume; coding agent must propose how this interacts with tier upgrades and connected-device features.
- Freemium must be **generous enough to drive virality** but clearly bounded by locked content indicators.

### 4.2 Profile-Driven Defaults
The user's profile (goals, experience, equipment, tier) **must** drive default filters on content surfaces. A user should not need to manually filter the first time they open the app — defaults already match them.

### 4.3 Locked Content UX
Locked content must be discoverable (shown, not hidden) with a clear upgrade CTA — this is a primary conversion lever. Pattern: visible card + lock badge + "Upgrade to unlock" tap target.

---

## 5. Phased Feature Roadmap

### Phase 1 — Foundation (Launch)
The agent must produce designs and implementations for the following:

#### 5.1 Subscription Management
- Tiered plans (§4.1) with monthly/annual options.
- Renewals, discounts, coupon codes, prorations on upgrade/downgrade.
- Cancellation with retention prompts.
- Stripe-backed billing (existing Stripe account).
- Shopify integration so a connected-Bow hardware purchase can be tied to membership seamlessly (mechanism: TBD — agent to propose).

#### 5.2 User Access Management
- Registration, login, forgot password, email verification.
- **System-generated credentials emailed on successful subscription** (must be secure: single-use link / forced password set on first login — agent to design).
- Profile management on web portal: billing info, email/password, cancel membership, subscription management, payment history.
- Leaderboard opt-in/opt-out (Phase 2+ for visibility, but data model and toggle must exist from Phase 1).
- Activate / deactivate account (soft delete with grace period).
- Roles: Member, Admin, Content Manager, Support — RBAC enforced on web portal + admin portal.

#### 5.3 Payment Integration
- Stripe (existing account) for cards, Apple Pay, Google Pay.
- Shopify integration for hardware-purchase → membership-attribution flow.
- Webhook-driven entitlement updates (no polling).
- Payment history visible in user profile.
- Receipts via email.

#### 5.4 Notifications (Push, Email, SMS)
Triggers:
- New video content (segmented by user goals/equipment)
- Upcoming live sessions (RSVP + reminders at T-24h, T-1h, T-5m)
- Payment reminders (renewal, failed payment, dunning)
- Social: comments, likes, replies, mentions (Phase 2)
- Workout/program milestones and streaks
- Connected-device session summaries (Phase 3)

Channels: APNs/FCM for push, email (transactional provider — agent to propose), SMS for high-value triggers (e.g., live class starting, payment failure).

User-controlled notification preferences per channel and per category.

#### 5.5 Social Sharing (Phase 1 minimum, expands in Phase 2)
Treat as a **primary growth lever**, modeled on Hevy's social loop:
- **Workout Feed:** users post completed workouts to a feed where friends/community can like and comment.
- **Routine / Program sharing via deep link:** shareable link to a specific routine; recipient who doesn't have the app is funneled through an install + auto-open-to-routine flow.
- **Before/after photo submission** (with privacy controls).
- **Invite friends** flow with referral attribution.

Anti-abuse: posts may require approval for the **"Gorilla Gang Studio"** user-generated content area (§5.10).

#### 5.6 Video On Demand & Streaming
- Members watch content based on their tier (see §4.3 for locked-content UX).
- **Programs:** multi-session structured programs combining videos, written content, instructions, and downloadable assets.
- Favorites, watch history, resume-playback.
- Trainer pages (filter/browse by trainer).
- Categories of on-demand video (e.g., Strength, HIIT, Mobility) — admin-defined.
- Mark complete (manual + auto on full playback).
- Reset program progress.
- Per-video benefits and muscles-trained metadata (searchable — §5.7).
- **PDF attachment support** so trainers can include instruction sheets / follow-along docs.
- Adaptive bitrate streaming, offline download (Tier 2+ at minimum — agent to propose tier mapping).

#### 5.7 Discovery, Search & Filtering (must-fix vs. Solin)
The audit explicitly calls out that the current platform has **no search** and **no filtering** — this is a hard requirement to fix.

- **Global search** across videos, programs, trainers, recipes, articles.
- **Filtering** on every content surface: goals, experience level, equipment, duration (time available), muscle groups, benefits, trainer, tier.
- **Bold menu headers and filter chips** (UI emphasis; see §8).
- Default filters auto-applied from profile.

### Phase 2 — Community, Content Depth, Ecosystem

#### 5.8 Community
- Shareable videos.
- Groups / "workout-together" groupings.
- Reviews on videos, programs, recipes.
- Public profiles with privacy controls (must support full opt-out).
- Mentions, threaded comments, moderation tools (admin in back office).
- Reporting/abuse flows.

#### 5.9 Nutrition, Education, Recipes
- Recipe library (browse, search, filter — same filter framework as §5.7).
- Nutrition knowledge base / educational articles.
- Meal-planning *(noting competitor weakness: Solin's meal planning is broken — Gorilla's must actually work and be testable end-to-end before release).*

#### 5.10 "Gorilla Gang Studio" (User-Generated Content)
- Authenticated users can submit workouts/posts.
- Admin approval workflow before publish.
- Featured rotation managed in back office.

#### 5.11 Ecosystem & External APIs
- Public/partner API for third-party integrations: BMI scales, Wellhub, smart scales, Mirror, Peloton, etc.
- OAuth or API-key auth — agent to propose.
- Versioned, documented (OpenAPI).

### Phase 3 — Connected & Advanced

#### 5.12 Connected Devices
- Integrate Gorilla Bells App data feed.
- Integrate Connected Bow data feed.
- Tracking: exercises, reps, tension, "Gorilla Bow Energy."
- Map device sessions to in-app workouts and programs automatically.
- Reconciliation UX when a user does an unlogged or hardware-only session.

#### 5.13 Leaderboard
- Weekly refresh.
- User opt-out toggle (default opt-in per legal/UX review — agent to propose).
- Historical leaderboard archive per user.
- Multiple boards (global, by experience level, by program, by friends).
- Architecture must scale as subscriber base grows.

---

## 6. Admin / Back-Office Portal (Web)

### 6.1 Content Management
- Upload video content with required attributes (title, description, tier, categories, equipment, goals, duration, benefits, muscles trained, trainer, PDF attachments, thumbnails, captions).
- Publish / unpublish / delete.
- Update existing content (versioning).
- Schedule publish timings.
- Schedule live workout sessions; manage live stream lifecycle.
- Bulk operations (re-tag, re-categorize).

### 6.2 User Management
- Search/filter users.
- View subscription state, payment history, device links, support notes.
- Manual entitlement override (with audit log).
- Suspend/reinstate accounts.
- Moderation queue for community + Gorilla Gang Studio.

### 6.3 Analytics & Reporting
- Login history, app usage duration, content viewed (per video, per program, per trainer).
- Funnel analytics (signup → activation → first workout → first social post → subscription).
- Retention / churn cohorts.
- Tier conversion / upgrade reports.
- Live class attendance reports.
- Notification engagement.
- Export (CSV) and dashboard views.

---

## 7. Competitive Analysis — Inputs to Design

### 7.1 Likes to Carry Forward (from current Solin app and competitor scan)
- Programs (multi-video structured plans), not just standalone videos.
- Community: post-now, comment.
- Program progress tracking with auto- and manual-complete.
- Before/after photo submission.
- Instruction overlays.
- Reset program functionality.
- Meal planning (must *actually work*).
- Clear separation between Videos, Programs, and Challenges.
- On-demand video category taxonomy (Strength, HIIT, etc.).
- Large/bold menu display.
- (Add) Sharing & invite-friend flows.
- (Add) PDF/document uploads for instructions.
- (Add) "Gorilla Gang Studio" — approved user submissions.
- (Add) Better articulation of benefits and muscles trained, searchable.
- (Add) Filter by time available.

### 7.2 Dislikes to Avoid (from Solin)
- Confusing label "Your Memberships" for on-demand content — **use "On Demand"** explicitly.
- **No search** — Gorilla must ship search at launch.
- **No filters** — Gorilla must ship filters at launch.
- "Explore" surfacing competing trainers — Gorilla controls discovery surfaces.
- Weak menu hierarchy — use bold headers and clear filter affordances.

### 7.3 Growth Strategy Lessons (from Hevy's rise to 11M users on ~$15K ad spend)

These should be **first-class product requirements**, not afterthoughts:

1. **"Strava-for-Lifting" Social Loop**
   - Workout feed with likes/comments.
   - Routine deep-link sharing — primary acquisition channel.
   - Following / accountability driving retention.

2. **Aggressive Product Iteration to the "Aha Moment"**
   - Define and instrument Gorilla's "Aha moment" (proposed: *first completed workout logged + first social interaction* — agent to validate).
   - Wearable integrations early: Apple Watch, Wear OS — frictionless logging on the wrist.
   - Public feedback channel (e.g., r/GorillaFitness or in-app feedback funnel).

3. **SEO & ASO**
   - Public-web content hub: exercise guides, workout plans, how-to articles indexed for organic search.
   - Optimize App Store / Play Store listings; target Health & Fitness category rankings.
   - Drive 4.8+ star ratings via prompt timing tied to positive moments (post-PR, post-streak).

4. **Unconventional Pricing**
   - Keep paid entry price competitive (§4.1).
   - **Evaluate Lifetime Membership SKU** (§4.1).
   - Generous free tier that still funnels to upgrade.

### 7.4 Competitor Pricing Reference

| App | Focus | Monthly | Annual | Free Trial |
|-----|-------|---------|--------|------------|
| Strava (Entry) | Run/cycle/community | $5.00 | $59.99 | Yes |
| JEFIT Elite | Strength logs | $6.99 | $39.99 | Yes |
| Down Dog | Yoga/HIIT/barre | $7.99 | $59.99 | Yes |
| Apple Fitness+ | Watch-integrated workouts | $9.99 | $79.99 | Yes |
| Fitbod | AI strength | $9.99 | $79.99 | Yes |
| Peloton App One | Multi-modal | $12.99 | $129.99 | Yes |
| Daily Burn | Large class library | $14.95 | N/A | Yes |
| Nike Training Club | Strength/HIIT | Free | Free | — |
| FitOn | On-demand classes | Free | Optional Upgrade | — |
| MyFitnessPal | Nutrition / health | — | — | — |

Other references: FitnessAI, Peloton, athli.store, Caliber, Fitbod, Bootcamp, Centr.

---

## 8. UI / UX Approach (inputs for the design agent)

The coding agent must produce a full design system + wireframes + high-fidelity comps covering:

- **Visual identity:** strong, bold, athletic — match Gorilla brand. Large/bold menu headers; high-contrast filter chips.
- **Information architecture:**
  - Primary tabs: Home, On Demand, Programs, Community, Profile (final naming TBD; **do not** use "Your Memberships" for content).
  - Clear separation of Videos, Programs, Challenges, Recipes.
- **Onboarding:** capture goals, experience, equipment, tier — used everywhere for defaults.
- **Discovery:** persistent search; filter chips on every list view.
- **Locked content:** visible with clear upgrade affordance.
- **Player UX:** resume, mark-complete, attached PDFs, trainer link, "share workout" CTA at end-of-session.
- **Community surfaces:** feed, post composer, profile, friends, groups, reactions.
- **Connected-device dashboard (Phase 3):** real-time set tracking, energy meter, recent sessions, leaderboard placement.
- **Accessibility:** WCAG 2.2 AA target; large hit areas (gym-glove-friendly); captions on all video.
- **Wearable companion (priority):** Apple Watch + Wear OS logging — minimal-tap set entry; per §7.3.

---

## 9. Technical / Architectural Approach (deliverables required from coding agent)

The agent must produce — and justify — proposals for each of the following. These are **not** prescriptive choices; they are required *decisions to document*:

### 9.1 Architecture
- High-level system diagram (clients, edge, services, data, integrations).
- Service decomposition (monolith vs. modular monolith vs. microservices) with rationale.
- Event-driven vs. request/response boundaries (subscription events, device events).
- API style: REST + OpenAPI baseline; consider GraphQL for client efficiency.
- Authn/authz model (OIDC, JWT, refresh, RBAC for admin, scoped tokens for partners).
- Video pipeline: ingest, transcode, ABR streaming, DRM (per tier rules), CDN.
- Live streaming pipeline: ingest, low-latency delivery, recording → VOD pipeline.
- Notification fan-out architecture (push, email, SMS).
- Search infrastructure (e.g., OpenSearch/Algolia) and indexing pipeline.
- Connected-device data ingestion (MQTT? WebSocket? HTTPS batch? — agent to choose).
- Leaderboard computation (streaming or batch; weekly refresh).

### 9.2 Cloud
- Cloud provider choice with rationale (cost, video tooling, geo, team familiarity).
- IaC choice (Terraform / Pulumi / CDK).
- Environments (dev, staging, prod) + promotion model.
- Observability stack (logs, metrics, traces, RUM, video QoS).
- Security posture: secret management, encryption at rest/in transit, PCI scope minimization via Stripe, GDPR/CCPA stance, data retention.
- Disaster recovery RPO/RTO targets.

### 9.3 Coding Standards
- Language/framework per surface (backend, web, iOS, Android) with rationale.
- Linting, formatting, testing strategy (unit, integration, E2E, device-cloud for mobile).
- CI/CD pipelines per surface, including mobile signing & store submission.
- Branching, code review, release-train cadence.

### 9.4 Mobile
- **Default recommendation:** native iOS (Swift/SwiftUI) + native Android (Kotlin/Compose). If proposing hybrid (React Native / Flutter / KMP), the agent must justify trade-offs on: video, wearable integration, connected-device BLE, store rankings/ASO impact, performance.
- Offline content download model.
- Wearable apps (Apple Watch, Wear OS) — must be in v1 plan, even if shipped after launch.
- Push, deep links (App Links / Universal Links for routine sharing), biometric auth.

### 9.5 Integrations
- Stripe (existing) — billing, webhooks, customer portal usage decision.
- Shopify — hardware purchase → membership attribution (mechanism to propose).
- Connected Bow / Bells apps — data ingestion contract.
- Partner ecosystem (Phase 2): BMI scales, Wellhub, Mirror, Peloton, smart scales, etc.
- Analytics (product analytics tool — agent to propose), attribution, A/B testing.

### 9.6 Data Model (outline required)
At minimum: User, Profile, Subscription, Entitlement, Plan, Video, Program, ProgramSession, Trainer, Category, Tag (goal/equipment/muscle/benefit), Workout (logged), Set, DeviceSession, Post, Comment, Like, Group, Recipe, Article, Notification, NotificationPreference, LeaderboardEntry, AdminUser, AuditLog.

### 9.7 Non-Functional Requirements
- **Performance:** app cold start < 2.5s on mid-tier device; video start < 2s on 4G; search < 300ms p95.
- **Scalability:** target 100K MAU at launch trajectory → 1M MAU by year 2; leaderboard and feed designed to scale.
- **Availability:** 99.9% platform; 99.95% playback path.
- **Security:** OWASP Top-10 review, pen test before launch, SOC2-readiness path documented.
- **Privacy:** GDPR/CCPA-compliant data export and deletion; leaderboard opt-out; community privacy controls.
- **Localization:** English at launch; architecture must not block adding locales.
- **Accessibility:** WCAG 2.2 AA; captions on all video.

---

## 10. Phase Acceptance Criteria

### Phase 1 — "Launch"
- All three tiers purchasable via Stripe (monthly + annual).
- Web + iOS + Android: registration, login, profile, billing, password recovery, cancel.
- On-demand catalog with categories, **search**, **filters**, favorites, resume, mark-complete, PDF attachments.
- Push + email + SMS notifications with user preferences.
- Workout feed (basic): post, like, comment.
- Routine deep-link sharing with attributed install flow.
- Admin portal: content CRUD, scheduling, user management, basic analytics.
- Stripe + Shopify attribution flow live.

### Phase 2 — "Community + Content Depth"
- Groups, reviews, mentions, moderation.
- Recipes, nutrition/education library.
- Working meal planner.
- Gorilla Gang Studio with approval workflow.
- Partner API (read-only) and OpenAPI docs published.

### Phase 3 — "Connected"
- Connected Bow + Bells data ingestion.
- Workout auto-tracking and reconciliation.
- Weekly leaderboard with opt-out, history, multiple boards.
- Wearable apps live on Apple Watch + Wear OS (if not already in Phase 1).
- Partner integrations: at least 2 launch partners (e.g., a smart scale + Wellhub).

---

## 11. Deliverables the Coding Agent Must Produce

The agent should treat this spec as input and output the following artifacts (each as its own document or directory):

1. **`/design/`** — design system, IA, wireframes, hi-fi screens, prototype links. Per surface: iOS, Android, web, admin.
2. **`/architecture/`** — system diagram, ADRs for every §9 decision, data model, API contracts (OpenAPI), event catalog.
3. **`/cloud/`** — IaC layout, environment topology, runbooks, observability and security posture.
4. **`/mobile/`** — platform plans (iOS, Android, wearables), offline strategy, store-submission checklists.
5. **`/backend/`** — service plan, repository layout, coding standards, test strategy, CI/CD definitions.
6. **`/frontend-web/`** — member portal + admin portal plans, framework choice, build/deploy.
7. **`/integrations/`** — Stripe, Shopify, Connected Bow/Bells, notifications providers, analytics — each with contract and failure-mode notes.
8. **`/growth/`** — instrumentation plan (define and measure "Aha moment"), referral mechanics, ASO/SEO content plan, A/B test framework.
9. **`/roadmap/`** — phase-by-phase delivery plan with milestones, risks, and dependencies.
10. **`/qa/`** — test strategy across unit, integration, E2E, device-cloud, accessibility, security, performance.

Every architectural decision must have an ADR. Every external integration must have a contract doc and a failure-mode doc.

---

## 12. Open Questions for Product Owner

The agent should resolve these via the product owner before locking decisions:

1. Final tier names (Tier 1, Tier 2, Tier 3 working names).
2. Annual pricing for each tier (monthly stated; annual TBD).
3. Lifetime Membership SKU — yes/no and price.
4. Hardware-purchase-to-membership attribution mechanism with Shopify.
5. Default leaderboard opt-in vs. opt-out posture (legal/UX call).
6. Hybrid vs. native mobile decision sign-off.
7. Wearable apps in Phase 1 or Phase 3?
8. Live streaming vendor / build decision.
9. DRM requirements per tier.
10. Content licensing terms with trainers (revenue share? flat fee?).
11. Community moderation SLAs and staffing.

---

## 13. Appendices

### 13.1 Definitions & Acronyms
- **API** — Application Programming Interface
- **UI** — User Interface
- **UX** — User Experience
- **ABR** — Adaptive Bitrate (streaming)
- **ASO** — App Store Optimization
- **SEO** — Search Engine Optimization
- **VOD** — Video On Demand
- **MAU** — Monthly Active Users
- **RBAC** — Role-Based Access Control
- **ADR** — Architecture Decision Record
- **PR** (in fitness context) — Personal Record
- **Gorilla Bow Energy** — proprietary effort metric derived from connected-device data

### 13.2 References & Examples
- FitnessAI — https://www.fitnessai.com/
- Peloton
- Athli — https://www.athli.store/kopia-p%C3%A5-workout-plans
- Caliber, Fitbod, Bootcamp, Centr, Hevy (growth model), Strava (social loop model)

### 13.3 Source Inputs to This Spec
- "Current Membership Platform Audit" (linked)
- "Competitor Likes and Dislikes" deep-dive (linked)
- Existing Stripe account + Shopify store
- Connected Bow / Connected Bells apps (data sources)
