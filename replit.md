# ICI Website — Institutional Conflict Intelligence

A premium B2B marketing website for Institutional Conflict Intelligence (ICI), an ombuds program design and organizational conflict advisory firm.

## Run & Operate

- `pnpm --filter @workspace/ici-website run dev` — run the ICI website (port auto-assigned)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS v4, shadcn/ui, wouter (routing), framer-motion (animations)
- Fonts: Inter (body) + Playfair Display (headings) via Google Fonts
- Forms: react-hook-form + zod
- SEO: react-helmet-async

## Where things live

- `artifacts/ici-website/` — the ICI website artifact (serves at `/`)
  - `src/pages/` — Home, Services, Resources, Contact, not-found
  - `src/components/layout/` — Navbar, Footer, Layout wrapper
  - `src/index.css` — brand palette + Google Fonts import (must be first line)
  - `public/ici-logo.png` — ICI logo
  - `public/robots.txt` — search engine crawl rules
  - `public/sitemap.xml` — all four page URLs
- `attached_assets/` — original client files (logo, guidelines docx, color scheme screenshot)

## Brand Palette

- Primary / Graphite: `#1A1A1E` — dark sections, navbar, hero
- Cool Gray: `#6B717A` — secondary text, borders
- Accent / Oxblood: `#6E2733` — CTAs, accent lines (used sparingly)
- Surface / Paper: `#F1F0ED` — light section backgrounds
- Line / Mist: `#C8CCD1` — dividers, subtle borders

## Pages

- `/` — Homepage: hero, master narrative callout, sector hub (5 sectors), 4-phase methodology
- `/services` — Six service packages with descriptive copy
- `/resources` — Three resource cards with terms-of-use modal gate (downloads deferred; architecture ready)
- `/contact` — B2B procurement intake form (no backend; success message on submit)

## Architecture decisions

- **Static marketing site** — no database or backend API routes needed; API server is present but unused by the frontend
- **Download architecture deferred** — resource cards show a terms-of-use modal (checkbox gate) but no files are live yet; the "Proceed" action shows a "coming soon" message
- **Disclaimers** — two mandatory disclaimer texts from client: sitewide footer disclaimer and resources-page disclaimer are both wired with exact client-approved copy
- **SEO** — react-helmet-async for per-page title/meta, JSON-LD Organization schema on homepage, robots.txt, sitemap.xml

## Product

ICI provides ombuds program design, conflict systems assessment, leadership advisory, and related services to universities, government agencies, NGOs, and high-stakes organizations. The site is a digital corporate brochure projecting institutional authority and capturing B2B procurement leads.

## User preferences

- Color scheme: "Direction 2 — Graphite and Oxblood" (client-selected)
- No emojis anywhere in the UI
- No generic HR imagery or stock photos
- Client (Mark) will replace placeholder copy once framework is approved

## Gotchas

- Google Fonts `@import url(...)` MUST be the absolute first line in `src/index.css` — PostCSS fails silently otherwise
- The `@assets` Vite alias points to `../../attached_assets` — use `import logoPath from "@assets/ICI_Logo_-_Jun_2026_1781230461177.png"` to import the logo
- Scroll-triggered animations (framer-motion `whileInView`) won't appear in static screenshot captures but work correctly in real browsers
