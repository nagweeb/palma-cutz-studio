// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Keep in sync with `seo.siteUrl` in src/config/site.ts
const SITE_URL = 'https://palmacutzstudio.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [sitemap()],
  image: {
    // Sensible responsive widths for every <Picture>
    breakpoints: [480, 768, 1080, 1440, 1920],
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    // Self-contained: don't pick up a PostCSS config from any parent folder.
    css: { postcss: { plugins: [] } },
  },
});
