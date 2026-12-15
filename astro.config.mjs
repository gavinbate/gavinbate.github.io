// @ts-check
import { defineConfig } from 'astro/config';

// Custom domain (www.gavinbate.xyz): site = 'https://www.gavinbate.xyz', base = '/'.
// Project page (gavinbate.github.io/website): set BASE=/website.
export default defineConfig({
  site: process.env.SITE ?? 'https://www.gavinbate.xyz',
  base: process.env.BASE ?? '/',
  build: { inlineStylesheets: 'always' },
});
