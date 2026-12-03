/**
 * page-copy-load.ts
 * Server-side loader for the Receipts landing page text and accent colour.
 * Reads the GMC settings once per request, however many sections ask for it.
 */
import { serverDb, siteId } from './server-db';
import { PAGE_COPY_KEYS, buildPageCopy, type PageCopyBuilt, type PageCopyKey } from './page-copy';

const cache = new WeakMap<Request, Promise<PageCopyBuilt>>();

async function load(): Promise<PageCopyBuilt> {
  const saved: Partial<Record<PageCopyKey | 'hero_accent_color', string>> = {};
  try {
    const { data, error } = await serverDb()
      .from('site_settings')
      .select('key, value')
      .eq('site_id', siteId())
      .in('key', [...PAGE_COPY_KEYS, 'hero_accent_color']);
    if (error) console.error('[PageCopy] site_settings lookup failed:', error.message);
    (data ?? []).forEach((r: { key: string; value: string }) => { saved[r.key as PageCopyKey] = r.value ?? ''; });
  } catch (err) {
    // The sections still render with the built-in text and colour, and the failure is logged to Cloudflare.
    console.error('[PageCopy] settings load failed:', err instanceof Error ? err.message : err);
  }
  const built = buildPageCopy(saved);
  built.warnings.forEach(w => console.warn('[PageCopy] ' + w));
  return built;
}

export function loadPageCopy(request: Request): Promise<PageCopyBuilt> {
  let p = cache.get(request);
  if (!p) { p = load(); cache.set(request, p); }
  return p;
}
