# DevLog — A to Z Home Improvements Website

Newest entries appear first. This file records session events and decisions, not durable rules.

## 2026-07-26 — Phase 4: Brand Alignment from the Design Handoff (steps 1–3)

Executed `handoff/HANDOFF.md`, a change spec from a Claude Design chat, covering its three
approved steps only. Step 4 (structure / rhythm) was explicitly not approved and was not touched.

### Completed

- **Assets.** Copied 8 SVGs (`logo-mark{,-dark,-mono}`, `blade{,-steel,-white,-ink,-gray}`) into `assets/images/` and the new `favicon.svg` to the root. Deleted `assets/images/sawblade.svg` — it was a 32-spike cog, not a saw blade. `AtoZ_logo.jpg` stays as the `apple-touch-icon` raster fallback. Added `handoff/` to the `_config.yml` exclude list, and moved the three new unreferenced binaries (business-card PDF + two scans, ~1MB) out of the served `assets/` tree into `design-source/`, per the Phase 3 hygiene convention.
- **Palette.** Replaced the eyeballed navy/red tokens with values measured off the owner's cropped logo, and split red by role: `--red` (#E33C20) for graphics only, `--red-solid` (#C7331A) for text-on-white and for any fill carrying a white label, `--red-lift` (#EA6A42) for red text on navy, `--red-dark` for hover. Updated the leftover `rgba(193,39,45,…)` literals and `theme-color`.
- **The mark.** Header and footer now use `logo-mark-dark.svg`; deleted the white `.brand-mark` chip that existed only because the JPG had no transparency. Header wordmark is now `HOME` / `IMPROVEMENTS` per the mockup.
- **Blade system.** Deleted all nine `.blade*` pseudo-element rules and their section classes; replaced with the seam system — a zero-height `.seam` element sitting on each section boundary carrying a 4px navy rail, plus three `.seam-blade` variants and one oversized `.hero::before` watermark. Four blades total, down from nine.
- **Contact.** Moved onto `--navy` with white type, `--red-lift` eyebrow, and a `blade-white.svg` watermark at .08 bleeding off the bottom-left. Footer to `--navy-deep`. All nine `tel:`/`sms:`/`mailto:` anchors kept their markup — colour changed, nothing else.

### Decisions

- **`overflow-x: clip`, not `hidden`.** The handoff prescribed `body { overflow-x: hidden }` to absorb the deliberately-unclipped seam blades. `hidden` makes `body` a scroll container and can break the `position: sticky` header, so `clip` is used on `html, body` instead — same visual result, no scroll container. Sticky verified working.
- **Type stayed on the system stack** (Jim's call). The handoff's Archivo Black / Lato / Bodoni Moda pairing is still pending an owner answer, and self-hosting would break the project's dependency-free constraint. The handoff explicitly blesses this fallback.
- **Header wordmark follows the mockup** (Jim's call) — the mark now carries the A/Z monogram, so a repeated "A to Z" text lockup was redundant.

### Verified

- Contrast (computed, not eyeballed): `--text-muted` 6.75:1 on white / 6.08:1 on `--mist`; white on `--red-solid` **5.36:1** and on `--red-dark` 6.99:1; `--red-solid` on white 5.36:1; `--red-lift` on navy 4.76:1; contact key/intro/footer-legal 7.2–9.7:1. Graphic-only `--red` is 4.26:1 on white and the focus ring is 3.54:1 on navy — both clear the 3:1 non-text floor.
- No horizontal overflow at 320 / 375 / 414 / 560 / 720 / 860 / 960 / 1024 / 1100 / 1200 / 1292 / 1440.
- Seam blades `display:none` at ≤1100px with rails still present; visible at 1101px+. No blade clipped by a section edge.
- 9 tel/sms/mailto anchors; `role="note"` on all four disclosures; `aria-hidden` intact on the testimonial list, stars, all service icons and both figures.
- `sawblade.svg` returns 404 and has no remaining references; all new assets 200. No console errors. Form submit still shows the honest message and fires zero network requests.

### Pending

- Ask the owners whether they hold the **original logo vector** — the delivered mark is a faithful trace, not the source, and the real file would win.
- At 16px the favicon is unavoidably muddy (24 teeth, two rings). If a true 16px favicon matters, cut a second asset with the teeth removed.
- Pre-existing, left alone: the contact `(text)` link wraps to its own line because `.contact-list li` is a 2-column grid and the row has three children. The mockup shows it inline. Not a handoff item — flag for the next approved pass.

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
