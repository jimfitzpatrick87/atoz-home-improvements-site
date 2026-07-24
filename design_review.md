# Design Review — A to Z Home Improvements

- **Mode:** full
- **Date:** 2026-07-23
- **Reviewer:** design-review agent (taste / impeccable / emil lenses)
- **Target:** `index.html`, `styles.css`, `script.js`, `favicon.svg`
- **Register:** Brand / marketing, trust-first local-business sub-register (design is part of the product, but the job is credibility, not spectacle). Inferred from `PROJECT.md` + code; no `DESIGN.md` present.
- **Method:** Static source analysis. Per this agent's scope fences (no dev servers, no browser) and the absence of a browser tool in-session, the live page was **not** rendered; responsive behavior and the hamburger nav were assessed by reading the CSS media queries (960/720/560) and `script.js` directly, as requested. Contrast ratios computed from the sRGB WCAG formula.

## Context honored (intentional, NOT flagged)
Dependency-free / system-font stack, designed "coming soon" media placeholders, labeled testimonial placeholders, visual-only estimate form, interim low-res logo JPG, and the deliberately narrow business claims are all treated as constraints. This review critiques the **design quality** of those decisions, never their existence.

---

## Scorecard

| Pass | Lens | Verdict |
|---|---|---|
| 1 — Direction | taste / anti-slop | Design Read is correct and the palette dodges the obvious AI tells (no purple, no glass, real brand red). But the section cadence — eyebrow → h2 → intro → identical card grid, eight times — is the templated AI scaffold. Reads as "a competent local-business template," not yet a considered contractor identity. |
| 2 — Structure & quality (impeccable) | detector + a11y/heuristics | Detector: 3 warnings (1 side-stripe border on the absolute-ban list, 2 layout-property animations). Strong token system and semantics; the recurring `--gray` text color fails WCAG AA in ~5 places. Audit ~15/20. |
| 3 — Craft (emil) | interaction / motion | Solid guards (reduced-motion is done right), but plain `ease` everywhere instead of a custom ease-out curve, no `:active` press feedback, one uniform reveal on every element, and width/max-height animations. Several small misses, no disasters. |

**Detector raw output (`detect.mjs`):** `side-tab` at `styles.css:119`; `layout-transition` at `styles.css:190` and `styles.css:556`. Exit code 2 (findings). No false positives — all three are real.

**Answer to the color question:** The red system (`#c1272d`) is **safe**. Red on white = 5.84:1, red on cream = 5.12:1, white-on-red buttons = 5.84:1, red-dark hover = 7.89:1 — all pass AA for both body and large text. The contrast problem is **not** the red; it is the light gray (see P0-1).

---

## P0 — Must fix (broken / trust-damaging / absolute-ban)

### P0-1 — `--gray` (#7a7a7a) body text fails WCAG AA in multiple places
- **Where:** `styles.css` — `.media-placeholder` caption (`:337`, color `--gray`), `.gallery-item span` (`:386`), `.ba-slot figcaption` (`:405`), `.testimonial-quote` / `.testimonial-name` (`:410–411`), `.contact-key` label (`:507`), `.footer-legal` (`:527`). Rendered in `index.html` gallery tiles (`:207–212`), contact list keys (`:348–366`), footer (`:384`).
- **What's wrong:** `#7a7a7a` on white = **4.30:1**, on the placeholder cream-deep `#ece5d8` = **3.43:1**, on the ink footer = **4.05:1**. All below the 4.5:1 AA floor for normal text. The gallery labels ("Kitchen remodel", etc.) and placeholder captions are the most visible offenders.
- **Why it matters:** A trust-first contractor site aimed partly at older homeowners cannot ship sub-AA body text — it is exactly the audience most affected, and it is the first impression the owners will judge.
- **Fix:** Stop using `--gray` for text. Route all these to `--text-muted` (`#5c584f`, which measures 6–7:1 on these backgrounds and reads as the same "quiet gray" visually). Keep `--gray` only for genuinely decorative, non-text uses (glyph fills, star placeholders that are already `aria-hidden`). For `.contact-key` and `.footer-legal`, `--text-muted` or a slightly darkened gray token (`~#6a655c`) clears 4.5:1.

### P0-2 — Side-stripe accent border on `.disclosure` (absolute-ban match)
- **Where:** `styles.css:119` `border-left: 3px solid var(--red)`; renders on all four disclosure callouts (`index.html:201, 224, 248, 279`).
- **What's wrong:** A >1px colored border on one side of a callout/alert is on impeccable's absolute-ban list — the single most recognizable "AI built this" tell. It appears four times on the page.
- **Why it matters:** These disclosure notes are the honesty backbone of the demo (they tell the owner what is placeholder vs real). Rendering them in the most templated possible container undercuts the credibility they exist to protect.
- **Fix:** Rewrite the callout without the side stripe. Options that keep the "quiet note" read: a full 1px border in `--border` with the tinted `rgba(193,39,45,0.06)` background; OR drop the border entirely and lead with a small inline info glyph + slightly indented text; OR a 1px **top** rule. Remove `border-left: 3px`.

---

## P1 — Should fix (clearly hurts quality)

### P1-1 — An eyebrow above every single section (templated cadence)
- **Where:** `index.html` — 8 `.eyebrow` labels: hero `:50`, services `:98`, about `:169`, gallery `:198`, before/after `:221`, testimonials `:245`, estimate `:276`, contact `:340`.
- **What's wrong:** Eight sections, eight uppercase tracked kickers ("What We Do", "Our Work", "See the Difference", "Reach Us"...). impeccable's rule is max ~1 eyebrow per 3 sections; this is 8/8, the saturated AI scaffold. The identical eyebrow → h2 → intro rhythm is the dominant reason the page reads as a template rather than a considered identity.
- **Why it matters:** It is the highest-leverage single change to move the page from "AI local-business template" toward a real voice. The content is fine; the repetition is the tell.
- **Fix:** Keep at most 2–3 eyebrows total, on the sections where the label adds information the heading doesn't. Drop the rest — the `<h2>` alone ("Services", "Project Gallery", "Contact A to Z") is self-evidently the section's category; its position on the page already labels it. Vary the surviving section openers (e.g., let one section lead with the intro paragraph, another with just a large heading).

### P1-2 — Eight identical service cards (identical-card-grid tell + repeated top stripe)
- **Where:** `index.html:104–161` (8 `.service-card`); `styles.css:363–371` red top stripe via `.service-card::before`.
- **What's wrong:** Eight visually identical icon + h3 + one-line-text cards in a flat 4-col grid, each wearing the same 2.4rem red top bar. It is the "identical card grids, repeated endlessly" pattern, and the repeated accent stripe compounds it. The hand-rolled SVG icons are also uneven in read — the ductless-AC glyph (`:121`, a radial burst) does not communicate "air conditioning."
- **Why it matters:** Services is the section a homeowner actually scans to decide "can they do my job?" — flat uniformity gives every trade equal weight and no scent of what A to Z is known for.
- **Fix (within the no-dependency constraint):** Give the grid rhythm instead of 8 equal tiles — e.g., feature the 3–4 core trades as larger cards and list the rest as a compact 2-column labeled list, or group into "Remodels / Systems / Repairs" clusters. Drop the per-card top stripe (or keep it on only the featured cards). Redraw or swap the AC icon for something legible (a wall-mounted unit rectangle with air lines). Keep hand-rolled SVGs — that is the right call for a dependency-free build — but standardize their optical weight.

### P1-3 — Hero has four equal-weight CTAs and no clear primary, plus duplicated trust copy
- **Where:** `index.html:56–79` (`.cta-group` 2×2 + `.trust-strip`); `styles.css:293–316`.
- **What's wrong:** Call Office (red), Call Cell (black), Text Cell (outline), Email (ghost) sit in a 2×2 grid at near-equal weight, so nothing is *the* action. `PROJECT.md` names the cell as the primary mobile number, yet the red/primary button is the office line. Separately, the hero eyebrow already says "Licensed & Insured · Serving the Poconos," and the `.trust-strip` immediately below repeats "Licensed & insured / Local to the Poconos" — the same three claims twice in one viewport.
- **Why it matters:** Mobile-first contact is UX priority #1 in `PROJECT.md`. A confident hero makes the single most likely action (tap-to-call the cell) unmistakable and stops repeating itself.
- **Fix:** Establish a hierarchy: one dominant primary (the tap-to-call number the owners want first — likely Cell), one secondary, and demote Text/Email to smaller/tertiary weight or a single "Text or email" line. Remove the duplication — let the eyebrow OR the trust-strip carry "licensed & insured," not both.

### P1-4 — The scroll-reveal is a uniform reflex with weak easing, and the mid-fade you saw is real
- **Where:** `script.js:52–77` (observer, `threshold: 0.08`, `rootMargin: "0px 0px -8% 0px"`); `styles.css:587–592` (`transform: translateY(18px)`, `transition ... 0.5s ease`).
- **What's wrong:** Three compounding issues. (1) The **same** 18px/500ms fade is applied to every `.section-head`, every `.card`, every media slot — the "identical entrance on everything" reflex that both impeccable and emil call the actual tell. (2) Easing is the built-in `ease`, which is limp; entering elements should use a strong ease-out curve. (3) 500ms + a threshold that only fires at 8% visibility means that on a fast scroll the element is still mid-fade as it travels up the viewport — the artifact you noticed. It is inherent to a long transition triggered at the bottom edge.
- **Why it matters:** The reveal is meant to feel considered; right now it flattens the whole page into one motion and occasionally shows half-faded content, which reads as a bug, not polish.
- **Fix:** (a) Shorten to ~300–380ms and use `cubic-bezier(0.23, 1, 0.32, 1)` (strong ease-out). (b) Trigger a touch earlier so the fade is near-complete by the time the element is fully in view — e.g. `rootMargin: "0px 0px -12% 0px"` with `threshold: 0.01`, so it starts as the top edge enters rather than waiting for 8% area. (c) Differentiate: let the card grids stagger (30–80ms between siblings) and leave single elements as a plain fade — motion that fits what it reveals. **The reduced-motion path is correct and should stay as-is** (see Working Well).

**Also verified working (do not "fix"):**
- **Reduced-motion is done right** — double-guarded: JS skips `reveal-ready` entirely when `prefers-reduced-motion` is set (`script.js:49–52`), and CSS forces `.reveal { opacity:1; transform:none }` plus near-zero transition durations (`styles.css:594–601`). Content is never gated behind a class that could ship blank on a headless render, because `.reveal`'s hidden state only exists inside `.reveal-ready`, which only JS adds. This is the textbook-correct pattern.

---

## P2 — Nice to have (polish / craft)

- **Ghost CTA border is nearly invisible.** `.btn-ghost` uses `border-color: var(--border)` (`#e4ded2`) on the cream hero — the "Email an Estimate" button reads as unstyled text until hover. Give it a visible resting affordance (e.g. `--ink` at low opacity, or match `.btn-outline`). `styles.css:259–263`.
- **`text-wrap` unused on headings.** Add `text-wrap: balance` to `h1,h2,h3` and `text-wrap: pretty` to lead/body paragraphs for even line breaks and fewer orphans. `styles.css:70`.
- **Touch target slightly under 44px.** `.nav-toggle` computes to ~40px tall (`styles.css:203–207`); bump padding so the hamburger hits 44×44.
- **Mobile menu makes fragile assumptions.** `.nav-menu` is positioned at a hard-coded `top: 72px` (`styles.css:547`) matching `min-height: 72px`; if the header ever grows (longer brand text, larger logo) the dropdown detaches. And `.is-open { max-height: 22rem }` (`:558`) will clip if items/padding exceed 22rem. Consider anchoring to the header height via a variable and using a generous max-height.
- **AC service icon is illegible** (`index.html:121`) — the burst glyph doesn't read as air conditioning. Redraw.
- **Focus ring vs. button color.** The global `:focus-visible` uses a red outline; on the red primary button it relies on `outline-offset: 2px` landing the ring on the page background. It works on white/cream, but is worth a glance on any future colored surface. `styles.css:580–584`.
- **Logo alt honesty.** The header alt (`index.html:21`) describes "an A-to-Z monogram inside a gear ring." Confirm the interim JPG actually shows that; alt text must match the real image, not the intended one.
- **Doc/content consistency (verify, not a design defect).** The site uses "Zelna" / `ezelna@yahoo.com`, which matches this review's brief, but `PROJECT.md`/`CLAUDE.md` say "Zehna" / `ezehna@yahoo.com`. A wrong `mailto:`/name is conversion- and trust-damaging, so confirm the spelling with the owners and reconcile the docs. (Flagged for completeness; treated as content, and the brief states Zelna is correct.)

---

## Pass 3 — Craft findings (emil Before / After)

| Before | After | Why |
| --- | --- | --- |
| `.btn { transition: transform .15s ease, box-shadow .15s ease, background .15s ease }` (`styles.css:241`) | `transition: transform .16s cubic-bezier(0.23,1,0.32,1), box-shadow .16s ..., background .16s ...` | Built-in `ease` is limp; a strong ease-out gives the press/hover instant punch. |
| `.btn:active { transform: translateY(0) }` (`:244`) — only removes the hover lift | `.btn:active { transform: scale(0.97) }` | Buttons must feel pressed. A subtle scale-down confirms the tap; returning to rest does not. |
| `.reveal { transition: opacity .5s ease, transform .5s ease }` (`styles.css:590`) | `transition: opacity .34s cubic-bezier(0.23,1,0.32,1), transform .34s cubic-bezier(0.23,1,0.32,1)` | 500ms + weak easing causes the fast-scroll mid-fade; shorter + strong ease-out lands cleanly. |
| One identical reveal on `.card`, `.section-head`, media, form (`script.js:53–60`) | Stagger siblings in each grid (`transition-delay: calc(var(--i) * 60ms)`); leave lone elements a plain fade | Uniform entrance on everything is the tell; motion should fit what it reveals. |
| `.nav-menu > li > a::after { transition: width .2s ease }` (`styles.css:190`) | Animate `transform: scaleX()` with `transform-origin: left` instead of `width` | Width is a layout property (detector-flagged); scaleX runs on the GPU, no reflow. |
| `.nav-menu { transition: max-height .25s ease }` (`styles.css:556`) | Prefer `grid-template-rows: 0fr → 1fr` (or accept, low-frequency) | `max-height` animation is layout-thrashy and needs a magic ceiling; grid-rows is the clean height animation. |
| `.card:hover`, `.btn:hover` with no pointer guard (`styles.css:243, 361`) | Wrap hover-lift rules in `@media (hover: hover) and (pointer: fine)` | Touch devices fire `:hover` on tap, leaving cards stuck in the lifted state after a press. |

---

## Working well (keep)
- **Token system** is clean and consistent (`styles.css:11–52`) — palette, type scale (`clamp()`), 8px spacing, radii. Theming would score 4/4.
- **Semantics & landmarks**: skip link, `header`/`main#main`/`footer`, `nav aria-label`, per-section `aria-labelledby`, single `h1`, logical heading order. Strong.
- **Honest a11y on placeholders**: decorative media figures and the fake-structured testimonial grid are `aria-hidden`, so screen readers aren't fed invented stars/quotes. Exactly right for this demo's integrity rules.
- **Reduced-motion**: correctly and defensively handled (see P1-4 note).
- **Form**: labels above inputs, real `for`/`id` pairing, `autocomplete`, honest `aria-live` status that never claims a send. Matches the visual-only requirement precisely.
- **The red brand color passes AA everywhere it's used** — the palette's core is sound.
```
Status contract below.
```

---

*Every finding cites file:line and a concrete fix; a session that hasn't seen this conversation can execute the backlog top-down. Highest leverage: fix the gray-text contrast (P0-1), pull the side-stripe off the disclosures (P0-2), and thin out the eight-eyebrow cadence (P1-1).*
