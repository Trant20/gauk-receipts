/**
 * accent.ts
 * Turns the site accent colour (a six digit hex from GMC) into the two CSS values the page uses:
 * --accent for fills, and --accent-ink for text and icons that sit on it (black or white, whichever reads better).
 */
function channel(v: number): number {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function accentInk(hex: string): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  const onWhite = 1.05 / (lum + 0.05);
  const onBlack = (lum + 0.05) / 0.05;
  return onBlack >= onWhite ? '#141414' : '#ffffff';
}

export function accentVars(hex: string): string {
  return 'html:root{--accent:' + hex + ';--accent-ink:' + accentInk(hex) + ';}';
}
