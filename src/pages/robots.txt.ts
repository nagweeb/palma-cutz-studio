import type { APIRoute } from 'astro';
import { seo } from '../config/site';

export const GET: APIRoute = () => {
  const sitemap = new URL('sitemap-index.xml', seo.siteUrl).href;
  const body = seo.indexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
    : `# Preview build: indexing disabled until the owner approves publication.\n# Set seo.indexing = true in src/config/site.ts to open it up.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
