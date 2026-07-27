# CLAUDE.md — A to Z Home Improvements Website

> A single-page contractor marketing site that helps A to Z Home Improvements present its services and contact options to Poconos-area homeowners.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript, GitHub Pages

## Documentation Map

- `PROJECT.md` — canonical project context and business decisions.
- `master_plan.md` — implementation phases, current status, and next tasks.
- `AGENTS.md` — implementation and testing expectations.
- `docs/PLAN_HANDOFF.md` — next-session work and rationale.
- `docs/DevLog.md` — chronological session record, newest first.
- `docs/LESSONS_LEARNED.md` — durable engineering rules.
- `docs/ARCHITECTURE.md` — page architecture and interaction design.
- `docs/FILE_STRUCTURE.md` — repository organization.
- `docs/CONTENT_STRATEGY.md` — approved public copy and content restrictions.
- `docs/ASSET_REQUIREMENTS.md` — logo, stock-image, and future photo guidance.
- `docs/OUTREACH_BRIEF.md` — portable context for drafting the owner outreach email.
- `Fable_review_projectupdate.md` — read-only project review (Phase 3).
- `handoff/HANDOFF.md` — brand-alignment change spec from the Claude Design chat (steps 1–3 applied; step 4 not approved), with the source SVGs and reference mockups.

## What Is This Project?

This is a low-cost sales-demo website for A to Z Home Improvements Multi-Trades LLC. It uses the company’s existing logo, colors, contact details, and service list to show the owners what a professional web presence could provide before they commit to hosting, a domain, live forms, payments, or business-management features.

## Current Development Status

**Current phase:** Phase 4 — Owner Review and Iteration Plan (Phases 1–3 complete)
**Live preview:** https://jimfitzpatrick87.github.io/atoz-home-improvements-site/
**Platform target:** Responsive web / GitHub Pages
**Dev environment:** Windows 11, VS Code, PowerShell

The single-page MVP is built, QA'd, and deployed live on GitHub Pages (public, HTTPS), verified on desktop and mobile. A Fable review passed with no blocking findings. Next work is owner review, then a scoped iteration plan — not new features. Do not build live capabilities (form delivery, payments, domain) until the owners review the preview and approve a budgeted scope.

## Architecture

The MVP is a static single-page website:

- Semantic HTML contains the content and section structure.
- CSS handles the red, navy, white, and steel-gray visual system (including the saw-blade section motif), responsiveness, and accessibility states.
- JavaScript is optional and limited to mobile navigation or honest demo-form feedback.
- GitHub Pages hosts the approval preview.
- No backend, database, form service, analytics, payment account, or CMS is included.

See `docs/ARCHITECTURE.md` for detailed page flow.

## Critical Rules & Known Gotchas

### Customer Privacy (CRITICAL)

Never publish or commit customer names, addresses, prices, invoice details, or other information taken from handwritten paperwork.

### Demo Form Honesty (CRITICAL)

The estimate form is visual-only. It must not claim that a message was sent, and no entered information may be transmitted or stored.

### Placeholder Integrity (CRITICAL)

Testimonials must be clearly labeled as placeholders. Stock images must not be presented as A to Z’s completed projects.

### Scope Control

Do not add React, a CMS, form processing, payments, online scheduling, customer accounts, or invoice tools until the owners review the marketing MVP and approve the next priority.

### GitHub Pages Paths & Build

Use relative asset paths so the site works when hosted under a repository subpath. Pages builds from `master`/root via Jekyll; `_config.yml` excludes `docs/`, `design-source/`, `handoff/`, `ProjectOps/`, and `*.md` so only the site itself is published. **Never add a `.nojekyll` file** — it bypasses that exclude list and would expose internal docs and the `design-source/` binaries.

### Business Claims

Do not invent hours, warranties, certifications, pricing, emergency service, financing, or service guarantees. Unknown details remain TODOs.

## Content Baseline

- A to Z Home Improvements Multi-Trades LLC
- Ed and Adam Zelna, Owners
- 135 Ann Road, Greenfield Township, PA 18407
- Office: 570-222-3782
- Cell: 570-575-3347
- Email: ezelna@yahoo.com
- Licensed and insured
- Service area: about 25 miles around Greenfield Township in the Poconos

Services and copy rules live in `docs/CONTENT_STRATEGY.md`.

## Commands

- `/session-start` (user) — load project context and identify the current task.
- `/session-end` (user) — write DevLog, update master plan, and prepare the next handoff.

## Known Issues & Pending Work

- [x] Implement and deploy the GitHub Pages preview — live at the URL above.
- [x] Replace the interim low-res logo JPG — header/footer now use the traced transparent `assets/images/logo-mark-dark.svg` and a matching `favicon.svg`. The JPG remains only as the `apple-touch-icon` raster fallback.
- [ ] Ask the owners whether they hold the **original logo vector** — the delivered mark is a faithful trace of the printed artwork, not the source file, and the real file would win.
- [ ] Confirm exact hero copy and section copy with the owners.
- [ ] Replace clearly-labeled gallery / before-after / testimonial placeholders with real owner-supplied content (if retained).
- [ ] Collect owner feedback before planning live features.

## AI Routing

- Planning, architecture, and business-content judgment → strongest available reasoning model.
- Multi-file implementation → capable coding model.
- Draft summaries and session documentation → lower-cost capable model.
- Deterministic validation and formatting → scripts where useful.

## Session Startup Checklist

1. Read `PROJECT.md`.
2. Read `master_plan.md`.
3. Read `docs/PLAN_HANDOFF.md`.
4. Read affected source files before editing.
5. Confirm that the task belongs to the approved MVP.
6. Preserve privacy and placeholder labeling.
7. Test changes through the GitHub Pages-compatible path structure.
