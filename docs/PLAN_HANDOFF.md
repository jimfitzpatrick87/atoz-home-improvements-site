# Plan Handoff — A to Z Home Improvements Website

**For session:** Phase 4 — Owner Review and Iteration Plan · **Written:** 2026-07-24 · **By:** Claude (Opus)

## Where We Left Off

Phases 1-3 are complete. The static single-page marketing site is built, QA'd, and
deployed live on GitHub Pages:

**https://jimfitzpatrick87.github.io/atoz-home-improvements-site/**

It is public, HTTPS, and verified on desktop and mobile (Jim confirmed nav/links on both).
A Fable project review passed with no blocking findings, and all applied. Internal docs
and design-source files are excluded from the public site via `_config.yml`.

## Do Next (in order)

1. Jim finalizes and sends the outreach email to Ed (context in `docs/OUTREACH_BRIEF.md`;
   email drafted by the "It Just Fitz AI" project), then follows up by phone.
2. Collect owner feedback on branding, copy, services, contact priority, images, and
   service area.
3. Replace inaccurate or unwanted demo content per that feedback.
4. If the owners want the gallery / before-after / testimonials retained, request real
   project photos and genuine testimonials (with permission).
5. Discuss custom domain and hosting options.
6. Rank possible next capabilities (live estimate form + email delivery, spam protection,
   payments, invoicing, scheduling, reviews, analytics) and document an approved, budgeted
   iteration scope **before** building anything.

## Open Questions / Decisions Pending

- [ ] Owner's preferred primary phone for the site (currently both Office + Cell shown).
- [ ] Whether the full street address should stay in the contact section or move to the footer only.
- [ ] Any licensing/subcontracting wording restrictions for ductless AC, plumbing/heating, or electrical.
- [ ] Commercial framing of Jim's offer (free demo vs. paid build/hosting) — shapes the outreach.
- [ ] Confirm the interim logo can be replaced with an owner-supplied transparent/high-res file.

## Watch Out For

- Keep all placeholder labeling and the visual-only form until the owners approve real content.
- Do not add business claims (hours, warranties, certifications, pricing, emergency service,
  financing, guarantees) without owner confirmation.
- Do **not** add a `.nojekyll` file — it bypasses `_config.yml` and would expose `docs/` and
  `design-source/` on the public site.
- Never publish private customer or invoice information.
- Do not build live features (form delivery, payments) until owners validate the marketing
  site and approve a scoped, budgeted next phase.
