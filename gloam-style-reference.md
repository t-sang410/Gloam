# Gloam Style Reference — derived from approved picks

_Date: 2026-06-09 · Source of truth for the Series 1 look. Derived from the 3 approved generations: [knit.png](knit.png), [moss.png](moss.png), [sprout.png](sprout.png). Supersedes the style section of [art-brief-hero-gloam-steep.md](art-brief-hero-gloam-steep.md) where they conflict._

## ⚠️ What changed vs. the original art brief
The brief specified flat **2.5D illustration**. The three approved picks are instead a **soft 3D render** look: squishy, tactile, photographic — closer to a real Smiski-style vinyl toy shot in a dark room. This is now the target style.

**Production note (carry-over, still applies):** the brief avoided 3D because it's harder to keep consistent and to animate in Rive. Keep this render style for **concept art, blind-box reveal art, and marketing**; when the human illustrator finalizes assets, they'll need to translate it into layered, animatable form. Flag this trade-off to the illustrator.

## The look in one sentence
A tiny, squishy, palm-sized creature that **glows from within like a night-light**, photographed in a dark cozy room — warm light pooling on the ground beneath it.

---

## Core style rules (every Gloam)

### 1. Body & silhouette
- Rounded **dumpling/blob**, wider than tall, sitting directly on the ground plane. No neck, no limbs beyond tiny nub arms (Knit) or none at all (Moss, Sprout).
- Soft 3D render with **matte, tactile, squishy-looking material** — reads like something you could pick up and squeeze. No gloss, no hard plastic sheen.
- **Subsurface scattering is the signature:** the body is translucent and lit from inside, brightest at the center/top, gently falling off at the edges. The creature IS the light source of the scene.

### 2. Face
The face **vocabulary** is fixed; the **expression** is per-character.
- **Fixed vocabulary:** simple dot eyes + tiny mouth + soft blush cheeks. That's the whole face — no eyebrows, no teeth, no big anime eyes. Blush is an airbrushed oval under each eye — rosy pink on warm bodies, warm peach on cool/green bodies.
- **Expression varies per character** and should express its ritual: Steep's eyes gently closed savoring warmth, Page's looking down at its book, Hum's closed vibing to music, Dawn's half-open just waking, Moss with a soft neutral pout, Knit and Sprout with open dot eyes and a tiny smile, Lull fully asleep.
- **The constraint is the mood, not the shape:** every expression must land in the serene → sleepy → quietly pleased range. Nothing loud, goofy, surprised, or sad.

### 3. The one-prop / one-texture rule
Each Gloam gets exactly ONE identity feature, kept small:
- **Knit** → knit-band "sweater" around the lower body + a yarn ball beside it (prop sits on the ground, touching the body).
- **Sprout** → a single two-leaf seedling growing from the top of the head.
- **Moss** → no prop; instead a **body texture** (mossy speckled patches) + glowing spore particles.
So the rule is: **one prop OR one body texture, never both, never more.**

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
