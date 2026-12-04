/**
 * hero-bg-load.ts
 * Server-side loader for the hero background picture and its darkness.
 * Reads GMC's hero_images (label hero, active) and the hero_overlay setting once per request.
 * Any problem is logged and the hero simply shows the VOID stamp.
 */
import { serverDb, siteId } from './server-db';
import { cleanOverlay, pickDaily, DEFAULT_OVERLAY } from './hero-bg';

export interface HeroBackground { image: string; overlay: number }

const cache = new WeakMap<Request, Promise<HeroBackground>>();

async function load(): Promise<HeroBackground> {
  try {
    const db = serverDb();
    const id = siteId();
    const [imagesRes, settingRes] = await Promise.all([
      db.from('hero_images').select('image_url').eq('site_id', id).eq('active', true).eq('label', 'hero').order('sort_order', { ascending: true }),
      db.from('site_settings').select('value').eq('site_id', id).eq('key', 'hero_overlay').maybeSingle(),
    ]);
    if (imagesRes.error) console.error('[HeroBg] hero_images lookup failed:', imagesRes.error.message);
    if (settingRes.error) console.error('[HeroBg] hero_overlay lookup failed:', settingRes.error.message);
    const urls = (imagesRes.data ?? []).map((r: { image_url: string }) => r.image_url);
    return { image: pickDaily(urls), overlay: cleanOverlay(settingRes.data?.value) };
  } catch (err) {
    console.error('[HeroBg] load failed:', err instanceof Error ? err.message : err);
    return { image: '', overlay: DEFAULT_OVERLAY };
  }
}

export function loadHeroBackground(request: Request): Promise<HeroBackground> {
  let p = cache.get(request);
  if (!p) { p = load(); cache.set(request, p); }
  return p;
}
