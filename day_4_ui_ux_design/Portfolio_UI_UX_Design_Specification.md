# Bradley Minyata — Portfolio UI/UX Design Specification (Day 4)

| Field | Detail |
|---|---|
| Owner | Bradley Minyata (`Bradeveloper-254`) |
| Positioning | Computer Science Student \| Full-Stack Developer \| Mobile & IoT Developer \| Aspiring AI Specialist |
| Visual direction | Dark navy, modern, minimal, professional developer portfolio |
| Status | **Approved design — implement as documented; do not change palette/typography without permission** |

## 1. Design principles

1. **Credible for internship/attachment applications** — honest content only; no invented experience, certifications, proficiency percentages, statistics, or testimonials.
2. **Clean and restrained** — subtle gradients/borders/shadows; no excessive glow or animation.
3. **Readable on every device** — responsive from 320px to 1440px+, no horizontal scrolling.
4. **Accessible by default** — semantic HTML5, keyboard operable, visible focus, ARIA where needed, sufficient contrast, `prefers-reduced-motion` respected.
5. **No frameworks** — vanilla HTML/CSS/JS only (`css/style.css`, `css/responsive.css`, `js/script.js`). No build step.

## 2. Approved homepage architecture (section order — preserve exactly)

1. Navigation bar (sticky)
2. Hero (`#home`)
3. About Me (`#about`)
4. Technical Skills (`#skills`)
5. Featured Projects (`#projects`)
6. Education (`#education`)
7. Contact (`#contact`)
8. Footer

## 3. Global layout rules

| Token | Value |
|---|---|
| Max content width | 1,160px (`.container`) |
| Desktop section padding | 88px vertical |
| Mobile section padding | 56px vertical |
| Card padding | 24px desktop / 18px mobile |
| Card border radius | 12–16px |
| Button height | ~46–50px (padding-based, min-height 48px) |
| Spacing scale | 4 / 8 / 12 / 16 / 24 / 32 / 48 / 88px |
| Borders | 1px subtle (`rgba(248,250,252,0.10)`) |
| Shadows | Restrained, only on elevated cards/nav |

## 4. Colour system (approved — exact hex values)

| Token | Hex | Use |
|---|---|---|
| `--bg` (primary background) | `#101827` | Page/primary section background |
| `--bg-soft` (secondary background) | `#1D2A3B` | Alternating sections, card surfaces |
| `--accent-mint` (primary accent) | `#69E3C0` | Primary buttons, active nav, highlights, eyebrow labels |
| `--accent-blue` (secondary accent) | `#60A5FA` | Sparing secondary highlights/gradients only |
| `--text` (main text) | `#F8FAFC` | Headings/body primary |
| `--muted` (muted text) | `#B7C5D6` | Body secondary, nav links |

Contrast: body text `#B7C5D6` on `#101827` ≈ 9:1; `#F8FAFC` on `#101827` ≈ 15:1 — both AAA/AA-large pass. Mint `#69E3C0` on navy used for large/bold text and button fills (dark text on mint).

## 5. Typography (approved)

| Role | Family | Weights |
|---|---|---|
| Headings (`h1–h3`, brand) | Space Grotesk | 500, 600, 700 |
| Body, nav, buttons, UI | Inter | 400, 500, 600, 700 |

Scale: `h1` clamp(2.75rem, 6vw, 4.5rem); `h2` clamp(2rem, 4vw, 3rem); `h3` 1.25rem; body 1rem–1.0625rem, line-height 1.7. Loaded from Google Fonts with system fallbacks.

## 6. Components

- **Buttons:** primary = mint fill + dark navy text; secondary/ghost = transparent + 1px border. Hover: slight lift (disabled under reduced-motion). Focus-visible: 2px mint outline offset.
- **Cards:** secondary-navy surface, 1px subtle border, 14px radius, 24px padding; hover border tints mint.
- **Eyebrow labels:** 11px, letter-spacing 2px, uppercase, mint, bold — used as section over-labels (e.g. `01 / ABOUT ME`).
- **Tags/pills:** small bordered pills for technologies; no proficiency bars/percentages anywhere.
- **Icons:** inline text/SVG glyphs already in the scaffold; no icon library introduced.

## 7. Navigation specification

- Brand: `BRAD.` (Space Grotesk; mint full stop) → `#home`.
- Links: Home, About, Skills, Projects, Education, Contact → in-page anchors, smooth scroll (`scroll-padding-top` accounts for sticky header).
- Active section link tinted mint (`aria-current="true"` set by scroll-spy JS).
- Sticky header, translucent navy + blur, bottom border.
- ≤680px: hamburger button (`aria-expanded`, `aria-controls="nav-links"`, dynamic `aria-label`); panel closes on link selection, on `Escape`, and when viewport widens past the breakpoint. Focus returns to toggle on `Escape`.

## 8. Hero specification (Day 5)

Two-column desktop grid (copy 1.08fr / portrait 0.92fr); stacks on ≤900px.

1. Greeting eyebrow: `Hello, I'm`
2. `h1`: Bradley Minyata
3. Title: Computer Science Student | Full-Stack Developer
4. Intro sentence (approved wording — see wireframe)
5. Availability indicator: pulsing mint dot + `Open to Internship / Industrial Attachment Opportunities`
6. Primary CTA `Explore My Projects` → `#projects`; secondary `Get In Touch` → `#contact`
7. Portrait: professional presentation, 4:5 aspect box, rounded 16px, subtle border.

**Photograph rule:** actual photo not yet supplied. A generated navy/BM placeholder JPG ships at `assets/images/profile.jpg` (no fake person, zero console errors), with a styled initials fallback behind the image and the `<img>` self-hiding on error — never a broken-image icon. Replacing = overwrite that JPG path (see `Homepage_Wireframe.md` §3).

## 9. Section specifications (brief; detail in `Section_Layout_Plan.md`)

- **About:** CS background; full-stack, mobile, IoT interests; AI aspiration; motivation to build practical solutions; named experience via SalamaSphere & Rongo Homes. Honest, no exaggeration.
- **Skills:** grouped category cards (Programming / Web & Backend / Mobile & IoT / Databases / Tools / Exploring AI). No progress bars or percentages.
- **Projects:** consistent cards; description, tech tags, evidence/repository links. SalamaSphere (backend + Flutter repos) and Rongo Homes highlighted.
- **Education:** clean academic layout; **no invented dates/qualifications** — fields only filled from verified Day 1 documentation.
- **Contact:** email, phone, GitHub displayed clearly.
- **Footer:** minimal; copyright with auto year, brand, back-to-top.

## 10. Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| ≥1025px | Full nav, 2-col hero, multi-col cards, 88px sections |
| 681–1024px (tablet) | Hero stacks ≤900px; grids reduce columns; wrapped nav spacing |
| ≤680px (mobile) | Collapsible menu, stacked hero (portrait after intro, `min(320px,100%)` wide), single-col projects, 56px sections, full-width-feel buttons ≥44px touch height |
| ≤390px | Hero actions stack; skills 1-col |

Test widths: 1440 / 1024 / 768 / 390 / 320.

## 11. Accessibility checklist

Semantic landmarks (`header/nav/main/section/footer`), skip-link, single `h1`, logical heading order, alt text on portrait, `aria-label`/`aria-expanded`/`aria-controls` on toggle, visible `:focus-visible`, keyboard-operable menu, `prefers-reduced-motion` disables smooth scroll/transitions, colour contrast per §4.

## 12. Out of scope for Day 5

Skills/Projects/Education/Contact full content development (existing scaffold sections are preserved as-is; Education is a placeholder anchor until its scheduled day). No contact form backend — `mailto:`/tel/GitHub links only.
