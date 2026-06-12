# Krystian Mazurkiewicz — portfolio

> Unclear ideas in. Working systems out.

A personal portfolio built around one idea: **systems in motion**. The site presents
Krystian's work the way he works — signals routed from ambiguity to a working output.
The hero diagram, the module connectors on the work feed, the IN→OUT line on every
project, the "system status" chip, and the Lab's night-shift mode are all the same
visual language.

---

## Stack and why

| Choice | Reason |
| --- | --- |
| **SvelteKit 2 + Svelte 5 (runes)** | Compile-time reactivity gives an animation-heavy site with very little shipped JS (~160 KB total across *all* routes, far less per page). No virtual-DOM re-render concerns when animating. |
| **TypeScript** | All content is typed data; case studies cannot silently break. |
| **adapter-static** | The whole site prerenders to plain HTML. Fast first paint, hostable anywhere, no server to maintain. |
| **No animation library** | The motion here is scroll-reveals, SVG line drawing, SMIL pulses and CSS transitions — all things the platform does natively. GSAP would add ~70 KB for nothing this site needs. The one custom utility (`reveal.ts`) is 40 lines. |
| **@fontsource (self-hosted fonts)** | Archivo Variable (width axis used for display type) + IBM Plex Mono (the "annotation" voice). No third-party font CDN, robust system fallbacks declared in `app.css`. |
| **sharp (dev-only)** | Build-time image pipeline: responsive WebP variants + a dimensions manifest to prevent layout shift. |
| **playwright-core (dev-only)** | Visual QA script (`scripts/screenshot.mjs`); not part of the site. |

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server on http://localhost:5173
npm run build      # production build -> ./build
npm run preview    # serve the production build locally
npm run check      # svelte-check + TypeScript
npm run assets     # regenerate optimized images from assets-src/ (run after adding images)
node scripts/generate-meta-images.mjs   # regenerate og-default.png + apple-touch-icon
node scripts/screenshot.mjs [outDir]    # full-page screenshots of all routes (needs `npm run preview` running)
```

## Architecture

```
assets-src/                 ← ORIGINAL images/video, organized per project (not served)
scripts/
  optimize-assets.mjs       ← assets-src -> static/images (WebP variants) + image manifest
  generate-meta-images.mjs  ← og-default.png, apple-touch-icon.png
  screenshot.mjs            ← dev-time visual QA
src/
  app.css                   ← design tokens (colors, type, spacing, motion) + base styles
  app.html                  ← shell; sets the `js` class that gates scroll-reveal styles
  lib/
    data/
      site.ts               ← name, email, links, availability, nav
      projects.ts           ← ALL portfolio content (see "Adding a project")
      capabilities.ts       ← capability map (six stations, tools, proof links)
      lab.ts                ← workbench entries
      image-manifest.json   ← generated; exact dimensions for every optimized image
    images.ts               ← `pic(key)` -> src/srcset/width/height from the manifest
    motion/
      reveal.ts             ← IntersectionObserver action; CSS owns the actual motion
      preferences.ts        ← prefers-reduced-motion helper
    components/             ← Seo, Pic, Media, PlaceholderFrame, HeroSchematic,
                              ProjectModule, SectionHead, IoLine, PulseGrid,
                              SiteHeader, SiteFooter, SysStatus
  routes/
    +layout.svelte          ← fonts, view transitions, lab-mode switch, "lab" key listener
    +page.svelte            ← index: hero schematic, featured modules, capabilities, CTA
    work/+page.svelte       ← work index (all entries)
    work/[slug]/            ← case-study template, prerendered per project
    profile/+page.svelte    ← operator card, two desks, capability matrix, availability
    contact/+page.svelte    ← direct email + copy button (no fake form)
    lab/+page.svelte        ← workbench (dark mode) + Pulse Grid experiment
    sitemap.xml/+server.ts  ← generated from project data
    +error.svelte           ← "Signal lost" 404
static/                     ← generated images, video, favicon, robots.txt, OG image
```

### Where content lives

**Everything editorial is in `src/lib/data/`.** No copy is hardcoded in markup except
section labels. Strings starting with `[Add` are deliberate placeholders: they render
in a visible "pending note" style (dashed steel border) and are listed in the checklist
below. Never replace them with invented facts.

### Adding a project

1. Put original screenshots in `assets-src/<slug>/` and run `npm run assets`.
2. Add an entry to the `projects` array in `src/lib/data/projects.ts`
   (the `Project` interface documents every field). Use manifest keys like
   `"<slug>/<filename-without-extension>"` for images, or `{ placeholder, ratio }`
   for assets that don't exist yet.
3. Done — the entry appears in the work index, gets `/work/<slug>`, joins prev/next
   navigation and the sitemap. Set `featured: true` to put it on the front page.

### Replacing a placeholder asset

Find the `{ placeholder: '…', ratio: '…' }` object in `projects.ts`, drop the real
image into `assets-src/<project>/`, run `npm run assets`, and swap the object for
`{ key: '<project>/<name>', alt: '…', frame: 'phone' | 'browser' | 'plain' }`.

### Adding a Lab experiment

1. Add an entry to `src/lib/data/lab.ts` (`status: 'live'`).
2. Build the experiment as a component in `src/lib/components/`.
3. Render it in `src/routes/lab/+page.svelte` behind `entry.id === '<your-id>'`.
Keep sound/heavy work behind explicit user action, as Pulse Grid does.

## Animation architecture

- **One motion vocabulary** defined as tokens in `app.css` (`--ease-out`, `--ease-swift`,
  `--dur-1…4`). Components never invent their own curves.
- **Scroll reveals**: the `reveal` action only toggles a class; the transition lives in
  CSS under `html.js .rv`, so content is fully visible when JS is absent and when
  `prefers-reduced-motion` is set.
- **Hero schematic**: SVG stroke drawing (CSS `pathLength` trick) + SMIL `animateMotion`
  pulses. Reduced motion pauses the SVG clock (`pauseAnimations()`) and shows the
  completed diagram.
- **Page transitions**: View Transitions API via `onNavigate` — progressive enhancement,
  skipped under reduced motion. Project titles share `view-transition-name` between the
  index, modules and case headers so navigation feels physically connected.
- **Lab mode**: `/lab` flips `data-mode="lab"` on `<html>`; the whole theme is CSS
  custom properties, so the "night shift" is one attribute.

## Accessibility decisions

- Semantic landmarks, one `h1` per page, logical heading order.
- Skip-to-content link, visible `:focus-visible` outlines everywhere.
- Full keyboard support: nav, sys-status chip (`aria-expanded`), Pulse Grid cells are
  real buttons with `aria-pressed` and per-cell labels.
- Complete `prefers-reduced-motion` experience: reveals/transitions become instant,
  pulses stop, nothing is hidden, and the design still looks intentional.
- Real alt text on every screenshot; decorative SVGs are `aria-hidden`; the hero
  schematic has a prose `aria-label` describing what it shows.
- The Lab's playful entrances (status chip, typing "lab") are *extra* doors — the Lab
  is always plainly reachable from nav and footer. The key listener ignores form fields
  and modifier combos.

## Performance decisions

- Fully prerendered static HTML; ~25 KB document, ~37 KB CSS, ~160 KB JS *total*
  across all routes (per-page is much less); fonts subset by unicode-range.
- All raster images converted to responsive WebP variants with `srcset`/`sizes`,
  lazy-loaded below the fold, `fetchpriority="high"` on case-study heroes.
- Exact `width`/`height` from the build-time manifest on every image — no layout shift.
- Video is `preload="none"` with a poster; it costs nothing until played.
- No runtime dependencies beyond Svelte itself. Effects that CSS can do are CSS.

## Deployment

The build output (`./build`) is a static site with a `404.html` fallback.

- **Netlify / Cloudflare Pages**: build command `npm run build`, publish dir `build`.
- **Vercel**: same, or switch to `@sveltejs/adapter-vercel`.
- **GitHub Pages**: serve `build/`; `404.html` is picked up automatically.

Before going live, replace the placeholder domain (see checklist) in
`src/lib/data/site.ts` and `static/robots.txt`.

---

## Content checklist — facts Krystian should provide

Each item below is currently a visible `[Add …]` placeholder or a documented stand-in.

**Site-wide (`src/lib/data/site.ts`, `static/robots.txt`)**
- [ ] Final production domain (replaces `https://ADD-FINAL-DOMAIN.example` in `site.ts` and `robots.txt`)
- [ ] LinkedIn profile URL (`site.links.linkedin`)
- [ ] GitHub profile URL (`site.links.github`)
- [ ] Availability status line (`site.availability`)
- [ ] Optional: a designed social-preview card to replace the generated `static/og-default.png`

**Vegvesen trafikk**
- [ ] Approved usage figures or public metrics, if shareable
- [ ] 1–2 specific non-confidential features Krystian contributed to
- [ ] Start year of the role (shown as “Current” until provided)

**Talent AutoPilot**
- [ ] Current stage (pilot users, design partners, launch status)
- [ ] Company URL once public
- [ ] Product screenshots: evaluation view, pipeline view, explainability detail
      (three labelled placeholder frames are waiting in the case study)
- [ ] Founding year (shown as “Current” until provided)

**StudCan**
- [ ] The professors' response / what happened after the presentation

**TrashTracker**
- [ ] Course/team context and what the concept was evaluated against
- [ ] Year of the project

**Printerspace**
- [ ] Backend/integration status — real printers or simulated?
- [ ] Year of the project

**Python chatroom & bots**
- [ ] Year
- [ ] Networking model (sockets/threads/async, how clients connect)
- [ ] Bot behavior (what they respond to, how structured)
- [ ] Main technical lesson
- [ ] Current state of the code
- [ ] Optional: terminal/client capture (placeholder frame waiting)

**Local AI / Gemma via Ollama**
- [ ] Hardware details and which Gemma variants run acceptably
- [ ] Screenshot or short capture of the interface (placeholder frame waiting)

**Capabilities (`src/lib/data/capabilities.ts`)**
- [ ] Review the `core` vs `exploratory` split — it is an honest first pass
      (Kotlin, C#, PHP, Go, Kubernetes marked exploratory) and easy to adjust.

**Lab**
- [ ] Tetris: bench space reserved; build it when it can be excellent.
