# File Structure — A to Z Home Improvements Website

## Actual Repository Layout

Reflects the repo as built (Phases 1-2) and deployed (Phase 3). The published
GitHub Pages site contains ONLY the served files below; everything else is kept
in the repo for the record but excluded from the public site by `_config.yml`.

```text
atoz-home-improvements-site/
├── index.html                 # The single page: content, structure, links, form markup
├── styles.css                 # Full visual system, responsive layout, a11y states
├── script.js                  # Small vanilla-JS progressive enhancement (nav, form msg, reveal)
├── favicon.svg                # Interim favicon (replace with mark from real high-res logo)
├── _config.yml                # Jekyll/Pages build config: exclude list (see below)
├── assets/
│   └── images/
│       ├── .gitkeep
│       └── AtoZ_logo.jpg       # Interim served logo (transparent/high-res PNG is a TODO)
├── design-source/             # NOT served (excluded) — editable brand-source binaries
│   ├── AtoZ_logo.odg
│   ├── business_card_front.jpg
│   ├── business_card_front.odg
│   └── business_card_front_scan.jpg
├── README.md
├── PROJECT.md
├── AGENTS.md
├── CLAUDE.md
├── master_plan.md
├── design_review.md
├── Fable_review_projectupdate.md
├── .projectops
└── docs/
    ├── PLAN_HANDOFF.md
    ├── DevLog.md
    ├── LESSONS_LEARNED.md
    ├── ARCHITECTURE.md
    ├── FILE_STRUCTURE.md
    ├── CONTENT_STRATEGY.md
    ├── ASSET_REQUIREMENTS.md
    └── archive/
        └── .gitkeep
```

## GitHub Pages Build (`_config.yml`)

Pages publishes the whole `master` branch root through Jekyll. `_config.yml`'s
`exclude:` list keeps internal files off the public site: `design-source/`,
`docs/`, `ProjectOps/`, `.projectops`, and all `*.md`. Only `index.html`,
`styles.css`, `script.js`, `favicon.svg`, and `assets/images/` are published.

- **Do NOT add a `.nojekyll` file** — it bypasses `_config.yml` `exclude:` and would
  publish every internal doc and the `design-source/` binaries.
- The served files contain no Jekyll/Liquid tokens (`{{` / `{%`), so Jekyll passes
  them through unchanged.
- Verified live: served paths return 200; `docs/`, `design-source/`, and `*.md`
  return 404 on the Pages URL.

## Ownership

### Public Site Files

- `index.html` owns page content, semantic structure, links, and form markup.
- `styles.css` owns the visual system, responsive layout, component styling, and accessibility states.
- `script.js` owns small progressive enhancements only: mobile nav toggle, the honest
  demo-form status message, and the motion-safe scroll reveal. The page is fully usable
  without it.

### Assets

- `assets/images/AtoZ_logo.jpg` is the interim served brand mark (an owner-supplied
  transparent/high-res logo + matching favicon remain a Phase-4 TODO).
- The **gallery and before/after sections are CSS-drawn "coming soon" placeholders**,
  not image directories — there is intentionally no `gallery/` or `before-after/`
  folder yet. Real photos arrive from the owners in Phase 4 (see
  `ASSET_REQUIREMENTS.md` "Future Owner-Supplied Assets").
- `design-source/` holds the editable brand-source files (LibreOffice `.odg`, card
  scans). Kept version-controlled but excluded from the published site.

Avoid committing original customer paperwork to the repository.

### Canonical Documentation

- `PROJECT.md` is the source of truth for product direction and approved facts.
- `master_plan.md` is the source of truth for execution status.
- `docs/CONTENT_STRATEGY.md` is the source of truth for site copy and content restrictions.
- `docs/ASSET_REQUIREMENTS.md` is the source of truth for asset provenance and replacement rules.
