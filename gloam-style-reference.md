# Gloam Style Reference — derived from approved picks

_Date: 2026-06-09 · Source of truth for the Series 1 look. Derived from the 3 approved generations: [knit.png](knit.png), [moss.png](moss.png), [sprout.png](sprout.png). Supersedes the style section of [art-brief-hero-gloam-steep.md](art-brief-hero-gloam-steep.md) where they conflict._

## ⚠️ What changed vs. the original art brief
The brief specified flat **2.5D illustration**. The three approved picks are instead a **soft 3D render** look: squishy, tactile, photographic — closer to a real Smiski-style vinyl toy shot in a dark room. This is now the target style.

**Production note (updated 2026-06-25 — the look is now literal):** the Gloams are built as **real 3D models**, so this soft-3D-render look is the actual target, not a 2D fake. The approved picks + the per-character concept art now serve as **input images for Meshy (AI image→3D)**, refined in **Blender**, and shipped as 3D (see **3D production rules** below). This is what unlocks the spinnable companion. Rive/2D is no longer the character pipeline.

## The look in one sentence
A tiny, squishy, palm-sized creature that **glows from within like a night-light**, photographed in a dark cozy room — warm light pooling on the ground beneath it.

---

## Core style rules (every Gloam)

### 1. Body & silhouette
- Rounded **dumpling/blob**, wider than tall, sitting directly on the ground plane. No neck, no limbs beyond tiny nub arms (Knit) or none at all (Moss, Sprout). _(Secret exception: **Lull** sleeps in a tiny bed rather than on the bare ground.)_
- Soft 3D render with **matte, tactile, squishy-looking material** — reads like something you could pick up and squeeze. No gloss, no hard plastic sheen.
- **Subsurface scattering is the signature:** the body is translucent and lit from inside, brightest at the center/top, gently falling off at the edges. The creature IS the light source of the scene.

### 2. Face
The face **vocabulary** is fixed; the **resting expression** is open-eyed by default, with each character's ritual look expressed as an animated beat.
- **Fixed vocabulary:** simple dot eyes + tiny mouth + soft blush cheeks. That's the whole face — no eyebrows, no teeth, no big anime eyes. Blush is an airbrushed oval under each eye — rosy pink on warm bodies, warm peach on cool/green bodies.
- **Eyes are OPEN by default** (soft, simple dots, gently present) for every Gloam. The creature reads as *present and aware* at rest — better for a companion that lives on your Home screen. **Exception — identity-sleepers:** **Lull** (the secret "3am sleep" creature) stays **fully asleep** — closed eyes are its whole concept; **Hum** (vibing to lofi) may keep a closed "vibing" default — decide at Phase 6 when it's drawn.
- **Each character's ritual look is an *ambient beat*, not the resting pose.** The cozy closed/downcast moment plays on the idle loop (the "savor" beat — see [figures-to-app-roadmap.md](figures-to-app-roadmap.md) STAGE 3), then returns to open eyes:
  - **Steep** — soft open eyes at rest; gently closes to savor his tea as his ambient beat.
  - **Page** — open at rest; glances down at its book as its beat.
  - **Hum** — open at rest; closes to vibe to the music (or keep closed as its default — Phase 6 call).
  - **Dawn** — open at rest; half-closes as if drifting, "just waking."
  - **Moss** — open dot eyes, soft neutral; gentle blink.
  - **Knit, Sprout** — open dot eyes and a tiny smile (already open).
  - **Lull** (secret) — **fully asleep, always**, in tiny pajamas + nightcap tucked into a small bed (its special "unique form" — see §1/§3 exceptions).
- **Eyes need three states** — `eyes_open` (default), `eyes_closed` (savor), `eyes_half` (mid-blink) — authored as **face blendshapes** (see 3D production rules below) so the face can blink and play the savor beat.
- **The constraint is the mood, not the shape:** every expression must land in the serene → sleepy → quietly pleased range. Nothing loud, goofy, surprised, or sad.

### 3. The one-prop / one-texture rule
Each Gloam gets exactly ONE identity feature, kept small:
- **Knit** → knit-band "sweater" around the lower body + a yarn ball beside it (prop sits on the ground, touching the body).
- **Sprout** → a single two-leaf seedling growing from the top of the head.
- **Moss** → no prop; instead a **body texture** (mossy speckled patches) + glowing spore particles.
So the rule is: **one prop OR one body texture, never both, never more.** _(Secret exception: **Lull** has a plain white body but stacks bed + blanket + star-and-moon pajamas + nightcap — a deliberate "unique form" only the secret chase character gets.)_

### 4. Glow & lighting
- The room is **dark**: deep brown-black or olive-black background with a soft vignette, nothing readable in it (faint bokeh at most).
- The Gloam's accent color tints the whole scene: **warm light pools on the ground** beneath/around the creature like a candle reflection.
- Glow temperature follows the character (Knit = warm peach-orange, Sprout = warm cream-gold, Moss = green) but stays **low-saturation and soft** — luminous, never neon.
- Particles only where the character earns them (Moss's spores drift like fireflies). Commons stay clean.

### 5. Composition & camera
- **Centered, full body, eye-level**, creature occupies roughly 50–60% of frame height, square format.
- **Shallow depth of field**: crisp on the face, background fully out of focus, slight softness at the creature's base — the "macro photo of a tiny toy" feel.
- Ground plane visible: a soft wooden/neutral surface catching the glow.
- No text, no watermark in final assets (the titles/signatures in the picks are generator artifacts — exclude).

### 6. Palette
- **Body:** warm muted neutral as the base — cream, oat, blush-pink, pale sage. Saturation low.
- **Accent:** one signature glow color per Gloam (per the character bible roster).
- **Background:** near-black with a hint of the accent color bleeding into it.

---

## 3D production rules (Meshy → Blender → iOS)
The Gloams are **real 3D models**. The silhouette / palette / face rules above still hold — now expressed in 3D.
- **Pipeline:** clean concept image (front + ¾, plain background) → **Meshy image→3D** (A-pose/T-pose, PBR + **emission** on, Remesh to budget) → **Blender** cleanup / retopo / resculpt / texture / rig → **GLB → Reality Converter → USDZ**. Substantial Blender work is required (quality **and** copyright authorship).
- **Poly budget:** mobile-friendly, target **~10–40k tris** per Gloam (Remesh down — they're tiny on-screen).
- **Glow = emission, not painted light:** the "lit from within night-light" look is a **PBR emission map** + a soft (faux) subsurface material. The inner glow brightens with evolution via emission intensity, not a separate glow layer.
- **Rig for expression:** **blendshapes / shape keys** for `eyes_open` / `eyes_closed` / `eyes_half` + mouth (the open-eyes default + blink + savor beat); a light **armature** for the breathing idle. Animations must ride the rig/blendshapes to survive USDZ export.
- **Evolution (Spark / Glow / Radiant):** ONE model driven by **emission intensity + scale + particle toggles** from `streakLevel` — not three separate models.
- **Turntable fallback:** from the same model, render a **360° PNG sequence** for 2D screens and as a low-end spin fallback.
- **Lull (secret) in 3D:** the bed + star-and-moon pajamas + nightcap become actual 3D props/mesh; default blendshape = eyes closed (asleep). Still the one identity-sleeper and the deliberate silhouette/one-prop exception.

---

## Ready-to-paste style block (append to any character prompt)
> …rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, minimal face of simple dot eyes, a tiny mouth and soft blush cheeks with the character's own calm expression, sitting on the ground in a dark cozy room, its glow pooling warm light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

**Negative (unchanged):** neon, oversaturated, sharp edges, scary, busy detail, realistic human, limbs with fingers, glossy plastic, text, watermark, harsh lighting, bright background.

## Using the picks as direct references
- **Midjourney:** `--sref knit.png moss.png sprout.png` (or URLs once uploaded) + the style block above; `--sw 200` if results drift.
- **SD/ComfyUI:** img2img or IP-Adapter from the closest of the three (Sprout for clean commons, Moss for particle/rare treatments, Knit for prop-holding poses) at ~0.5–0.65 denoise.
- Regenerate the remaining 10 from [ai-image-prompts-series-1.md](ai-image-prompts-series-1.md), swapping each prompt's "soft 2.5D illustration…" clause for the style block above.

## Which pick anchors what
| Reference | Use it as the anchor for |
|---|---|
| [sprout.png](sprout.png) | The default common: cleanest body shape, strongest inner-glow read |
| [knit.png](knit.png) | Prop interaction + body texture (sweater band) + warmest mood |
| [moss.png](moss.png) | Rare/Epic treatments: particles, texture-as-identity, cooler accent glow |
