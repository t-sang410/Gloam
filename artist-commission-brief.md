# Producing the Gloams in 3D — DIY-First Playbook (with a 3D-artist fallback)

_Date: 2026-06-09 · rev 2026-06-25 (pivoted to 3D). How to produce Steep (and later the other 12 Gloams) as **real 3D models** — first yourself via **Meshy + Blender** (Plan A), falling back to a **3D character artist** (Plan B) if quality stalls. Follow top to bottom; copy-paste blocks are marked._

## Why 3D now (1-paragraph refresher)
The app lets users **pick up and spin** their Gloam, which needs a real 3D model — and your locked look is already *"a soft 3D render, like a Smiski vinyl toy"* ([gloam-style-reference.md](gloam-style-reference.md)), so 3D makes the look literal rather than changing it. Two things still hold from the 2D plan: (1) **pure-AI output isn't copyrightable** (*Thaler v. Perlmutter*, affirmed 2026) — so meaningful **human authorship in Blender** is what makes the IP yours; (2) you must hold **one character consistent** across the series. Plan A does the authoring yourself; Plan B hires it out.

## What you're producing NOW (and what you're not)
- ✅ **Steep only** — one character, one rigged 3D model with emission-driven evolution + face blendshapes (the vertical slice).
- ❌ Not the other 12 yet. Validate the loop first, then run the rest through the same pipeline (or a per-character artist deal).

---

## STEP 1 — Assemble the reference pack (~30 min)
Put these in one folder. Used as Meshy input (Plan A) **and** the brief for a 3D artist (Plan B):

1. **Clean Steep concept render** (front view, plain background, **open eyes**, A-pose/T-pose if you can) — label `steep-concept-front.png`. A ¾ view too if available. This is the **Meshy input image** / the artist's primary ref.
2. **The closed-eyes "STEEP" illustration** — label `steep-savor-expression-ref.png`: _"the **savor/reaction** look (eyes closed), an animated beat, NOT the default. Resting face is **open-eyed**."_
3. [knit.png](knit.png), [moss.png](moss.png), [sprout.png](sprout.png) — _"siblings in the series; the material + lighting target."_
4. [gloam-style-reference.md](gloam-style-reference.md) — locked style rules incl. the **3D production rules** (poly budget, emission glow, blendshapes).
5. [art-brief-hero-gloam-steep.md](art-brief-hero-gloam-steep.md) — Steep's character spec + the 3-stage table.
6. The Series 1 roster from [focus-spirits-character-bible.md](focus-spirits-character-bible.md) — so an artist can price the series.

---

# PLAN A — DIY pipeline (Meshy → Blender) · primary path

> 📘 **Full beginner walkthrough:** [3d-art-pipeline-guide.md](3d-art-pipeline-guide.md) — exact Midjourney/Meshy/Blender steps, settings, do's & don'ts, troubleshooting, and the per-Gloam consistency checklist. The steps below are the summary.

## A1 — Meshy: image → 3D (~an afternoon)
- Use a **paid Meshy plan** (private ownership) and **do not publish to the Meshy Community**.
- Image-to-3D from `steep-concept-front.png`. Set **A-pose/T-pose** for rig-readiness; enable **PBR + emission**; **Remesh** to a mobile budget (~**10–40k tris**).
- Export **GLB** (keep the `.blend` too). Meshy can auto-rig humanoid/stylized characters — fine as a starting rig. ([Meshy image→3D](https://www.meshy.ai/features/image-to-3d))

## A2 — Blender: the authorship step (do real work here — this is what makes it yours)
- **Topology/retopo:** fix the mesh; clean shading; sane UVs.
- **Resculpt to the style sheet:** squat dumpling proportions, the face, the prop (Steep's cup + steam). Don't ship Meshy's raw read.
- **Material:** set the **emission** map/material for the lit-from-within night-light glow; soft (faux) subsurface; matte squishy surface (no gloss).
- **Rig for expression:** add **blendshapes / shape keys** — `eyes_open` (default), `eyes_closed` (savor), `eyes_half` (blink) + mouth; a light **armature** for the breathing idle.
- **Evolution:** author Spark/Glow/Radiant as **emission intensity + scale + particle toggles** on the one model (not three models).

## A3 — Export to iOS
- Blender → **GLB** → **Reality Converter** → **USDZ** ([pipeline](https://github.com/radcli14/blender-to-realitykit)). Animations must ride the armature/blendshapes to survive export.
- Also render a **360° turntable PNG sequence** + Spark/Glow/Radiant stills for 2D screens / low-end fallback.

## A4 — Gates
- **Copyright gate:** substantial Blender authoring (not raw Meshy output) + paid plan + not published to community. That's what makes Steep ownable IP.
- **Quality/feasibility gate (timebox ~1–2 weeks):** is Steep good enough, consistent with the style, and not painfully slow to make? **Yes →** ship it, this is your template. **No →** switch to **Plan B**. Don't let DIY R&D stall GATE 5.

---

# PLAN B — Commission a 3D character artist · fallback

## B1 — Find 3–5 candidates (~1–2 evenings)
- **Where:** Fiverr & Upwork (fastest), ArtStation / Behance / X (higher ceiling).
- **Search terms:** `stylized 3D character artist`, `mobile game character 3D`, `Blender character modeling rigging`, `cute creature 3D model`, `USDZ / glTF character`, `low-poly stylized mascot`.
- **Portfolio must show:** (a) soft/cute stylized 3D creatures near your look, (b) **clean topology + rigged** characters delivered for real-time/mobile (ask for wireframe + rig), (c) consistency across variants.
- **Budget reality:** a properly modeled, textured, rigged stylized character typically runs **~$200–800** on Fiverr/Upwork (boutique higher). Under ~$120 for all of it → topology/rig discipline usually disappoints.

**Copy-paste first message:**
> Hi! I'm building a cozy iOS app with 13 small collectible glowing creatures that users can spin in 3D. I have an approved style (concept refs — you'd be modeling original art, not copying). I need the first hero character as a **real-time-ready 3D model**: clean topology (~10–40k tris), good UVs, **PBR + an emission map** for an inner glow, a light **rig + face blendshapes** (eyes open/closed/half + mouth), delivered as **GLB + USDZ**. Could you share (1) a rigged stylized character you've delivered (wireframe + rig screenshot), (2) price + turnaround for this one character, and (3) a rough per-character price for the remaining 12 afterward?

## B2 — Paid test piece (~3–5 days)
Pay for ONE textured still render of **"Steep, Radiant, front view, on the dim background — match the refs."** Judge: squat silhouette, **soft open default eyes**, the inner glow reads as emission, matte squishy material, sits beside knit/moss/sprout as family. One revision, then decide.

## B3 — The full commission (copy-paste brief)
> **Job: model "Steep" — one real-time-ready 3D character (hero of a 13-creature series)**
>
> **A. Model.** Original stylized 3D model matching the refs: squat dumpling body (wider than tall), tiny nub arms/feet, **eyes softly open by default** (two small dots, gently content), tiny smile, rosy blush, holding a small ceramic cup with steam. Clean, animation-friendly **topology**, target **~10–40k tris**, good **UVs**.
> **B. Look / materials.** **PBR** (base color, roughness, metallic, normal) **+ an emission map** that drives a lit-from-within night-light glow; matte squishy surface, no gloss; soft subsurface feel. Warm amber for Steep.
> **C. Rig + blendshapes.** A light **armature** for a subtle breathing idle, and **face blendshapes**: `eyes_open` (default), `eyes_closed` ("savor" beat), `eyes_half` (blink), plus mouth. _(In-app, Steep rests open-eyed and occasionally closes his eyes to savor his tea, on a loop.)_
> **D. Evolution.** Set up Spark / Glow / Radiant as **emission intensity + scale + particle toggles** on the one model (not three models) — Spark dim/plain, Radiant full glow + steam + particles.
> **E. Delivery.** Source **.blend** + **GLB** + **USDZ** (verified to open in Reality Converter / RealityKit) + a turntable render + a **1-page style sheet** (proportions, palette hexes, emission rule) so the next 12 match.
> **F. Terms.** 2 revision rounds on the model, 1 on the rig. **Full copyright assignment / work-for-hire** in writing on final payment. Artist warrants the deliverable is their original human-authored work and discloses any AI tools used (no undisclosed AI in the final mesh/textures). Timeline ~2 weeks.

## B4 — Contract essentials (don't skip)
1. **IP transfer:** "All deliverables are work-made-for-hire; all rights, including copyright, transfer to Adam Tsang upon final payment."
2. **Authorship/AI disclosure:** artist warrants original authorship and discloses any AI assistance (protects your copyright posture).
3. **Revisions defined** + a **kill fee** (~30–50% if you cancel after the model is approved).
4. **Source files included** (`.blend` + rig), not just exports.

---

## Acceptance checklist (Plan A or B — before you rely on it / pay)
- [ ] Squint test: reads as a glowing dumpling at thumbnail size; sits beside knit/moss/sprout as family.
- [ ] **Default eyes are soft and open**; `eyes_closed` ("savor") + `eyes_half` (blink) blendshapes present; mouth shape present.
- [ ] Clean topology at budget (~10–40k tris); sane UVs; **emission** drives the inner glow (character still reads with emission at zero).
- [ ] Spark/Glow/Radiant are one model driven by emission + scale (+ particles), clearly the same character brighter.
- [ ] **GLB + USDZ** open in Reality Converter / load in RealityKit; rig + blendshapes survive the export; turntable render included.
- [ ] (Plan B) style sheet received; `.blend` source included; copyright assignment in writing. (Plan A) substantial Blender authoring done; Meshy paid + not published to community.

## Later — the rest of the roster (after the loop validates)
Run the other **12 through the same Meshy → Blender pipeline** (batched: 6 commons → review → 3 rares + 2 epics + secret), or offer a **3D artist a per-character series rate** (typically 20–40% below the single price). Same model spec; the style sheet keeps them consistent. **Lull (secret)** is the priciest — its bed + star-and-moon pajamas + nightcap are extra meshes/props.
