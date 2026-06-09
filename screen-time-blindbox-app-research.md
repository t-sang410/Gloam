# Screen-Time Blind-Box App — Research & Build Plan

_Last updated: 2026-06-08_

## The concept (as stated)
An iOS screen-time app where successfully blocking apps earns digital currency, spent on **blind boxes** (random collectibles) and **app backgrounds/themes**.

---

## 1. The single most important finding (reshapes the mechanic)

**You cannot reliably mint currency "every time the user blocks an app."** iOS does not give developers a real-time, per-block event you can hook. What Apple's Screen Time APIs actually expose:

- **ManagedSettings** — you set a *shield* (block) on selected apps. It's a *state* the system enforces; you don't get pinged each time it stops a launch.
- **DeviceActivityMonitor** (an app extension) — gives callbacks at **schedule boundaries** (`intervalDidStart` / `intervalDidEnd`) and at **usage thresholds** (`eventDidReachThreshold`, requires the user to pre-select apps).
- **ShieldAction** — you *can* detect when a user taps the shield screen, but rewarding that would reward the *urge* and is trivially farmable.

**The version that works (and is the proven, ungameable pattern):**
Reward **completing a blocking/focus session** (duration-based) or **hitting a daily goal** (e.g., "stayed under 20 min of social media today"). This is detectable, aligns the incentive with the real behavior change, and is exactly how Forest (coins→trees) and Focus Town (coins→character) already operate successfully.

> Reframe: not "earn currency each time you block" → "earn currency each time you **complete a block session / hit a goal**."

---

## 2. Technical reality (iOS)

- **Native only.** The Screen Time stack (FamilyControls, ManagedSettings, DeviceActivity) is iOS-native (Swift/SwiftUI). No-code tools can't do it. A React Native wrapper exists ([kingstinct/react-native-device-activity](https://github.com/kingstinct/react-native-device-activity)) if you prefer JS, but native SwiftUI is the cleanest path.
- **Special entitlement required.** You must request the **Family Controls (Distribution) entitlement** from Apple — submitted by the *Account Holder*, separately for the app and each extension. Reported approval times range from ~4 days to ~4 weeks. **Request this on day one.**
- **For an adult self-control app** you use *individual* enrollment — the user authorizes managing their *own* device. No supervised/MDM/family setup needed.
- **Known friction:** users can revoke Screen Time permission with a single toggle in Settings; App Review has rejected Screen Time apps under guideline 2.5.1 ("public APIs in an unapproved manner") — so the blocking feature must be framed as genuine digital-wellbeing, not a gimmick wrapper.

---

## 3. Competitive landscape

| App | Blocking | Gamification | Monetization |
|---|---|---|---|
| **Opal** | Yes | Gems, streaks | Subscription (~$100/yr) |
| **Jomo** | Yes (templates) | Light | Subscription |
| **Forest** | Soft (don't-leave-app) | Coins → grow trees, plant real trees | $3.99 one-time + IAP |
| **Focus Town** | Soft | Coins → customize character/town | IAP/sub |
| **one sec / ScreenZen / Roots** | Yes (friction) | Minimal | Sub / freemium |

**White space:** No major player uses a **blind-box / gacha collectible** reward loop. Coins→trees and coins→character exist; **coins→random collectibles + themes does not.** That's your differentiation.

---

## 4. Why blind boxes fit (and the risk)

- **Variable-ratio reward** (random rarity) is the strongest known driver of repeat engagement — anticipation → unboxing dopamine → "chase effect" for rare/secret items. This maps perfectly onto building a daily habit. (See Pop Mart / Labubu 2025 craze.)
- **The risk:** blind boxes = loot-box/gacha mechanics, which regulators scrutinize, especially for minors.

**Apple's rules (guideline 3.1.1):** any randomized item obtainable for **purchase** (incl. with currency that was *bought* with real money) **must disclose odds** before purchase.

**Your safe path:**
1. **Launch with blind boxes purchasable only with EARNED currency** (no real-money path to randomness). This sidesteps the gambling framing almost entirely.
2. **Sell backgrounds/themes directly for real money** (non-random — always safe).
3. If you later sell currency/boxes for cash, **publish odds tables** and consider an age gate. Keep the app rated for an appropriate age and avoid marketing to under-13s.

---

## 5. Monetization model (recommended)

- **Free** to download, block apps, earn currency, open earned blind boxes.
- **Direct IAP:** premium background/theme packs (non-random), exclusive collectible series (direct purchase, not random).
- **Subscription (Pro):** advanced blocking (strict mode, multiple schedules, detailed stats, cloud backup of collection) — this is where Opal/Jomo make money ($30–100/yr).
- **Avoid at launch:** selling currency or random boxes for cash (gacha exposure).

---

## 6. Step-by-step plan

### Phase 0 — Decide & validate (week 1)
- Lock target user (recommend: **adults/students 18–30** to dodge minor-gacha regulation).
- Pick the collectible theme (pets/creatures, pixel art, plant world, etc.).
- Validate demand cheaply: landing page + waitlist, post the concept in r/digitalminimalism, r/productivity, TikTok. Aim for signal before building.

### Phase 1 — Technical de-risking (weeks 1–3, START NOW)
- Enroll in Apple Developer Program ($99/yr).
- **Request the Family Controls Distribution entitlement immediately** (it's the long pole).
- Build a throwaway prototype: authorize FamilyControls → shield a chosen app via ManagedSettings → run a timed session via DeviceActivity → fire a "session complete" callback. **Prove the reward trigger works before building anything else.**

### Phase 2 — Design the economy (week 3)
- Currency earn rates (e.g., X coins per completed 30-min session, daily-goal bonus, streak multiplier).
- Blind-box cost + **rarity tiers** (Common/Rare/Epic/Secret) and drop odds.
- Anti-inflation: cap daily earnings, escalating box costs, or limited-time series.
- Collection UI (gallery, "chase" for missing items).

### Phase 3 — MVP build (weeks 4–10)
Core loop only:
1. Onboarding + Screen Time authorization
2. Create/start a block session (pick apps, set duration)
3. Session completion → award currency
4. Open blind box → reveal collectible (with the dopamine animation)
5. Collection gallery + apply a background/theme
Skip social, leaderboards, multiple currencies for v1 (YAGNI).

### Phase 4 — Beta (weeks 10–14)
- TestFlight with 20–100 users. Measure D1/D7 retention and sessions completed/user.
- Tune earn rates and odds against real behavior.

### Phase 5 — Launch & monetize (week 14+)
- App Store submission (frame as digital wellbeing; have odds/age policy ready).
- Add IAP theme packs + Pro subscription.
- Growth: TikTok "unboxing" clips of rare collectibles is your natural viral hook.

---

## 7. Key risks & mitigations
- **Entitlement delay/denial** → request early; have a genuine wellbeing use-case write-up ready.
- **App Review 2.5.1 rejection** → real blocking utility, not a casino skin.
- **Gacha/minor regulation** → earned-currency-only boxes at launch; odds disclosure + age gate before any cash randomness.
- **Users revoke permission / game the system** → reward completion not attempts; detect early session termination; honesty-based like Forest.
- **Economy inflation** → daily caps, escalating costs, rotating limited series.

---

## Sources
- [Apple — Screen Time Technology Frameworks](https://developer.apple.com/documentation/screentimeapidocumentation)
- [Apple — Requesting the Family Controls entitlement](https://developer.apple.com/documentation/familycontrols/requesting-the-family-controls-entitlement)
- [A Developer's Guide to Apple's Screen Time APIs (Medium)](https://medium.com/@juliusbrussee/a-developers-guide-to-apple-s-screen-time-apis-familycontrols-managedsettings-deviceactivity-e660147367d7)
- [State of the Screen Time API 2024 (riedel.wtf)](https://riedel.wtf/state-of-the-screen-time-api-2024/)
- [react-native-device-activity (GitHub)](https://github.com/kingstinct/react-native-device-activity)
- [Apple Now Requires Disclosure of Loot Box Odds (Fenwick)](https://www.fenwick.com/insights/publications/apple-now-requires-disclosure-of-loot-box-odds)
- [How Forest uses gamification to retain users (Medium)](https://medium.com/design-bootcamp/how-a-top-rated-productivity-app-forest-uses-gamification-to-retain-users-9345f6867a2d)
- [The psychology behind blind boxes (Mental Floss)](https://www.mentalfloss.com/fun/toys/psychology-behind-labubu-blind-box-craze)
- [China blind box craze fuels Pop Mart's Labubu success (CNBC)](https://www.cnbc.com/2025/08/25/china-blind-box-craze-pop-mart-labubu-success.html)
