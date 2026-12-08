// gi-gr-p1-network-bar: the cross-promotion bar shown above the page. Links and look are managed in GMC
// (Settings > Network bar). Read straight from the public view with the public key, cached for a few minutes.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './constants'

// Fonts every site can load by name. Must match the list in GMC.
const BAR_FONTS = ['Montserrat', 'Archivo', 'IBM Plex Sans', 'IBM Plex Mono']
const DEFAULT_FONT = 'Montserrat'
const DEFAULT_BACKGROUND = '#14110d'
const FALLBACK_COLOUR = 'white'
const HEX = /^#[0-9a-fA-F]{6}$/
const TTL_MS = 5 * 60 * 1000
const FALLBACK_TTL_MS = 30 * 1000
const TIMEOUT_MS = 2500

export type BarLink = { id: string; name: string; url: string; site_id: string | null; colour: string }
export type NetworkBar = { links: BarLink[]; background: string; font: string; fontUrl: string }

// Used only when the database cannot be reached.
const FALLBACK_LINKS: BarLink[] = [
  { id: 'fallback-antiques', name: 'GAUK Antiques', url: 'https://gaukantiques.com', site_id: null, colour: FALLBACK_COLOUR },
  { id: 'fallback-insurance', name: 'GAUK Insurance', url: 'https://gaukinsurance.com', site_id: null, colour: FALLBACK_COLOUR },
  { id: 'fallback-receipts', name: 'GAUK Receipts', url: 'https://gaukreceipts.com', site_id: null, colour: FALLBACK_COLOUR },
]

type LinkRow = { id: string; name: string; url: string; site_id: string | null; colour: string | null }
type LookRow = { background_colour: string; font_family: string }

async function rest<T>(path: string): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`Network bar request failed (${res.status})`)
  return (await res.json()) as T
}

function build(links: BarLink[], background: unknown, family: unknown): NetworkBar {
  const font = BAR_FONTS.includes(String(family)) ? String(family) : DEFAULT_FONT
  const bg = HEX.test(String(background)) ? String(background) : DEFAULT_BACKGROUND
  const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;500;600;700&display=swap`
  return { links, background: bg, font, fontUrl }
}

let cached: { at: number; ttl: number; value: NetworkBar } | null = null

export async function getNetworkBar(): Promise<NetworkBar> {
  const now = Date.now()
  if (cached && now - cached.at < cached.ttl) return cached.value
  try {
    const [rows, looks] = await Promise.all([
      rest<LinkRow[]>('network_bar_public?select=id,name,url,site_id,sort_order,colour&order=sort_order.asc'),
      rest<LookRow[]>('network_bar_settings?select=background_colour,font_family&id=eq.true'),
    ])
    const value = build(
      rows.map(r => ({ id: r.id, name: r.name, url: r.url, site_id: r.site_id, colour: r.colour && HEX.test(r.colour) ? r.colour : FALLBACK_COLOUR })),
      looks[0]?.background_colour, looks[0]?.font_family,
    )
    cached = { at: now, ttl: TTL_MS, value }
    return value
  } catch {
    if (cached) return cached.value
    const value = build(FALLBACK_LINKS, null, null)
    cached = { at: now, ttl: FALLBACK_TTL_MS, value }
    return value
  }
}
