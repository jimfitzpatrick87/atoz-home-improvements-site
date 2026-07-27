# Handoff — A to Z Home Improvements: brand alignment (steps 1–3)

## What's in this folder

```
HANDOFF.md                       this file — the change spec
favicon.svg                      drop-in replacement for the repo root
assets/images/
  logo-mark.svg                  traced A/Z monogram + blade, full colour on light
  logo-mark-dark.svg             for the navy header/footer (Z knocks out white)
  logo-mark-mono.svg             single-colour white
  blade.svg                      two-tone blade, the mark's blade alone
  blade-steel.svg                flat steel — hero watermark + seam blades
  blade-white.svg                flat white — blades on navy
  blade-ink.svg / blade-gray.svg flat navy / light gray variants
reference/
  01–05-mockup.png               the reference implementation, top to bottom
  source-logo-crop.png           the owner's logo crop all geometry was measured from
  mark-vs-source.html            traced mark beside the source, plus scale checks
  blade-vs-source.html           blade variants and small-size legibility
```

Copy `assets/images/*` into the repo's `assets/images/`, `favicon.svg` to the root.

Prepared from the business-card photo and the cropped logo supplied by the owner.
Scope here is **steps 1, 2 and 3 only** (palette, mark, blade system). Step 4
(structure/rhythm) is NOT approved yet — do not restructure the service grid or
rewrite copy.

Reference mockup: `A to Z - Updated Site.dc.html` in the design project.
**It is a 1440px desktop reference only** — it carries no media queries. The repo's
existing 960/720/560 breakpoints stay authoritative; do not lift the mockup as
responsive-complete. It also restates `*,*::before,*::after{box-sizing:border-box}`
because it has no `styles.css` behind it; that reset already exists in the repo.
Baseline recreation of the current site: `A to Z - Current Site.dc.html`.
Full rationale: `A to Z - Brand Review and Plan.dc.html`.

---

## 1. Palette — `styles.css` `:root` only

Inks measured off the owner's cropped logo, not the flatbed scan (the scan
crushed the darks to black and hid the blade's two-tone construction).

```css
:root {
  /* Brand — measured from the business card logo */
  --navy:        #212635;   /* was #1b2a41 — right family, was a step light */
  --navy-deep:   #171B27;   /* was #101c2e */
  --navy-soft:   #2C3242;   /* was #24354f */

  --red:         #E33C20;   /* was #c1272d — GRAPHIC fills only, see note below */
  --red-solid:   #C7331A;   /* button/tag fills carrying white text, AND red text on white */
  --red-lift:    #EA6A42;   /* red TEXT on navy */
  --red-dark:    #A82A12;   /* button hover */

  --steel:       #8A8A8B;   /* was #8c9099 — now a real token, not a ghost */
  --steel-light: #C6C7C9;   /* was #ccd3dc */
  --mist:        #F2F3F5;   /* was #f2f5f9 */
  --mist-deep:   #E7E9EC;   /* was #e6ebf2 */
  --border:      #DDE0E4;   /* was #dde3ec */

  --text:        var(--navy);
  --text-muted:  #565C64;   /* was #4d5a6b */
}
```

### Why the red splits by role — do not collapse it
`#E33C20` is the true brand ink but it is a **weak carrier of text in both
directions**: 4.29:1 against white as a text colour, and 4.26:1 for white text
sitting on it as a fill. Both miss the 4.5:1 AA floor for normal-size text.

| Token | Use | Ratio | Floor |
|---|---|---|---|
| `--red` | graphic fills, rules, icon strokes, display type ≥24px | 4.29:1 on white | 3:1 — passes |
| `--red-solid` | **button and tag fills** (white label on top), and red text on white | 5.32:1 both directions | 4.5:1 — passes |
| `--red-lift` | red text on navy surfaces | 4.9:1 | 4.5:1 — passes |

The trap: 3:1 is the floor for *large* text and *non-text UI components*, not for a
button **label**. Every primary action on this site is white normal-size text on a
red fill, so those fills must use `--red-solid`. The current `#c1272d` gives 5.84:1
and `design_review.md` already measured and cleared it — using `--red` for button
backgrounds would make a validated value worse on the site's #1 conversion path.

Concretely:
```css
a, .eyebrow, .form-status  { color: var(--red-solid); }
.btn-primary, .ba-tag-after { background: var(--red-solid); border-color: var(--red-solid); }
.service-card::before, .trust-strip li::before,
.feature-list li::before, .eyebrow::before, .service-icon { /* graphic */ background/color: var(--red); }
```
On the navy contact section and footer, red text uses `--red-lift`.

**Re-run the contrast check after this swap** — `--text-muted` on every background,
white-on-red for all four button variants, and every red-on-navy pair.

---

## 2. The mark

### Assets to add — `assets/images/`
Copy from the design project's `assets/` folder:

| File | Use |
|---|---|
| `blade.svg` | two-tone (steel plate + navy ring) — the mark itself |
| `blade-steel.svg` | flat `#8A8A8B` — hero watermark + seam blades |
| `blade-white.svg` | flat white — blades on navy surfaces |
| `blade-ink.svg` | flat navy — blades on light surfaces if needed |
| `blade-gray.svg` | flat `#B9BABC` — low-contrast fallback |

**Delete** `assets/images/sawblade.svg`. It is a 32-spike cog, not a saw blade.

The redrawn blade is 24 shallow hooked teeth raking counter-clockwise, each with a
deep round gullet ahead of it, riding a visible plate rim, behind a thick navy body
ring and one hairline inner ring. The gullet is what separates a saw from a cog —
preserve it if the path is ever regenerated. Geometry is in `assets/blade-path.txt`.

### Header + footer lockup
Current header puts a 48px JPG inside a white rounded chip on the dark bar, so the
mark reads as a sticker. Replace with:

- the blade SVG (transparent, inverts cleanly on navy), with
- the A/Z monogram over it, and
- the `HOME` / `IMPROVEMENTS` / `MULTI-TRADES LLC` wordmark beside it.

The monogram is **traced and delivered**. Copy from the design project's `assets/`:

| File | Use |
|---|---|
| `logo-mark.svg` | full colour on light — red A, navy Z, steel plate, white keyline |
| `logo-mark-dark.svg` | for the navy header/footer — Z knocks out to white |
| `logo-mark-mono.svg` | single-colour white, for stamps/watermarks |
| `favicon.svg` | simplified: no hairline ring, no "TO", heavier keyline |

Geometry was measured off the owner's cropped logo (stroke slopes, counter apex,
Z bar depths, "TO" cap height), then regularised to straight lines — the printed
artwork is hand-drawn and wobbles. `viewBox` includes the **full** tooth circle, so
unlike the card crop no teeth are clipped.

Replace `assets/images/AtoZ_logo.jpg` references in the header and footer with
`logo-mark-dark.svg` and delete the white `.brand-mark` chip (`background:var(--white);
padding:2px; border-radius:6px`) — it exists only because the JPG had no transparency.
Keep the JPG in the repo as the `apple-touch-icon` raster fallback.

Two caveats: **(a)** ask the owners whether they hold the original vector — a trace
is a faithful reconstruction, not the source, and if they have the real file it wins.
**(b)** At 16px the favicon is inevitably muddy; the mark has 24 teeth and two rings.
If a true 16px favicon matters, cut a second asset with the teeth removed.

### Type (pending owner answer)
The mockup uses **Archivo Black** for headings and the `HOME` line, **Lato** for
body, and **Bodoni Moda 900** (scaleX .86) for `IMPROVEMENTS` — matching the card's
grotesque-over-compressed-Didone pairing. Self-host as woff2 (~45KB total); do not
add a Google Fonts network dependency. **If the dependency-free constraint wins,
keep the system stack and ship the wordmark as SVG only** — that retains most of the
gain at zero cost.

---

## 3. The blade system — approved scheme **B + C**

### Delete entirely
`.blade`, `.blade-tr`, `.blade-tl`, `.blade-br`, `.blade-bl`, `.blade-edge-r`,
`.blade-edge-l` and their responsive overrides — every `.blade*` rule in `styles.css`,
plus the corresponding class names on the nine sections in `index.html`.

Also remove `overflow:hidden` from every section **except** `.hero` and `.contact`.

### Why the old system misaligned
Each blade was a pseudo-element owned by one `overflow:hidden` section, so the
section boundary sawed it off in a dead-straight line — and because every section
picked its own corner, size and offset, no two cuts lined up. The fix is that a
blade now belongs to the *boundary*, not to a section: one element, centred on the
seam, both halves translated together. It is structurally incapable of misaligning.

### CSS to add

```css
/* C — hero watermark: one oversized arc, the card's own move */
.hero { position: relative; overflow: hidden; }
.hero > .container { position: relative; z-index: 2; }
.hero::before {
  content: ""; position: absolute; z-index: 0; pointer-events: none;
  top: -20rem; right: -18rem; width: 54rem; height: 54rem;
  background: url("assets/images/blade-steel.svg") center / contain no-repeat;
  opacity: .16;
}

/* The seam blades are unclipped by design, so they extend the document box.
   Without this the page gains a horizontal scrollbar at every width below ~1292px. */
body { overflow-x: hidden; }

/* B — kerf rail + seam blade. Zero-height element sitting ON the boundary. */
.seam { position: relative; z-index: 1; height: 0; }
.seam::before {                       /* the rail — echoes the card's navy bar */
  content: ""; position: absolute; left: 0; right: 0; top: 0;
  height: 4px; background: var(--navy); transform: translateY(-50%);
}
.seam-blade::after {                  /* the blade straddling the boundary */
  content: ""; position: absolute; top: 0;
  width: 20rem; height: 20rem;
  background: url("assets/images/blade-steel.svg") center / contain no-repeat;
  opacity: .22; pointer-events: none;
  transform: translateY(-50%);
}
.seam-right::after { left:  calc(50% + 466px); }
.seam-left::after  { right: calc(50% + 466px); }

/* keep section content above the seam layer */
.section, .hero, .contact { position: relative; z-index: 0; }
.section > .container      { position: relative; z-index: 2; }

/* below the container width the blade would land on copy — rail only */
@media (max-width: 1100px) { .seam-blade::after { display: none; } }
```

The `466px` anchor is deliberate: the container is 1140px, so this parks the blade
in the outer gutter with only a faint overlap into the content column. That overlap
is intentional and card-faithful — the printed watermark runs under the type too —
but it is why the opacity must stay at `.22` and not go higher.

### HTML — insert between sections in `index.html`

```html
<div class="seam seam-blade seam-right" aria-hidden="true"></div>
```

| Boundary | Markup |
|---|---|
| hero → services | `seam seam-blade seam-right` |
| services → about | `seam` |
| about → gallery | `seam` |
| gallery → before-after | `seam seam-blade seam-left` |
| before-after → testimonials | `seam` |
| testimonials → estimate | `seam seam-blade seam-right` |
| estimate → contact | *(none — contact is the navy bar)* |

Four blades total, down from nine. Two sizes only. Alternating right / left / right.

### Contact section
Moves onto navy (`--navy`) with white text, `--red-lift` for the eyebrow, and one
large `blade-white.svg` at `opacity:.08` bleeding off the bottom-left. This is the
card's information bar and it gives the page a spine. Footer goes `--navy-deep`.

---

## Out of scope — do not change
- The logo concept, business claims, phone numbers, email, address, service list.
- The four demo disclosures (verbatim per `docs/CONTENT_STRATEGY.md`), **including their
  `role="note"`**.
- **The placeholder accessibility attributes.** `aria-hidden="true"` stays on the hero and
  about figures, every `.service-icon`, the `.stars` divs and — critically — the whole
  `.testimonial-grid` `<ul>`. Without it a screen reader is read three fabricated
  five-star reviews attributed to "Verified customer name" as if they were genuine.
  `design_review.md` lists this under "Working well (keep)"; it is a content-integrity
  rule, not an a11y nicety.
- **All nine `tel:` / `sms:` / `mailto:` anchors.** Moving Contact onto navy changes its
  *colour*, never its markup: Office, Cell, the separate `(text)` sms link and Email stay
  real anchors. On navy they render white (or `--red-lift` for the `(text)` link) — do not
  use `--red-solid` there, it drops below AA on a dark ground.
- The visual-only form behaviour — it must still never claim a send.
- The service-grid structure, card radii, icon stroke weights and cap styles (all step 4,
  unapproved). The mockup deliberately keeps the source icons at `stroke-width:1.6` /
  round caps — do not "improve" them here.
- Copy. Not one line.
- Relative asset paths — the GitHub Pages project subpath depends on them.

## Definition of done
- [ ] `detect.mjs` passes (no new findings).
- [ ] Contrast re-checked: `--text-muted` on all backgrounds, each red in its role, and
      **white-on-red for every button and tag** (must be ≥4.5:1 — this is the one that bites).
- [ ] No blade is clipped by a section edge anywhere on the page.
- [ ] Blades hidden below 1100px; rails still present.
- [ ] No horizontal scrollbar at any width — `document.scrollWidth === clientWidth`.
- [ ] No `sawblade.svg` references remain.
- [ ] Header logo has no white chip and is crisp at 2x.
- [ ] `master_plan.md` Phase 4 updated; `design_review.md` P0/P1 items unaffected.
- [ ] `document.querySelectorAll('a[href^="tel:"],a[href^="sms:"],a[href^="mailto:"]').length === 9`.
- [ ] `aria-hidden` present on the testimonial list, stars, service icons and both figures;
      `role="note"` on all four disclosures.
- [ ] Preview deploys and every contact action still fires on a real phone.
