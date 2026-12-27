# Master Plan — A to Z Home Improvements Website

**Status:** Shelved · **Current Phase:** 4 · **Updated:** 2026-07-26

## Project Status - Shelved

Cancelled by Jim on 2026-12-27: no side websites for clients for now. The public preview site was taken down the same day; the repo keeps everything needed to publish it again.

## Product Direction

Build the smallest credible single-page marketing site needed to demonstrate the value of a professional web presence. Use owner feedback from the deployed preview to decide whether future work should prioritize a custom domain, live estimate requests, online payments, invoices, reviews, or other tools.

## Phase 1 — Content and Asset Preparation ✅ COMPLETE (stock imagery deferred)

**Goal:** Establish approved public content and gather everything needed to implement the page without inventing claims.

- [x] Logo in place — owner supplied the real `assets/images/AtoZ_logo.jpg` (interim JPG; transparent/high-res PNG remains a TODO).
- [x] Draft concise section copy from the approved business details and services (in `index.html`).
- [~] Stock images — intentionally deferred; the page ships clearly-labeled designed placeholders. Real photos come from the owners (Phase 4).
- [x] Define the visual-only form fields and honest demo-state message.
- [x] Primary call-to-action decided — both numbers prominent (Office + Cell), per owner (Jim) direction.
- Owner name/email corrected to **Ed & Adam Zelna / ezelna@yahoo.com** (per the business card; docs previously said "Zehna").

**Completion gate:** Met — all public copy and demo assets are ready; unknowns remain HTML/plan TODOs. Stock imagery deliberately swapped for placeholders pending owner photos.

## Phase 2 — Single-Page Implementation ✅ COMPLETE

**Goal:** Build the responsive HTML/CSS MVP.

- [x] Semantic page structure for header, hero, services, about/trust, gallery, before/after, testimonials, form, contact, and footer.
- [x] Card-inspired red / black / white / gray design system via CSS custom properties (`styles.css`).
- [x] Tap-to-call, tap-to-text, and email actions (`tel:` / `sms:` / `mailto:` for both numbers).
- [x] Responsive navigation with mobile hamburger toggle (`script.js`).
- [x] Visual-only form behavior — shows an honest preview message, sends/stores nothing.
- [x] Accessible labels, visible focus states, honest alt text, and reduced-motion handling.
- [x] Design-reviewer pass (taste / impeccable / emil) run; P0 (contrast, banned side-stripe) and key P1 (eyebrow cadence, hero CTA hierarchy, scroll-reveal) fixes applied. Report at `design_review.md`.

**Completion gate:** Met on desktop — no console errors, no private or misleading content. Mobile breakpoints written but not yet confirmed on a real device (see Phase 3).

## Phase 3 — QA and GitHub Pages Preview ✅ COMPLETE

**Goal:** Produce a reliable preview URL for owner review.

**Live preview:** https://jimfitzpatrick87.github.io/atoz-home-improvements-site/

- [x] Optimize images and verify page performance — served payload is already tiny (8KB logo + inline SVGs + CSS/JS); confirmed via the Network panel. Unreferenced design-source binaries moved to `design-source/` (off the served site).
- [x] Test phone, SMS, email, navigation, and demo-form behavior — all 9 tel/sms/mailto links correct; nav toggle works; form is honest and transmits nothing (zero network calls on submit).
- [x] Test keyboard navigation and responsive widths — skip link + anchors resolve, focus-visible rings present; breakpoints (960/720/560) verified in CSS; no horizontal overflow.
- [x] Validate relative asset paths for GitHub Pages — all paths relative; confirmed live that assets resolve under the `/atoz-home-improvements-site/` subpath.
- [x] Deploy to GitHub Pages — `_config.yml` excludes docs/design-source/*.md; Pages built from `master`/root, HTTPS enforced. Served paths return 200; excluded paths return 404.
- [x] Test the production preview on mobile and desktop — verified live (no console errors); owner-side nav/links confirmed working by Jim on both PC and phone.

**Completion gate:** Met — a public preview URL works correctly and is ready to show the owners.

## Phase 4 — Owner Review and Iteration Plan ⛔ BLOCKED

**Goal:** Convert owner feedback into a prioritized, approved next phase rather than guessing.

### Brand alignment (design handoff, steps 1–3) ✅ DONE

Executed `handoff/HANDOFF.md` — a change spec from a Claude Design chat, prepared from the
business-card photo and the owner's cropped logo. Step 4 (structure / rhythm) is **not approved**
and was not touched: no copy, service-grid, icon, or business-claim changes.

- [x] **Palette** re-measured off the owner's logo; red split by role (`--red` graphics only, `--red-solid` for text-on-white and white-label fills, `--red-lift` on navy). All ratios recomputed and passing — see `docs/DevLog.md`.
- [x] **The mark** — header/footer now use the traced transparent `logo-mark-dark.svg`; the white chip that existed only for the JPG is gone. Wordmark is `HOME` / `IMPROVEMENTS` per the mockup.
- [x] **Blade system** rebuilt: nine section-owned, edge-clipped blades replaced by four boundary-owned ones (`.seam` rail + `.seam-blade`, plus the hero watermark). No blade can misalign now because it belongs to the seam, not to a section.
- [x] **Contact** moved onto navy with a white blade watermark; footer to `--navy-deep`. All nine tel/sms/mailto anchors unchanged apart from colour.
- [ ] Owner question: do they hold the **original logo vector**? The delivered mark is a faithful trace, not the source.

### Owner review (not started)

- [ ] Review branding, copy, services, contact priority, images, and service area with the owners.
- [ ] Replace inaccurate or unwanted demo content.
- [ ] Request real project photos and genuine testimonials if they want those sections retained.
- [ ] Discuss domain and hosting options.
- [ ] Rank possible next capabilities: live estimate requests, payments, invoicing, scheduling, reviews, analytics, or maintenance support.
- [ ] Document an approved iteration scope and budget before implementation.

**Completion gate:** The owners either approve the marketing site for launch or choose a clearly scoped revision / expansion path.

## Deferred Capability Backlog

These are discovery topics, not committed phases:

- Custom domain and production hosting
- Live estimate-request form
- Spam protection and email delivery
- Venmo or other payment links after a business account is established
- Card or ACH payments
- Digital estimates and invoices
- Customer review integration
- Analytics and local search optimization
- Photo gallery management
- Appointment or consultation scheduling

No deferred capability should be implemented solely because it appears in this list.
