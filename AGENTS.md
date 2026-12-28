<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# PHANTOMS Redesign Rules

- **Base repo:** `the-phantoms` on branch `redesign` with small, focused commits. Do not rewrite from scratch. Use `phantoms-portfolio` only as a donor for motion transitions and vector/design ideas.
- **Brand identity:**
  - Palette: Phantom Red `#E10D0D`, Deep Red `#7A0606`, Ink `#050505`, Bone `#F4F4F6`, Ash `#8B8B93`.
  - No blue, sky, cobalt, indigo, `--ice`, `--glow`, glass blur effects, or hue-shifted images.
  - Dark (`#050505`) is default; light (`#F4F4F6`) is fully designed.
  - **Small text is never red on black.** Use `#F4F4F6` (bone) or `#8B8B93` (ash) for small text/labels on dark surfaces; reserve `#E10D0D` for large display accents, rules, dots, icons, primary buttons (white text on red), and the mark.
  - Sharp, confident architectural shapes (`2px–6px` radii) instead of large soft radii.
  - Layered SVG logo (`public/brand/phantom.svg` / `<Logo />`) used in nav, loader, footer, favicon, and OG image.
- **Site map:** `/`, `/work`, `/work/[slug]`, `/services`, `/graduation`, `/graduation/rafiq`, `/graduation/omni`, `/about`, `/team/[slug]`, `/contact`, plus `/brand` (identity & SVG comparison). Redirect `/team` and `/memories` → `/about`, `/process` → `/services`, `/flagship/*` → `/graduation/*`.
- **Content integrity:** Keep real content in `src/data`; never invent clients, metrics, testimonials, or photos. English with Arabic RTL accents (`من خلف الشاشة إلى أرض الواقع`).
- **Motion & quality:** Connected scroll section handoffs (no visible connector line), junni.co.jp energy, no scroll hijacking, respect `prefers-reduced-motion`, lighter mobile motion. Mobile Lighthouse 85+ performance / 95+ accessibility; verify 360px and 1440px; zero lint/type errors.
