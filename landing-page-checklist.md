# Landing Page — Checklist Roadmap

_Date: 2026-06-11 · Phase 1 of the [master roadmap](00-MASTER-ROADMAP.md): cheapest possible demand proof. Work top to bottom; check off as you go._

## The one goal (don't add more)
This page exists to answer **GATE 1: do strangers want this enough to give an email?** Everything on the page either pushes a visitor toward the waitlist signup or gets cut. Target: **a few hundred signups** and/or a **≥25% visitor→signup rate** from warm traffic (TikTok/Reddit clicks).

---

## STAGE 1 — Decisions before building · ~1 hour
- [x] 1.1 **Domain:** **gloamapp.com** (secured). Point it at the deployed page — a waitlist on a real domain converts better than a `*.vercel.app` URL.
- [ ] 1.2 **Build it in code with Claude (decided).** One static page: plain HTML/CSS/JS or Vite + Tailwind — no framework needed for a single scroll. Design + iterate with Claude Code, deploy free on **Vercel / Netlify / Cloudflare Pages** with gloamapp.com as the custom domain. Timebox unchanged: **~2 days to live** — code gives you full control of the glow aesthetic, but don't let polish delay the demand test.
- [ ] 1.3 **Pick the email collector** (coded page → you need a form backend, not a builder form): **Buttondown / Loops / MailerLite** (free tiers, give you a POST endpoint or embed, handle storage + export + automated welcome email) — or a **Tally form embed** as the zero-code fallback. Don't store emails yourself (no backend, no GDPR headache).
- [ ] 1.4 **Decide the incentive** for signing up now (pick one):
  - "Founding flock" — first 500 emails get an **exclusive founding-member Gloam** (or early-bird skin) at launch ⭐ recommended: on-brand, free to promise, creates urgency.
  - Early access / TestFlight priority.

## STAGE 2 — Page content, top to bottom · ~half a day
The page is ONE scroll, dark like the art (the page itself should feel like a Gloam scene — dim room, soft glow accents).

**Above the fold (visitors decide in ~5 seconds):**
- [ ] 2.1 **Hero visual:** your best creature art — Steep (or sprout.png until Steep's closed-eyes final exists), glowing on the dark background. The art IS the pitch; make it big.
- [ ] 2.2 **Headline = the emotional hook, not the mechanism.** Formula: outcome + cozy. Drafts to test: _"Put your phone down. Light a little life up."_ / _"Focus, and watch them glow."_ / _"The cozy way to break up with your screen."_ Avoid "screen-time management app" language.
- [ ] 2.3 **Subline = the loop in one sentence:** _"Gloam blocks your distracting apps — every focus session you complete draws out a tiny glowing creature for your collection."_
- [ ] 2.4 **ONE call-to-action:** email field + button (e.g. **"Join the founding flock"**), incentive stated under it ("First 500 get an exclusive founding Gloam"). No second CTA, no nav menu, no outbound links above the fold.
- [ ] 2.5 NO app-store badges (it doesn't exist yet), no fake "as seen on" logos.

**Below the fold (for the scrollers who need convincing):**
- [ ] 2.6 **How it works — 3 steps, illustrated:** ① Pick apps to hush + a focus length → ② finish the session (your phone stays locked, your streak grows) → ③ open a blind box, meet your new Gloam. Use phone-frame mockups (Figma/screenshot of a SwiftUI mock is fine — label nothing "actual gameplay").
- [ ] 2.7 **The collection tease:** show 3–4 Gloams (knit/moss/sprout + Steep) with names + one-line personalities, then **silhouettes with "?"** for the rest of Series 1 — the blind-box itch, on the page. Mention rarity ("…and one secret nobody's met yet").
- [ ] 2.8 **The evolution hook:** one image strip of Spark→Glow→Radiant: _"Keep your streak and your companion grows brighter. Break it, and they just dim — never die. Gloam doesn't punish."_
- [ ] 2.9 **One differentiator line** (vs Opal/Forest/one sec, without naming them): _"No guilt graphs. No dead trees. Just a little world that lights up when you look away from your screen."_
- [ ] 2.10 **Second email CTA** at the bottom (same form — people who scrolled are sold; don't make them scroll back up).
- [ ] 2.11 **Footer:** contact email, Privacy Policy link (required by GDPR/PIPEDA and by every form tool — generate one with a free template; state emails are only for launch updates), social handles (TikTok/X/IG) once they exist, "© 2026 Gloam".

## STAGE 3 — Conversion mechanics · ~2 hours
- [ ] 3.1 **Thank-you state** after signup: confirm + give a share action — _"Your spot's saved. Gloams come out faster in groups — send a friend:"_ + prewritten share link/text. (Each signup recruiting one more is your cheapest growth.)
- [ ] 3.2 **Welcome email (automated):** thanks + 1 piece of art + "you'll hear from us at TestFlight." Double opt-in ON (keeps the list clean and compliant in Canada/EU).
- [ ] 3.3 **Open Graph / social card:** when the link is pasted in iMessage/Discord/X it must show a Gloam + the headline (this is most of your click-through from social). Test with opengraph.xyz.
- [ ] 3.4 **Mobile-first check:** ≥90% of TikTok/Reddit traffic is on a phone. Hero art + headline + email field must fit one phone screen without scrolling. Test on your real iPhone, not just the builder preview.
- [ ] 3.5 **Speed:** compress the art (WebP/AVIF, <300KB each); the page should load in <2s on 4G. A cozy page that janks isn't cozy.
- [ ] 3.6 Favicon + page title ("Gloam — focus & collect cozy creatures").

## STAGE 4 — Measurement (or the test proves nothing) · ~1 hour
- [ ] 4.1 **Analytics:** Plausible ($9/mo) or the builder's built-in. You need: visitors, signup conversion %, traffic source.
- [ ] 4.2 **UTM-tag every link you post** (`?utm_source=tiktok` / `reddit` / `x`) so you learn *which channel* produces believers — that's Phase 10 intel, free.
- [ ] 4.3 **Define the numbers before launching** (so you can't rationalize after): GATE 1 pass = **300+ signups in ~3 weeks** OR **≥25% conversion from any single channel** OR one organically viral post (>50k views with strong saves/comments). Weak everything → rework the hook before building more app.
- [ ] 4.4 Optional: A/B the headline (trivial in code — random variant + log it as a Plausible custom event; or just swap weekly and compare conversion).

## STAGE 5 — Drive traffic (the page does nothing alone) · ongoing, per master roadmap Phase 1
- [ ] 5.1 **TikTok/Reels/Shorts:** post the art + hook ("I'm building an app where focusing hatches these…"); building-in-public + creature reveals. The approved art (knit/moss/sprout) is your content.
- [ ] 5.2 **Reddit:** r/productivity, r/digitalminimalism, r/iosapps — share as "I'm building this, would you use it?" (genuine, not ad-speak; Reddit smells marketing).
- [ ] 5.3 **X / Threads:** build-in-public thread with the art evolution.
- [ ] 5.4 DM/interview **10–15 target users** (18–30) from the signups — the qualitative half of GATE 1.
- [ ] 5.5 Check analytics **weekly**, double down on whichever channel converts.

---

## Cut list (tempting, but NO — this is a demand test, not a product site)
- ❌ Multiple pages / nav bar / blog
- ❌ Pricing section (nothing to sell yet)
- ❌ Feature grid of 9 icons (one loop, told once, well)
- ❌ Long "about me" (one line + photo at most)
- ❌ Anything that delays shipping past ~2 days of work

## Definition of done
Page live on **gloamapp.com**, loads fast on a phone, one clear CTA wired to a list that sends a welcome email, analytics counting, OG card pretty, first posts published with UTM links. Then it's a numbers game → GATE 1.
