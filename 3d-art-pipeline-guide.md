# Gloam 3D Art Pipeline — Beginner's Playbook (Midjourney → Meshy → Blender → iOS)

_Date: 2026-06-25 · Written for a complete beginner to Meshy and Blender. Follow top to bottom. The goal: turn one cozy Gloam concept into a clean, glowing, **spinnable** 3D model in the app — then repeat for the rest._

> **Read these first for the rules this guide obeys:** [gloam-style-reference.md](gloam-style-reference.md) (the look — silhouette, palette, the 2-dot face, the emission glow) and [artist-commission-brief.md](artist-commission-brief.md) (Plan A = this DIY pipeline; Plan B = hire a 3D artist if this stalls).

---

## The pipeline at a glance

```
MIDJOURNEY            MESHY                 BLENDER                         iOS
concept "model    →   image → raw 3D    →   make it a REAL Gloam      →    GLB → USDZ
sheet" (clean,        mesh + texture        (fix shape, conform to         (Reality Converter)
even light,           (rough, generic)      the style, add the glow,       → spins in the app
plain bg)                                   export)
```

**What each tool is actually for:**
- **Midjourney** — makes the **concept image**. Not the product. Its job is to give Meshy a clean picture to build from.
- **Meshy** — turns that image into a **rough 3D mesh**. It will be generic and a bit lumpy. That's expected — it's a starting block, not the finished toy.
- **Blender** — where the Gloam becomes **yours**: you fix the shape, conform it to the style bible, add the glowing "night-light" material, and export. **This is also what makes it legally yours** — pure AI output isn't copyrightable; your hand-work in Blender is the human authorship that is.

### 🥇 The golden rule: ONE hero, all the way through, first
Do **not** generate all 13 and then try to model them. Take **Steep** all the way to "spinning in the app and I'm proud of it" **once**. You'll learn the whole pipeline on one character, and that finished Steep becomes your **template + quality bar** for the rest. One finished Gloam beats 13 half-made ones.

### ⏱️ The timebox gate (don't skip this)
Give yourself **~1–2 weeks** to get a great Steep. If at the end it's not good enough or it's painfully slow, **stop and hire a 3D artist** (Plan B in the commission brief). This guide is worth trying — Blender is a real skill and you may love it — but don't let learning it eat the summer you need for loop validation (GATE 5).

---

## Before you start (setup, ~1 hour)

**Accounts & installs:**
- **Midjourney** subscription (~$10–30/mo). You likely already use it.
- **Meshy** — start free to learn, but **upgrade to a paid plan before you make anything you'll ship** (~$16–48/mo). _Why:_ free-plan models are CC-BY (you must credit Meshy and can't keep them private); paid plans give you **private ownership**. Also: **do not publish your models to the Meshy Community** (keeps them private/ownable).
- **Blender** — free, [blender.org](https://www.blender.org/). Get the latest stable release.
- **Reality Converter** (Apple, free) for GLB→USDZ — or use Blender's built-in USD export (covered later).

**Folder structure (set up now):**
```
GloamArt/
  steep/
    01_midjourney/      ← concept images
    02_meshy/           ← downloaded GLB + textures
    03_blender/         ← your .blend working file
    04_export/          ← steep_model.usdz + steep_turntable_###.png
```
Naming: `steep_*`, `page_*`, … (one folder per Gloam).

**Beginner mindset:** Meshy gets you ~60% there; Blender is the other 40% and where the quality lives. Expect the first Steep to be slow and a little frustrating — the second Gloam will be 3× faster.

---

## STAGE 1 — Midjourney: make a clean "model sheet" (NOT a beauty shot)

🚨 **The #1 mistake:** feeding Meshy your gorgeous dark-room glow render. Meshy reads **shape from the image** — dark backgrounds, dramatic shadows, and glow-bloom **confuse the geometry** and you get a melted blob. The glow is added later in Blender as a material.

So you make **two different images**:
- **A. The model-sheet (for Meshy):** flat, evenly lit, plain background, full body, facing forward. Ugly but clear.
- **B. The beauty shot (for marketing/reference only):** your existing dark-room glow prompts. Keep it as a *look reference*, don't feed it to Meshy.

### 1.1 The model-sheet prompt (copy-paste, swap the character bits)
> 📄 **All 13 ready-made model-sheet prompts + the turnaround prompt:** [midjourney-meshy-input-prompts.md](midjourney-meshy-input-prompts.md). The template below shows the pattern.
> _A small round dumpling-shaped cozy creature, [BODY COLOR] matte body, [PROP e.g. holding a small ceramic tea cup], two tiny dot eyes open, tiny smile, soft blush — rendered as a simple soft 3D toy figure, **full body, standing straight, facing forward, A-pose (arms slightly away from body)**, **even soft studio lighting, flat plain light-grey background, no dramatic shadows, no glow, no bloom**, centered, whole character in frame, clean and simple --style raw_

Notes:
- **"A-pose / facing forward / even lighting / plain grey background / no glow"** are the magic words. They give Meshy clean geometry.
- Keep the prop **simple and not covering the body** (a cup held to the side is better than a cup hugged so it hides the torso — Meshy can't model what it can't see).
- Generate a batch, pick the one with the **clearest silhouette and most symmetric pose**.

### 1.2 Better: a small turnaround (optional but worth it)
Meshy improves a lot with **multiple angles**. Either:
- Prompt a **"character turnaround model sheet, front view and side view, same character"**, or
- Generate a front view, then use Midjourney to make a matching **¾ and side** of the same character (use it as an image/character reference so it stays consistent).

You'll feed front (required) + side/¾ (bonus) into Meshy's **Multi-view**.

### 1.3 Keeping all 13 a family
This is how you fight Midjourney's inconsistency at the *source*:
- Lock **Steep first**. Then for every other Gloam, use Steep's model-sheet as a **character reference (`--cref`)** plus **`--sref` knit.png moss.png sprout.png** so the body shape, proportions, and material stay in the family. Only the **color + prop** should change per character.
- Even with this, Midjourney will drift. **Blender Stage 3.2 is where you finish the job** of making them consistent.

### ✅ DO / ❌ DON'T (Midjourney)
- ✅ Plain grey background, flat even light, full body, A-pose, facing forward.
- ✅ One character per image, prop simple and visible.
- ❌ No dark room, no glow/bloom, no dramatic rim light, no cropping the body, no action poses.
- ❌ Don't feed Meshy a tiny/blurry image — upscale to a clean, high-res result first (aim ≥1024px, 2048px is better).

**Output of Stage 1:** 1 clean front model-sheet (+ optional side/¾), saved to `01_midjourney/`.

---

## STAGE 2 — Meshy: image → raw 3D model

You'll use **Image to 3D**. ([How to use Image to 3D](https://help.meshy.ai/en/articles/9996860))

### 2.1 Steps
1. **New → Image to 3D.** Upload your front model-sheet (and side/¾ if you have them → enable **Multi-view**).
2. **AI model: Meshy 6** (latest/best quality).
3. **Mode: Standard** (NOT Low Poly). Low-Poly Mode is built for hard-surface game props and strips the cute roundness off an organic blob. Use Standard for the full shape, then reduce polys in step 8.
4. **Topology: Quad** (smooth organic surface; quads are far nicer to edit in Blender than triangles).
5. **Symmetry: ON** (Gloams are symmetric — fixes a lopsided result).
6. **Image Enhancement: OFF** (it's for real photos; your input is a render/illustration).
7. **Multi-view: YES.** Upload your front image, click **"Generate Multi-view"** — Meshy predicts the sides/back/¾ from one image and builds from all 4 (much better back coverage for a model you'll spin). Works best on a clean, evenly-lit, plain-background subject.
8. **Add a short surface prompt:** e.g. `matte soft toy material, [body color], no gloss, no glow`. Image = shape; prompt = texture.
9. **Generate** (~1 min). Then **Remesh** down to **~15–40k tris** for mobile (or Decimate in Blender later) — don't ship the dense Standard mesh.

### 2.2 Judge it, then fix cheaply
- **Shape wrong / lumpy?** Try a **cleaner input image** or toggle Low Poly ↔ Standard. Re-generate.
- **Shape good, texture off?** Use **Retexture** (cheaper than regenerating — same mesh, new prompt).
- Don't chase perfection here. **"Right proportions + recognizable prop" is enough** — you'll fix the rest in Blender.

### 2.3 Export
- Download **GLB** (best for Blender) into `02_meshy/`. Keep the textures that come with it.
- (Meshy can also export USDZ directly — ignore that for now; we want to do real Blender work, both for quality **and** copyright.)

### ✅ DO / ❌ DON'T (Meshy)
- ✅ One subject, plain-bg input, Symmetry on, Low Poly to start, Enhancement off.
- ✅ Retexture instead of full regenerate when only the surface is off.
- ❌ Don't expect a finished toy — Meshy output is a **rough block**.
- ❌ Don't publish to the Meshy Community; ❌ don't use a free-plan model for the shipping app (ownership).

**Output of Stage 2:** `steep.glb` + textures in `02_meshy/`.

---

## STAGE 3 — Blender: turn the block into a real Gloam (the important stage)

This is where beginners feel lost, so we go slow and only touch what you need. **You do not need to learn all of Blender.** You need ~10 operations.

### 3.0 Orientation — the only controls you need
- **Orbit view:** middle-mouse drag. **Pan:** Shift+middle-mouse. **Zoom:** scroll.
- **Front view:** Numpad `1`. **Side:** Numpad `3`. (No numpad? Edit > Preferences > Input > "Emulate Numpad".)
- **Select:** left-click. **Move/Rotate/Scale:** `G` / `R` / `S` (then move mouse, click to confirm). **Undo:** Ctrl+Z.
- **Workspaces** are the tabs along the top (Layout, Sculpting, Shading…). We'll use **Layout**, **Sculpting**, and **Shading**.
- 🧘 If you get lost: press `Home` to frame everything, or just Ctrl+Z back out. You can't break anything permanently.

### 3.1 Import + first cleanup (~15 min)
1. **File > Import > glTF 2.0**, choose `steep.glb`.
2. **Delete junk:** Meshy sometimes adds a ground plane or stray bits. Click them, press `X` to delete. Keep just the creature.
3. **Fix scale & position:** select the model, then **Object > Set Origin > Origin to Geometry**. Move it to the world center (`G` then type `0`… or just drag near center). Don't obsess — just get it sitting at the origin, feet near the ground line.
4. **Smooth the surface:** right-click the model > **Shade Auto Smooth**. (Kills the faceted/blocky look.)
5. **Save now** as `03_blender/steep.blend`. Save often (Ctrl+S).

### 3.2 ⭐ Conform to the style — THE consistency step
This is the answer to *"how should each Gloam be modified in Blender so they match?"* **Every Gloam gets the same treatment against the same checklist**, which is what makes Midjourney's drift disappear. Work in the **Sculpting** workspace; the only brushes you need:
- **Grab** (G) — pull a region into shape. **Smooth** (Shift) — soften lumps. **Draw/Inflate** — add a little volume. Light touches.

**The Gloam conformance checklist (run on EVERY character):**
- [ ] **Silhouette:** squat **dumpling, wider than tall**. If Meshy made it tall/egg-ish, Grab the top down / sides out until it reads as a soft dumpling. _(This one fix is what makes the family feel like a family.)_
- [ ] **Proportions:** big rounded body, **tiny nub** arms/feet (or none), no neck. Shrink oversized limbs.
- [ ] **Face — the 2-dot rule:** two small **dot eyes, open**, evenly spaced; a tiny mouth; soft blush. Eyes sit in the lower-middle of the face, not huge. (If Meshy gave weird eyes, you may delete them and place two small sphere "dots" — see 3.2a.)
- [ ] **One prop, clean:** exactly one identity prop (Steep's cup), sized small, clearly readable, not fused into the body. Re-scale/reposition it.
- [ ] **Surface:** matte and squishy — no hard edges, no gloss. Smooth brush over any sharpness.
- [ ] **Symmetry:** turn on the **X-axis symmetry** toggle in the Sculpt header so both sides stay even.
- [ ] **Scale across the set:** keep all Gloams roughly the **same height** so they're siblings. Pick Steep's height as the reference and match every other one to it.

**3.2a (optional, cleaner faces):** the most reliable cozy face is to **delete Meshy's face detail** and add your own: two small UV spheres for eyes (or just paint them in texture), a tiny mouth. Beginner-simple and perfectly on-style. Do this if Meshy's faces look off — they often do.

**Per-Gloam targets (so you know what each should become):**

| Gloam | Body color | Accent glow (emission) | Prop / feature |
|---|---|---|---|
| Steep | cream/oat | warm amber | tiny tea cup + steam |
| Page | warm sand | cream-white | little open book |
| Wick | ivory | warm orange | candle-flame on head |
| Sprout | cream-sage | warm cream-gold | two-leaf seedling on head |
| Knit | cream | peach-rose | knit band + yarn ball |
| Hum | pale lilac | lavender | small headphones |
| Drip | pale blue-grey | soft blue | floating raindrop |
| Dawn | warm cream | peach→gold | (no prop) two-tone glow |
| Moss | pale cream-green | green | mossy speckles + spores |
| Frost | snow-white | pale blue | (no prop) snow sparkles |
| Tide | pale seafoam | teal/deep-blue | (no prop) wave aura |
| Aurora | pale dusk-grey | shifting green/violet/pink | (no prop) aurora aura |
| **Lull** (secret) | **white** | silvery-indigo | **dark-blue star-and-moon pajamas + nightcap, in a tiny bed** |

(Full character detail: [focus-spirits-character-bible.md](focus-spirits-character-bible.md) · style rules: [gloam-style-reference.md](gloam-style-reference.md).)

### 3.3 Optimize the topology (~5 min, only if needed)
If you used Meshy **Low Poly**, you can likely skip this. If it's heavy (Standard) or laggy:
- Add a **Decimate modifier** (wrench icon > Add Modifier > Generate > Decimate), mode **Collapse**, drag Ratio down until polys drop but the shape still looks good (watch the cute-ness; stop before it gets crunchy). Apply it.
- Target **~15–40k triangles**. (Stat overlay: enable in the viewport overlays dropdown.)

### 3.4 The glow material — the "night-light" look (~15 min)
The glow is **emission**, not a painted halo. Go to the **Shading** workspace:
1. Select the body. In the material, find the **Principled BSDF**.
2. Set **Base Color** to the body color (cream for Steep).
3. Set **Emission Color** to the accent (warm amber) and raise **Emission Strength** to ~1–3 until it reads as lit-from-within. _(Newer Blender: Emission is a section in the Principled BSDF.)_
4. Keep **Roughness high (~0.7–0.9)** and **Metallic 0** → matte, squishy, no plastic gloss.
5. Optional: a soft **subsurface** amount for the translucent "glowing dumpling" feel.
- This emission is also what you'll **turn up for evolution** (Spark dim → Radiant bright) later.

### 3.5 ✅ Milestone 1 — a clean, glowing, spinnable Steep (STOP HERE the first time)
Before any animation, get this working **end to end**:
- [ ] Steep looks like a proper Gloam (passed the 3.2 checklist).
- [ ] Emission glow reads in a dark viewport.
- [ ] Polycount in budget.
- [ ] **Apply transforms:** select model, **Object > Apply > All Transforms** (critical before export — prevents scale/rotation bugs in iOS).
- [ ] Export and test in the app (Stage 4). **Seeing your own Gloam spin on a phone is the milestone.** Celebrate, then come back for animation.

### 3.6 (Second pass) Face animation — blink + the "savor" beat
Only after Milestone 1. This uses **Shape Keys** (Blender's name for blendshapes/morph targets):
1. Select the face mesh. Go to **Object Data Properties** (green triangle) > **Shape Keys**.
2. Add **`Basis`** (the neutral/default = eyes open). Add a new key, rename it **`eyes_closed`**, and with it selected, enter **Edit Mode** and move the eye geometry to the closed pose. Add **`eyes_half`** similarly. (Same idea for a `mouth` key if you want.)
3. Naming: lowercase, no spaces (`eyes_closed`, `eyes_half`).
4. The **savor beat** (eyes close → hold → open) and **blink** get animated either in-app (driving the blendshape value) or as a short baked clip. For v1, simplest is to drive `eyes_closed` 0→1→0 on a loop **in app code** — no Blender animation needed.

⚠️ **Animation is the finicky export bit.** Before relying on it, do the export (Stage 4) and confirm the shape keys actually show up on the iOS side. If they don't survive, ship Milestone-1 (static + spin) for validation and revisit. **Don't let this block GATE 5.**

### 3.7 (Later) Evolution states
One model, three looks driven later in code:
- **Spark:** emission low, scale ~0.9, no particles. **Glow:** emission mid, particles appear. **Radiant:** emission high, scale 1.0, full particles.
- You don't model three Gloams — you expose **emission + scale** and let the app lerp between them from `streakLevel`.

### ✅ DO / ❌ DON'T (Blender)
- ✅ Save constantly (Ctrl+S). ✅ Apply All Transforms before export. ✅ Use X-symmetry while sculpting. ✅ Keep it simple and stylized.
- ✅ Run the **3.2 conformance checklist on every Gloam** — that's your consistency engine.
- ❌ Don't over-detail (no tiny wrinkles/pores — it's a smooth toy). ❌ Don't add multiple props. ❌ Don't try to learn rigging/physics/nodes you don't need. ❌ Don't skip "Apply Transforms" (the #1 cause of "it's huge/sideways in the app").

**Output of Stage 3:** a finished `steep.blend`.

---

## STAGE 4 — Export to iOS (GLB → USDZ)

The app loads **USDZ**. Two paths:

**Path A (recommended): Blender → GLB → Reality Converter → USDZ**
1. **File > Export > glTF 2.0 (.glb).** In the export options: **Include > check "Shape Keys"** (if you made any), **Geometry > Apply Modifiers** on. Save to `04_export/`.
2. Open **Reality Converter** (Mac), drag the `.glb` in, check the material/emission looks right, **export `.usdz`**. ([Blender→RealityKit pipeline](https://github.com/radcli14/blender-to-realitykit))

**Path B (no Reality Converter): Blender → USD/USDZ directly**
- **File > Export > Universal Scene Description (.usdz).** Quicker, but double-check emission/materials — sometimes needs a tweak.

**Either way:**
- Drop the `.usdz` into the app and load it in a 3D view (`RealityView`/SceneKit) with a drag-to-spin gesture — see [figures-to-app-roadmap.md](figures-to-app-roadmap.md) Stage 3.
- **Also render a turntable:** in Blender, rotate the model 360° over ~36–72 frames and render a PNG sequence to `04_export/` — your fallback for 2D screens / old devices.

### Quick "did it work?" checks
- Opens in Reality Converter / Quick Look and **spins** without looking broken.
- Right size (not giant/tiny — if wrong, you forgot **Apply Transforms**).
- Emission glow visible. Shape keys present (if you added them).

---

## Per-Gloam consistency checklist (tape this to your monitor)

For **every** Gloam, before you call it done:
- [ ] Squat dumpling, **wider than tall**, same height as Steep.
- [ ] Two small **open** dot eyes, tiny mouth, soft blush — calm/cozy, never loud.
- [ ] Exactly **one** prop/feature, small and readable (Lull is the only exception — bed + pajamas).
- [ ] Matte squishy surface, no gloss, no hard edges.
- [ ] **Emission** glow in the character's accent color.
- [ ] Sits beside Steep and reads as the **same family** (the real test — put them side by side).
- [ ] In budget (~15–40k tris), transforms applied, exports clean.

**Fixing common Midjourney drift in Blender:**
- *Too tall/egg-shaped* → Grab the top down, sides out (squash to dumpling).
- *Prop too big / fused to body* → scale it down, separate it, reposition to the side.
- *Weird or asymmetric face* → delete it, add two simple dot eyes (3.2a), turn on X-symmetry.
- *Color off vs the roster* → set it on the **material** (Base + Emission color) — don't rely on Meshy's texture.
- *Different proportions than the others* → match Steep's height and body-width ratio. Steep is the ruler.

---

## Troubleshooting (common beginner snags)
- **"It's gigantic / sideways in the app."** → You didn't **Apply All Transforms** before export. Redo Stage 3.5.
- **"The glow doesn't show in iOS."** → Emission didn't convert; bump Emission Strength, re-export, or fix it in Reality Converter / Reality Composer Pro.
- **"Meshy gave me a melted blob."** → Input image too dark/busy/cropped. Remake the model-sheet (flat light, plain grey, full body).
- **"It's super laggy in Blender."** → Too many polys. Add a **Decimate** modifier (3.3) or re-export from Meshy as **Low Poly**.
- **"My face looks creepy."** → Don't fight Meshy's face. Delete it, use two simple dot eyes (3.2a).
- **"Shape keys vanished on export."** → Make sure **"Shape Keys" is checked** in the glTF export; if still flaky, ship the static model for now (Milestone 1) and revisit.

---

## Realistic expectations & the gate
- **Learning curve:** your **first** Steep might take a week of fumbling. That's normal. The **second** Gloam will take a day; by the fifth you'll have a rhythm.
- **Quality bar:** if after the ~1–2 week timebox Steep doesn't look like a Gloam you're proud of — or each one will take days — **switch to Plan B** (hire a 3D character artist; the brief is ready in [artist-commission-brief.md](artist-commission-brief.md)). No shame; your time is the scarce resource, and the **loop validation (GATE 5) matters more than who made the model.**
- **Order of operations:** finish **one** Gloam (Steep) end-to-end and validate the loop **before** mass-producing the other 12.

## Resources (worth an hour each)
- **Blender absolute-beginner "donut" tutorial** (Blender Guru on YouTube) — the standard starting point; you only need the first few parts (navigation, objects, materials).
- **Meshy:** [Image-to-3D complete guide](https://www.meshy.ai/tutorials/image-to-3d-model-complete-guide) · [how-to](https://help.meshy.ai/en/articles/9996860) · [model ownership](https://help.meshy.ai/en/articles/10137554).
- **Blender → iOS:** [Blender-to-RealityKit pipeline](https://github.com/radcli14/blender-to-realitykit).
- **Shape keys (blendshapes):** Blender Manual — Shape Keys; glTF export includes morph targets automatically when "Shape Keys" is on.
