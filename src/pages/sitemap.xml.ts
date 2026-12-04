/**
 * sitemap.xml
 * The pages that should be found in search. Add an address to PAGES when a new public page goes live.
 * (The @astrojs/sitemap integration cannot list pages that are built on request, so this replaces it.)
 */
import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/constants';

export const prerender = false;

const PAGES = ['/'];

export const GET: APIRoute = () => {
  const urls = PAGES.map(p => '  <url><loc>' + SITE_URL + p + '</loc></url>').join('\n');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
};
