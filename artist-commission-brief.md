# Commissioning the Human Artist — Exact Playbook

_Date: 2026-06-09 · How to hire and brief the illustrator who finalizes Steep (and later the other 12 Gloams). Follow top to bottom; copy-paste blocks are marked._

## Why you're doing this (1-paragraph refresher)
Your AI generations are exploration, not product: (1) pure-AI art **isn't US-copyrightable** and these characters are your core IP; (2) AI can't hold one character consistent across 13 figures × 3 stages; (3) the app needs **layered, animation-ready files** for Rive, which Midjourney can't produce. The artist's job is to **redraw Steep as original artwork in the approved style and hand you cleanly separated layers.**

## What you're commissioning NOW (and what you're not)
- ✅ **Steep only** — one character, 3 evolution stages, layered files (the vertical slice).
- ❌ Not the other 12 yet. Validate the loop first; then offer the same artist a series deal (consistency + bulk price).

---

## STEP 1 — Assemble the reference pack (~30 min)
Put these in one folder / Google Drive link. This is what makes the brief unambiguous:

1. **Your favorite Steep generation** (the fuzzy squat one holding the glowing bowl) — label it `steep-pose-shape-ref.png`: _"this is the body, pose, material, lighting."_
2. **The closed-eyes "STEEP" illustration** — label it `steep-expression-ref.png`: _"this is the facial expression only."_
3. [knit.png](knit.png), [moss.png](moss.png), [sprout.png](sprout.png) — _"siblings in the series; the style system."_
4. [gloam-style-reference.md](gloam-style-reference.md) — the locked style rules (export as PDF so it reads outside an IDE).
5. [art-brief-hero-gloam-steep.md](art-brief-hero-gloam-steep.md) — Steep's character spec + the 3-stage table.
6. The Series 1 roster table from [focus-spirits-character-bible.md](focus-spirits-character-bible.md) — so they see where this is going (and price the series).

## STEP 2 — Find 3–5 candidate artists (~1–2 evenings)
You are NOT looking for a generic "logo/anime portrait" artist. Search for artists who **prepare character art for animation** — they already understand layer separation.

- **Where:** Fiverr & Upwork (fastest), ArtStation / Behance / X (higher ceiling, slower).
- **Search terms that find the right people:** `character design for animation`, `Live2D art separation`, `Spine 2D character layers`, `Rive character`, `game character cut-out rigging ready`, `cozy mascot character design`.
- **Portfolio must show:** (a) soft/cute creature or mascot work close to your style, (b) at least one project delivered as **separated layers for Live2D/Spine/Rive** (ask explicitly), (c) consistent character across multiple poses/variants.
- **Budget reality** (master roadmap allots $300–1,500 for all art): expect **~$150–600** for Steep done properly (3 stages + layers + style notes) on Fiverr/Upwork; boutique/Western freelancers run higher. If a quote is under ~$80 for all of it, quality or layer-discipline will probably disappoint.

**Copy-paste first message (send to each candidate):**
> Hi! I'm building a cozy iOS app with a series of 13 small collectible glowing creatures. I have an approved style (AI concept refs — you'd be redrawing as original art, not tracing) and need the first hero character finalized: 1 character, front view, 3 "evolution" brightness stages, delivered as separated layers (body / face parts / glow / prop / particles) ready for animation in Rive — similar prep to Live2D/Spine cut-out work. Full copyright transfer, no-AI-tools clause. Could you share (1) an example of layered-for-animation work you've delivered, (2) your price + turnaround for this single character, and (3) a rough per-character price if we continue with the remaining 12 afterward?

Shortlist by replies. If torn between two, pay both for the flat test (Step 3) — $100 to de-risk a $1,500 series is cheap.

## STEP 3 — Paid test piece (~3–5 days, ~$50–150)
Before the full commission, pay for ONE flat (non-layered) image: **"Steep, Radiant stage, front view, on the dim background — match the reference pack."**
- Judge: did they nail the squat silhouette, the closed eyes, the inner glow, the matte squishy material? Does it sit next to knit/moss/sprout like family?
- One revision round, then decide. If it's wrong in a way they don't *see*, switch artists — style blindness doesn't fix itself.

## STEP 4 — The full commission (copy-paste brief)
Send the chosen artist this spec verbatim (plus the reference pack):

> **Job: finalize "Steep" — 1 character, 3 stages, animation-ready layers**
>
> **A. Master art (Radiant stage, front view).** Redraw Steep as your original artwork matching the reference pack: squat dumpling body (wider than tall), tiny nub arms/feet, eyes peacefully closed (two thin downward curves), tiny smile, rosy blush, holding a small ceramic cup with steam, lit from within (warm amber). Canvas **2048×2048 px minimum**, square.
>
> **B. Layer separation (the critical part).** Deliver the master as a layered file where each element below is its OWN layer, **fully painted even where overlapped** (e.g. the body is complete behind the cup), so each can move independently:
> 1. `body` (incl. arms + feet)
> 2. `eyes` · 3. `mouth` · 4. `blush` (separate, for expression animation)
> 5. `glow_inner` (the internal light, as a separate soft layer on screen/additive blend)
> 6. `glow_pool` (the warm light on the ground)
> 7. `prop_cup` · 8. `prop_steam`
> 9. `particles` (floating motes, used in later stages)
> 10. `shadow` (ground contact)
>
> **C. The other two stages.** Spark (smaller, dim, plain cup, no steam/particles, sleepier) and Glow (mid: brighter, steam appears, faint particles) — as **variant layers/adjustments of the same character**, not redrawn from scratch. Same layer structure.
>
> **D. Style sheet (1 page).** Exact palette hexes, proportion guides (head-to-body ratio, eye spacing), glow treatment rule, do/don't thumbnails — so the next 12 characters match.
>
> **E. File delivery.** Layered **PSD** (or Affinity/Procreate with intact layers) + **each layer also exported as individual transparent PNG** at full resolution, named `steep_<stage>_<layer>.png` (e.g. `steep_radiant_glow_inner.png`) + flattened PNG composite of each of the 3 stages + one composite on the dim-room background.
>
> **F. Terms.** 2 revision rounds included on the master, 1 on stages. **Full copyright assignment / work-for-hire** in writing on final payment (you may show it in your portfolio after the app launches). **No generative-AI tools** anywhere in the deliverables — must be 100% human-made (this is a legal requirement for us, not a preference). Timeline: ~2 weeks.

## STEP 5 — Contract essentials (don't skip)
Upwork/Fiverr terms cover basics, but ensure these 4 are in writing (the platform message thread counts):
1. **IP transfer:** "All deliverables are work-made-for-hire; all rights, including copyright, transfer to Adam Tsang upon final payment." (Without this, on Fiverr/Upwork default terms vary — state it explicitly.)
2. **No-AI warranty:** artist warrants deliverables are human-created without generative AI. (Protects your copyright registration later.)
3. **Revisions defined** (per Step 4F) and a **kill fee** (~30–50% if you cancel after the master is approved).
4. **Source files included** (layered PSD), not just exports.

## STEP 6 — Acceptance checklist (before final payment)
- [ ] Squint test: reads as a glowing dumpling at thumbnail size; sits beside knit/moss/sprout as family.
- [ ] Eyes are closed curves, squat silhouette, all style-reference rules obeyed.
- [ ] Open the PSD: every layer from the list exists, named right, **complete where overlapped** (hide the cup — is the body whole behind it?).
- [ ] `glow_inner` and `glow_pool` are separate and the character still reads with them hidden (Rive will animate their opacity).
- [ ] All 3 stages clearly the same character, brighter.
- [ ] Style sheet received; PNGs named per convention; copyright assignment confirmed in writing.

## Later — the series deal (after the loop validates)
Offer the same artist the remaining **12 characters at a per-character rate** (typically 20–40% below the single price), batched: 6 commons → review → 3 rares + 2 epics + secret. Same layer spec; their own style sheet keeps them honest.
