# Claude Design Prompt — Gorilla Fitness Membership App Walkthrough

> Paste the section below ("PROMPT START" → "PROMPT END") into Claude Design as a single message. It is self-contained — Claude Design does not have access to your local specs.md, so the necessary context is embedded inline.

---

## PROMPT START

Build me a **single self-contained web page** that showcases a **fully clickable mobile app walkthrough** for the **Gorilla Fitness Membership** experience — a subscription fitness platform integrated with Gorilla Fitness's connected hardware (Smart Gorilla Bow and Gorilla Bells).

The page should feel like a high-end product pitch site that an investor or executive could click through end-to-end to understand the entire concept.

---

### 1. Brand & visual direction

**Fetch and study** `https://www.gorillabow.com/` for the brand. Match its identity:

- **Logo / wordmark:** use the "Gorilla Bow" wordmark style as inspiration. Render a "Gorilla Fitness Membership" lockup in the same spirit (bold uppercase wordmark; if you can pull the logo from the site, do; otherwise produce a strong typographic equivalent).
- **Aesthetic:** bold, athletic, accessible — *not* premium-luxury, *not* minimal. Primal-meets-modern. Think "ancient weapon, modern resistance tech."
- **Palette:** dark base (near-black / charcoal `#0A0A0A` – `#1A1A1A`), bright high-contrast accent (propose a confident athletic accent — e.g., a vivid orange/amber or electric green that complements the Gorilla Bow site). Off-white `#F5F5F2` for surfaces. Use the accent boldly on CTAs, progress, and key metrics.
- **Typography:** bold, uppercase-heavy display headlines (think "GET STRONG. GET HEALTHY. GET RESULTS."), clean sans-serif body. Heavy weight headlines, generous letter-spacing on caps.
- **Tone of voice:** motivational, imperative, results-driven. CTAs are direct: "START TRAINING", "JOIN THE GANG", "UNLOCK".
- **Photography style:** action-oriented workout imagery by muscle group. Use placeholder gradients or stock-style hero blocks if no images available — keep them moody and dark with bright accents.

---

### 2. Page structure (desktop layout)

A long-scroll landing page with these sections, in order:

1. **Hero** — full-bleed dark hero. Big wordmark. One-line tagline: *"The connected membership for the Gorilla Gang."* Sub-line: *"On-demand. Live. Programs. Recipes. Community. Connected gear. One app."* A floating phone frame on the right showing the home screen. Primary CTA: "START THE WALKTHROUGH" that scrolls to the interactive phone.
2. **The Interactive Phone** — center stage. A single life-size phone frame the user can actually click through (see §3). Surrounding it: small annotation callouts explaining what's shown on each screen as the user navigates.
3. **The Journey** — a horizontally scrolling or grid layout showing **all 14 screens at once** as static phone frames so the viewer can scan the whole experience. Each frame has a caption (one-line, bold).
4. **Tiers** — three pricing cards: **Get Started** (Free), **Membership** ($6.99/mo), **Gorilla Bow Membership** ($14.99/mo), **Connected Bow Membership** ($19.99/mo — labeled "Coming with Connected Bow"). Use the brand styling — bold, struck-through annual savings, accent on the recommended tier.
5. **What Makes It Different** — 4-up grid of differentiators: *Strava-style Social Loop*, *Connected Hardware Tracking*, *Programs Not Just Videos*, *Search & Filters That Actually Work*. Each with a short paragraph.
6. **Footer** — wordmark, simple nav, copyright.

---

### 3. The interactive phone (most important)

A single phone mockup the user can **click through**. Implementation:

- Render an iPhone-style frame (rounded corners, notch/Dynamic-Island, status bar, home indicator). ~390×844 logical viewport.
- Inside it, a state machine that swaps the active screen.
- **Bottom tab bar** with 5 tabs: **Home**, **On Demand**, **Programs**, **Community**, **Profile**. Tapping a tab navigates.
- **In-screen buttons** also navigate (e.g., tapping a video card opens the player; tapping "Start Workout" goes to the live workout screen; tapping "Share to Feed" goes to the post-composer; tapping a routine deep link goes to the routine landing screen).
- A small "Back" affordance in screen headers where appropriate.
- Smooth screen transitions (slide / fade — keep it tasteful, ~200ms).
- A floating panel beside the phone shows the **current screen name** and a **2-line annotation** about what's happening and which spec feature it demonstrates.

**14 screens to build** (all must be reachable; bottom-nav covers 5 of them, the rest are reachable via in-screen taps):

| # | Screen | What it shows |
|---|--------|---------------|
| 1 | **Welcome / Splash** | Wordmark, "JOIN THE GORILLA GANG" hero, two CTAs: "Sign Up" / "I have an account" |
| 2 | **Onboarding** | 3-step segmented control in one screen: Goals (Strength / Fat Loss / Mobility / Conditioning), Experience (Beginner / Intermediate / Advanced), Equipment (Bow / Bells / Handles / None). Big "CONTINUE" CTA. |
| 3 | **Choose Your Tier** | Four tier cards. "Get Started" selected by default. Tap to choose. "Start 7-day free trial" CTA. |
| 4 | **Home** *(tab)* | Personalized greeting ("Welcome back, Jason"). "Pick up where you left off" resume card. "Recommended for you" carousel filtered by profile. Weekly streak bar. Upcoming live class banner. |
| 5 | **On Demand** *(tab)* | **Prominent search bar at top**. **Filter chip row**: Goal, Equipment, Duration, Muscle Group, Trainer. Category sections: Strength, HIIT, Mobility. Locked items show a lock badge + "Upgrade" pill. |
| 6 | **Video Player** | Hero video thumbnail (placeholder), trainer name, duration, "Benefits" and "Muscles Trained" tags, **PDF attachment chip** ("Download workout sheet"), action row: Play, Favorite, Share, Mark Complete. |
| 7 | **Programs** *(tab)* | Cards for multi-session programs. Each shows progress ring (e.g., "Session 4 of 12"). |
| 8 | **Program Detail** | Hero header, session list with completion checkmarks, "Reset Program" link, "Before/After Photos" tile, trainer bio strip. |
| 9 | **Active Workout** | Set tracker UI. Current exercise name, reps × tension, "+ Log Set" button, real-time **Gorilla Bow Energy** meter at top (accent-colored), big timer, "Finish Workout" CTA. Show a small "Apple Watch synced" indicator chip. |
| 10 | **Workout Complete** | Confetti-feel celebration. Stats: total reps, total tension, Gorilla Bow Energy earned, PR badges if any. "Share to Feed" primary CTA. |
| 11 | **Community Feed** *(tab)* | Post cards: avatar, name, workout summary block (exercise / sets / Bow Energy), like + comment + share. A "Compose" FAB. One post is a *routine share* — visually distinct, with a "Try this routine" button. |
| 12 | **Leaderboard** | Weekly board, podium for top 3, list below, user's current rank highlighted. Tabs: Global / Friends / Program. Subtle "Opt out" link in header. |
| 13 | **Connected Dashboard** | Live device telemetry: Bow tension graph, today's sets, week's Bow Energy, recent sessions list, device status (Bow + Bells both connected). |
| 14 | **Profile** *(tab)* | Avatar, tier badge, streak, lifetime stats, sections: Subscription, Payment history, Notifications, Privacy (leaderboard opt-out toggle), Sign out. |

**Navigation map** (must wire all of these):

- Splash → Sign Up → Onboarding
- Onboarding → Choose Tier → Home
- Bottom-nav: Home ↔ On Demand ↔ Programs ↔ Community ↔ Profile
- Home: "Resume" card → Video Player; "Live class" banner → (just highlight the banner)
- On Demand: tap any video card → Video Player
- Video Player: "Play" → Active Workout; "Back" → On Demand
- Programs: tap a program → Program Detail; "Start next session" → Active Workout
- Active Workout: "Finish Workout" → Workout Complete
- Workout Complete: "Share to Feed" → Community Feed (with the new post visible at the top)
- Community Feed: tap routine-share post → a simple modal or screen that shows "Routine: Push Day v2" and a "Start" button → Active Workout
- Profile: tap "Leaderboard rank" → Leaderboard
- Home: tap a "Connected Device" tile (or floating accent badge) → Connected Dashboard
- Tier card on Home (free user upsell) → Choose Tier

---

### 4. Walkthrough Mode (bonus polish)

In addition to free clicking, add a **"Take the tour"** button near the interactive phone. When clicked, it auto-advances through a curated 12-step path with a typewriter-style annotation updating beside the phone. User can pause, skip, or click into the phone at any time to take over.

Curated path: Splash → Onboarding → Choose Tier → Home → On Demand → Video Player → Active Workout → Workout Complete → Community Feed → routine deep-link → Leaderboard → Connected Dashboard.

---

### 5. Technical requirements

- **Single React component**, rendered in an artifact. Tailwind CSS for styling. **No external network calls** other than fonts/images you embed via data URLs or use from `images.unsplash.com` placeholder-safe sources.
- Use `lucide-react` icons (Search, Filter, Play, Heart, MessageCircle, Share2, Trophy, Flame, Lock, ChevronLeft, Home, Dumbbell, Calendar, Users, User, Settings, Check, Plus, Pause).
- **Mobile-frame look**: device chrome with rounded corners (`rounded-[3rem]`), bezel, status bar mock (time, signal, battery), home indicator bar. Use a subtle inner shadow.
- All screens must render inside the same fixed-size frame — no scrolling the whole page when navigating; only the in-phone content area scrolls if needed.
- Responsive: on viewport widths < 768px, hide the side annotation panel and stack the journey grid as a vertical list.
- Keep total bundle reasonable — avoid heavy charting libs; the Bow tension graph can be hand-drawn SVG.
- **Polish**: subtle hover states, button press feedback, smooth transitions. This should look like a finished product, not a wireframe.

---

### 6. Content & tone

Use real-feeling content, not Lorem Ipsum. Sample copy bank to draw from (mix and match, write more in this voice):

- "WELCOME BACK, JASON. LET'S TRAIN."
- "PICK UP WHERE YOU LEFT OFF"
- "RECOMMENDED FOR YOU — BUILT FROM YOUR PROFILE"
- "FULL BODY HIIT • 28 MIN • COACH MARA"
- "GORILLA BOW ENERGY: 1,420 ⚡"
- "WEEK STREAK: 4 🔥"
- "UPGRADE TO UNLOCK PROGRAMS, LIVE, & RECIPES"
- "Try this routine — shared by @benchpressbeth"
- "You finished Push Day v2. Share the W."
- "Leaderboard refreshes every Sunday at 9 PM PT."

Sample trainer names: Coach Mara, Coach Devon, Coach Priya, Coach Wes. Sample workout names: Push Day v2, Bow Burner, Bells & Whistles, 20-Min Tension Tabata, Mobility Reset.

---

### 7. Spec context (so you understand the *why* behind each screen)

This is condensed from the platform spec. Treat it as background, not as a list of things to render verbatim.

**Tiers** — Free *Get Started* ($0), *Membership* ($6.99 — on-demand only), *Gorilla Bow Membership* ($14.99 — adds Live, Programs, Recipes, 10% hardware discount), *Connected Bow Membership* ($19.99 — adds connected-device tracking and leaderboard).

**Profile-driven defaults** — onboarding captures goals / experience / equipment / tier; these become the default filters everywhere (Home recommendations, On Demand chips).

**Locked content is visible, not hidden** — show lock badges and upgrade CTAs in-line. Conversion lever.

**Search & filters everywhere** — competitor (Solin) ships without search or filters. Gorilla must lead with them. Bold menu headers, visible filter chips.

**Social loop is the growth engine** — modeled on Hevy/Strava: workout feed with likes/comments, **deep-link routine sharing** (a veteran shares "Push Day v2" → recipient lands on a routine screen with "Start" CTA), invite friends, before/after photos.

**Programs > standalone videos** — multi-session programs with progress tracking, mark-complete (auto or manual), reset, PDF attachments for instruction sheets.

**Connected hardware** — Smart Bow + Bells track exercises, reps, tension, **Gorilla Bow Energy** (proprietary effort metric). Apple Watch / Wear OS for wrist-logging. Weekly leaderboard with opt-out.

**Live classes** — scheduled streams, RSVPs, reminders (T-24h, T-1h, T-5m).

**Recipes & nutrition** — recipe library, nutrition knowledge base, working meal planner.

**Community** — feed, groups, reviews, "Gorilla Gang Studio" (user-submitted workouts with admin approval).

**Naming corrections from competitor audit** — call on-demand content "On Demand" (not "Your Memberships"). Use bold menu headers.

---

### 8. What "done" looks like

A single artifact I can open and:
- Land on a hero that feels like a real Gorilla Fitness product page.
- Click "Start the walkthrough" or hit "Take the tour".
- Click through all 14 screens via bottom nav and in-screen buttons.
- Read crisp annotations explaining what each screen demonstrates.
- Scroll down to see the full journey laid out in a phone-frame grid.
- Walk away understanding the *whole* membership concept — content, community, connected hardware, monetization — in 3 minutes.

Make it beautiful. Make it feel like Gorilla.

## PROMPT END

---

## How to use this prompt

1. Open Claude Design (claude.ai/design or an artifact-capable Claude surface).
2. Copy everything between **PROMPT START** and **PROMPT END**.
3. Paste as a single message.
4. When the artifact renders, click "Take the tour" first, then explore freely via the bottom nav.
5. Iterate by asking for tweaks: *"Make the accent color electric green instead"*, *"Add a sixth tab for Recipes"*, *"Add a paywall screen between Workout Complete and Share to Feed for free users"*, etc.

## Tips for follow-up iterations

- If the first pass feels generic, ask: *"Push harder on the Gorilla Bow brand — heavier uppercase headlines, more aggressive accent usage, darker base."*
- If screens feel cramped, ask for **one screen per artifact iteration** rather than all 14 at once.
- If you want the logo exactly right, upload the Gorilla Bow logo as an image attachment in a follow-up message and ask Claude Design to use it as-is in the wordmark.
- To get a static export, ask: *"Export each of the 14 screens as a standalone phone-frame image-style block in a print-friendly layout."*
