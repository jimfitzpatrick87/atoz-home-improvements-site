# File Structure — A to Z Home Improvements Website

## Planned Repository Layout

```text
atoz-home-improvements-site/
├── index.html
├── styles.css
├── script.js                 # Optional; only small progressive enhancements
├── favicon.ico               # Added after logo asset preparation
├── assets/
│   └── images/
│       ├── logo.*
│       ├── hero.*
│       ├── services/
│       ├── gallery/
│       └── before-after/
├── README.md
├── PROJECT.md
├── AGENTS.md
├── CLAUDE.md
├── master_plan.md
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

## Ownership

### Public Site Files

- `index.html` owns page content, semantic structure, links, and form markup.
- `styles.css` owns the visual system, responsive layout, component styling, and accessibility states.
- `script.js` exists only if a small interaction cannot be handled honestly and accessibly without JavaScript.

### Assets

- `assets/images/logo.*` contains a cleaned version of the existing brand mark.
- `assets/images/hero.*` contains the primary licensed stock image.
- `assets/images/services/` contains service-supporting imagery or icons.
- `assets/images/gallery/` contains demo gallery images.
- `assets/images/before-after/` contains clearly marked demo pairs until real photos are supplied.

Avoid committing original customer paperwork to the repository.

### Canonical Documentation

- `PROJECT.md` is the source of truth for product direction and approved facts.
- `master_plan.md` is the source of truth for execution status.
- `docs/CONTENT_STRATEGY.md` is the source of truth for site copy and content restrictions.
- `docs/ASSET_REQUIREMENTS.md` is the source of truth for asset provenance and replacement rules.
