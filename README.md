# gavinbate.xyz

Personal website of Gavin Bate, built with [Astro](https://astro.build) and [three.js](https://threejs.org).

## Run it locally

1. Install Node 22 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:4321.

## Where things are

- `src/data/site.ts`: all project text, image paths and map positions.
- `src/components/`: one file for each section (Hub, About, Rocketry, SpaceSystems, GraphicDesign, Robotics).
- `src/pages/index.astro`: the page and its script (lines, pills, trips, map view, opening animation).
- `src/styles/global.css`: all styles. The phone layout is at the end, under `html.col`.
- `public/media/`: photos and the engine test video.
- `public/models/`: the 3D test stand (`teststand.glb`) and its still picture (`teststand.png`).
- `public/favicon.svg`: the tab icon.

## How the layout works

- Desktop (wider than 700px): one map. Lines join the places, and a click on a line travels along it.
- Phones (700px or narrower): one vertical page with the centre and about. The top menu opens each other section alone.

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`. The workflow builds the site and publishes it to GitHub Pages. The Pages source is "GitHub Actions".
