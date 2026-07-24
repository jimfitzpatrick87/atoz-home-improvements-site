# DevLog — A to Z Home Improvements Website

Newest entries appear first. This file records session events and decisions, not durable rules.

## 2026-07-24 — Phase 3: QA, GitHub Pages Deploy, and Fable Review

### Completed

- Full pre-deploy QA (local `http.server` + Chrome): contact links (tel/sms/mailto x9), nav toggle, visual-only form (honest message, **zero** network calls on submit), keyboard/skip-link/focus, no console errors, no horizontal overflow.
- Repo hygiene: moved unreferenced design-source binaries (`.odg` + business-card scans, ~1.6MB) into `design-source/`; added `_config.yml` excluding `design-source/`, `docs/`, `ProjectOps/`, `*.md` from the Pages build (no `.nojekyll` on purpose; served files are Liquid-free).
- Made the repo public (Jim) and enabled GitHub Pages from `master`/root via `gh`; build succeeded. Live: https://jimfitzpatrick87.github.io/atoz-home-improvements-site/
- Live verification: served assets return 200; `docs/`, `design-source/`, and `*.md` return 404; logo resolves under the subpath, CSS/JS run, form honest, zero console errors. Jim confirmed nav/links on PC and phone.
- Ran `/fable-review` (read-only) -> `Fable_review_projectupdate.md`: on track, no CRITICAL/HIGH findings. Applied via `/fable-apply`: rewrote `docs/FILE_STRUCTURE.md` to the real layout (+ `_config.yml`/Pages-exclude section and a no-`.nojekyll` warning), reordered the README local-preview guidance to prefer `http.server`, and removed two lines of dead CSS (committed earlier in "Phase 3 prep").
- Wrote `docs/OUTREACH_BRIEF.md`: portable context for a separate Claude project to draft the owner outreach email.

### Decisions

- Phase 3 was run as Claude-native QA + a human-gated deploy (no codex/subagent dispatch -- there were no codeable, parallelizable units).
- Design-source binaries kept version-controlled but excluded from the public site (they hold only public business-card info, no private customer data).
- Deferred to Phase 4 / owner input: transparent high-res logo + favicon, real project photos, genuine testimonials, and the `design_review` P1-2 service-card hierarchy.
- Session record kept in this DevLog rather than a separate `session_plan.md` (project convention).

### Pending

- Phase 4 owner review: Jim sends the outreach email (drafted via the "It Just Fitz AI" project from `docs/OUTREACH_BRIEF.md`) and calls Ed.
- Collect owner feedback, then rank next capabilities (custom domain, live estimate form, payments, invoicing, etc.) into an approved, budgeted scope.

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
