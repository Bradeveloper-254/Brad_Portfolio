# Homepage Wireframe (Day 4)

Approved section order: **Navigation → Hero → About → Skills → Projects → Education → Contact → Footer.**
Backgrounds alternate `#101827` (primary) / `#1D2A3B`-soft (secondary) for rhythm. Detail below is desktop-first; mobile stacking is noted per section.

---

## 1. Navigation bar (sticky, 76px desktop / 68px mobile)

```
┌────────────────────────────────────────────────────────────────┐
│ [B] BRAD.        Home  About  Skills  Projects  Education  [Contact]│
└────────────────────────────────────────────────────────────────┘
```
- Left: brand mark + `BRAD.` → `#home`.
- Right: six anchor links; active link mint; Contact rendered as outlined pill CTA.
- Mobile (≤680px): brand left, hamburger right; dropdown panel lists all six links full-width; closes on selection / `Escape`.

Accessible names: `nav aria-label="Main navigation"`; toggle `aria-controls="nav-links"`.

## 2. Hero (`#home`, two-column grid, min-height ~640px desktop)

```
┌──────────────────────────────┬─────────────────────┐
│ Hello, I'm                   │                     │
│ Bradley Minyata              │   ┌─────────────┐   │
│ Computer Science Student |   │   │  PORTRAIT   │   │
│ Full-Stack Developer         │   │   (4 : 5)   │   │
│ <intro sentence>             │   └─────────────┘   │
│ ● Open to Internship / ...   │                     │
│ [Explore My Projects] [Get In Touch]               │
└──────────────────────────────┴─────────────────────┘
```

Hierarchy (top→bottom):
1. Eyebrow/greeting `Hello, I'm` (mint, letterspaced).
2. `h1` Bradley Minyata (Space Grotesk, largest).
3. Title line (Inter, 600, muted→text).
4. Intro (approved text): *"I build practical digital solutions through web development, mobile applications and IoT technologies. I enjoy solving real-world problems with technology and continuously expanding my development skills."*
5. Availability pill/dot: `Open to Internship / Industrial Attachment Opportunities`.
6. Buttons: primary mint `Explore My Projects` → `#projects`; ghost `Get In Touch` → `#contact`.
7. Right column: portrait (see §3).

Mobile: single column — copy first, portrait below (max-width 320px, centred), buttons stretch/stack ≤390px. `Scroll to explore` cue retained inside hero bottom on desktop.

## 3. Portrait placeholder rules

- Container: `.hero-photo`, `aspect-ratio: 4 / 5`, max-width 420px, radius 16px, 1px border, overflow hidden.
- Image: `assets/images/profile.jpg`, `alt="Portrait of Bradley Minyata"`, `object-fit: cover`. Day 5 ships a generated navy/BM **placeholder JPG** at that path (no fake person) so the page loads with zero console errors; a styled initials fallback sits behind the image and the `<img>` hides itself on error, so **no broken-image icon can ever show**.
- **To add the real photograph:** export a portrait JPG (≥800×1000px recommended), save it as `assets/images/profile.jpg` overwriting that exact path, refresh — no code change needed.

## 4. About Me (`#about`, secondary background)

Two-column desktop: left = eyebrow `01 / ABOUT ME` + `h2` heading; right = copy paragraphs + focus-area list + `Let's connect` link → `#contact`.

Content must cover: Computer Science studies; full-stack development; mobile app development (exploring, via SalamaSphere Flutter app); IoT (ESP32-S3 wearable in SalamaSphere); Artificial Intelligence interest/aspiration; practical project experience named explicitly — **SalamaSphere** and **Rongo Homes**. Tone: natural, honest, concise. No superlatives, no invented achievements.

Mobile: stacked, heading above copy.

## 5. Technical Skills (`#skills`) — *documented Day 4, built on its scheduled day (scaffold preserved)*

Section heading + intro line; grid of category cards (Programming; Web & Backend; Mobile & IoT; Databases; Tools; Exploring). Each card: icon glyph, `h3`, technology list. **No progress bars / percentages.**

## 6. Featured Projects (`#projects`) — *scaffold preserved*

Heading + intro; two project cards (SalamaSphere featured, Rongo Homes). Each: visual/mock area, type label, `h3`, description, tech tags, repository link(s) (SalamaSphere: backend + Flutter repos; Rongo Homes: source repo). Footnote noting development-stage status.

## 7. Education (`#education`) — *placeholder until its scheduled day*

Clean academic layout slot between Projects and Contact (preserves approved order + nav anchor). **No invented dates, institutions, or qualifications** — populate only from verified Day 1 records when the Education day arrives. Day 5 ships an honest "details to be added" note so the nav link is never broken.

## 8. Contact (`#contact`) — *scaffold preserved*

Panel: heading, availability copy, `Email me` primary button (`mailto:minyatabradley@gmail.com`), GitHub link, phone/whatsapp `+254 714 410 509`.

## 9. Footer

Brand left, `Designed & built by Bradley Minyata · © <auto year>` centre, `Back to top ↑` right. Wraps on mobile.

---

### Spacing/visual tokens used in this wireframe
Container ≤1160px · section padding 88px desktop / 56px mobile · card radius 12–16px · buttons ≥46px tall · cards `#1D2A3B` surface on `#101827` page · mint `#69E3C0` primary accent, blue `#60A5FA` sparing only.
