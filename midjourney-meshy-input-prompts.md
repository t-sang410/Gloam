# Midjourney → Meshy Input Prompts (Model Sheets) — Series 1

_Date: 2026-06-25 · The **clean model-sheet prompts** that feed Meshy (image→3D). These are DIFFERENT from the dark-room "beauty shots" in [ai-image-prompts-series-1.md](ai-image-prompts-series-1.md) — those are for marketing/reference; **these** are for building the 3D models. Full pipeline: [3d-art-pipeline-guide.md](3d-art-pipeline-guide.md)._

## Why these are different
Meshy builds geometry **from the picture**. Dark backgrounds, glow, bloom, steam, and dramatic shadows **confuse the mesh** → melted blobs. So a model sheet is **flat, evenly lit, plain grey background, full body, facing forward, A-pose**. Ugly but clear. The pretty glow comes later from Blender's **emission material**.

## 🚨 The one rule that saves you hours: generate the SOLID form only
**Do NOT prompt for glow, steam, spores, auras, sparkles, flames, fire, or floating particles.** Generate just the **solid body + solid prop**. Everything luminous or wispy is added in Blender (emission + particle systems). If a Gloam's identity is an aura (Tide, Aurora, Frost, Moss, Dawn), its model sheet is **just the plain dumpling** — the aura is a Blender pass.

## How to use
1. Paste a character prompt below + the **`--no` line** (next section) → generate a batch.
2. Pick the one with the **clearest silhouette + most symmetric, upright pose**. Upscale to a clean high-res image (aim ≥1024px, 2048px better).
3. Feed it to Meshy (Image→3D). Settings: Meshy 6, **Standard** mode + **Quad** topology (NOT Low-Poly — it flattens organic blobs), **Symmetry ON**, **Image Enhancement OFF**, then **Remesh** to ~15–40k. Use **Multi-view** (predicts back/sides from your one image). See the pipeline guide Stage 2.
4. Once a character's design is locked, optionally make a **turnaround** (last section) and use Meshy **Multi-view** for a better mesh.

> 💡 **Already have a render you love** (like your approved `steep.png`)? You don't have to regenerate. Feed it **straight into Meshy** (lighten the background to plain grey first, or trust Meshy's auto-segmentation), or use it as a Midjourney **image prompt + `--cref`** to spin out a cleaner model-sheet version of the *same* character. A good existing image is just as valid an input — these prompts are for generating from scratch.

## Shared model-sheet tail (already baked into each prompt below)
> _…simple soft 3D toy figure, full body, standing upright and facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw_

## Shared negatives — put these in Midjourney's `--no` (NOT in the prompt text!)
⚠️ In Midjourney, negatives go in the **`--no` parameter**, not the prompt body. If you paste the list into the prompt, MJ tries to **add** those things (dark background, glow, steam…) — a very common cause of "it's not working." Append this to every prompt:
> `--no dark background, glow, bloom, dramatic lighting, strong shadows, scenery, multiple characters, action pose, fire, smoke, steam, floating parts, text, watermark, glossy`

---

## Commons

### 1 · Steep — warm tea
> A small round dumpling-shaped cozy creature called "Steep," soft cream-oat matte body, two tiny dot eyes open and content, tiny smile, soft blush, holding a small simple ceramic tea cup against its front (cup solid, no steam) — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 2 · Page — reading
> A small round dumpling-shaped cozy creature called "Page," soft warm sand matte body, two tiny dot eyes open and content, tiny smile, soft blush, a small closed-ish open book held flat against its front — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 3 · Wick — candlelight
> A small round dumpling-shaped cozy creature called "Wick," soft ivory matte body, two tiny dot eyes open and calm, tiny smile, soft blush, a small solid candle-flame-shaped tip sitting on the top of its head (solid shape, NOT fire, no glow) — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 4 · Sprout — houseplant
> A small round dumpling-shaped cozy creature called "Sprout," soft cream-sage matte body, two tiny dot eyes open and content, tiny smile, soft blush, a single small two-leaf seedling growing from the top of its head — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 5 · Knit — blanket / cozy
> A small round dumpling-shaped cozy creature called "Knit," soft cream matte body wearing a dusty-rose knitted band around its lower half like a tiny sweater, two tiny dot eyes open and content, tiny smile, soft blush, a small ball of yarn resting on the ground beside it — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 6 · Hum — lofi beats
> A small round dumpling-shaped cozy creature called "Hum," soft pale lilac matte body, two tiny dot eyes open and relaxed, tiny content smile, soft blush, small rounded headphones resting over the top of its head — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 7 · Drip — rainy day
> A small round dumpling-shaped cozy creature called "Drip," soft pale blue-grey matte body, two tiny dot eyes open and gently daydreaming, tiny smile, soft blush, a single small solid rounded raindrop shape resting on the top of its head (solid, no glow) — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

---

## Rares

### 8 · Dawn — sunrise calm _(no prop — glow added in Blender)_
> A small round dumpling-shaped cozy creature called "Dawn," soft warm cream matte body, two tiny dot eyes softly open as if just waking, serene tiny smile, soft blush, no prop, plain simple body — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 9 · Moss — forest quiet
> A small round dumpling-shaped cozy creature called "Moss," soft pale cream-green matte body with subtle mossy speckled green patches over its lower half, two tiny dot eyes open with a soft neutral expression, soft blush, no prop — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 10 · Frost — winter stillness _(no prop — sparkles added in Blender)_
> A small round dumpling-shaped cozy creature called "Frost," soft snow-white matte body with a faint cool pale-blue tint, two tiny dot eyes open and serene, faint tiny smile, soft cool blush, no prop, plain simple body — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

---

## Epics

### 11 · Tide — ocean breathing _(no prop — wave aura added in Blender)_
> A small round dumpling-shaped cozy creature called "Tide," soft pale seafoam matte body, two tiny dot eyes open and serene, tiny smile, soft peach blush, no prop, plain simple body — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

### 12 · Aurora — northern lights _(no prop — aura added in Blender)_
> A small round dumpling-shaped cozy creature called "Aurora," soft pale dusk-grey matte body, two tiny dot eyes open gazing gently, tiny serene smile, soft pink blush, no prop, plain simple body — simple soft 3D toy figure, full body, standing upright facing forward, A-pose with little arms slightly away from the body, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

---

## Secret

### ★ · Lull — 3am sleep _(special; bed is modeled separately)_
Lull is the exception: **eyes closed (asleep)** and it wears an outfit. **Generate ONLY the creature** (in pajamas) as the Meshy input — the **bed + blanket are separate objects** you generate/model on their own and assemble in Blender (don't try to get Meshy to build a creature-in-a-bed in one shot).

**Lull creature (Meshy input):**
> A small round dumpling-shaped cozy creature called "Lull," soft white matte body, wearing cozy dark-blue pajamas patterned with small pale-gold stars and crescent moons, and a matching dark-blue star-and-moon nightcap with a soft drooping tip, two tiny dot eyes closed peacefully asleep, the gentlest sleeping smile, soft muted blush, in a calm relaxed standing pose — simple soft 3D toy figure, full body, facing forward, even soft studio lighting, flat plain light-grey background, no shadows, no glow, no bloom, matte surface, centered, whole character in frame, clean and simple --style raw

**Lull bed (separate Meshy input or model directly in Blender):**
> A small simple cozy bed with a soft pillow and a folded knit blanket, plain wooden frame, child-toy proportions, soft matte materials — simple soft 3D toy object, full view, even soft studio lighting, flat plain light-grey background, no shadows, no glow, centered, clean and simple --style raw

---

## Multi-view / turnaround prompt — use AFTER a character's design is locked

Once you've picked a character's final front design (the face + proportions are locked), generate a **turnaround** so Meshy's **Multi-view** can build a far more accurate mesh. Two ways:

**Option A — one turnaround image (fastest):**
> Character turnaround model sheet of [CHARACTER NAME + one-line description, e.g. "Steep, a cream dumpling creature holding a tea cup"], the SAME character shown in a row from three angles — front view, side view, back view — identical design, proportions, and colors in every view, A-pose, even flat studio lighting, plain light-grey background, no shadows, no glow, consistent scale and framing across all three, clean 3D toy reference sheet --style raw

**Option B — separate consistent views (most reliable):**
Generate each view on its own, locking consistency to your approved front image:
> [front model-sheet prompt above] … **side view, profile, facing right** --cref <URL-of-your-locked-front-image>
> [front model-sheet prompt above] … **back view, from behind** --cref <URL-of-your-locked-front-image>

Then in Meshy: enable **Multi-view** and upload **front + side + back** (Meshy likes consistent camera distance, lighting, and background across the shots — which the model-sheet tail already enforces).

**Consistency tips (fighting Midjourney drift at the source):**
- Lock **Steep first**, then make every other Gloam with `--cref <Steep-front>` + `--sref knit.png moss.png sprout.png` so body shape/material/proportions stay in the family. Only **color + prop** change per character.
- Turnarounds are never perfectly consistent — that's fine. **Blender Stage 3.2** (the conformance checklist in [3d-art-pipeline-guide.md](3d-art-pipeline-guide.md)) is where you finish enforcing consistency.
- If a turnaround's back/side drifts too much, just use the **clean front** alone — a single good front view still makes a usable Meshy mesh.

---

## Quick reference — what's a prop vs a Blender pass

| Gloam | Solid prop to generate | Added in Blender (don't prompt) |
|---|---|---|
| Steep | tea cup | steam, amber glow |
| Page | open book | cream glow |
| Wick | solid candle-flame tip | flame light, orange glow |
| Sprout | two-leaf seedling | cream-gold glow |
| Knit | knit band + yarn ball | peach-rose glow |
| Hum | headphones | lavender glow |
| Drip | solid raindrop | blue glow |
| Dawn | — | peach→gold two-tone glow, light particles |
| Moss | (body speckles) | green glow, drifting spores |
| Frost | — | pale-blue glow, snow sparkles |
| Tide | — | teal/blue wave aura, bubbles |
| Aurora | — | shifting aurora aura, star particles |
| Lull | pajamas, nightcap, (separate) bed + blanket | silvery-indigo glow, drifting star sparkles |
