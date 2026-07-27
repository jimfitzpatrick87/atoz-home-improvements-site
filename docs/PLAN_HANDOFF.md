# Plan Handoff — A to Z Home Improvements Website

**For session:** Phase 4 — Owner Review and Iteration Plan · **Written:** 2026-07-26 · **By:** Claude (Opus 5)

## Where We Left Off

Phases 1-3 are complete. The static single-page marketing site is built, QA'd, and
deployed live on GitHub Pages:

**https://jimfitzpatrick87.github.io/atoz-home-improvements-site/**

It is public, HTTPS, and verified on desktop and mobile (Jim confirmed nav/links on both).
A Fable project review passed with no blocking findings, and all applied. Internal docs,
`handoff/`, and design-source files are excluded from the public site via `_config.yml`.

**2026-07-26 — brand alignment shipped.** Executed `handoff/HANDOFF.md` (steps 1-3 only:
palette, mark, blade system). The site now uses inks measured off the owner's logo with red
split by role, the traced `logo-mark-dark.svg` in place of the JPG-in-a-white-chip, a
boundary-owned seam/blade system replacing the nine misaligning section blades, and a navy
contact section. Deployed and verified live. Step 4 (structure / rhythm) is **not approved** —
do not restructure the service grid or rewrite copy. Full detail in `docs/DevLog.md`.

**The site is now ready to show the owners.** Nothing further should be built before they see it.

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
- [ ] **Do the owners hold the original logo vector?** The mark now on the site is a faithful
      trace of the printed artwork, not the source file. If they have the real one, it wins.
- [ ] Typography: the handoff recommends Archivo Black / Lato / Bodoni Moda (self-hosted woff2,
      ~45KB). Currently on the system stack to stay dependency-free. Needs an owner answer
      before spending the budget.
- [ ] Whether a second, toothless favicon asset is worth cutting — the mark has 24 teeth and
      two rings, so it is unavoidably muddy at 16px.

## Watch Out For

- Keep all placeholder labeling and the visual-only form until the owners approve real content.
- Do not add business claims (hours, warranties, certifications, pricing, emergency service,
  financing, guarantees) without owner confirmation.
- Do **not** add a `.nojekyll` file — it bypasses `_config.yml` and would expose `docs/`,
  `handoff/`, and `design-source/` on the public site.
- **Do not collapse the three red tokens back into one.** `--red` (#E33C20) is the true brand
  ink but fails AA as normal-size text in both directions; `--red-solid` carries text-on-white
  and any fill under a white label; `--red-lift` is red text on navy. Rationale in `handoff/HANDOFF.md`.
- Unreferenced binaries go in `design-source/`, never `assets/` — `assets/` is served.
- Never publish private customer or invoice information.
- Do not build live features (form delivery, payments) until owners validate the marketing
  site and approve a scoped, budgeted next phase.
