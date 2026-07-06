# AI Image Prompts — Series 1 "Quiet Hours" (all 13 Gloams)

_Date: 2026-06-09 (v2 — restyled to match the approved picks) · Ready-to-paste prompts for AI image tools · Style locked per [gloam-style-reference.md](gloam-style-reference.md); characters per [focus-spirits-character-bible.md](focus-spirits-character-bible.md)._

## How to use
1. Paste a character's **prompt** + the shared **negative prompt** below.
2. **Anchor with the approved references:** in Midjourney add `--sref` with [knit.png](knit.png), [moss.png](moss.png), [sprout.png](sprout.png) (`--sw 200` if results drift); in SD use img2img/IP-Adapter from the closest of the three at ~0.5–0.65 denoise.
3. Generate variations, pick the strongest, then iterate the prop + glow.
4. Optionally append an **evolution-stage modifier** (bottom of this doc) to explore Spark / Glow / Radiant.
5. ⚠️ These are the **dark-room "beauty" prompts** — for concept art, blind-box reveal art, and marketing. **Do NOT feed these to Meshy** (the dark background + glow + steam wreck the mesh). For the **3D-model inputs**, use the clean model-sheet prompts in [midjourney-meshy-input-prompts.md](midjourney-meshy-input-prompts.md). The ownable asset comes from **Meshy + substantial Blender authoring** → USDZ (see [artist-commission-brief.md](artist-commission-brief.md)).

## Shared negative prompt (use with every character)
> neon, oversaturated, sharp edges, scary, busy detail, realistic human, limbs with fingers, glossy plastic, text, watermark, harsh lighting, bright background

## Shared style block (already baked into every prompt below)
> …rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its glow pooling warm light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

## ⚠️ Eyes: open by default (updated 2026-06-24)
Every Gloam **rests with open dot eyes** (present, content). The cozy closed/half-closed "ritual" look is an **animated "savor" beat** in-app (eyes close → savor → reopen), **not** the base art. So the prompts below all generate the **open-eyed** default; for the beat, make a separate closed "savor" variant by editing only the eyes.
- **All 12 standard Gloams below are written open-eyed** — including the ones whose ritual is a closed/half look (Steep savoring, Wick drowsy, Hum vibing, Dawn waking, Tide breathing). Those closed looks are the *beat*, captured as a variant, not the base art.
- **Identity-sleeper, keep closed:** **Lull** — the secret. Fully asleep, always — and now given a **special form** (in pajamas, sleeping in a tiny bed). This is a deliberate secret-tier exception to the silhouette + one-prop rules (Secret = "unique form," per the character bible).

See [gloam-style-reference.md](gloam-style-reference.md) §2 for the rule.

---

## Commons

### 1 · Steep — warm tea (amber)
> A small dumpling-shaped spirit creature called "Steep," cozy tea theme, soft cream-oat body, two small black dot eyes softly open and gently content, tiny content smile, soft rosy blush cheeks, tiny nub arms wrapped around a tiny ceramic tea cup with a thin curl of steam resting against its front, a warm amber glow from within, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its amber glow pooling warm light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.
>
> **Steep-only note:** default is **open** dot eyes — no special eye negative needed (the shared negative is enough). The open-eyed generation is now exactly what you want for the base art.
>
> _**Want the closed "savor" variant** (for the in-app eyes-close beat)? Don't re-roll from scratch — edit the approved open-eyed image directly:_
> - _Midjourney: open the image → **Vary (Region)**, brush over just the eyes, and prompt only "eyes gently closed, two thin downward-curved lines". Everything else stays identical._
> - _Or grab the image's **seed** (envelope reaction / job info) and re-run with `--seed <n>` and the closed-eye phrasing — a minimal prompt change on the same seed keeps the composition._
> - _Or pass the favorite image as both image prompt and `--cref` (character reference) — the prompt overrides the eyes while cref holds the body. (In 3D, open/closed/half become **face blendshapes** authored in Blender — see [artist-commission-brief.md](artist-commission-brief.md) Plan A.)_

### 2 · Page — reading (cream)
> A small dumpling-shaped spirit creature called "Page," cozy reading theme, soft warm sand-colored body, two small black dot eyes looking gently downward as if reading, tiny content smile, soft rosy blush cheeks, a tiny open book propped against the front of its body, a soft cream-white glow from within like a reading lamp, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its cream glow pooling warm light on the surface beneath it and the book's pages, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 3 · Wick — candlelight (orange flame)
> A small dumpling-shaped spirit creature called "Wick," cozy candlelight theme, soft ivory wax-like body with a gently rounded slightly melted top, two small black dot eyes open with a soft drowsy warmth, a tiny content smile, soft rosy blush cheeks, no prop — a small soft orange candle-flame glow rising from the very top of its head like a living candle, the flame as its inner light source, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its flame-light pooling warm orange light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 4 · Sprout — houseplants (green) ✅ approved — see [sprout.png](sprout.png)
> A small dumpling-shaped spirit creature called "Sprout," cozy houseplant theme, soft cream-sage body, two small black dot eyes, tiny gentle smile, soft rosy blush cheeks, a single small two-leaf seedling growing from the top of its head, a soft warm cream-gold glow from within with a hint of fresh green at the leaves, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its glow pooling warm light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 5 · Knit — blanket cozy (dusty rose) ✅ approved — see [knit.png](knit.png)
> A small dumpling-shaped spirit creature called "Knit," cozy blanket theme, soft cream body wearing a dusty-rose knitted band like a tiny sweater around its lower half, two small black dot eyes, tiny content smile, soft rosy blush cheeks, tiny nub arms, a small ball of yarn with a loose trailing thread resting on the ground beside it, a warm peach-rose glow from within, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile felt-like material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its glow pooling warm light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 6 · Hum — lofi beats (lavender)
> A small dumpling-shaped spirit creature called "Hum," cozy lofi music theme, soft pale lilac body, two small black dot eyes open and relaxed, softly content as it bobs to the beat, tiny content smile, soft rosy blush cheeks, tiny rounded headphones resting over the top of its head, a soft lavender glow pulsing from within, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its lavender glow pooling soft light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 7 · Drip — rainy day (soft blue)
> A small dumpling-shaped spirit creature called "Drip," cozy rainy-day theme, soft pale blue-grey body, two round open black dot eyes gazing softly upward, peaceful daydreaming expression, soft peach blush cheeks, a single small glowing raindrop hovering just above its head, a soft cool blue glow from within, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing softly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room like a windowsill on a rainy night, its blue glow pooling cool light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

---

## Rares (two-tone glow + subtle floating particles)

### 8 · Dawn — sunrise calm (peach→gold gradient)
> A small dumpling-shaped spirit creature called "Dawn," cozy sunrise theme, soft warm cream body with a faint peach gradient, two small black dot eyes softly open and just waking, serene tiny smile, soft rosy blush cheeks, no prop — its identity is a gentle two-tone inner glow shifting from soft peach at the base to pale gold at the top like first light, a few tiny warm light particles floating around it, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing warmly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its peach-gold glow pooling warm light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 9 · Moss — forest quiet (deep green, spores) ✅ approved — see [moss.png](moss.png)
> A small dumpling-shaped spirit creature called "Moss," quiet forest theme, soft pale cream-green body with mossy speckled green patches over its lower half, two small black dot eyes, still peaceful expression with a soft tiny pout, warm peach blush cheeks, no prop — tiny glowing green spores drifting slowly around and above it like fireflies, a soft green two-tone glow from within, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing softly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark forest-quiet room, its green glow and spores pooling soft light on the surface beneath it, deep dark olive-black softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 10 · Frost — winter stillness (pale-blue shimmer)
> A small dumpling-shaped spirit creature called "Frost," winter stillness theme, soft snow-white body with a faint icy pale-blue sheen, two small black dot eyes, perfectly still serene expression with the faintest hint of a smile, soft cool pink blush cheeks, no prop — a pale-blue shimmering two-tone glow from within like moonlight on snow, a few tiny soft snowflake sparkles drifting around it, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing softly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark winter-night room, its icy glow pooling cool light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

---

## Epics (animated aura — render the aura as rich layered light)

### 11 · Tide — ocean breathing (wave aura)
> A small dumpling-shaped spirit creature called "Tide," calm ocean theme, soft pale seafoam body, two small black dot eyes softly open and serene, breathing slowly with the waves, tiny serene smile, soft peach blush cheeks, no prop — a flowing aura of soft teal and deep-blue light curling around and above its body like a slow rolling wave, gentle layered ribbons of luminous water-light with a few tiny glowing bubbles floating upward, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing softly from within like a night-light with soft subsurface scattering, sitting on the ground in a dark cozy room, its teal glow pooling rippling light on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

### 12 · Aurora — northern lights (color-shifting aura)
> A small dumpling-shaped spirit creature called "Aurora," northern-lights theme, soft pale dusk-grey body, two small black dot eyes gazing softly upward in quiet wonder, tiny serene smile, soft pink blush cheeks, no prop — a luminous aurora-borealis aura of soft shifting green, violet and pink light ribbons flowing above and around its body, layered translucent curtains of light with a few tiny star-like particles, rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing softly from within like a night-light with soft subsurface scattering, sitting on the ground beneath a dark night-sky-like room, its aurora light pooling shifting color on the surface beneath it, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, serene and cozy, centered, full body, square format.

---

## Secret

### ★ · Lull — 3am quiet / sleep (white body, star-and-moon pajamas, asleep in bed)
> A small dumpling-shaped spirit creature called "Lull," deep-night sleep theme — the secret, most special Gloam. Soft **white / cream body** like the other Gloams. **It wears cozy dark-blue pajamas patterned with little pale-gold stars and crescent moons, and a matching dark-blue star-and-moon nightcap with a soft drooping tip, fast asleep tucked under a small knitted blanket in a tiny cozy bed,** two small black dot eyes fully closed in peaceful sleep, the gentlest sleeping smile, soft muted blush cheeks. A quiet silvery-indigo moonlight glow breathes softly from within, a faint crescent-moon glimmer above, and a few tiny star sparkles drifting around it like a dream. Rendered as a soft 3D illustration of a tiny squishy toy-like creature, matte tactile material, glowing softly from within like a night-light with soft subsurface scattering, the little bed resting in an almost-black 3am room, its soft glow pooling faint silver-indigo light around the bed, deep dark softly-vignetted background, shallow depth of field like a macro photograph of a small figurine, low saturation, dreamy serene and cozy, centered, full body, square format.
>
> **Lull-only note:** Lull has a **white body like the others** — its identity is the **dark-blue star-and-moon pajamas + nightcap + bed**, not a special body. As the **secret** it deliberately breaks the shared rules: it sleeps **in a tiny bed** (not sitting on the ground) and stacks **multiple props** (bed + blanket + pajamas + nightcap). That's intentional "unique form" for the chase character. Its default stays **eyes closed / asleep** (no open-eye variant, no savor beat). Expect a richer human-commission later (more layers: `bed`, `blanket`, `pajamas` (with star/moon pattern), `nightcap`, `body`, `glow`, `sparkles`).

---

## Evolution-stage modifiers (append to any prompt)
- **Stage 1 · Spark:** _…smallest and rounder, very dim faint inner glow, no prop or simplest version of the prop, no particles, sleepy newly-awakened expression._
- **Stage 2 · Glow:** _…slightly larger, noticeably brighter inner glow, prop fully present, a few faint floating light particles._
- **Stage 3 · Radiant:** _…full form, rich layered radiant aura, prop at its most detailed, soft ambient particles all around, content gentle smile, showpiece quality._

## Consistency tips
- Anchor every generation on the three approved picks (`--sref knit.png moss.png sprout.png` / img2img) — see [gloam-style-reference.md](gloam-style-reference.md) for which pick anchors what.
- One identity feature per Gloam: a prop **or** a body texture **or** an aura — never stacked (per the style reference). **Exception: Lull (secret)** — white body, but its bed + star-and-moon pajamas + nightcap is a deliberate "unique form" only the secret gets.
- Faces share a fixed vocabulary (dot eyes + tiny mouth + blush). **Eyes are open by default** (present, content); each character's ritual closed/half look is an **animated "savor" beat**, not the base art — so generate open-eyed (Steep savoring, Dawn waking = beats, drawn open). **Exception: Lull stays fully asleep.** Vary freely as long as the mood stays serene → sleepy → quietly pleased.
- Keep saturation low — if a result looks neon, glossy, or sticker-like, regenerate; that's off-brand.
- AI output = ideation + Meshy input. The final 13 become **3D models via Meshy + Blender authoring** (copyright ownership), exported as rigged USDZ — not 2D drawings. See [artist-commission-brief.md](artist-commission-brief.md).
