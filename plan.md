# PHANTOMS — Redesign Plan (`redesign` branch)

## Goal
Refactor and upgrade `the-phantoms` into a modern, clearly technical software-and-hardware studio website with a unified, unmistakable brand identity that convinces clients to start a project.

## 1. Brand Identity
- **Palette:** Phantom Red `#E10D0D`, Deep Red `#7A0606`, Ink `#050505`, Bone `#F4F4F6`, Ash `#8B8B93`.
- **Purge:** Remove the v4/v4.1 cool blue/sky/cobalt/indigo system completely (`--ice`, `--glow`, blue values in `--red`, frosted `.glass` / `.glass-ice` effects, and hue-shifted images in `public/opt`, `public/art`, and `public/work`).
- **Themes:** Dark (`#050505`) is default; Light (`#F4F4F6`) is fully designed with balanced surfaces and borders.
- **Accessibility:** Small text is never red on black. Small copy, indices, and captions on dark surfaces use bone (`#F4F4F6`) or ash (`#8B8B93`).
- **Geometry:** Sharp, confident architectural shapes (`--r-sm: 2px`, `--r: 4px`, `--r-lg: 6px`) replacing large soft radii and pill chrome.
- **Mark:** Clean layered SVG (`public/brand/phantom.svg` and `<PhantomLogo />`) rebuilt from `public/brand/logo.png` with distinct semantic layers (`hood`, `ribbon-plume`, `ribbon-mid`, `ribbon-low`, `ribbon-shell`, `mask`, `eyes` [`near` / `far`], `ribbon-crest`). Shown side-by-side with the original on `/brand` and used across nav, loader, footer, favicon, and OG image.

## 2. Site Map
| Route | Purpose |
|---|---|
| `/` | Home (8 ordered sections) |
| `/work`, `/work/[slug]` | Client work archive with type filter (`Products` filter auto-appears only when a product exists) |
| `/services` | Software, AI, IoT & Hardware, Security, 3D + Process |
| `/graduation`, `/graduation/rafiq`, `/graduation/omni` | Graduation projects (moved from `/flagship`) |
| `/about` | About + The Name + Team + Memories |
| `/team/[slug]` | Member profiles, linked from `/about` |
| `/contact` | Start a project (real delivery via Neon/Resend) |
| `/brand` | Brand identity & SVG vs PNG comparison sheet |

- **Redirects:** `/team` → `/about`, `/memories` → `/about`, `/process` → `/services`, `/flagship` → `/graduation`, `/flagship/:path*` → `/graduation/:path*`.
- **Primary Nav:** Work, Services, Graduation Projects, About, "Start a project".

## 3. Home Architecture (in order)
1. **Hero:** Layered SVG mask + real-time 3D smart device (React Three Fiber) exploding on scroll into screen, software, AI chip, sensors, and PCB board. Replaces the blue dot field.
2. **Graduation Projects:** RAFIQ and OMNI as two full-screen chapters.
3. **Services:** Software, AI, IoT & Hardware, Security, 3D — each with a compact working interactive demo. Replaces the capabilities accordion.
4. **Selected Work:** 3 highlighted projects.
5. **Process:** Concise, unpinned flow.
6. **Team:** One strong typographic moment linking to `/about`.
7. **Memories:** Small preview, automatically hidden until real photos exist in `public/memories`.
8. **Contact CTA.**

- Remove `HomeName` from home (move its concept to `/about`) and remove extra floating chrome (`QuickContact`, `SideIndex`, duplicate back-to-top widgets).

## 4. Motion & Content
- Connected section transitions adapted from `phantoms-portfolio`: each exit feeds the next entrance with an invisible thread (no drawn connector line).
- Fast, decisive timing (`junni.co.jp` energy); no blanket fade-up, no scroll hijacking; full `prefers-reduced-motion` support and lighter mobile behavior.
- Real content from `src/data` only; no invented clients, metrics, or testimonials. English with Arabic RTL accents including `من خلف الشاشة إلى أرض الواقع`.

## 5. Staged Delivery
1. **Stage 1:** File-by-file audit, docs update, image restoration, brand identity tokens, sharp shapes, layered SVG logo + `/brand` comparison, nav/loader/footer/favicon/OG wiring. Stop & preview.
2. **Stage 2:** 3D exploding smart device Hero (R3F) + one working interactive Service Demo. Stop & preview.
3. **Stage 3:** Complete all remaining pages, sections, remaining 4 service demos, redirects, real contact delivery, lint/type/Lighthouse/responsive QA, and final checklist.
