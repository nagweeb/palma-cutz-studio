// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Where the site lives. Used for the canonical URL, Open Graph image and sitemap.
 * - SITE_URL:  the domain, e.g. https://palmacutzstudio.com (placeholder until the owner picks one)
 * - BASE_PATH: '/' for a domain of its own, or '/repo-name' when served from a sub-folder
 *              such as https://nagweeb.github.io/palma-cutz-studio/
 * The GitHub Pages workflow (.github/workflows/deploy.yml) sets both for the demo.
 */
const SITE_URL = process.env.SITE_URL || 'https://palmacutzstudio.com';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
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
