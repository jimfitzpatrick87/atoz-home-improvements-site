# DevLog — A to Z Home Improvements Website

Newest entries appear first. This file records session events and decisions, not durable rules.

## 2026-07-23 — Built the Single-Page Site (Phases 1 + 2) and Ran a Design Review

### Completed

- Built the full static MVP: `index.html`, `styles.css`, `script.js`, interim `favicon.svg`. Dependency-free, relative paths, GitHub Pages-ready.
- All sections implemented: sticky header, hero, services (8 cards, hand-drawn SVG icons), about/trust, gallery, before/after, testimonials, visual-only estimate form, contact, footer.
- Design system via CSS custom properties (real brand red `#c1272d` sampled from the logo/card), fluid type scale, responsive breakpoints (960/720/560), mobile hamburger nav.
- Contact actions wired: `tel:`/`sms:`/`mailto:` for both Office and Cell; visual-only form shows an honest "not enabled in this preview" message and transmits/stores nothing.
- Accessibility: skip link, landmarks, per-section `aria-labelledby`, labeled form controls, honest alt text, `aria-hidden` on decorative placeholders, correct `prefers-reduced-motion` handling.
- Ran the design-reviewer agent (taste / impeccable / emil) -> `design_review.md` (P0=2, P1=4, P2=7). Applied both P0s (WCAG AA contrast on gray text; removed the banned side-stripe from disclosure callouts), the top P1s (trimmed 8 eyebrows to 2, restructured hero CTAs to two prominent call buttons + secondary text/email line, retuned the scroll-reveal to fix a mid-fade artifact), and cheap P2 wins (text-wrap, 44px tap target, hover guards, :active press, scaleX nav underline, legible AC icon).
- Verified live on desktop via Chrome: no console errors, form behaves honestly, all content-integrity checks pass.

### Decisions

- Owner name/email follow the **business card**: **Ed & Adam Zelna**, **ezelna@yahoo.com** (docs previously said "Zehna/ezehna" — a transcription typo; corrected across PROJECT.md, CONTENT_STRATEGY.md, CLAUDE.md, ASSET_REQUIREMENTS.md).
- Logo is the real gear-ring "A to Z" monogram (not the "roof/house motif" the docs assumed); doc descriptions corrected.
- Photos deferred: ship designed, clearly-labeled placeholders rather than sourcing stock now; real logo used as-is (interim JPG).
- Hero shows **both** phone numbers prominently (owner direction), with Text/Email demoted to a secondary line.
- Fixed one design-reviewer error before applying: its footer-legal contrast fix would have failed worse on the dark footer — used a light translucent white instead.
- Corrected the reviewer's footer suggestion; held the P1-2 service-card restructure (needs owner input on which trades to feature).

### Pending

- Confirm the site on a real mobile device (breakpoints written, not device-verified).
- Owner-supplied assets: transparent/high-res logo + favicon, real project photos, before/after pairs, genuine testimonials.
- Phase 3: image optimization + GitHub Pages deploy. Phase 4: owner review.
- Optional: P1-2 service-card hierarchy (feature core trades) once owners say what they are.

## 2026-07-22 — Project Scaffold and MVP Scope

### Completed

- Established repository name: `atoz-home-improvements-site`.
- Scoped the first version as a static single-page HTML/CSS marketing demo.
- Selected GitHub Pages for the approval preview.
- Recorded the existing business identity, contact details, services, and approximate 25-mile Poconos service area.
- Chose to preserve the existing red, black, white, and gray branding and logo motif.
- Included stock imagery, a before-and-after section, and clearly labeled testimonial placeholders.
- Defined the estimate form as visual-only.
- Deferred payments, live forms, estimates, invoices, scheduling, and other operational tooling until owner review.
- Generated the canonical project documentation system.

### Decisions

- Build minimally to demonstrate value before asking the owners to commit.
- Use real public business contact details.
- Keep service positioning broad while listing the specific services printed on the business card.
- Never publish information from the handwritten customer invoice.

### Pending

- Prepare logo assets.
- Draft final page copy.
- Select licensed stock photos.
- Implement and deploy the preview.
