# PROJECT.md — A to Z Home Improvements Website

## Project Overview

A static, single-page marketing website for **A to Z Home Improvements Multi-Trades LLC**. The immediate goal is to create a credible GitHub Pages preview that Jim can show to the owners as a low-risk demonstration before discussing paid hosting, a custom domain, form processing, payments, or broader business workflow improvements.

**Status (2026-07-24):** Phases 1–3 complete. The MVP is built, QA'd, and deployed live at **https://jimfitzpatrick87.github.io/atoz-home-improvements-site/** (public GitHub Pages, HTTPS, verified desktop + mobile). Phase 4 (owner review and a scoped iteration plan) is next — see `master_plan.md`.

## Business Identity

- **Business:** A to Z Home Improvements Multi-Trades LLC
- **Owners:** Ed and Adam Zelna
- **Address:** 135 Ann Road, Greenfield Township, PA 18407
- **Office:** 570-222-3782
- **Cell / primary mobile:** 570-575-3347
- **Email:** ezelna@yahoo.com
- **Positioning:** Licensed and insured
- **Service area:** Poconos area, approximately 25 miles around Greenfield Township

Do not publish customer names, addresses, pricing, invoice details, or other private information from photographed paperwork.

## Product Goal

Create a clean, trustworthy contractor website that:

1. Makes the business easier to find and evaluate.
2. Clearly communicates the services offered.
3. Makes calling, texting, or emailing effortless on mobile.
4. Gives the owners a concrete preview they can approve or revise.
5. Establishes a foundation for later digital estimates, payments, and invoices without building those systems prematurely.

## Target Users

- Homeowners in and around Greenfield Township and the Poconos
- Property owners seeking repairs, installations, or remodeling work
- Existing customers looking for contact information
- The business owners, who need a low-maintenance public presence

## MVP Scope

### Included

- One responsive scrolling page
- Existing logo and red / navy / white / steel-gray brand palette (navy and the saw-blade motif sampled from the business card)
- Hero section with call, text, and email actions
- Services section
- About / trust section
- Project gallery (currently clearly-labeled "coming soon" placeholders; stock imagery deferred, owner photos in Phase 4)
- Before-and-after section using clearly marked demonstration content
- Testimonials section using clearly labeled placeholders
- Visual-only estimate request form
- Contact information and service-area statement
- GitHub Pages deployment

### Excluded

- Form submission or email delivery
- Venmo, card, bank, or other online payments
- Digital estimates or invoices
- Customer accounts or portal
- Scheduling integration
- CMS or admin dashboard
- Database or backend
- Analytics unless explicitly approved later
- Custom domain or paid hosting during the demo stage

## Services

Use the broad positioning **Repairs, Remodeling, and Installations**, supported by these card-listed services:

- Bathroom and kitchen remodels
- Carpentry and flooring
- Ductless air conditioning
- Plumbing and heating
- Electrical work
- Appliance installation
- Painting and wallpapering
- General repairs and home improvements

Avoid expanding service claims beyond what the owners have provided. Do not imply certifications, emergency availability, financing, warranties, or specific trade licensing without confirmation.

## UX Priorities

1. Mobile-first contact actions
2. Fast loading
3. Clear service coverage
4. Trustworthy presentation without exaggerated claims
5. Accessible text, controls, and contrast
6. Easy replacement of stock and placeholder content later

## Visual Direction

Preserve the established card identity:

- Red as the primary accent
- Black, white, and gray support colors
- Existing gear-ring "A to Z" monogram logo with a red diagonal accent
- Contractor-focused, practical, and direct presentation
- Modern spacing and typography without turning this into a rebrand

## Page Structure

1. Sticky or compact header
2. Hero with value proposition and contact buttons
3. Services overview
4. About / licensed-and-insured trust section
5. Project gallery using licensed stock imagery
6. Before-and-after demonstration area
7. Testimonials clearly marked as placeholders
8. Visual-only estimate form
9. Contact details and service-area copy
10. Footer with business identity

## Form Behavior

The MVP form is for visual demonstration only.

- It must be visibly labeled as a preview or disabled demo.
- It must not imply that a request has been sent.
- Submission should either be disabled or display a clear message explaining that online requests will be enabled after approval.
- No entered data should leave the browser or be stored.

## Architecture Summary

The site is a static set of files served by GitHub Pages. Content is written directly in semantic HTML. CSS provides layout, responsive behavior, and the card-derived visual system. JavaScript is optional and limited to small progressive enhancements such as mobile navigation or demo-form messaging.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Repository Organization

See [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md).

## Development Workflow

```mermaid
flowchart LR
    A[Confirm Content] --> B[Build Semantic HTML]
    B --> C[Apply Responsive CSS]
    C --> D[Add Approved Stock Assets]
    D --> E[Test Mobile and Desktop]
    E --> F[Deploy GitHub Pages Preview]
    F --> G[Owner Review]
    G --> H[Prioritize Iteration]
```

## Conventions

- Use plain HTML and CSS; do not introduce a framework.
- Keep JavaScript optional and minimal.
- Use semantic elements and accessible labels.
- Keep business content centralized and easy to update.
- Optimize images before committing them.
- Use relative paths compatible with GitHub Pages project sites.
- Pages builds from `master`/root via Jekyll; `_config.yml` keeps `docs/`, `design-source/`, and `*.md` off the published site. Never add a `.nojekyll` file (it would expose them).
- Never commit private customer data.
- Do not fabricate testimonials, completed projects, credentials, or claims.

## Critical Rules

### Always Do

- Preserve the existing business identity rather than rebranding it.
- Make the mobile call and text actions prominent.
- Mark stock photography and sample testimonial content appropriately during the demo.
- Treat the estimate form as visual-only.
- Confirm future business claims before publishing them.
- Test the deployed GitHub Pages URL, not only local files.

### Never Do

- Publish information from the handwritten invoice.
- Present placeholder testimonials as genuine reviews.
- imply form submission, payment acceptance, or online booking exists when it does not.
- Add a payment method until the owners establish and approve the account.
- Build a backend before the owners validate the marketing site.

## Documentation Map

- `PROJECT.md` — canonical project context and decisions
- `README.md` — human-facing repository overview
- `AGENTS.md` — cross-agent implementation rules
- `CLAUDE.md` — Claude Code adapter
- `master_plan.md` — status, phases, and next actions
- `docs/PLAN_HANDOFF.md` — next-session context
- `docs/DevLog.md` — session history, newest first
- `docs/LESSONS_LEARNED.md` — durable engineering rules
- `docs/ARCHITECTURE.md` — implementation architecture
- `docs/FILE_STRUCTURE.md` — repository layout and ownership
- `docs/CONTENT_STRATEGY.md` — copy inventory and content constraints
- `docs/ASSET_REQUIREMENTS.md` — image and logo requirements

## AI Workflow

Planning → Architecture → Implementation → Testing → Review → Documentation → Release → Session Handoff

AI assistants must read `PROJECT.md`, `master_plan.md`, and the current handoff before changing implementation. Unknown business facts must remain visible TODOs rather than being invented.
