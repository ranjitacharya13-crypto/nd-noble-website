# ND—NOBLE — An Expert Pinnacle Consultancy

Official ND—NOBLE consultancy website built as a static React frontend with Vite.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 3
- Framer Motion, GSAP + ScrollTrigger, Lenis
- Lucide React, React Icons
- Oxlint

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Build output is generated in `dist/`.

## Project Structure

- `src/components/` — section components and shared UI primitives in `src/components/ui/`
- `src/data/site.js` — site content/data (nav, services, approach, partners, etc.)
- `src/context/` — Lenis smooth-scroll provider and utilities
- `src/lib/enquiry.js` — enquiry form validation and FormSubmit submission
- `public/` — static images, video, favicon, and icons
- `tailwind.config.js` — brand tokens, animations, and theme extensions

## Deployment (Vercel)

This repository is ready to be imported into Vercel as a static Vite frontend:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install` (or Vercel default)

No `vercel.json` is required for the current static SPA setup. Do not add environment secrets to the repository.

## Notes

- The enquiry form submits to FormSubmit (`src/lib/enquiry.js`) and depends on that external service.
- No in-repo backend/database is included.
- Reduced-motion preferences are respected across animations.

