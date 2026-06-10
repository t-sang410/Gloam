# From Idea → Characters In The App: Step-by-Step Strategy

_Date: 2026-06-08 · The production + integration pipeline for the Gloams. Work top to bottom; check off as you go._

## Guiding principle: validate the loop with ONE hero before mass-producing
Producing all 13 Gloams × 3 stages = 39 finished assets. **Don't.** Get **Steep** fully alive and wired into the app first, confirm the unboxing + evolution actually feels good on a real device, *then* mass-produce the rest. One vertical slice beats 39 half-assets.

---

## STAGE 0 — Setup (before any art) · ~half a day
- [ ] 0.1 **Name search.** Quick USPTO + App Store + Google search for "Gloams" and "Steep" (and your app name). Names can change now cheaply, not later. Shortlist 2–3 backups.
- [ ] 0.2 **Pick your AI image tool.** Midjourney is best for *character consistency* (`--cref` character reference). Note budget for a freelance illustrator to finalize the hero (Fiverr/Upwork, ~$50–300 for one character).
- [ ] 0.3 **Set up an asset folder + naming convention** now: `gloam_<name>_<stage>_<layer>` (e.g. `steep_radiant_glow`).

## STAGE 1 — Lock ONE hero (Steep) → derive the whole style · ~2–4 days AI + ~2 weeks artist turnaround
- [x] 1.1 ~~Generate a batch, pick the strongest silhouette~~ **DONE 2026-06-09:** style locked from 3 approved generations (knit/moss/sprout.png) → [gloam-style-reference.md](gloam-style-reference.md); Steep pose/shape ref picked (closed-eyes variant via Vary-Region if needed).
- [ ] 1.2 **Assemble the artist reference pack** — exact contents listed in [artist-commission-brief.md](artist-commission-brief.md) Step 1 (~30 min).
- [ ] 1.3 **Hire + commission the human artist** to finalize Steep — follow [artist-commission-brief.md](artist-commission-brief.md) end-to-end: find 3–5 animation-prep artists (Step 2) → paid flat test piece, ~$50–150 (Step 3) → full commission with the copy-paste spec: Radiant master + Spark/Glow stages + separated layers + 1-page style sheet, ~$150–600 (Step 4) → contract terms incl. IP transfer + no-AI clause (Step 5). (Human redraw is critical: pure-AI isn't copyrightable, and it locks series consistency.)
- [ ] 1.4 **Accept the delivery** against the checklist in the brief (Step 6) — layers complete + named, 3 stages read as one character, copyright assignment in writing.

## STAGE 2 — Verify the layers are app-ready · ~half an hour
- [ ] 2.1 Open the delivered PSD: every layer present (**body / eyes / mouth / blush / glow_inner / glow_pool / prop_cup / prop_steam / particles / shadow**), each fully painted where overlapped.
- [ ] 2.2 Confirm per-layer transparent PNG exports named `steep_<stage>_<layer>.png`; file them into the asset folder (0.3 convention).

## STAGE 3 — Bring Steep to life in Rive · ~3–5 days (incl. learning Rive)
- [ ] 3.1 Install Rive + the **rive-ios / SwiftUI runtime**. Do their intro tutorial once.
- [ ] 3.2 Import Steep's layers; build the **idle animation** (gentle breathing scale + glow pulse).
- [ ] 3.3 Build a **State Machine** with one input `streakLevel` → states **Spark / Glow / Radiant** (+ transition animations between them).
- [ ] 3.4 Add the **rarity effect hooks** (particles, aura) as toggizable layers — Steep is Common so keep it subtle, but build the slot now.
- [ ] 3.5 Build the **blind-box reveal** animation (anticipation → glow flare sized to rarity → character settle). Make it reusable.
- [ ] ➜ **This Steep Rive file is now your TEMPLATE.** Every other Gloam = swap the art into the same state machine.

## STAGE 4 — Wire the vertical slice into the app · ~3–5 days
- [ ] 4.1 Define a tiny **catalog file** `gloams.json`: `id, name, rarity, odds, series, riveAsset, stageThresholds, dupeRefund`. Start with just Steep + 2 placeholders.
- [ ] 4.2 On **session complete** → weighted random draw → play reveal → add to collection (local SwiftData).
- [ ] 4.3 **Active companion on Home**: render Steep's Rive, drive `streakLevel` from the user's current streak so it visibly evolves.
- [ ] 4.4 **Collection gallery**: owned Gloams + silhouettes of un-owned (the chase).
- [ ] 4.5 Duplicate handling → shards/coins.

## STAGE 5 — Validate the FEELING (the real gate) · ~1 week
- [ ] 5.1 On a **real device** (Screen Time APIs don't work in Simulator): does the unboxing give a hit? Does hitting Radiant on a 7-day streak feel earned?
- [ ] 5.2 Put it in front of **5–10 target users** (18–30). Watch: do they want to open another box? Do they care about the streak/evolution?
- [ ] 5.3 Tune odds, streak thresholds, earn rates. **Only proceed if the loop feels good.**

## STAGE 6 — Mass-produce the roster (now that the loop is proven) · ~1–2 weeks
- [ ] 6.1 Using Steep's character sheet as `--cref` + the Style Guide, generate the other **6 commons**, **3 rares**, **2 epics**, **1 secret (Lull)** — each = base + 3 stages.
- [ ] 6.2 Human-pass each to clean + enforce consistency.
- [ ] 6.3 **Set review:** lay all 13 side by side. Do rarities read at a glance (commons simple, epics/secret elaborate)? Fix outliers.
- [ ] 6.4 Slice each into layers; drop art into the **Rive template**; export.
- [ ] 6.5 Fill out `gloams.json` with all 13.

## STAGE 7 — Final integration + polish · ~3–5 days
- [ ] 7.1 Full collection live; all odds + duplicate logic wired.
- [ ] 7.2 Backgrounds/themes purchase + apply.
- [ ] 7.3 Polish reveal sound, haptics, evolution celebration moment.
- [ ] 7.4 Ship to TestFlight beta.

---

## The dependency chain (what blocks what)
`Name check → Hero Steep finalized → Style Guide → Rive template → vertical slice in app → VALIDATE → mass-produce 12 → full integration → beta`

## Decision shortcut: Rive now, or ship-fast first?
- **Recommended:** do Steep in **Rive** from the start — once one character's state machine works, the other 12 are art-swaps, and evolution/reveal are far better.
- **Ship-fast fallback (if Rive's learning curve stalls you):** v0 with **layered PNGs + native SwiftUI animation** (scale-breathing, glow opacity, particle emitter) and a single video/Lottie for the reveal. Validate the loop, upgrade to Rive after. Don't let tooling block validation.

## Rough timeline
Hero + slice + validation: **~3 weeks.** Full roster + integration after validation: **~3–4 more weeks.** (Runs in parallel with the app's blocking-engine build and the Apple entitlement wait.)

## Sources
- [Rive vs Lottie (Rive)](https://rive.app/blog/rive-as-a-lottie-alternative) · [Stop Using Lottie for Characters (DEV)](https://dev.to/uianimation/stop-using-lottie-for-characters-why-rive-is-the-future-of-app-animation-1hjf) · [Lottie vs Rive performance (Callstack)](https://www.callstack.com/blog/lottie-vs-rive-optimizing-mobile-app-animation)
- [Midjourney consistent characters / --cref (ImaginePro)](https://www.imaginepro.ai/blog/2025/7/create-consistent-characters-midjourney)
