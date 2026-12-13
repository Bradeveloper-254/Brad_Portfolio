# Colour and Typography System (Day 4)

Approved — implement exactly as below. **Do not change without permission.**

## 1. Colour palette

| Token (CSS var) | Hex | Role | Usage rules |
|---|---|---|---|
| `--bg` | `#101827` | Primary background | Page background, primary sections |
| `--bg-soft` | `#1D2A3B` | Secondary background | Alternating sections, card surfaces, panels |
| `--mint` | `#69E3C0` | Primary accent | Primary buttons (with dark text), active nav link, eyebrow labels, status dot, focus outlines, link hovers |
| `--blue` | `#60A5FA` | Secondary accent | **Sparing only** — gradient partner to mint, subtle decorative glows |
| `--text` | `#F8FAFC` | Main text | Headings, primary body text |
| `--muted` | `#B7C5D6` | Muted text | Secondary body copy, nav links, captions |
| `--line` | `rgba(248,250,252,.10)` | Border | Card/section hairlines |

Derived values:
- Header background: `rgba(16,24,39,.92)` (primary bg at 92% opacity) + blur.
- Mobile menu panel: `#16233A` (between primary/secondary) — keeps contrast for `--text`/`--muted` links.
- Button text on mint: `#0B1B2B` (near-black navy) for AA contrast on `#69E3C0`.

### Contrast checks (computed)

| Pair | Ratio | Verdict |
|---|---|---|
| `#F8FAFC` on `#101827` | ~15.0 : 1 | AAA pass |
| `#B7C5D6` on `#101827` | ~9.4 : 1 | AAA pass |
| `#B7C5D6` on `#1D2A3B` | ~7.7 : 1 | AAA pass |
| `#0B1B2B` on `#69E3C0` | ~9.8 : 1 | AAA pass |
| `#69E3C0` on `#101827` (large/bold only) | ~8.2 : 1 | AAA pass for large text |

### Rules
- Mint = the single primary accent (buttons, active nav, highlights). Blue never competes; gradient text (mint→blue) allowed for one hero/heading word only.
- No pure black/white backgrounds; no extra hues (existing project-mock colours inside project visuals are content, not identity).
- Focus indicator: `2px solid var(--mint)` with 3px offset — visible on both backgrounds.

## 2. Typography

| Role | Family | Weights loaded | Fallback stack |
|---|---|---|---|
| Headings, brand | **Space Grotesk** | 500, 600, 700 | `'Space Grotesk', 'Segoe UI', system-ui, sans-serif` |
| Body, nav, buttons, labels | **Inter** | 400, 500, 600, 700 | `'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif` |

Google Fonts URL:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap`

### Type scale

| Element | Size | Weight | Line-height | Notes |
|---|---|---|---|---|
| `h1` | clamp(2.75rem, 6vw, 4.5rem) | 700 | 1.08 | `letter-spacing: -0.02em` |
| `h2` | clamp(2rem, 4vw, 3rem) | 700 | 1.12 | |
| `h3` | 1.25rem | 600 | 1.3 | Card titles |
| Eyebrow / over-label | 0.6875rem (11px) | 700 | 1.4 | Uppercase, `letter-spacing: .18em`, mint |
| Body | 1rem (16px) | 400 | 1.7 | |
| Lead/intro | 1.125rem (18px) | 400 | 1.75 | Muted |
| Nav links / buttons | 0.875–0.9375rem | 500–700 | 1.4 | Buttons 700 |
| Small/meta/tags | 0.75rem | 500–600 | 1.5 | |

Mobile: `h1` clamps down via `vw`; body stays ≥15px for readability; eyebrows shrink slightly (see `responsive.css`).

## 3. CSS variable implementation (`css/style.css :root`)

```css
:root{
  --bg:#101827; --bg-soft:#1D2A3B; --surface:#1D2A3B;
  --text:#F8FAFC; --muted:#B7C5D6;
  --mint:#69E3C0; --blue:#60A5FA; --accent:#69E3C0;
  --line:rgba(248,250,252,.10);
  --font:'Inter','Segoe UI',system-ui,sans-serif;
  --display:'Space Grotesk','Segoe UI',system-ui,sans-serif;
  --container:1160px; --section-space:88px; --radius:14px;
}
```

> Note for migration: the pre-Day-5 scaffold used DM Sans, `--mint:#6ee7c1`, `--blue(accent):#7c9cff`, `--muted:#a8b4c5`, `--text:#f4f7fb`, 1120px container and 112px sections. Day 5 aligns these to the approved tokens above; layout/component structure is otherwise preserved.
