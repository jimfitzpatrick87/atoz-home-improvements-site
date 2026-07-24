# A to Z Home Improvements Website

A single-page marketing website for **A to Z Home Improvements Multi-Trades LLC**, serving customers within roughly 25 miles of Greenfield Township in the Poconos area.

This repository begins as a sales-demo MVP: a polished static website that shows the owners what a modern online presence could look like before they commit to hosting, form processing, payments, or operational tools.

## MVP Features

- Existing A to Z branding, colors, and business identity
- Responsive single-page layout
- Broad service overview with the specific services listed on the business card
- Tap-to-call, tap-to-text, and email contact actions
- Stock-image project gallery for the initial demo
- Before-and-after section prepared for future customer photos
- Clearly labeled testimonial placeholders
- Visual-only estimate request form
- Service-area messaging for the Poconos within about 25 miles of Greenfield Township
- Free preview deployment through GitHub Pages

## Planned Page Flow

```mermaid
flowchart TD
    A[Header and Navigation] --> B[Hero and Primary Contact Actions]
    B --> C[Services]
    C --> D[Why Choose A to Z]
    D --> E[Project Gallery]
    E --> F[Before and After]
    F --> G[Testimonials Placeholder]
    G --> H[Estimate Request Form]
    H --> I[Contact and Service Area]
    I --> J[Footer]
```

## Technology

- Semantic HTML5
- Plain CSS
- Minimal vanilla JavaScript only where needed
- GitHub Pages for the approval preview

No framework, database, build pipeline, form backend, payment integration, or customer portal is included in the first version.

## Local Preview

Serve the folder over HTTP so relative asset paths and the GitHub Pages project
subpath behave the way they will in production. With Python:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` directly via `file://`
works for a quick glance but does not reflect how paths resolve when hosted.

## Content and Privacy

Only public business information from the business card should appear on the site. Customer details from handwritten invoices or other private paperwork must not be published or committed to the repository.

## Documentation

- [PROJECT.md](PROJECT.md) — canonical project context
- [AGENTS.md](AGENTS.md) — implementation instructions for AI coding agents
- [CLAUDE.md](CLAUDE.md) — Claude Code adapter
- [master_plan.md](master_plan.md) — implementation roadmap and current status
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — page architecture and data flow
- [docs/CONTENT_STRATEGY.md](docs/CONTENT_STRATEGY.md) — approved copy direction and content rules
- [docs/ASSET_REQUIREMENTS.md](docs/ASSET_REQUIREMENTS.md) — logo, stock-image, and future photo requirements

## Roadmap

The MVP is intentionally small. After the owners review it, the next iteration can be based on their actual priorities, potentially including a live estimate form, custom domain, analytics, online payments, invoice tools, or customer reviews.
