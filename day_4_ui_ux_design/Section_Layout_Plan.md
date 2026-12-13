# Section Layout Plan (Day 4)

Homepage order: **1 Navigation · 2 Hero (`#home`) · 3 About (`#about`) · 4 Skills (`#skills`) · 5 Projects (`#projects`) · 6 Education (`#education`) · 7 Contact (`#contact`) · 8 Footer.**
Alternation: primary `#101827` page, secondary `#1D2A3B` soft for About/Projects (existing scaffold rhythm preserved; Education uses primary so Contact panel stands out).

## Global

- `.container`: `width:min(1160px, calc(100% - 48px))` desktop; `calc(100% - 36px)` mobile.
- `.section`: 88px vertical desktop → 56px mobile (via `responsive.css`).
- `scroll-padding-top: 88px` so anchored sections clear the sticky header.
- Every section: eyebrow over-label (`01 / NAME`) + `h2`, per scaffold convention.

## 1. Navigation (Day 5)

Desktop: single row, brand left (`[B] BRAD.`), links right. Mobile ≤680px: toggle button + stacked panel; `Escape`/link/resize closes; scroll-spy marks active link mint + `aria-current`.

## 2. Hero — `#home` (Day 5)

Grid `1.08fr / 0.92fr`, gap ~48px, centred vertically. Left copy stack: greeting eyebrow → `h1` → title → intro → availability → buttons. Right: portrait box (4:5, max 420px). Meta line (Kenya · Computer Science · Web·Mobile·IoT) under buttons, muted, `/` mint separators. ≤900px: one column, portrait centred below copy (max 320px). The previous decorative code-card/orbits/chips are replaced by the portrait per approved design; styles for them are removed (no dead CSS left behind).

## 3. About — `#about` (Day 5)

Grid `1fr / 1fr`, gap 64–90px. Left: eyebrow + `h2` ("Curious by nature. Builder by practice." retained from scaffold). Right: 2–3 short paragraphs covering CS background, full-stack, mobile (SalamaSphere Flutter), IoT (ESP32-S3), AI interest, named projects; closing `Let's connect ↗` → `#contact`. ≤900px gap shrinks; ≤680px single column.

## 4. Skills — `#skills` (documented; scaffold preserved, full pass on its day)

Heading row (title left, intro right, stacks mobile). Grid: 3 cols desktop → 2 cols tablet/mobile → 1 col ≤390px. Cards: icon glyph (mint), `h3`, tech list; padding 24px→18px; hover lift + mint border. Categories: Programming (Python · JavaScript · C/C++), Web & Backend (Django · HTML · CSS · REST APIs), Mobile & IoT (Flutter · ESP32 · Arduino · BLE), Databases (MySQL · PostgreSQL · MongoDB), Tools (Git · GitHub · VS Code), Exploring (AI · Applied ML). Footnote: levels vary; see project docs. **No bars/percentages.**

## 5. Projects — `#projects` (documented; scaffold preserved)

Heading row as Skills. Grid 2 cols → 1 col ≤680px. Card = visual area (260px, mock illustrations) + content (24px padding): type label, `h3`, description, tag pills, repo link(s). SalamaSphere links: `SalamaSphere` (backend/wearable) + `SalamaSphere_Flutter`. Rongo Homes: `rongo-homes`. External links `target="_blank" rel="noopener noreferrer"`.

## 6. Education — `#education` (placeholder Day 5; full content on Education day)

Primary background, eyebrow `04 / EDUCATION`, `h2` "Education". Day 5 content: one honest card stating the degree area (Computer Science) with a note that full academic details are being added — **no invented dates/institution/qualifications**. *Scaffold numbering note:* existing sections numbered About 01, Skills 02, Projects 03, Contact 04. Inserting Education before Contact makes Contact `05 / LET'S TALK` — renumber Contact eyebrow accordingly in Day 5 so numbering stays sequential.

## 7. Contact — `#contact` (scaffold preserved)

Gradient panel (secondary navy), flex row: copy left, actions right (Email primary button, GitHub link, phone). Stacks ≤680px. Email `minyatabradley@gmail.com`, phone `+254 714 410 509`, GitHub `github.com/Bradeveloper-254`.

## 8. Footer

Border-top hairline; row: brand · copyright line (`© <year> Bradley Minyata`, year set by JS) · back-to-top. Wraps with copyright full-width on mobile.

## Responsive summary

| Range | Nav | Hero | Grids | Sections |
|---|---|---|---|---|
| ≥1025px | Inline links | 2-col | Skills 3, Projects 2 | 88px |
| 681–1024px | Inline links | 2-col → stacks at ≤900px | Skills 3→2 (≤680 actually 2) | 88px → 72px≤900 |
| ≤680px | Hamburger panel | Stacked, portrait 320px | Projects 1, Skills 2 | 56px |
| ≤390px | — | Buttons stack | Skills 1 | 56px |

No horizontal overflow at 1440/1024/768/390/320 (tested Day 5 Phase 4). All interactive targets ≥40px (nav toggle 44px, buttons ≥46px).
