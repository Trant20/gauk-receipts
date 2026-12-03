/**
 * page-copy.ts
 * Text for the Receipts landing page: hero, FAQ, closing band, search engine text, and the addresses the footer and band use.
 * GMC (Receipts > Settings > Hero) saves these keys in site_settings; GMC holds the same defaults.
 * The accent colour is the site's own setting (key hero_accent_color), the one every GAUK site has.
 *
 * FAQ items are one text block: each item is a question line followed by its answer, and items are separated by a blank line.
 * An answer can hold a link written [words](https://address). Only https links are used.
 */

export const SIGNUP_URL = 'https://gaukauth.com?from=gaukreceipts.com&next=/receipts';
export const PRIVACY_URL = 'https://preferences.gaukmedia.com/privacy/';
export const TERMS_URL = 'https://preferences.gaukmedia.com/terms/';
export const CONTACT_URL = 'https://preferences.gaukmedia.com/contact';

/** Used when the site has no accent colour saved in GMC. Ballpoint blue, the ink on a signed receipt. */
export const DEFAULT_ACCENT = '#2f5bd8';

export interface PageCopy {
  hero_headline: string;
  hero_subtext: string;
  faq_heading: string;
  faq_items: string;
  close_heading: string;
  close_body: string;
  close_button: string;
  close_note: string;
  close_link: string;
  seo_title: string;
  seo_description: string;
}

export const PAGE_COPY_DEFAULTS: PageCopy = {
  hero_headline: 'No receipt, no warranty.',
  hero_subtext: 'Snap it when you buy it. Find it when it breaks.',
  faq_heading: 'Straight answers.',
  faq_items: [
    'Will a shop accept the scan as proof of purchase?',
    'Shops and makers set their own rules, so we cannot promise. A clear, dated copy showing the shop, the items and the total is the kind of proof they usually ask for.',
    '',
    'What does it read from my receipt?',
    'The shop, the date, each item and its price, the tax and the total, and how you paid. It also suggests a warranty length for you to check and change. A confidence rating shows how sure the reading is.',
    '',
    'What if the receipt is faded or crumpled?',
    'Lay it flat in good light and take the photo straight on. Receipt paper fades over time, so scan it while it is still sharp.',
    '',
    'Is it any use for my business?',
    'Yes. Snap each receipt as you get it, even on the dash of the van, and it is in your vault with the shop, date and total, ready to search later.',
    '',
    'Do I need an account?',
    'You can scan your first receipt as a guest. Create a free account to keep it. No card needed.',
    '',
    'Is my location removed from my photos?',
    'Yes. Any location data inside a photo is removed on your device before the photo is uploaded. We only use your country.',
    '',
    'What happens to my photos?',
    'They are stored in your account so your receipts show up in your vault. We never sell your data or share it for marketing. You can ask us to delete your account and data at any time.',
    '',
    'Can I delete my data?',
    'Yes. [Contact us](' + CONTACT_URL + ') and we will delete your account and your data.',
  ].join('\n'),
  close_heading: 'Lose the shoebox.',
  close_body: 'Every receipt in one place, read and searchable, for when something goes wrong.',
  close_button: 'Create a free account',
  close_note: 'No card needed.',
  close_link: 'Or scan one receipt first, no account needed',
  seo_title: 'Receipt Scanner App: Keep Proof of Purchase | GAUK Receipts',
  seo_description: 'Photograph a receipt and it is read and saved to a searchable vault. Keep proof of purchase for warranty claims, returns and the work van.',
};

export const PAGE_COPY_KEYS = Object.keys(PAGE_COPY_DEFAULTS) as (keyof PageCopy)[];
export type PageCopyKey = keyof PageCopy;

// These can never be blank: an empty value in GMC falls back to the default. The note and the scan link may be left empty to hide them.
const REQUIRED: PageCopyKey[] = ['hero_headline', 'hero_subtext', 'faq_heading', 'faq_items', 'close_heading', 'close_body', 'close_button', 'seo_title', 'seo_description'];

export interface FaqItem { q: string; a: string }
export interface Segment { text: string; href?: string }

/** Question line, then the answer. Blocks without an answer are skipped and reported. */
export function parseFaq(text: string): { items: FaqItem[]; warnings: string[] } {
  const items: FaqItem[] = [];
  const warnings: string[] = [];
  const blocks = String(text || '').replace(/\r\n?/g, '\n').split(/\n[ \t]*\n/);
  blocks.forEach((block, i) => {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) return;
    if (lines.length < 2) {
      warnings.push('FAQ item ' + (i + 1) + ' has a question but no answer and was skipped: ' + lines[0].slice(0, 40));
      return;
    }
    items.push({ q: lines[0], a: lines.slice(1).join(' ') });
  });
  return { items, warnings };
}

/** Splits an answer into plain text and https links. Anything that is not an https link stays plain text. */
export function linkSegments(answer: string): Segment[] {
  const out: Segment[] = [];
  const re = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(answer)) !== null) {
    if (m.index > last) out.push({ text: answer.slice(last, m.index) });
    out.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < answer.length) out.push({ text: answer.slice(last) });
  return out;
}

/** The answer as plain text, for the search engine data. */
export function plainAnswer(answer: string): string {
  return linkSegments(answer).map(s => s.text).join('');
}

export interface PageCopyBuilt extends PageCopy {
  items: FaqItem[];
  warnings: string[];
  accent: string;
}

/** A saved accent is used only if it is a plain six digit hex colour. Anything else falls back to the default. */
export function cleanAccent(value: string | undefined | null): string {
  const v = String(value ?? '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(v) ? v : DEFAULT_ACCENT;
}

/** Saved values win. A required one saved empty falls back to the default, and an unreadable FAQ falls back to the default FAQ. */
export function buildPageCopy(saved: Partial<Record<PageCopyKey | 'hero_accent_color', string>>): PageCopyBuilt {
  const out: PageCopy = { ...PAGE_COPY_DEFAULTS };
  for (const key of PAGE_COPY_KEYS) {
    const value = saved[key];
    if (value === undefined || value === null) continue;
    const trimmed = String(value).trim();
    if (trimmed || !REQUIRED.includes(key)) out[key] = trimmed;
  }
  let { items, warnings } = parseFaq(out.faq_items);
  if (items.length === 0) {
    warnings = [...warnings, 'FAQ has no readable items, so the default FAQ is shown'];
    items = parseFaq(PAGE_COPY_DEFAULTS.faq_items).items;
  }
  return { ...out, items, warnings, accent: cleanAccent(saved.hero_accent_color) };
}
