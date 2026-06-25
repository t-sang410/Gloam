# From Idea → Characters In The App: Step-by-Step Strategy

_Date: 2026-06-08 · The production + integration pipeline for the Gloams. Work top to bottom; check off as you go._

## Guiding principle: validate the loop with ONE hero before mass-producing
Producing all 13 Gloams (each a rigged 3D model) is a lot of Blender hours. **Don't do them all first.** Get **Steep** fully alive and wired into the app, confirm the unboxing + evolution actually feels good on a real device, *then* mass-produce the rest. One vertical slice beats 13 half-finished models.

---

## STAGE 0 — Setup (before any art) · ~half a day
- [ ] 0.1 **Name search.** Quick USPTO + App Store + Google search for "Gloams" and "Steep" (and your app name). Names can change now cheaply, not later. Shortlist 2–3 backups.
- [ ] 0.2 **Pick your tools.** AI image tool for concept art (Midjourney `--cref` for consistency) → **Meshy** (AI image→3D) + **Blender** (free) for the 3D pipeline. Budget for a **Meshy paid plan** (private ownership), and keep a **3D character artist** as the fallback if DIY quality stalls.
- [ ] 0.3 **Set up an asset folder + naming convention** now: `gloam_<name>_<asset>` (e.g. `steep_model.usdz`, `steep_turntable_###.png`).

## STAGE 1 — Lock ONE hero (Steep) → derive the whole style · ~2–4 days AI concept + DIY 3D (timeboxed)
- [x] 1.1 ~~Generate a batch, pick the strongest silhouette~~ **DONE 2026-06-09:** style locked from 3 approved generations (knit/moss/sprout.png) → [gloam-style-reference.md](gloam-style-reference.md); Steep pose/shape ref picked. **Note (2026-06-24):** default pose is now **open-eyed**; the closed-eyes ref is retained only as the *savor-beat* expression, not the resting face.
- [ ] 1.2 **Generate the Meshy input image** — a clean Steep concept (front + ¾ view, plain background, open eyes) from the approved prompt. Cleaner silhouette = better mesh.
- [ ] 1.3 **DIY 3D pipeline (Plan A)** — follow [artist-commission-brief.md](artist-commission-brief.md) Plan A: **Meshy image→3D** (A/T-pose, PBR + emission, Remesh to ~10–40k tris) → **Blender** cleanup / retopo / resculpt / texture, set the **emission** glow, add **blendshapes** (eyes/mouth) + a light **armature** → export **GLB**. **Timebox ~1–2 weeks.** Substantial Blender work = quality **and** copyright authorship (pure Meshy output isn't copyrightable).
- [ ] 1.4 **Quality gate.** Is your Steep good enough, and not too slow to make? **Yes →** continue. **No →** fall back to **Plan B: commission a 3D character artist** (brief Step 4-B). Don't let this stall GATE 5 — decide and move.

## STAGE 2 — Verify the 3D model is app-ready · ~half an hour
- [ ] 2.1 Open the `.blend` / GLB: clean topology at budget (~10–40k tris), sane UVs, **emission** material drives the inner glow, **blendshapes** present (`eyes_open` / `eyes_closed` / `eyes_half` + mouth), light armature for the breathing idle.
- [ ] 2.2 **Export to iOS:** GLB → **Reality Converter** → **USDZ**; confirm it loads and the blendshapes + idle survive the export. Render a **360° turntable PNG sequence** as the 2D-screen / low-end fallback. File under the asset folder (0.3 convention).

## STAGE 3 — Bring Steep to life in 3D (RealityKit / SceneKit) · ~3–5 days (incl. learning the runtime)
- [ ] 3.1 Add the **3D view** in SwiftUI — **`RealityView`** (iOS 18+) or **SceneKit `SCNView`** (iOS 16+). Load Steep's **USDZ**; add a **`DragGesture`** to spin (drag-to-rotate). Do one intro tutorial.
- [ ] 3.2 Wire the **idle**: gentle breathing (armature) + glow pulse (emission) + **ambient eye-blink** (blendshape).
- [ ] 3.2b Play the **shared "savor" beat** on an autonomous idle loop (eyes close → content → prop/steam reacts → reopen) via blendshapes, randomized timing. **Bake it into the model template so every Gloam inherits blink + savor** — per-character signature reactions later (Phase 6 / v2). Sleepers (Lull) skip this — default blendshape stays `eyes_closed`.
- [ ] 3.3 Drive **evolution** from `streakLevel`: **emission intensity + scale + particle toggles** → Spark / Glow / Radiant (lerp between them).
- [ ] 3.4 Add the **rarity effect hooks** (extra particles / aura) as toggleable nodes — Steep is Common so keep it subtle, but build the slot now.
- [ ] 3.5 Build the **blind-box reveal** (anticipation → emission flare sized to rarity → character settle + small spin-in). Make it reusable.
- [ ] ➜ **This Steep model + view is now your TEMPLATE.** Every other Gloam = swap the USDZ into the same view + drivers.

## STAGE 4 — Wire the vertical slice into the app · ~3–5 days
- [ ] 4.1 Define a tiny **catalog file** `gloams.json`: `id, name, rarity, odds, series, modelAsset (USDZ), stageThresholds, dupeRefund`. Start with just Steep + 2 placeholders.
- [ ] 4.2 On **session complete** → weighted random draw → play reveal → add to collection (local SwiftData).
- [ ] 4.3 **Active companion on Home**: render Steep's USDZ (spinnable), drive `streakLevel` from the user's current streak so it visibly evolves (emission + scale).
- [ ] 4.4 **Collection gallery**: owned Gloams + silhouettes of un-owned (the chase).
- [ ] 4.5 Duplicate handling → shards/coins.

## STAGE 5 — Validate the FEELING (the real gate) · ~1 week
- [ ] 5.1 On a **real device** (Screen Time APIs don't work in Simulator): does the unboxing give a hit? Does hitting Radiant on a 7-day streak feel earned?
- [ ] 5.2 Put it in front of **5–10 target users** (18–30). Watch: do they want to open another box? Do they care about the streak/evolution?
- [ ] 5.3 Tune odds, streak thresholds, earn rates. **Only proceed if the loop feels good.**

## STAGE 6 — Mass-produce the roster (now that the loop is proven) · ~1–2 weeks
- [ ] 6.1 For the other **6 commons / 3 rares / 2 epics / 1 secret (Lull)**: generate each concept (`--cref` + Style Guide) → run each through the **Meshy → Blender** pipeline (or the 3D artist, if you went Plan B).
- [ ] 6.2 Human-pass each in Blender to clean + enforce consistency.
- [ ] 6.3 **Set review:** lay all 13 side by side (turntable renders). Do rarities read at a glance (commons simple, epics/secret elaborate)? Fix outliers.
- [ ] 6.4 Export each as **USDZ + turntable**; drop into the same view template.
- [ ] 6.5 Fill out `gloams.json` with all 13.

## STAGE 7 — Final integration + polish · ~3–5 days
- [ ] 7.1 Full collection live; all odds + duplicate logic wired.
- [ ] 7.2 Backgrounds/themes purchase + apply.
- [ ] 7.3 Polish reveal sound, haptics, evolution celebration moment.
- [ ] 7.4 Ship to TestFlight beta.

---

## The dependency chain (what blocks what)
`Name check → Steep concept → Meshy + Blender 3D (or 3D artist) → Style Guide → USDZ + RealityKit template → vertical slice in app → VALIDATE → mass-produce 12 → full integration → beta`

## Decision shortcut: real-time 3D vs turntable
- **Recommended:** since the pipeline produces a real **USDZ** anyway, render it **real-time** (`RealityView` / SceneKit) and let users **spin** it — the spin is nearly free once the model exists.
- **Turntable fallback:** if real-time perf is a problem (old devices) or you want to defer the spin UI, ship a **pre-rendered 360° PNG sequence** that a swipe scrubs. Same model, cheaper runtime.
- **DIY vs hire:** try **Meshy + Blender yourself** first (Plan A); fall back to a **3D character artist** (Plan B) if quality/consistency stalls. Timebox the experiment — don't let it block validation.

## Rough timeline
Hero + slice + validation: **~3 weeks** (add buffer if you're learning Blender from scratch). Full roster + integration after validation: **~3–4 more weeks.** (Runs in parallel with the app's blocking-engine build and the Apple entitlement wait.)

## Sources
- [Meshy image→3D — formats, auto-rig, PBR+emission](https://www.meshy.ai/features/image-to-3d) · [Meshy model ownership](https://help.meshy.ai/en/articles/10137554) · [Blender → RealityKit pipeline](https://github.com/radcli14/blender-to-realitykit) · [SwiftUI + RealityKit (WWDC25)](https://developer.apple.com/videos/play/wwdc2025/274/)
- [Midjourney consistent characters / --cref (ImaginePro)](https://www.imaginepro.ai/blog/2025/7/create-consistent-characters-midjourney)
