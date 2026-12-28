# PHANTOMS Redesign — TODO

## Stage 1 — Audit, Brand Identity & Layered SVG Logo
- [x] File-by-file audit (keep / change / remove)
- [x] Update `AGENTS.md`, `plan.md`, `TODO.md`
- [x] Restore un-hue-shifted images in `public/opt`, `public/art`, and `public/work` from pre-v4 originals
- [x] Rebuild layered SVG mark (`public/brand/phantom.svg` + `<Logo />`) from `public/brand/logo.png` with distinct layers (`hood`, `ribbon-plume`, `ribbon-mid`, `ribbon-low`, `ribbon-shell`, `mask`, `eyes`, `ribbon-crest`)
- [x] Wire SVG logo into Navbar, Preloader, Footer, Favicon (`icon.svg`, `icon.png`, `apple-icon.png`), and OG image (`public/og.jpg`)
- [x] Build `/brand` side-by-side comparison page (Original PNG vs Layered SVG, layer inspector, palette & contrast rules)
- [x] Replace blue/sky/cobalt/indigo, `--ice`, `--glow`, `.glass`, and soft radii with `#E10D0D`, `#7A0606`, `#050505`, `#F4F4F6`, `#8B8B93`, sharp shapes, dark default + full light theme, and no small red text on black
- [x] Remove extra floating chrome (`QuickContact`) and fix baseline lint errors
- [x] Verify build + live preview and stop for approval

## Stage 2 — Hero (R3F Exploding Device) & First Service Demo
- [x] Install `@react-three/fiber` / `@react-three/drei` (React 19 compatible)
- [x] Build clean, clutter-free centered Hero: cursor-tracking layered SVG mask (`mountGaze`) + real-time 3D smart device exploding on scroll into screen, software, AI chip, sensors, and board
- [x] Build first working interactive Service Demo (`01 — Software`) on Home
- [x] Verify 360px / 1440px + dark / light + reduced-motion and stop for approval

## Stage 3 — Full Site Map, Remaining Sections, Demos & QA
- [ ] Connected scroll transitions between sections (donor motion language, no visible line, no scroll hijacking)
- [ ] Home: RAFIQ & OMNI full-screen chapters, all 5 interactive Service Demos (Software, AI, IoT & Hardware, Security, 3D), Selected Work (3), short Process, typographic Team, hidden-until-real Memories, Contact CTA
- [ ] Remove `HomeName` from home; integrate into `/about` with Team + Memories
- [ ] Migrate `/flagship/*` → `/graduation/*` and configure redirects (`/team`, `/memories`, `/process`, `/flagship/*`)
- [ ] Update primary nav (`Work`, `Services`, `Graduation Projects`, `About`, `Start a project`) and remove dead links
- [ ] `/work` dynamic type filter (`Products` only when ≥1 product exists)
- [ ] `/services` full 5-discipline services + process page
- [ ] Real contact form sending + required env keys list
- [ ] Mobile Lighthouse 85+ Perf / 95+ A11y, 360px & 1440px verification, zero lint/type errors, final done/not-done checklist
