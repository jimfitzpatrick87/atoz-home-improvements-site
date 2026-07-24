# AGENTS.md — A to Z Home Improvements Website

## Purpose

Instructions for Codex, GPT, GitHub Copilot, Claude Code, and other coding agents working in this repository.

## Required Reading

Before implementation or review:

1. Read `PROJECT.md`.
2. Read `master_plan.md`.
3. Read `docs/PLAN_HANDOFF.md`.
4. Read the current source files before editing them.
5. Consult `docs/CONTENT_STRATEGY.md` for approved public copy.

## Implementation Expectations

- Use semantic HTML5 and plain CSS.
- Use vanilla JavaScript only for necessary progressive enhancement.
- Keep the site functional without JavaScript where practical.
- Prefer simple, readable files over abstractions or tooling.
- Maintain compatibility with GitHub Pages using relative URLs. Pages builds from `master`/root via Jekyll; `_config.yml` excludes `docs/`, `design-source/`, and `*.md`. Never add a `.nojekyll` file (it would publish those internal files).
- Build mobile-first, then verify tablet and desktop layouts.
- Keep reusable colors, spacing, and typography in CSS custom properties.
- The demo currently ships clearly-labeled "coming soon" placeholders instead of stock imagery (deferred). If sourcing stock later, use appropriately licensed, optimized images and never present them as A to Z's own work.

## Content Integrity

- Public business information comes from `PROJECT.md`.
- Do not infer or invent licenses, certifications, warranties, hours, pricing, or service guarantees.
- Do not publish private customer or invoice data.
- Placeholder testimonials must be visibly marked as placeholders.
- The estimate form must not claim to submit data.

## Accessibility

- Use logical heading order.
- Associate labels with all form controls.
- Provide useful alt text for meaningful images and empty alt text for decorative images.
- Preserve keyboard access and visible focus states.
- Meet WCAG AA contrast where practical.
- Respect reduced-motion preferences.

## Performance

- Avoid external JavaScript dependencies.
- Minimize font requests; system fonts are acceptable for MVP.
- Resize and compress images before commit.
- Use modern image formats where browser support is sufficient, with practical fallbacks if needed.
- Prevent avoidable layout shifts by specifying image dimensions or aspect ratios.

## Testing Requirements

Before marking implementation complete:

- Verify phone, text, and email links.
- Test at narrow mobile, tablet, laptop, and wide desktop widths.
- Test keyboard navigation.
- Confirm the demo form does not send or store information.
- Validate that all placeholder content is clearly labeled.
- Check links and images on the deployed GitHub Pages URL.
- Check for horizontal overflow and unreadable contrast.

## Commit Expectations

- Keep commits focused and descriptive.
- Do not mix content approval changes with broad layout refactors unless necessary.
- Update `master_plan.md` when phase status changes.
- Add a `docs/DevLog.md` entry at session close.
- Refresh `docs/PLAN_HANDOFF.md` with forward-looking work.

## Documentation Requirements

- Stable decisions belong in `PROJECT.md` or the relevant focused document.
- Current work belongs in `master_plan.md`.
- Events belong in `docs/DevLog.md`.
- Durable reusable rules belong in `docs/LESSONS_LEARNED.md`.
- Do not duplicate roadmap details across context files.

## Always Do

- Preserve current branding.
- Keep the MVP small and demonstrable.
- Mark unknowns with `[TODO: ...]`.
- Ask for approval before adding new business claims or operational features.

## Never Do

- Introduce React, a CMS, a backend, or a build system without an approved scope change.
- Fabricate reviews or project results.
- Commit customer data.
- Enable payments or form delivery without approved accounts and security review.
