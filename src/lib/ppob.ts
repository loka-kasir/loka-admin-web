import { COMPETITOR_PRICES, COMPETITOR_SOURCES } from './ppobCompetitors.ts'

// Perbandingan harga PPOB Loka dengan kompetitor. Semua harga di sini adalah
// harga yang dibayar toko/agen, jadi "margin maks" = selisih harga agen
// kompetitor termurah dengan modal Loka di Digiflazz.

export type PpobGroup = 'PULSA' | 'DATA' | 'PLN' | 'EMONEY' | 'LAIN'

export const PPOB_GROUP_LABEL: Record<PpobGroup, string> = {
  PULSA: 'Pulsa', DATA: 'Paket Data', PLN: 'Token PLN', EMONEY: 'E-Wallet', LAIN: 'Lainnya',
}

export function ppobGroup(category: string): PpobGroup {
  const c = category.toLowerCase()
  if (c.includes('pulsa')) return 'PULSA'
  if (c.includes('data')) return 'DATA'
  if (c.includes('pln') || c.includes('listrik')) return 'PLN'
  if (c.includes('money') || c.includes('wallet')) return 'EMONEY'
  return 'LAIN'
}

/** "GO PAY" → GOPAY, "by.U" → BYU, "Three" → TRI. */
export function ppobBrand(brand: string): string {
  const b = brand.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (b === 'THREE' || b === '3') return 'TRI'
  if (b === 'GOPAYCUSTOMER') return 'GOPAY'
  if (b === 'IM3' || b === 'INDOSATOOREDOO') return 'INDOSAT'
  return b
}

/**
 * Nominal dari nama produk: angka terakhir seperti "10.000", "10,000",
 * "10rb" atau "10k". null bila tidak ada (paket data, voucher bernama).
 */
export function ppobNominal(name: string): number | null {
  const re = /(\d{1,3}(?:[.,]\d{3})+|\d+)\s*(rb|ribu|k)?\b/gi
  let last: number | null = null
  for (const m of name.matchAll(re)) {
    let n = Number(m[1].replace(/[.,]/g, ''))
    if (m[2]) n *= 1000
    if (n >= 1000) last = n
  }
  return last
}

export const ppobKey = (group: PpobGroup, brand: string, nominal: number) => `${group}|${ppobBrand(brand)}|${nominal}`

export interface CompetitorQuote { sourceId: string; name: string; price: number }

/** Semua harga kompetitor, dikelompokkan per kunci produk. */
export function competitorIndex(): Map<string, CompetitorQuote[]> {
  const names = new Map(COMPETITOR_SOURCES.map((s) => [s.id, s.name]))
  const idx = new Map<string, CompetitorQuote[]>()
  for (const [sourceId, rows] of Object.entries(COMPETITOR_PRICES)) {
    for (const [category, brand, nominal, price] of rows) {
      const key = ppobKey(ppobGroup(category), brand, nominal)
      const list = idx.get(key) ?? []
      list.push({ sourceId, name: names.get(sourceId) ?? sourceId, price })
      idx.set(key, list)
    }
  }
  for (const list of idx.values()) list.sort((a, b) => a.price - b.price)
  return idx
}

export interface ModalItem { sku: string; category: string; brand: string; name: string; modal: number; margin?: number }

export interface ComparisonRow {
  key: string
  group: PpobGroup
  brand: string
  nominal: number | null
  name: string
  sku: string | null
  modal: number | null
  /** Margin yang tersimpan di katalog Loka, bila ada. */
  currentMargin: number | null
  quotes: CompetitorQuote[]
  cheapest: CompetitorQuote | null
  average: number | null
  /** Harga termurah kompetitor − modal. Negatif = modal sudah lebih mahal. */
  maxMargin: number | null
  /** Rata-rata kompetitor − modal. */
  avgMargin: number | null
}

/**
 * Gabungkan modal Loka dengan harga kompetitor. Produk yang hanya ada di
 * kompetitor tetap muncul (modal null) supaya terlihat celah katalognya.
 */
export function buildComparison(items: ModalItem[], idx = competitorIndex()): ComparisonRow[] {
  const rows: ComparisonRow[] = []
  const used = new Set<string>()
  // Termurah dulu, supaya pembanding jatuh ke SKU dengan modal terendah.
  for (const it of [...items].sort((a, b) => a.modal - b.modal)) {
    const group = ppobGroup(it.category)
    const nominal = ppobNominal(it.name)
    const key = nominal != null ? ppobKey(group, it.brand, nominal) : `${group}|${ppobBrand(it.brand)}|${it.sku}`
    // Dua SKU untuk nominal yang sama: pakai yang termurah sebagai pembanding.
    const quotes = used.has(key) ? [] : idx.get(key) ?? []
    used.add(key)
    rows.push(makeRow(key, group, ppobBrand(it.brand), nominal, it.name, it.sku, it.modal, it.margin ?? null, quotes))
  }
  for (const [key, quotes] of idx) {
    if (used.has(key)) continue
    const [group, brand, nominal] = key.split('|')
    const n = Number(nominal)
    rows.push(makeRow(key, group as PpobGroup, brand, n, `${brand} ${n.toLocaleString('id-ID')}`, null, null, null, quotes))
  }
  const order: PpobGroup[] = ['PULSA', 'DATA', 'PLN', 'EMONEY', 'LAIN']
  return rows.sort((a, b) =>
    order.indexOf(a.group) - order.indexOf(b.group) || a.brand.localeCompare(b.brand) ||
    (a.nominal ?? Infinity) - (b.nominal ?? Infinity) || (a.modal ?? Infinity) - (b.modal ?? Infinity))
}

function makeRow(key: string, group: PpobGroup, brand: string, nominal: number | null, name: string, sku: string | null,
  modal: number | null, currentMargin: number | null, quotes: CompetitorQuote[]): ComparisonRow {
  const cheapest = quotes[0] ?? null
  const average = quotes.length ? Math.round(quotes.reduce((s, q) => s + q.price, 0) / quotes.length) : null
  return {
    key, group, brand, nominal, name, sku, modal, currentMargin, quotes, cheapest, average,
    maxMargin: modal != null && cheapest ? cheapest.price - modal : null,
    avgMargin: modal != null && average != null ? average - modal : null,
  }
}

export type PricePosition = 'cheapest' | 'middle' | 'expensive' | 'unknown'

/** Posisi harga Loka (modal + margin) di antara kompetitor. */
export function pricePosition(row: ComparisonRow, margin: number): { position: PricePosition; cheaperThan: number } {
  if (row.modal == null || row.quotes.length === 0) return { position: 'unknown', cheaperThan: 0 }
  const price = row.modal + margin
  const cheaperThan = row.quotes.filter((q) => price <= q.price).length
  if (cheaperThan === row.quotes.length) return { position: 'cheapest', cheaperThan }
  if (cheaperThan === 0) return { position: 'expensive', cheaperThan }
  return { position: 'middle', cheaperThan }
}

/**
 * Margin saran: tetap paling murah atau setara kompetitor termurah, dibulatkan
 * ke bawah kelipatan 25, dan tidak di bawah `floor`. null bila modal Loka
 * sudah tidak bisa menyamai kompetitor termurah dengan margin `floor`.
 */
export function suggestedMargin(row: ComparisonRow, floor = 0, step = 25): number | null {
  if (row.maxMargin == null) return null
  const m = Math.floor(row.maxMargin / step) * step
  return m >= floor ? m : null
}
