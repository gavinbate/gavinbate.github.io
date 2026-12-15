// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE and BASE for GitHub Pages.
// Custom domain (www.gavinbate.xyz): site = 'https://www.gavinbate.xyz', base = '/'.
// Project page (gavinbate.github.io/website): base = '/website'.
export default defineConfig({
  site: process.env.SITE ?? 'https://www.gavinbate.xyz',
  base: process.env.BASE ?? '/',
});
