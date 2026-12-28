# PHANTOMS — Redesign Plan (`redesign` branch)

## Goal
Refactor and upgrade `the-phantoms` into a modern, high-craft multidisciplinary engineering studio website for **PHANTOMS** (Software, Hardware/IoT, AI, Web, Mobile & Desktop Apps, Systems, Security & custom Tools) with a consistent crimson/obsidian/bone identity and Awwwards-level GSAP + Three.js motion.

## 1. Brand Identity
- **Palette:** Phantom Red `#E10D0D`, Deep Red `#7A0606`, Ink `#050505`, Bone `#F4F4F6`, Ash `#8B8B93`. Zero blue anywhere.
- **Themes:** Dark (`#050505`) default + full Light (`#F4F4F6`) theme.
- **Accessibility:** Small text is never red on black; small labels, indices, and captions on dark surfaces use bone or ash.
- **Geometry & Chrome:** Soft radius (`--r-sm: 14px`, `--r: 22px`, `--r-lg: 32px`, pill buttons & chips), floating `.pill-nav`, zero HUD corner brackets.
- **Mark:** 8-layer SVG (`public/brand/phantom.svg` + `<Logo />`) rebuilt from `public/brand/logo.png`, showcased side-by-side on `/brand` and wired into Navbar, Preloader, Footer, Favicons, and OG image.

## 2. Final Site Map & Redirects
| Route | Purpose |
|---|---|
| `/` | Home (`HomeHero` → `01 The name` → `02 The point` [3D Moon + 7 domains] → `03 The team` → `04 Memories` → `05 Let's connect`) |
| `/work`, `/work/[slug]` | Work archive with dynamic type filter (`Products` chip appears automatically only when ≥1 product exists) |
| `/services` | 5 full engineering tracks + Engagements + `#process` + Compare + FAQ |
| `/graduation`, `/graduation/rafiq`, `/graduation/omni` | Graduation projects (migrated from `/flagship/*`) |
| `/about` | Manifesto + Phantom Code + Milestones + Mark Book + `#team` + `#memories` + Why Clients |
| `/team/[slug]` | Individual Phantom member profiles linked from `/about#team` |
| `/contact` | Full-scope project brief form backed by Neon Postgres & Resend (`/api/contact`) |
| `/brand` | Brand identity & layered SVG vs PNG comparison sheet |

- **Permanent Redirects (`next.config.ts`):** `/flagship` → `/graduation`, `/flagship/:path*` → `/graduation/:path*`, `/team` → `/about#team`, `/memories` → `/about#memories`, `/process` → `/services#process`.
- **Primary Nav:** Work, Services, Graduation Projects, About + `Start a project` CTA button.

## 3. Motion & Visual Engineering
- **Hero (`HomeHero`):** Interactive dots + crimson glow (Hero-only), cursor-tracking 8-layer `<PhantomMark />` (no circle ring or pill), `Design from the shadow` + red swash, connected multi-layer parallax scroll exit.
- **02 — The point (`HomePoint`):** Exact Three.js 3D Moon engine ported from `TheSeifDev/seif` (`phantom-moon-config.ts`, `phantom-moon-scene.ts`, `BloodMoon3D.tsx`) in Phantom Red with scroll-driven rise & camera dolly, 10-unit pinned GSAP master timeline, masked headlines, 8-layer mark assembly, and 7 interactive live engineering domains (`Software`, `AI`, `IoT & Hardware`, `Web`, `Apps`, `Systems & Security`, `Tools`).
- **Scroll Discipline:** Full `prefers-reduced-motion` support, responsive mobile fallback, no scroll hijacking, real `src/data` content only.
