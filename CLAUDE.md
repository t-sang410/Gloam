# CLAUDE.md — Gloam

Project context for AI coding agents. Read this before writing code.

## What this is
**Gloam** — a cozy iOS screen-time app. The user blocks distracting apps for a focus session; **completing** a session earns coins. Coins open blind boxes of collectible glowing creatures called **Gloams** (rarity-tiered) and unlock backgrounds. Audience: 18–30. Tone: cozy, calm, non-punishing.

## Stack & architecture
- **Native iOS, SwiftUI, iOS 16+.** No backend (local-first — see critical rules).
- **Persistence:** SwiftData in an **App Group** shared container.
- **Character rendering:** real-time **3D** — **SceneKit** (iOS 16+ compatible) or **RealityKit / `RealityView`** (iOS 18+; bump the min target if you go RealityView-in-window). Models are authored via **Meshy** (AI image→3D) + **Blender** cleanup, exported **GLB→USDZ**. The active companion is **spinnable** (drag-to-rotate). Spark→Glow→Radiant evolution = material **emission** intensity + scale; eyes / blink / "savor" beat = **blendshapes** + a light armature idle. Optional pre-rendered **turntable** PNG sequence as a low-end fallback / 2D-screen asset. (Rive/2D retained only for UI flourishes, if at all.)
- **Three targets** (to be created as the app grows):
  1. `Gloam` — main app (all UI + economy logic)
  2. DeviceActivityMonitor extension — applies/removes the shield, records session completion to the shared store
  3. ShieldConfiguration extension — custom shield screen UI
- **Frameworks:** FamilyControls, ManagedSettings, DeviceActivity, **SceneKit / RealityKit, Model I/O** (3D companion), StoreKit 2 (later).

## ⚠️ Critical rules (non-obvious — do not violate)
1. **Screen Time APIs do NOT work in the iOS Simulator.** Blocking, shields, and DeviceActivity callbacks only run on a **real device**. Don't conclude a feature works from a Simulator run.
2. **Reward on session COMPLETION, not per individual block.** iOS exposes no per-block event, and rewarding raw blocks is farmable. Coins are awarded when a focus session finishes (or a daily goal is hit). Detect early termination = forfeit.
3. **Screen Time usage data must NEVER leave the device.** Apple blocks the host app from reading it and rejects apps that send it to a backend. Keep everything local. No analytics/backend touches usage data.
4. **Keep coin-award logic in the main app**, not the extension. Extensions have tight memory/time limits — the DeviceActivityMonitor extension just records "completed" to the shared store; the app reconciles and awards on next launch.
5. Requires the **Family Controls Distribution entitlement** (configured in Xcode → Signing & Capabilities; requested from Apple separately).

## Core loop
pick apps + duration → start session → apps shielded → session completes → award coins (+ streak + daily bonus, daily cap) → open blind box (weighted random) → 3D reveal → add Gloam to collection → set active companion (spinnable; evolves with streak) → coins/IAP unlock backgrounds.

## Data model (SwiftData entities)
`Wallet` (coinBalance, streak) · `FocusSession` (start, plannedDuration, status, coinsAwarded) · `BlockProfile` (FamilyActivitySelection, duration) · `Collectible` (static catalog: id, name, rarity, modelAsset [USDZ]) · `OwnedCollectible` (count) · `Theme` · `AppState` (activeCompanionId, appliedThemeId).

## Project layout
- `Gloam/` — the Xcode project (app source in `Gloam/Gloam/`)
- `docs/superpowers/specs/2026-06-08-screen-time-blindbox-design.md` — **the design spec (source of truth)**
- `00-MASTER-ROADMAP.md` — full plan, phases in order
- `focus-spirits-character-bible.md` · `art-brief-hero-gloam-steep.md` · `figures-to-app-roadmap.md` · `blind-box-figure-strategy.md` — character/art detail
- `3d-art-pipeline-guide.md` — **step-by-step Midjourney → Meshy → Blender → USDZ guide** (beginner; how to model each Gloam consistently) · `artist-commission-brief.md` — Plan A (DIY) / Plan B (hire a 3D artist)
- `midjourney-meshy-input-prompts.md` — clean **model-sheet prompts** for Meshy (+ turnaround prompt) · `ai-image-prompts-series-1.md` — dark-room **beauty** prompts (concept/marketing; NOT for Meshy)
- `app-name-shortlist.md` — naming (app = Gloam, creatures = Gloams)

## Build & test (run from repo root)
```bash
# Build for simulator (compile check / non-Screen-Time UI only)
xcodebuild -project Gloam/Gloam.xcodeproj -scheme Gloam \
  -destination 'platform=iOS Simulator,name=iPhone 16' build

# Run tests
xcodebuild -project Gloam/Gloam.xcodeproj -scheme Gloam \
  -destination 'platform=iOS Simulator,name=iPhone 16' test
```
Screen Time / blocking features must be verified on a **real device**, not the Simulator.

## Conventions
- SwiftUI-first; match the existing file's style, naming, and structure.
- Small, focused files with one clear responsibility.
- Don't add a backend, networking for usage data, or third-party deps without a clear reason.
- Bundle ID base: `com.gloamapp` (reverse-DNS of the gloamapp.com domain — matches the Xcode project).

## Status
Phase 0 complete (Xcode + repo + GitHub done). Next: **Phase 2** — a real-device prototype proving authorize → shield an app → timed session → completion callback fires. Build the smallest thing that proves the reward trigger before building UI.
