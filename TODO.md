# Phantoms v3 — "Shadow Atelier"

## Done
- Design system v3 (concrete light / ink dark, red signal, soft radius, glass, no gradients)
- Shell: preloader, navbar, footer (ink + eclipse wordmark), CTA, thin progress bar, theme toggle (hydration-safe)
- Home: Hero poster, The name, Flagships stack, Capabilities accordion, Selected work index, How we work (pinned, reversed), Team, Memories, CTA
- Inner hero (PageHero v3): poster layout, char reveal, orbit, sun, art, meta glass cards
- Team: founder spotlight, Flip roster filter (35), pinned horizontal squads, memories band
- About: manifesto scrub, sticky Phantom code, pinned milestones timeline, mark book, why-clients hover rows
- Services: sticky lane index + chapters, tilt engagements, scrubbed rhythm path, compare table, FAQ
- Work: Flip filter (?type=), editorial grid with parallax covers, stats

## Perf (Lighthouse mobile, before → after)
| page | score | LCP | TBT |
|---|---|---|---|
| / | 35 → 66 | 14.6s → 3.9s | 15560 → 590ms |
| /team | 53 → 71 | 4.4s → 3.7s | 6590 → 600ms |
| /about | 65 → 79 | 6.2s → 4.3s | → 250ms |
| /services | 66 → 73 | 6.2s → 3.9s | → 570ms |
| /work | 66 → 80 | 9.0s → 4.3s | → 250ms |

## Next
- Real photos: public/team/<slug>.webp, public/memories/* (max 6)
- Pre-existing lint errors (react-hooks set-state-in-effect in Navbar, Preloader, ContactForm, CommandMenu, ready.ts)

## v4 "Cold Light" (round after v3)
- Palette moved warm → cool: concrete #e8ebf0 / ink #080a0e, red signal #e8173a (dark #ff2a48), new `--ice` glow accent + `.glow`, `.glass-ice`, `.edge-ice`, `.ice-dot`, `.breathe`.
- Process images + OMNI cover hue-shifted to ice blue (public/opt), hero/maple art cooled from art-src.
- How we work rebuilt: left → right signal rail (clickable nodes), 01 centred first, track slides left, snap per step, "You get" deliverables + timing.
- Home flagships rebuilt as twin expanding console; new /flagship products page (pinned circle-wipe switcher, chapters, compare, client transfer, roadmap). Nav gets "Products".
- Memories: restored the previous polaroid (draggable + lightbox) section on home. Real photos still missing → drop up to 6 into public/memories.
- Client UX: QuickContact dock (Start a project + WhatsApp), navbar CTA "Start a project", flagship → /contact?type=saas.
- AI stand-in memory images exist in art-src/mem-*.jpg (not used on site).
- v4.1: accent moved fully cool (light #0b6fe6 cobalt / dark #38bdf8 sky, indigo glow, `--on-red` text token); hero art replaced by HeroField (breathing dot grid + sky/indigo blurred glows, pointer-reactive, 30fps, paused off-screen); CTA panel aligned to .wrap; maple/work images recoloured; logo kept in brand red.

## v4.3 — Work archive + image-free heroes
- User requirement: “improve صفحه ال work” — upgraded `/work` to a client-oriented archive with type filters/counts, editorial project cards that show status, actual shipped highlight and stack, product case links, clear counts, and a Start a project CTA. No client outcome metrics were invented.
- User requirement: “مش عايز اي hero بكون صوره bg” — removed all photographic backgrounds from the shared PageHero component and all routes using it; the shared hero now uses a low-contrast cool glow/dot field. Kept project covers and other real content images in their cards/sections.
- User requirement: “ضيف لل hero home شويه glowing and نغمشه خفيفه جدا” — slightly increased cool glow intensity and added a subtle overlay to the existing non-image HomeHero field.
