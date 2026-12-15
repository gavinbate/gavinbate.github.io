# gavinbate.xyz

Personal website of Gavin Bate, built with [Astro](https://astro.build).

## Run it locally

1. Install Node 22 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:4321.

## Change the content

Edit `src/data/site.ts` for project text and stats. Each section has its own file in `src/components/`.

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`. The workflow builds the site and publishes it to GitHub Pages.

To turn it on: open the repo's Settings, then Pages, and set Source to "GitHub Actions".
