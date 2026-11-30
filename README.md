# Noor — Photographer Portfolio

A complete, production-ready photographer portfolio built with Next.js (App
Router), TypeScript and Tailwind CSS v4. The structure and interaction model
follow the reference the brief pointed at — editorial type, full-bleed imagery,
a scroll-driven film, a play room and an after-hours index — with original copy,
original placeholder photography and a fresh visual identity.

> Placeholder identity: **Noor** is a fictional photographer. Every word on the
> site, the studio name, email and social links are placeholders, ready to be
> replaced with the owner's own content. Photography is AI-generated for layout
> purposes.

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
| `/` | Hero, approach, selected work, play teaser, film teaser, after hours, contact band |
| `/work` | Filterable index of all projects |
| `/work/[slug]` | Case study: cover, overview, meta, narrative, gallery + lightbox, next project |
| `/play` | Five curiosity chapters with sticky imagery and an index |
| `/film` | Cinematic scroll film with cross-fading stills, progress rail and credits |
| `/experiments` | After-hours project index |
| `/experiments/[slug]` | Project detail with steps, narrative and gallery |
| `/contact` | Studio details and a form that composes an email draft |
| `not-found` | 404 |

Also included: `sitemap.ts`, `robots.ts`, favicon, Open Graph metadata, skip
link, keyboard-accessible lightbox and reduced-motion support.

## Replacing the content

Everything lives in `src/content/`:

- `site.ts` — name, role, tagline, email, location, socials, navigation.
- `work.ts` — projects, each with meta, narrative sections, gallery and credits.
- `play.ts` — the five play chapters.
- `experiments.ts` — after-hours projects.
- `film.ts` — film intro, chapters and credits.

Add a project by adding an object to the relevant array; routes, index pages,
sitemap and metadata are generated from the data. No page edits required.

Images sit in `public/images/`. Replace a file and keep the filename, or update
the `src` in the content files.

## Design notes

- Palette and type tokens: `src/app/globals.css` (`@theme`).
- Display face: Instrument Serif. UI face: Inter Tight.
- Reveal animations use a single IntersectionObserver per block and are disabled
  under `prefers-reduced-motion`.
- The film experience uses a sticky media layer with scroll-observed text
  chapters; no scroll libraries or canvas dependencies.

## Before going live

1. Replace the placeholder name, email, socials and domain (`noor.photo` appears
   in `layout.tsx`, `sitemap.ts` and `robots.ts`).
2. Swap in real photographs and captions.
3. Check the studio details on `/contact` (fees, turnaround, travel).
4. Optionally wire the contact form to a transactional email service; today it
   opens the visitor's mail client, so there is no backend to maintain.
