/**
 * hero-bg.ts
 * Plain helpers for the hero background picture (no database in here, so they are easy to check).
 */

/** Used when no Darkness is saved in GMC: how much of the dark layer shows over the picture, 0 to 100. */
export const DEFAULT_OVERLAY = 62;

/** Darkness from GMC: a number from 0 to 100. Anything else gives the default. */
export function cleanOverlay(value: string | undefined | null): number {
  const n = parseFloat(String(value ?? '').trim());
  if (!Number.isFinite(n)) return DEFAULT_OVERLAY;
  return Math.min(100, Math.max(0, n));
}

/** Pictures are only used from https addresses. */
export function safeImageUrl(value: unknown): string {
  const v = String(value ?? '').trim();
  return /^https:\/\/[^\s"'<>]+$/.test(v) ? v : '';
}

/** One picture per day when several are saved, so the hero changes slowly without anyone touching it. */
export function pickDaily(urls: string[], now: Date = new Date()): string {
  const list = urls.map(safeImageUrl).filter(Boolean);
  if (list.length === 0) return '';
  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
  return list[dayOfYear % list.length];
}
