# Mobile

iOS, Android, and wearable plans.

**Driving spec:** [../specs.md](../specs.md) — see §9.4. Default recommendation: native iOS (Swift/SwiftUI) + native Android (Kotlin/Compose). Hybrid pitches must be justified against video, BLE, wearable, ASO, and performance trade-offs.

## Deliverables

- `platform-decision.md` — native vs. hybrid; rationale; trade-off analysis.
- `ios/`
  - `architecture.md` — module layout, navigation, state management.
  - `offline-strategy.md` — content download model, cache eviction, tier mapping.
  - `signing-and-submission.md` — provisioning, TestFlight, App Store submission checklist.
- `android/`
  - `architecture.md`
  - `offline-strategy.md`
  - `signing-and-submission.md` — Play Store submission checklist.
- `wearables/`
  - `apple-watch.md` — minimal-tap set entry; complications; sync model.
  - `wear-os.md` — parity plan with Apple Watch.
  - **Phase placement decision required** — Phase 1 or Phase 3? See specs §12 open questions.
- `deep-links.md` — Universal Links / App Links for routine sharing + attributed install flow (specs §5.5).
- `push.md` — APNs / FCM integration, preference UI, segmentation.
- `biometric-auth.md` — Face ID / Touch ID / Android biometric.
- `aso.md` — listing optimization, screenshots, keyword strategy (ties to growth — see `../growth/`).
