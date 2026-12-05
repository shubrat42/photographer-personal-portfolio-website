# Harsh Singh — Photographer Portfolio

A complete, production-ready photographer portfolio built with Next.js (App
Router), TypeScript and Tailwind CSS v4. The structure and interaction model
follow the reference the brief pointed at — editorial type, full-bleed imagery,
a rotating hero and a floating image-led menu — with original copy, original
placeholder photography and a fresh visual identity.

> **Harsh Singh** is the photographer. The remaining copy, email, domain and
> social links are still placeholders, ready to be replaced with the owner's own
> content. Photography is AI-generated for layout purposes.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Hero, approach, selected work, contact band |
| `/work` | Filterable index of all projects |
| `/work/[slug]` | Case study: cover, overview, meta, narrative, gallery + lightbox, next project |
| `/gallery/photos` | Four-column photo gallery with scroll-driven columns and lightbox |
| `/gallery/videos` | Video gallery (empty shell, awaiting content) |
| `/contact` | Studio details and a form that composes an email draft |
| `not-found` | 404 |

Also included: `sitemap.ts`, `robots.ts`, favicon, Open Graph metadata, skip
link, keyboard-accessible lightbox and reduced-motion support.

## Replacing the content

Everything lives in `src/content/`:

- `site.ts` — name, role, tagline, email, location, socials, navigation.
- `work.ts` — projects, each with meta, narrative sections, gallery and credits.
- `gallery.ts` — the 46 labelled photographs on `/gallery/photos`.

Add a project by adding an object to the relevant array; routes, index pages,
sitemap and metadata are generated from the data. No page edits required.

Every image on the site is a real photograph from the interiors shoot, and they
all live in `public/images/gallery/photos/` (900px, quality 80). Pages point at
those files directly, so swapping a frame only means updating its `src` in the
content file.

## Design notes

- Palette and type tokens: `src/app/globals.css` (`@theme`).
- Display face: Instrument Serif. UI face: Inter Tight.
- Reveal animations use a single IntersectionObserver per block and are disabled
  under `prefers-reduced-motion`.
- The navigation is a single floating capsule; Gallery expands in place to
  Photos and Videos. No scroll libraries or canvas dependencies.

## Before going live

1. Confirm the email and social links, and point the domain in `layout.tsx`,
   `sitemap.ts` and `robots.ts` at your own (the Vercel URL is used today).
2. Swap in real photographs and captions.
3. Check the studio details on `/contact` (fees, turnaround, travel).
4. Optionally wire the contact form to a transactional email service; today it
   opens the visitor's mail client, so there is no backend to maintain.
