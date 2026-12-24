# Krish Sharma — Portfolio

Personal developer portfolio built with React, Vite, Tailwind CSS, and lazy-loaded Three.js.

## Concept

Each route is presented as a different retro game screen:
- `/` — Title Screen over a live procedural pixel-art night city (`CityCanvas`).
- `/projects` — Cartridge Select shelf with an arcade floor grid and a plain list toggle (`?view=list`).
- `/projects/:slug` — Blueprint case-study screen with an animated pipeline diagram and lazy 3D wireframe graph.
- `/about` — Character Sheet with a pixel avatar, stats panel, and interactive skill tree over drifting stars.
- `/experience` — Dusk Overworld Level Map with a walking pixel token synced to scroll progress.
- `/contact` — Phosphor-green Dialogue Terminal (`SIGNAL.EXE`) with keyboard shortcuts `1`–`5`.

## Running Locally

```bash
npm install
npm run dev
npm run build
```

Run ESLint with:

```bash
npm run lint
```

## Editing Content

All personal info, navigation labels, project case studies, skills, timeline entries, and the About bio live in `src/data.js`. Update that file directly to change any copy, links, or project metrics.

## Recoloring the Avatar

Open `src/components/PixelAvatar.jsx` and edit the exported `AVATAR_PALETTE` object at the top of the file to change hair (`1`), skin (`2`), glasses (`3`), hoodie (`4`/`5`), eyes (`6`), strings (`7`), or mouth (`8`).
