# Landing Page — Checklist Roadmap (v2 — art-led, cinematic)

_Date: 2026-06-12 (v2) · Phase 1 of the [master roadmap](00-MASTER-ROADMAP.md). Build: code in `landing/` (this repo), designed + built with Claude, ~1 week. Deploys to **gloamapp.com** (secured ✅). Email backend + "founding flock" incentive decisions carry over from v1 Stage 1._

## Why v1 failed (don't repeat it)
1. **No assets:** 4 square Midjourney images with baked-in backgrounds were asked to carry an "art-driven" site. The art must be produced *for the web* first.
2. **No design phase:** prompt → code in one shot. Impressive sites lock their look and motion on paper before any code.
3. **"Animations" was a vibe, not a spec.** Now specified: a **cinematic scroll story** on a **living ambient page**.

**The principle: art first → design direction second → code third.** The goal is unchanged — GATE 1: **300+ signups in ~3 weeks** OR **≥25% conversion from one channel** OR one organically viral post.

---

## STAGE 1 — Midjourney asset sprint · ~1–2 days
Produce every image the site needs **before writing code**. All prompts inherit the locked style ([gloam-style-reference.md](gloam-style-reference.md)); anchor with `--sref` on your approved picks. File results into `landing/assets/raw/`.

- [ ] 1.1 **Hero Steep (the star).** Finish the closed-eyes Steep from [ai-image-prompts-series-1.md](ai-image-prompts-series-1.md) (Vary-Region the eyes on your favorite), then upscale to max resolution. This is the most important pixel on the site.
- [ ] 1.2 **Uniform portrait set (collection row).** Re-generate Steep, Knit, Moss, Sprout as a matched set — append this **uniformity suffix** to each character's existing prompt:
  > …photographed in an identical setup for a series: perfectly centered, identical creature scale and camera distance, identical plain near-black backdrop, identical soft warm light pool beneath, square format
  Use the same `--sref` (your hero Steep) for all four so they read as siblings. Existing knit/moss/sprout.png are the fallback if results drift.
- [ ] 1.3 **Wide cinematic scenes (hero + section backdrops):**
  > A vast dim cozy room at night, deep warm brown-black darkness with faint soft bokeh, a single tiny glowing dumpling-shaped spirit creature sitting small in the lower third of the frame, its warm amber glow pooling on the floor around it, enormous soft negative space above for text, soft 3D illustration, shallow depth of field like a macro photograph, low saturation, serene and cozy --ar 21:9
  Generate 2–3 variants (creature left / right / centered) so scenes differ down the page.
- [ ] 1.4 **Evolution triptych** (one creature, three brightnesses): re-roll your hero Steep with the Spark/Glow/Radiant stage modifiers from the prompts doc, on the same seed / via Vary so it's visibly the *same* creature. **Fallback:** one image + CSS glow intensity (works fine, scrubs smoothly).
- [ ] 1.5 **OG / social card source** — generate or crop a 1.91:1 scene (creature + room for the headline); final export 1200×630.
- [ ] 1.6 **Empty bokeh plates** (parallax background layers), no subject:
  > an empty dark cozy room at night, completely out of focus, deep brown-black gradient with a few faint warm bokeh light orbs, soft vignette, no subject, no creature, low saturation, moody and serene --ar 21:9
- [ ] 1.7 **"?" silhouettes need no generation** — darken the portrait set in CSS (`filter: brightness(0)` + overlay).
- [ ] 1.8 **Post-process everything:** crop out generator signatures · upscale · export **AVIF/WebP** (hero ≤350KB, plates ≤200KB, portraits ≤150KB) · into `landing/assets/`.
- [ ] 1.9 ⚠️ **The compositing trick (read before building):** glowing subjects can't be alpha-cut cleanly — don't try to remove backgrounds. Keep every image on its near-black backdrop and composite with **`mix-blend-mode: screen` / `lighten`** over the page's dark base — the blacks vanish, the glow blends, and it looks intentional.
- [ ] **Acceptance:** open all assets side by side — same palette, same darkness level, same warmth. If one sticks out, regenerate it now, not after it's coded in.

## STAGE 2 — Design direction on paper · ~half day
- [ ] 2.1 **Collect 3–5 reference sites** (godly.website, awwwards — search "dark", "scroll", "game"): steal scroll *grammar* from Apple product pages, warmth from cozy-game sites. Save links + one note each ("what I'm taking from this").
- [ ] 2.2 **Lock the tokens:** near-black warm background family + accent ambers from the style reference · display + body font pairing (soft rounded sans — e.g. Nunito/Quicksand, test against the art) · spacing scale · max content width.
- [ ] 2.3 **Write the scroll storyboard** — the spine of the whole build. Scene by scene (copy carried from v1 — the words were fine, the look wasn't):
  | # | Scene | What happens on scroll | Copy |
  |---|---|---|---|
  | 1 | **Arrival** | Near-black. One firefly drifts. Headline fades up, hero Steep breathes into view, glow blooms, CTA rises | "Put your phone down. Light a little life up." → "Gloam blocks your distracting apps — every focus session you complete draws out a tiny glowing creature for your collection." → email field + **"Join the founding flock"** + "First 500 get an exclusive founding Gloam at launch." |
  | 2 | **The problem** | Scene dims further; faint cold phone-glow vignette | "Your phone eats your evenings." |
  | 3 | **How it works** | Pinned section; 3 beats swap as you scroll | ① Choose apps to hush ② Finish your session — your streak grows ③ Open a blind box, meet your new Gloam |
  | 4 | **The collection** | Portrait cards float in staggered; "?" silhouettes follow | Names + one-line personalities; "Series 1: thirteen Gloams. One is secret." |
  | 5 | **Evolution** | Glow bloom scrubbed by scroll: Spark→Glow→Radiant | "Keep your streak and your companion grows brighter. Break it, and they just dim — never die. Gloam doesn't punish." |
  | 6 | **Send-off** | Quiet full-bleed scene, big centered line, final CTA + footer (Privacy · hello@gloamapp.com · © 2026 Gloam) | "No guilt graphs. No dead trees. Just a little world that lights up when you put your phone down." |
- [ ] 2.4 **Mobile storyboard note per scene** — what simplifies on a phone (no pinning, shorter scenes, same art).

## STAGE 3 — Technical foundation · ~1 day
- [ ] 3.1 Scaffold `landing/`: **Vite + vanilla TypeScript** (no framework — one page), folders `assets/ src/scenes/ src/lib/`.
- [ ] 3.2 Install the motion stack: **GSAP + ScrollTrigger** (pinning, scrubbing) + **Lenis** (smooth scroll). This combo is the difference between "vibe coded" and cinematic.
- [ ] 3.3 Build the **ambient base layer** first: bokeh plate background, a small custom `<canvas>` particle system (~30 fireflies, slow drift), and a cursor-glow (lerped radial gradient trailing the pointer). The page should feel alive *before any content exists*.
- [ ] 3.4 **`prefers-reduced-motion` path from day one:** no pinning, no particles, simple fades — not an afterthought.
- [ ] 3.5 Asset loading: preload scene-1 images, lazy-load the rest; dark blur-up placeholders so nothing ever flashes white.

## STAGE 4 — The cinematic scroll story · ~2 days
Implement the Stage 2 storyboard **one scene at a time, hero first** — get scene 1 reviewed and *impressive* before touching scene 2 (it sets the quality bar and the reusable patterns).
- [ ] 4.1 Scene 1 Arrival: pinned hero, breathing creature (slow scale + glow loop), headline fade-up, CTA rise. **Review checkpoint — does a screenshot pass as brand art?**
- [ ] 4.2 Scene 2 Problem: scrub-driven darkening + cold vignette.
- [ ] 4.3 Scene 3 How-it-works: ScrollTrigger pin + 3 swapping beats (fade/slide, no carousel).
- [ ] 4.4 Scene 4 Collection: staggered card float-ins; "?" cards after.
- [ ] 4.5 Scene 5 Evolution: glow intensity scrubbed by scroll progress across the triptych (or CSS-filter bloom on one image).
- [ ] 4.6 Scene 6 Send-off + second form.
- [ ] 4.7 **Mobile pass per scene** (per 2.4) — test on your real iPhone, not devtools.

## STAGE 5 — The living ambient layer · ~1 day
The page as a quiet toy. Rule: **"calm, never loud" applies to motion too** — effects should be missable.
- [ ] 5.1 Fireflies subtly attracted toward the cursor (capped speed; they wander, not chase).
- [ ] 5.2 Collection cards brighten + lift slightly on hover; their glow pool grows.
- [ ] 5.3 Gentle mousemove parallax between scene layers (plate vs creature vs text, a few px).
- [ ] 5.4 The hero creature reacts once to the visitor's *first* scroll or click (a slightly brighter pulse) — a hello, not a gimmick.
- [ ] 5.5 Idle = everything still breathes (creature pulse, particle drift) so even a paused tab feels alive.

## STAGE 6 — Conversion plumbing · ~half day
- [ ] 6.1 Email form → **Buttondown / MailerLite / Loops** POST endpoint (constant at the top of one file). Double opt-in ON. Don't store emails yourself.
- [ ] 6.2 **Thank-you state:** "Your spot's saved. Gloams come out faster in groups — send a friend:" + copy-link button.
- [ ] 6.3 Welcome email: thanks + one piece of art + "you'll hear from us at TestFlight."
- [ ] 6.4 **OG/Twitter meta** with the Stage 1.5 OG image — test on opengraph.xyz (most clicks come from how the card looks in iMessage/Discord/X).
- [ ] 6.5 Favicon (Steep silhouette) + title "Gloam — focus & collect cozy creatures" + Privacy Policy link in footer (required by GDPR/PIPEDA; emails used for launch updates only).
- [ ] 6.6 **Plausible analytics** + a custom event on signup; UTM-tag every link you'll post (`?utm_source=tiktok/reddit/x`).

## STAGE 7 — Performance & polish gate · ~half day
- [ ] 7.1 **60fps scroll on a real iPhone** — if a scene janks, simplify it (cap particle count, `will-change`, never animate layout properties).
- [ ] 7.2 Load <2s on 4G; check total image weight; Lighthouse pass.
- [ ] 7.3 Reduced-motion audit + keyboard/contrast basics.
- [ ] 7.4 **The squint test:** screenshot 5 random scroll positions — every one should pass as brand art. Any frame that looks like a generic SaaS page gets reworked.

## STAGE 8 — Deploy + traffic + measurement · ongoing
- [ ] 8.1 Vercel project rooted at `landing/`; connect **gloamapp.com**; verify OG card + analytics on production.
- [ ] 8.2 **Post with UTM links:** TikTok/Reels (the art + "I'm building an app where focusing hatches these…"), Reddit (r/productivity, r/digitalminimalism, r/iosapps — genuine "would you use this?", not ad-speak), X/Threads build-in-public.
- [ ] 8.3 **The page itself is content:** screen-record the scroll story — that's a TikTok.
- [ ] 8.4 DM/interview 10–15 signups (18–30) — the qualitative half of GATE 1.
- [ ] 8.5 Weekly: conversion by channel, double down on what converts. **GATE 1 pass = 300+ signups in ~3 weeks OR ≥25% conversion from a channel OR one viral post (>50k views, strong saves).** Weak everything → rework the hook, not more polish.

---

## Cut list (still no — this is a brand-led demand test, not a product site)
- ❌ Multiple pages / nav bar / blog · ❌ pricing · ❌ feature grids · ❌ fake testimonials/logos · ❌ app-store badges · ❌ autoplaying sound · ❌ long "about me"
- ❌ **Motion scope creep:** if an effect needs a library beyond GSAP/Lenis or a day of tuning, it's out.

## Timeline summary
Assets 1–2d → design direction 0.5d → foundation 1d → scroll story 2d → ambient layer 1d → plumbing + polish 1d → deploy. **~6–7 working days to live.**
