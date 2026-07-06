# 00 · MASTER ROADMAP — Everything, In Order, Starting Now

_Date: 2026-06-08 · Solo founder + AI tools · Target: ship a validated iOS app. This is the entry-point doc; it links to all the others._

## How to read this
- Work flows **top to bottom**, but four **tracks run in parallel**: 🛠 Build · 🎨 Art · ⚖️ Legal/Biz · 📣 Growth.
- Each phase ends with a **GATE** — a yes/no you must clear before pouring more time/money in.
- Time estimates assume part-time solo work with AI assistance. Rough total to launch: **~4–5 months** — and it maps neatly onto your move (see below).
- Linked detail docs: [app spec](docs/superpowers/specs/2026-06-08-screen-time-blindbox-design.md) · [figure strategy](blind-box-figure-strategy.md) · [character bible](focus-spirits-character-bible.md) · [hero art brief](art-brief-hero-gloam-steep.md) · [figures→app roadmap](figures-to-app-roadmap.md).

---

## ⭐ Your situation: Hong Kong now → UBC (Vancouver) in September 2026
You're an HK permanent resident, building this summer in HK, then moving to UBC in September. This is actually a **great** schedule if you sequence it right.

**The golden window is THIS SUMMER in HK (June–Aug).** You're full-time-free with **zero Canadian work restrictions** (you're not on the study permit yet). Once you're an international student at UBC, during the school term you're limited to **~24h/week** of work on your own business — but you can go **full-time again on scheduled breaks (winter/summer)**. So:

| When | Where / status | Do these phases |
|---|---|---|
| **Jun–Aug 2026** | HK, full-time, no permit limits | **Phases 0–5** — long-lead setup, validate demand, tech prototype, hero Gloam + 3D template, build the MVP loop, and **VALIDATE the loop.** Get to a proven core here. |
| **Sept 2026** | Relocating to Vancouver | Buffer month — settle in, light work only, plug into UBC. |
| **Fall term (Sept–Dec)** | UBC, ≤24h/week on business | **Phases 6–8** — mass-produce the 12 Gloams, build monetization + compliance, store listing + TestFlight beta (recruit testers on campus — they ARE your 18–30 demographic). |
| **Winter break (late Dec–Jan)** | Full-time allowed | **Phase 9 — launch push** + kick off Phase 10 growth. |
| **2027 terms / breaks** | UBC | Iterate during terms; do big pushes (new series, growth) on breaks. |

**Two things to sort because of the move (don't skip):**
1. **Keep the business "based" in Hong Kong, at least at first.** Set up your **Apple Developer account, payout bank account, and any company under HK** — where you have residency, banking, and no study-permit entanglement. This keeps your app revenue cleanly separate from your Canadian student status. **But:** once you're physically studying in Canada you may become a **Canadian tax resident** (Canada taxes worldwide income) — talk to a **cross-border tax advisor** before you earn meaningful revenue.
2. **Verify the work rules.** The self-employment / 24h-per-week / business-ownership rules for study permits have nuance and change — confirm your specific situation with **UBC International Student Advising** and IRCC (or an immigration lawyer) early in the fall. Non-compliance can affect your status.

**Leverage UBC once you arrive (free fuel):** join **entrepreneurship@UBC (e@UBC)** and the **Venture Mentoring Service** for mentorship + seed funding, and **HATCH Venture Builder** later for acceleration. Use the campus for **beta recruitment** and possibly a **co-founder / 3D or 2D artist** from UBC's design talent.

---

## PHASE 0 — Foundations (Week 1) · do the long-lead-time things FIRST
The whole point of Phase 0 is to start the clocks that you can't speed up later.

**⚖️ Legal/Biz** (set up under Hong Kong while you're here — see situation section)
- [x] Enroll in **Apple Developer Program** ($99/yr) using your **HK Apple ID** — needed for everything. Set up your **HK bank account as the payout account** now, while you have easy access to HK banking. 
- [ ] 🔑 **Request the Family Controls (Distribution) entitlement TODAY.** Submitted by the Account Holder. Approval takes ~4 days–4 weeks; it gates your launch. (Write a clear digital-wellbeing justification.)
- [x] **Name chosen: app = "Gloam"**, creatures = "Gloams" (backup: **Wickle**). See [name shortlist](app-name-shortlist.md).
- [x] Secure the name: register **gloam.app / getgloam.com** (gloam.com likely taken); file **US trademark in software class (Nice 9/42)** — open there (existing "GLOAM" mark is vape-only); confirm no exact iOS app named Gloam before launch.
- [x] Business entity: a **sole proprietorship under HK** is fine to start (or stay personal until revenue). Consider an **HK company** later if revenue grows. Keep it HK-based to avoid tangling app income with your Canadian study-permit status.
- [x] Buy the **domain** for your landing page.
- [x] 📌 **Flag for the fall:** before earning meaningful revenue in Canada, consult a **cross-border (HK↔Canada) tax advisor** and **UBC International Student Advising** re: tax residency + study-permit work rules.

**🛠 Build**
- [X] Install Xcode; create the **Git repo** (`git init` — your working dir isn't versioned yet).
- [ ] Set up your AI coding tool (Claude Code / Cursor) pointed at the repo + the spec.

**GATE 0:** Entitlement request submitted, dev account active, names chosen. ✅ → continue (you don't wait for entitlement approval to keep going).

---

## PHASE 1 — Validate demand (Weeks 1–3, parallel with everything) · cheapest possible proof
Don't build for months on an unproven idea.

**📣 Growth**
- [ ] Build a one-page **landing page** (concept + "cozy creatures you earn by focusing") with an email/waitlist signup.
- [ ] Post the concept (mockup of a Gloam + the hook) on **TikTok, Reddit (r/productivity, r/digitalminimalism), X**. Watch for save/share/comment signal.
- [ ] DM/interview **10–15 target users (18–30)**: do they currently pay for screen-time apps? Would the collectible hook make them stick?

**GATE 1 (go/no-go):** meaningful signal — e.g., a few hundred waitlist signups OR one post with strong organic traction OR clear "I'd use this" from interviews. Weak signal → pivot the hook before building.

---

## PHASE 2 — Technical de-risk (Weeks 2–4) · prove the hard part works
**🛠 Build**
- [ ] Throwaway prototype on a **REAL device** (Screen Time APIs don't run in Simulator): request `FamilyControls` auth → pick an app with `FamilyActivityPicker` → shield it with `ManagedSettings` → run a timed `DeviceActivity` session → receive the **completion callback** → print "reward earned."
- [ ] Confirm you can detect **early termination** (forfeit) vs **completion** (reward).
- [ ] Note: keep all usage data **on-device** — Apple forbids sending it to a backend (compliance + rejection risk).

**GATE 2:** the block → complete-session → reward signal works on a physical iPhone. This is the riskiest technical assumption; if it can't be made to feel good, rethink the core loop now.

---

## PHASE 3 — Hero character + visual system (Weeks 3–5, 🎨 parallel) 
Follow [figures→app roadmap](figures-to-app-roadmap.md) Stages 0–3.
- [ ] ~~Generate → pick~~ (done 2026-06-09 — style locked in [gloam-style-reference.md](gloam-style-reference.md)) → **produce Steep as a 3D model** per [artist-commission-brief.md](artist-commission-brief.md): **Plan A — DIY Meshy (image→3D) + Blender** cleanup/rig/emission (timeboxed), **Plan B — commission a 3D character artist** (~$200–800) if DIY stalls. Output: a rigged **USDZ** with open-eyed default + savor/blink blendshapes + emission-driven evolution.
- [ ] Build the **3D template** in RealityKit/SceneKit: load the USDZ, **drag-to-spin**, idle incl. **ambient blink + a shared "savor" beat** (blendshapes), **emission-driven** Spark/Glow/Radiant, reusable reveal. (Real-time primary; pre-rendered turntable as fallback.)
- [ ] ⚖️ Once the hero design is locked, **file a trademark** for the app + species name.

**GATE 3:** one Gloam, fully animated, that you're proud of, plus a style guide that makes the other 12 a copy-paste job.

---

## PHASE 4 — Build the MVP core loop (Weeks 4–10) · 🛠 the big one
Build the [app spec](docs/superpowers/specs/2026-06-08-screen-time-blindbox-design.md), local-first (no backend):
- [ ] Xcode project: **3 targets** (main app, DeviceActivityMonitor ext, ShieldConfiguration ext) + **App Group** shared container.
- [ ] **SwiftData** models: Wallet, FocusSession, BlockProfile, Collectible catalog, OwnedCollectible, Theme, AppState.
- [ ] **Onboarding** + Screen Time authorization (clear "why").
- [ ] **Session flow**: pick apps → set duration → start → shield → completion detection → **award coins** (+ streak + daily bonus, with daily cap).
- [ ] **Custom shield screen** (ShieldConfiguration) — "Focus active, come back to earn your reward."
- [ ] **Blind-box**: weighted random draw → 3D reveal → add to collection → duplicate→shards.
- [ ] **Active companion** on Home: render the Gloam's 3D model (spinnable), drive evolution from current streak (emission + scale).
- [ ] **Collection gallery**: owned + silhouettes of un-owned (the chase).
- [ ] **Themes/backgrounds**: unlock + apply.
- [ ] Wire in **Steep + 2–3 placeholders** (don't need all 13 yet).

**GATE 4:** the full loop runs end-to-end on a real device with the hero Gloam.

---

## PHASE 5 — Validate the FEELING (Week 10) · the real gate
- [ ] On a real device, gut-check: does the unboxing hit? Does a 7-day-streak **Radiant** feel earned?
- [ ] 📣 Put it in front of **5–10 target users**. Watch for: "open another box?" pull + do they care about the streak/evolution?
- [ ] Tune odds, streak thresholds, earn rates, daily cap.

**GATE 5 (critical):** the loop is genuinely fun and retentive. **Do not mass-produce art or build monetization until this passes.** If it's flat, iterate the loop, not the polish.

---

## PHASE 6 — Mass-produce content (Weeks 10–13, 🎨 parallel)
Follow [figures→app roadmap](figures-to-app-roadmap.md) Stages 6–7.
- [ ] Produce the other **12 Gloams** (incl. secret Lull), each base + 3 stages, via character-sheet `--cref` + style guide; human-clean.
- [ ] Set review: rarities read at a glance; cohesive set.
- [ ] Run each through the Meshy → Blender pipeline; export USDZ + turntable into the template.
- [ ] Produce the **background/theme** art set.
- [ ] Fill out `gloams.json` (full catalog + odds + thresholds).

**GATE 6:** full Series 1 + themes integrated and on-device.

---

## PHASE 7 — Monetization + compliance (Weeks 11–14, can overlap Phase 6)
**🛠 Build**
- [ ] **StoreKit 2**: theme/background packs (direct, non-random) + **Pro subscription** (strict mode, multi-schedules, stats, backup). Keep blind boxes **earned-currency-only** (no cash→randomness → avoids gacha rules).
- [ ] **Analytics** (privacy-safe, on-device-friendly — e.g., TelemetryDeck / aggregate events only). Track: sessions completed, D1/D7 retention, boxes opened, conversion.

**⚖️ Legal/Biz**
- [ ] Write **Privacy Policy** (state plainly: Screen Time data never leaves the device) + **Terms of Service**.
- [ ] In-app **odds disclosure** screen (good practice even for earned currency; required if you ever sell randomness).
- [ ] Set **App Store age rating** appropriately (you chose 18–30 → avoid a kids rating; keeps you clear of minor-gacha scrutiny).
- [ ] Configure IAP products + tax/banking in **App Store Connect**.

**GATE 7:** monetization works in sandbox; legal docs done; data-handling compliant.

---

## PHASE 8 — Store listing + Beta (Weeks 13–16)
**📣 Growth / 🛠 Build**
- [ ] **App Store Connect** listing: name, subtitle, **keywords (ASO)**, description, **screenshots** (show a Radiant Gloam + the unboxing), preview video.
- [ ] Design an **app icon** (your hero Gloam is a strong candidate).
- [ ] **TestFlight beta** with your waitlist (aim 50–200 testers). Collect crash/feedback; fix top issues. **Recruit on the UBC campus** — students are your exact 18–30 demographic; also pitch to **e@UBC / Venture Mentoring Service** for feedback + mentorship.
- [ ] Confirm the **entitlement is approved** (chase Apple if still pending — it's required to ship).

**GATE 8:** stable build, positive beta sentiment, entitlement approved.

---

## PHASE 9 — Launch (Weeks 16–18)
- [ ] Submit to **App Store review** (frame as genuine digital wellbeing to avoid 2.5.1 rejection; have a demo video/notes for the reviewer on the Screen Time features).
- [ ] Prep **launch content**: TikTok unboxing clips, Product Hunt launch, Reddit posts, email your waitlist.
- [ ] Launch day: ship + push all channels simultaneously.

**GATE 9:** live on the App Store.

---

## PHASE 10 — Post-launch: retain, grow, iterate (ongoing)
- [ ] Watch **D1/D7/D30 retention** + completion rate as your north stars. A wellbeing app lives or dies on retention.
- [ ] **Content cadence:** drop a **new seasonal Gloam series** every 4–8 weeks (built-in FOMO + re-engagement) — your art pipeline makes this cheap now.
- [ ] **Growth loops:** shareable Radiant/streak cards, "share your collection," referral.
- [ ] Iterate monetization (subscription price tests, theme drops).
- [ ] Only **add a backend** if you need cross-device sync / leaderboards / social — and keep Screen Time usage data on-device regardless.
- [ ] Revisit **gacha rules** only if you ever sell currency/boxes for cash (then: published odds + age gate).
- [ ] 🎓 **Tap UBC's ecosystem:** apply to **entrepreneurship@UBC (e@UBC)** programs for mentorship + seed funding, use **Venture Mentoring Service** for ongoing advice, and target **HATCH Venture Builder** once you have traction. Look for student-founder grants/competitions and a possible **co-founder or 3D/2D artist** in UBC's talent pool.

---

## Budget to launch (solo + AI, rough)
| Item | Cost |
|---|---|
| Apple Developer Program | $99/yr |
| Domain + landing page | ~$20–50 |
| 3D character artist (fallback if DIY stalls; hero + roster) | ~$0–1,500 |
| Meshy (AI image→3D) subscription · Blender (free) | ~$20–60/mo |
| LLC formation (optional, pre-revenue) | ~$50–500 |
| Trademark filing (optional but smart) | ~$250–350/class |
| AI tools (image + coding) subscriptions | ~$20–60/mo |
| **Realistic total to launch** | **~$1,000–3,000** |

## The critical path (what actually gates the finish line)
`Entitlement request (Wk1) → tech prototype works (Wk4) → hero + 3D template (Wk5) → MVP loop (Wk10) → LOOP VALIDATES (Wk10) → mass-produce + monetize + store prep (Wk14) → beta (Wk16) → launch (Wk18)`

Mapped to your calendar: **validate the loop (through GATE 5) before you leave HK in September** — that's the milestone that must clear in the no-restrictions full-time summer window. Everything after (mass-produce, monetize, beta, launch) fits the term-time 24h/week pace, with the **launch pushed into a break**.

The three things most likely to stall you: **Apple's entitlement approval** (start day 1), **GATE 5** (does the loop actually feel good — be honest), and **the September move** (protect your summer build time; don't let relocation eat into pre-validation work).

## Sources
- [Screen Time data stays on-device (Apple Dev docs)](https://developer.apple.com/documentation/screentimeapidocumentation) · [What no one tells you about the Screen Time API (Medium)](https://medium.com/@nikkieke001/what-no-one-tells-you-about-building-with-apples-screen-time-api-e061d14d1f66)
- [Work off campus as an international student (Canada.ca)](https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html) · [Launching a business in Canada as an international student (TBDC)](https://tbdc.com/a-guide-to-launching-your-business-in-canada-as-an-international-student/)
- [entrepreneurship@UBC (Innovation UBC)](https://entrepreneurship.ubc.ca/) · [HATCH Venture Builder (UBC ICICS)](https://icics.ubc.ca/hatch/)
