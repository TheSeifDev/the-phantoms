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
