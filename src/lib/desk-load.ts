/**
 * desk-load.ts
 * Server-side loader for the "Receipt, please." desk scene pictures.
 * Reads GMC's hero_images: label desk (the wide picture) and label desk-mobile (the tall picture for phones, optional).
 * Without a wide picture the scene is left out of the page, so nothing half-finished is ever shown.
 */
import { serverDb, siteId } from './server-db';
import { safeImageUrl } from './hero-bg';

export interface DeskScene { image: string; imageMobile: string }

const cache = new WeakMap<Request, Promise<DeskScene>>();

async function load(): Promise<DeskScene> {
  const out: DeskScene = { image: '', imageMobile: '' };
  try {
    const { data, error } = await serverDb()
      .from('hero_images')
      .select('image_url, label')
      .eq('site_id', siteId())
      .eq('active', true)
      .in('label', ['desk', 'desk-mobile'])
      .order('sort_order', { ascending: true });
    if (error) console.error('[DeskScene] hero_images lookup failed:', error.message);
    for (const r of (data ?? []) as { image_url: string; label: string }[]) {
      const url = safeImageUrl(r.image_url);
      if (!url) continue;
      if (r.label === 'desk' && !out.image) out.image = url;
      if (r.label === 'desk-mobile' && !out.imageMobile) out.imageMobile = url;
    }
  } catch (err) {
    console.error('[DeskScene] load failed:', err instanceof Error ? err.message : err);
  }
  return out;
}

export function loadDeskScene(request: Request): Promise<DeskScene> {
  let p = cache.get(request);
  if (!p) { p = load(); cache.set(request, p); }
  return p;
}
