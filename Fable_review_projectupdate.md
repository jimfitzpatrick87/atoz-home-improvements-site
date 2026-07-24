# Fable Review — A to Z Home Improvements Website
**Date:** 2026-07-24 | **Files reviewed:** 16 (all served source + all primary planning docs; `docs/LESSONS_LEARNED.md` and `.projectops` skimmed only)

## Executive Summary
The project is in excellent health and is genuinely ready to show an owner. It does exactly what the plan says: a dependency-free, single-page, static marketing site with honest placeholders, a visual-only form, accessible semantics, and a sound token-based design system — no scope creep, no framework, no backend, no secrets, no data collection. Alignment between the planning docs and the code is strong. The single biggest risk is **doc drift, not code**: `docs/FILE_STRUCTURE.md` still describes a *planned* layout that no longer matches the shipped files (and doesn't yet mention this session's `design-source/` move or `_config.yml`). The highest-value improvement is simply to reconcile that doc and sweep two lines of dead CSS — everything else is already clean. Nothing here blocks the GitHub Pages deploy or the owner review.

## Plan Alignment Snapshot
- **Planning docs found:** CLAUDE.md, PROJECT.md, master_plan.md, docs/PLAN_HANDOFF.md, AGENTS.md, docs/CONTENT_STRATEGY.md, docs/ARCHITECTURE.md, docs/FILE_STRUCTURE.md, docs/ASSET_REQUIREMENTS.md, docs/DevLog.md, design_review.md — unusually thorough.
- **Overall alignment:** On track (minor doc drift only).
- Code matches intent precisely: required demo disclosures are **verbatim** from CONTENT_STRATEGY (`index.html:193,215,238,268`), the form-submit status matches the ARCHITECTURE-specified wording (`script.js:35` ≙ `ARCHITECTURE.md:71`), owner name/email are the corrected `Zelna`/`ezelna@yahoo.com`, and CLAUDE.md's hard rules (relative paths, no `crypto.randomUUID`, no framework/backend, honest placeholders, ASCII-only JS comments) all hold.
- `master_plan.md` marks Phase 3 "NOT STARTED"; it is now *in progress* this session (QA passed; deploy pending). Expected — flip it to done with the live URL at session end (already in the Phase-3 plan).
- `docs/FILE_STRUCTURE.md` is the one materially stale doc (see MEDIUM finding).

## Findings

### 🟡 MEDIUM — `docs/FILE_STRUCTURE.md` describes a planned layout that no longer matches reality
- **Area:** Alignment
- **Location:** `docs/FILE_STRUCTURE.md:5-34, 45-50`
- **Issue:** The tree still shows `favicon.ico` (actual: `favicon.svg`), `assets/images/logo.*` (actual: `assets/images/AtoZ_logo.jpg`), and planned `assets/images/{services,gallery,before-after}/` subfolders that were never created (the gallery/before-after slots are CSS placeholders, not image dirs). It also predates this session's changes: the new `design-source/` folder (relocated `.odg` + business-card scans) and the new root `_config.yml` are absent. A future agent reading this doc as "source of truth for layout" would be misled or might try to "restore" nonexistent folders.
- **Recommended fix:** **Update the doc to match the code.** Replace the tree with the real one: root `index.html`, `styles.css`, `script.js`, `favicon.svg`, `_config.yml`, `design-source/` (non-served design binaries), `assets/images/AtoZ_logo.jpg` (+ `.gitkeep`), and the docs set. Change the Assets/Ownership section to reflect that gallery/before-after are currently CSS-drawn placeholders awaiting owner photos (cross-reference ASSET_REQUIREMENTS "Future Owner-Supplied Assets"), and note that `_config.yml`'s `exclude:` list is what keeps docs/design-source off the public Pages site.
- **Effort:** Small

### 🟢 LOW — Two lines of dead / immediately-overridden CSS
- **Area:** Simplification
- **Location:** `styles.css:343` and `styles.css:166`
- **Issue:** `.media-placeholder { ... color: var(--gray); ... }` at line 343 is overridden three lines later by `.media-placeholder { color: var(--text-muted); }` (line 354, the P0-1 contrast fix). The residual `color: var(--gray)` on 343 never takes effect for text. Separately, `.brand-name::after { content: ""; }` (line 166) is a no-op empty pseudo-element.
- **Recommended fix:** Delete `color: var(--gray);` from the rule at line 343 (keep the `--gray` on `.placeholder-glyph` at :355, which is a real decorative use). Delete the `.brand-name::after` rule at line 166 entirely. Pure cleanup, no visual change.
- **Effort:** Small

### 🟢 LOW — `_config.yml` relies on Jekyll (no `.nojekyll`) to exclude internal files
- **Area:** Structure
- **Location:** `_config.yml` (root, added this session)
- **Issue:** Keeping `docs/`, `design-source/`, `*.md`, etc. off the public site depends on GitHub's Jekyll build honoring the `exclude:` list. This is the correct, intended mechanism and is safe here (the served files contain no Liquid `{{`/`{%` tokens — verified this session), but it is worth recording so nobody later drops in a `.nojekyll` file and unknowingly re-exposes every internal doc and the design-source binaries.
- **Recommended fix:** No code change. Add a one-line note in FILE_STRUCTURE.md (folded into the MEDIUM fix): "Do not add `.nojekyll` — it bypasses `_config.yml` `exclude:` and would publish docs/ and design-source/." Verify after first deploy that `…/docs/` and `…/design-source/` 404 on the live site (already in the Phase-3 live-verification step).
- **Effort:** Small

### 🟢 LOW — README "Local Preview" undersells that path/deploy testing needs a server
- **Area:** Structure
- **Location:** `README.md:44-46`
- **Issue:** "Open `index.html` directly in a browser" is fine for early dev, but AGENTS/CLAUDE rules and Pages subpath behavior require serving over HTTP (which the README does then show via `python -m http.server`). Not wrong, just slightly ahead of its own caveat.
- **Recommended fix:** Optional. Lead with the `http.server` line as the recommended way to preview (so relative paths and the subpath behave as they will on Pages), and mention `file://` only as a quick-glance fallback. Nice-to-have.
- **Effort:** Small

## Suggested Implementation Order
1. **Two lines of dead CSS** (`styles.css:343, 166`) — zero-risk, do first.
2. **README local-preview wording** (optional) — independent, no conflicts.
3. **`docs/FILE_STRUCTURE.md` rewrite** to match real layout, incl. `design-source/`, `_config.yml`, and the `.nojekyll` warning — do after the code state settles so the tree is final.
4. **`master_plan.md` Phase 3 → done + live URL** — last, at session end, once the deploy is verified (already sequenced in the Phase-3 plan).

## Out of Scope / Deliberate Non-Issues
- **Designed "coming soon" media placeholders, labeled testimonial placeholders, and the visual-only form** — intentional demo constraints, correctly and honestly implemented (`aria-hidden` on decorative/fake-structured content). Do not "wire up" the form or swap in real photos; those are Phase 4 / owner-supplied.
- **Interim low-res `AtoZ_logo.jpg` (8KB) and interim `favicon.svg`** — known TODOs pending an owner-supplied transparent/high-res logo. Not defects.
- **`--gray` (#7a7a7a) still in the token set** — correct; it now lives only on genuinely decorative, non-text uses (glyph fill, star placeholders that are `aria-hidden`) after the P0-1 fix. Leave it.
- **The two remaining `design_review.md` P1s** (service-card hierarchy P1-2; any surviving eyebrow cadence) — deliberately deferred pending owner input on which trades to feature. Do not implement blind.
- **Mobile nav's hard-coded `top:72px` / `max-height:22rem`** (`styles.css:565,576`) — already logged as design_review P2; works with the current 5-item menu. Only revisit if items are added and it clips.
- **No CSP / analytics / third-party embeds** — intentional per ARCHITECTURE "Security and Privacy." Correct for a data-collection-free demo.
