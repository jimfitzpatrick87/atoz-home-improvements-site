# Architecture — A to Z Home Improvements Website

## System Overview

The MVP is a static website with no server-side application.

```mermaid
flowchart LR
    U[Visitor Browser] --> P[GitHub Pages]
    P --> H[index.html]
    H --> C[styles.css]
    H --> J[Optional script.js]
    H --> A[Optimized Local Assets]
    U --> T[Phone / SMS / Email Apps]
```

GitHub Pages serves the files. Contact buttons open the visitor’s native phone, messaging, or email application. The estimate form remains in-browser demonstration UI and does not send data.

## Page Architecture

### Header

- Existing logo
- Business name
- Compact section navigation
- Mobile-friendly contact action

### Hero

- Clear repairs / remodeling / installations message
- Poconos service-area statement
- Primary call and text actions
- Secondary email action
- Licensed-and-insured trust cue

### Services

Present broad categories and the specific card-listed services without unsupported detail.

### About / Trust

- Owner-operated identity
- Existing experience or history only after owner confirmation
- Licensed-and-insured statement
- Local service-area framing

### Project Gallery

Use licensed stock images for visual composition. The section must not claim they are completed A to Z projects.

### Before and After

Use a clearly marked demonstration layout. Real paired images should replace demo content later.

### Testimonials

Show the intended card/layout design with explicit placeholder labels. Do not use fabricated customer names or quotes.

### Estimate Request Form

Recommended demo fields:

- Name
- Phone
- Email
- Service needed
- Project location or ZIP code
- Project description
- Preferred contact method

The submit control should display a message such as: “Online estimate requests are not enabled in this preview. Please call, text, or email A to Z.” No data is transmitted or persisted.

### Contact and Footer

- Office, cell, email, and address
- Approximate 25-mile service area around Greenfield Township
- Licensed-and-insured statement
- Copyright line

## Styling Architecture

Use a single primary stylesheet for the MVP.

Suggested CSS layers:

1. Custom properties and reset
2. Base typography and element defaults
3. Layout primitives
4. Component styles
5. Section-specific styles
6. Responsive media queries
7. Accessibility and reduced-motion adjustments

## JavaScript Boundary

JavaScript is optional. Approved uses:

- Mobile navigation toggle
- Demo-form explanatory message
- Small enhancement for before/after presentation if accessible without it

Avoid carousels, animation libraries, form packages, or other dependencies in the MVP.

## Deployment

GitHub Pages should deploy from the repository’s main branch or a configured publishing branch. All internal URLs and assets must work from a project path such as:

`https://<account>.github.io/atoz-home-improvements-site/`

Do not assume root-domain hosting during implementation.

## Security and Privacy

The static site should collect no data during the demo stage. Avoid third-party embeds, analytics, maps, or scripts unless later approved, since they introduce privacy, performance, and consent considerations.
