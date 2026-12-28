# PHANTOMS Redesign — TODO

## Stage 1 — Audit, Brand Identity & Layered SVG Logo
- [x] File-by-file audit (keep / change / remove)
- [x] Update `AGENTS.md`, `plan.md`, `TODO.md`
- [x] Restore un-hue-shifted images in `public/opt`, `public/art`, and `public/work`
- [x] Rebuild 8-layer SVG mark (`public/brand/phantom.svg` + `<Logo />`) from `public/brand/logo.png`
- [x] Wire SVG logo into Navbar, Preloader, Footer, Favicon (`icon.svg`, `icon.png`, `apple-icon.png`), and OG image (`public/og.jpg`)
- [x] Build `/brand` side-by-side comparison page (Original PNG vs Layered SVG, layer inspector, palette & contrast rules)
- [x] Apply 5-token brand system (`#E10D0D`, `#7A0606`, `#050505`, `#F4F4F6`, `#8B8B93`), dark default + full light theme, zero blue, no small red text on black
- [x] Restore soft radius (`14px / 22px / 32px`, pill buttons/chips), floating `.pill-nav`, and remove all `<Hud />` corner brackets per user direction

## Stage 2 — Centered Dots + Glow Hero & Upgraded Home Foundation
- [x] Build clean centered `HomeHero` with interactive dots + crimson glow (Hero-only), cursor-tracking `<PhantomMark />` (no circle ring / no pill badge), `Design from the shadow` + red swash, Arabic accent, glowing red CTA
- [x] Upgrade `01 — The name` with wide 16:9 real team group photo (`public/team/group.jpg`), 4 capability cards, and clean hairline facts divider
- [x] Restore classic `03 — The team` and upgrade `05 — Let's connect` (`CTA.tsx`, no dots) and Footer (`Design from the shadow`)
- [x] Verify 360px / 1440px + dark / light + reduced-motion

## Stage 3 — Exact `theseif.com` 3D Moon, Awwwards GSAP Scroll Choreography, Full Site Map & QA
- [x] Port exact `TheSeifDev/seif` Three.js 3D Moon (`phantom-moon-config.ts`, `phantom-moon-scene.ts`, `BloodMoon3D.tsx`) adapted to Phantom Red with scroll-driven vertical rise & camera dolly
- [x] Upgrade Home Awwwards GSAP scroll choreography across `HomeHero`, `HomeName`, `HomePoint` (10-unit pinned master timeline + 7 live engineering domains: Software, AI, IoT & Hardware, Web, Apps, Systems & Security, Tools), `HomeTeam`, `HomeMemories`, and `CTA`
- [x] Migrate `/flagship/*` → `/graduation/*` (`GraduationPage.tsx`, `/graduation`, `/graduation/rafiq`, `/graduation/omni`) and fix rectangular card radius bug
- [x] Configure permanent redirects in `next.config.ts`: `/flagship` → `/graduation`, `/flagship/:path*` → `/graduation/:path*`, `/team` → `/about#team`, `/memories` → `/about#memories`, `/process` → `/services#process`
- [x] Sync primary nav (`Work`, `Services`, `Graduation Projects`, `About`, `Start a project`), `Footer`, `CommandMenu`, `sitemap.ts`, and internal links — zero dead/legacy links
- [x] Upgrade `/work` with dynamic `Products` filter (auto-hidden when 0 products exist) and `/graduation/*` links
- [x] Expand `/services` to 5 full studio tracks (Software & Web, Mobile & Desktop Apps, AI Systems & Agents, IoT & Hardware, Systems, Security & Tools) + integrated `#process` chapter
- [x] Unify `/about` with Manifesto + group photo, Phantom Code, Milestones, clean MarkBook (zero `<Orbit>` on logo, 5-swatch grid), `#team` roster (`TeamWall` linking to `/team/[slug]`), `#memories`, and Why Clients
- [x] Expand `/contact` form project types to full studio scope and verify `/api/contact` Neon Postgres + Resend delivery + `.env.example`
- [x] Prune dead legacy v1/v2 components containing old blue tokens; achieve 0 TypeScript errors and 0 ESLint errors/warnings
- [x] Live production QA: Playwright across all routes + redirects + 1440px/360px + dark/light + reduced-motion + Lighthouse mobile audit
