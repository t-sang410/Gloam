# Design Spec — "Gloam" (Screen-Time Blind-Box App)

_App name: **Gloam** · collectible creatures: **Gloams**_

_Date: 2026-06-08 · Status: Draft for review_

## 1. Product summary
An iOS digital-wellbeing app. The user blocks distracting apps for a set focus session; **completing** a session earns coins. Coins buy **blind boxes** that drop random collectible **creatures** (rarity-tiered) and unlock **home-screen-style backgrounds/themes** inside the app. The collection's "chase" loop drives the habit of blocking.

- **Target user:** adults & students, 18–30.
- **Platform:** native iOS (SwiftUI), iOS 16+ (Screen Time APIs require 16+; target iOS 17/18 for SwiftData).
- **Build method:** solo founder directing agentic AI coding tools.
- **Monetization (post-MVP):** direct-purchase theme packs (non-random) + a Pro subscription. Blind boxes are **earned-currency only** at launch (no real-money randomness → avoids gacha regulation).

## 2. Core mechanic (the critical design decision)
iOS exposes **no per-block event**. Rewards trigger on **session completion**, not individual blocks.

**The loop:**
1. User picks apps to block + a duration → starts a **Focus Session**.
2. Selected apps are shielded (ManagedSettings) for the duration.
3. If the session reaches its end **without the user ending it early** → it's "completed."
4. Completion awards coins (+ streak bonus + daily-goal bonus).
5. Coins → buy a blind box → reveal a random creature → added to Collection.
6. Coins/IAP → unlock backgrounds/themes.

Ending a session early **forfeits** the reward (honesty-based "strict mode," like Forest). The user controls their own device, so blocking is willpower-assist + friction, not a hard prison.

## 3. Technical architecture

### Targets (an Xcode project with 3 targets)
1. **Main app** (SwiftUI) — all UI, economy logic, collection, store.
2. **DeviceActivityMonitor extension** — receives `intervalDidStart`/`intervalDidEnd` callbacks; applies/removes the shield; records session completion to the shared store.
3. **ShieldConfiguration extension** — custom shield screen UI shown when a blocked app is opened ("Focus session active — come back and earn your reward").

All three share data via an **App Group** (shared container) so the extension and app read/write the same state.

### Frameworks
- **FamilyControls** — authorization + `FamilyActivityPicker` for choosing apps to block (apps are opaque tokens; you never see which apps).
- **ManagedSettings** — `ManagedSettingsStore.shield` to block.
- **DeviceActivity** — `DeviceActivitySchedule` for the session window + monitor callbacks.
- **StoreKit 2** — IAP (post-MVP).
- **SwiftData** (or Core Data) — local persistence in the shared container.

### Persistence (local-first; NO backend for MVP)
Everything lives on-device in SwiftData within the App Group container. This is cheaper, faster, more private, and avoids server-side IAP validation for v1. Add a backend later only for cross-device sync, leaderboards, or selling currency.

## 4. Data model
- **Wallet** — `coinBalance: Int`, `lastDailyBonusDate: Date?`, `currentStreak: Int`.
- **FocusSession** — `id`, `startDate`, `plannedDurationMinutes`, `endDate?`, `status (running/completed/forfeited)`, `coinsAwarded`.
- **BlockProfile** — `name`, `FamilyActivitySelection` (the chosen apps), `defaultDurationMinutes`.
- **Collectible** (static catalog, shipped with the app) — `id`, `seriesId`, `name`, `rarity (common/rare/epic/secret)`, `artAssetName`.
- **OwnedCollectible** — `collectibleId`, `count`, `firstObtainedDate`.
- **Theme** — `id`, `name`, `assetName`, `unlock (earned/iap)`, `price`.
- **AppState** — `appliedThemeId`.

## 5. Economy design (starting numbers — tune in beta)
- **Single currency** ("coins") for v1. YAGNI on multiple currencies.
- **Earn:** 10 coins per completed 25-min session. Streak multiplier +50% after 3 consecutive days. Daily-goal bonus: +25 coins for first completed session of the day.
- **Daily cap:** 200 coins/day (anti-inflation).
- **Blind box cost:** 100 coins (≈ 3–4 sessions per box at launch).
- **Rarity odds (must be defined, and disclosed if ever real-money):**
  - Common 60% · Rare 27% · Epic 10% · Secret 3%.
- **Launch series:** ~12 creatures (e.g., 6 common, 3 rare, 2 epic, 1 secret).
- **Duplicates:** convert to "shards" or a small coin refund (e.g., 20 coins) so pulls never feel wasted.
- **Randomness:** client-side weighted random is fine (earned-currency only, no money at stake).

## 6. Screens
1. **Onboarding** → request FamilyControls authorization (with a clear "why").
2. **Home** — coin balance, streak, "Start Focus Session" CTA, active-session timer if running.
3. **Session setup** — `FamilyActivityPicker` to pick apps, duration selector.
4. **Active session** — countdown ring, "End early (forfeits reward)" button.
5. **Session complete** — reward animation, coins earned, streak update.
6. **Shop** — buy blind box (coins), buy theme packs (coins or IAP).
7. **Blind-box opening** — the dopamine reveal: shake/anticipation → rarity flash → creature reveal.
8. **Collection** — grid of owned creatures + silhouettes of un-owned ones (drives the chase).
9. **Themes** — preview + apply backgrounds.
10. **Settings** — re-auth, restore purchases, privacy, odds disclosure.

## 7. Critical iOS gotchas (agentic AI tools won't know these)
- **Screen Time APIs DO NOT WORK in the Simulator.** You must test on a **real device** signed into an Apple ID.
- **Family Controls Distribution entitlement** must be requested from Apple (by the Account Holder) before App Store release — **request it on day one**; approval takes ~4 days to ~4 weeks. Each extension may need its own approval.
- App Review has rejected Screen Time apps under guideline 2.5.1 — the blocking must be a genuine wellbeing feature, not a thin wrapper around a game.
- Extensions have tight memory/time limits — keep coin-award logic in the main app; the extension just records "completed" to the shared store, and the app reconciles on next launch.
- Users can revoke Screen Time permission in iOS Settings — handle the unauthorized state gracefully.

## 8. Monetization (post-MVP)
- **Free:** download, block, earn, open earned blind boxes.
- **IAP:** direct (non-random) theme/background packs; direct-purchase exclusive creature sets.
- **Pro subscription ($30–100/yr range):** strict mode, multiple/scheduled profiles, detailed stats, collection cloud backup.
- **Do NOT** sell coins or random boxes for cash at launch (gacha exposure). If added later: publish odds + age gate.

## 9. Build order (maps to phases)
1. **De-risk:** Apple Dev enrollment + request entitlement + throwaway prototype proving authorize → shield → schedule → completion callback on a real device.
2. **Foundation:** Xcode project, 3 targets, App Group, SwiftData models.
3. **Blocking core:** session setup, start/stop, shield, completion detection, coin award.
4. **Reward core:** wallet, blind-box open + reveal, collection gallery.
5. **Cosmetics:** themes/backgrounds + apply.
6. **Polish + beta:** onboarding, animations, TestFlight, tune economy.
7. **Monetize + launch:** StoreKit IAP, subscription, App Store submission.

## 10. Explicitly out of scope for v1 (YAGNI)
Social/friends, leaderboards, multiple currencies, backend/sync, Android, trading collectibles, real-money box purchases.

## 11. Open questions for later
- App name + creature IP/art direction (commission vs AI-generated art — check App Store IP rules).
- Exact art production pipeline for the creature series.
- Whether "strict mode" should add friction to revoking (within Apple's allowed actions).

---
_Note: working directory is not a git repository, so this spec was not committed. Initialize git if you want version history._
