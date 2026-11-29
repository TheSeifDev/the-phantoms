# Phantoms — full redesign (v3 "Shadow Atelier")

## Goal
Redesign the Home, Team, About, Services and Work pages from scratch so they read as an
Awwwards-grade startup/team portfolio, use GSAP deliberately, and load noticeably faster.
Visual reference: the Phantoms LinkedIn poster (concrete + mist + red sun + vertical spaced
captions + 幽霊 kanji + script signature) and the hooded red/white mark.

## Design
Style candidates: (a) Shadow Atelier — concrete paper, ink, phantom red, poster-style
spaced captions (chosen); (b) Night Terminal — black HUD with mono telemetry (0.06);
(c) Swiss Kinetic — pure type grid with red blocks (0.04).

- **Design Movement**: Japanese editorial minimalism meets technical HUD (poster → web).
- **Core Principles**: one idea per viewport; air over decoration; precise tech detail
  (indices, coordinates, live clock) as texture; soft radius (20–32px) on every surface.
- **Color Philosophy**: concrete paper `#efede9` / ink `#0b0b0d` / phantom red `#e3161d`.
  Red is a signal (sun, rules, active states), never a gradient. Dark theme = ink night.
- **Layout Paradigm**: asymmetric poster compositions — corner captions, vertical kanji
  rails, huge slanted wordmark; pinned/stacked/horizontal chapters instead of card grids.
- **Signature Elements**: vertical caption with a short red rule; thin orbit circle with
  crosshair around the mark; red sun disc; slanted heavy wordmark; script signature line.
- **Interaction Philosophy**: things respond to intent — magnetic CTAs, scramble-on-hover
  labels, image previews that follow the active row, cursor label.
- **Animation**: GSAP only. Entrance = mask line reveals + stroke draws (expo.out ~1s);
  scroll = scrub parallax, pinned stacking cards, horizontal chapters (ease none);
  Flip for filtering. Every effect has a reduced-motion fallback. No idle loops on heavy
  layers; no WebGL on the five redesigned pages.
- **Typography System**: Bricolage Grotesque 800 (display, `-0.06em`, slanted accent via
  skew), Montserrat (body + wide 0.4em spaced caps), IBM Plex Sans Arabic (AR lines),
  Mrs Saint Delafield (one script signature per page), Noto Serif JP subset (幽霊 etc.).
- **Brand Essence**: A 35-person product team from Alexandria that builds web, apps and
  SaaS end-to-end — quiet, precise, ambitious.
- **Brand Voice**: short, confident, concrete. "Design from the shadow." / "Same vision.
  Bigger impact."
- **Wordmark & Logo**: existing hooded mark inside an orbit ring; PHANTOMS set heavy and
  slanted like the poster.
- **Signature Brand Color**: Phantom red `#e3161d`.

## Performance approach
Measured with `scripts/perf.sh` (Lighthouse mobile, simulated throttling) before/after.
Remove the fixed animated film-grain overlay and the global backdrop-blur selector, drop
Three.js from the home page (SVG RAFIQ face + image for OMNI), shorten the preloader, use
`next/image` with sizes for covers/art, trim font weights.

## Structure
- `src/app/globals.css` — new tokens + kit classes (caption, orbit, sun, slant, script).
- `src/components/kit/*` — shared primitives: `Caption`, `Orbit`, `SectionHead`,
  `Scramble`, `Magnetic`, `Art` image.
- `src/components/home/*` — Hero, Manifesto, Flagships (stacking), Capabilities,
  SelectedWork (sticky preview index), Process (horizontal), TeamStrip, Memories, CTA.
- `src/components/pages/*` — Team, About, Services, Work page bodies.
- Shared shell: Navbar, Footer, Preloader, PageHero rewritten in the new language.
- Untouched routes (contact, process, memories, flagship/*, detail pages) keep working and
  inherit the new tokens/shell.
