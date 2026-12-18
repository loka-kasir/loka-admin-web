import type { CompetitorSnapshot } from './ppobCompetitors.ts'

// Perbandingan harga PPOB Loka dengan kompetitor. Semua harga di sini adalah
// harga yang dibayar toko/agen, jadi "margin maks" = selisih harga agen
// kompetitor termurah dengan modal Loka di Digiflazz.
//
// Pencocokan produk (ppobGroup, ppobBrand, ppobNominal, dataSpec, productKey)
// juga dipakai server untuk margin otomatis: loka-kasir-service
// service/ppob_pricing.go. Ubah keduanya bersamaan.

export type PpobGroup = 'PULSA' | 'DATA' | 'PLN' | 'EMONEY' | 'LAIN'

export const PPOB_GROUP_LABEL: Record<PpobGroup, string> = {
  PULSA: 'Pulsa', DATA: 'Paket Data', PLN: 'Token PLN', EMONEY: 'E-Wallet', LAIN: 'Lainnya',
}

export const BRAND_LABEL: Record<string, string> = {
  TELKOMSEL: 'Telkomsel', INDOSAT: 'Indosat', XL: 'XL', AXIS: 'Axis', TRI: 'Tri', SMARTFREN: 'Smartfren', BYU: 'by.U',
  PLN: 'PLN', DANA: 'DANA', GOPAY: 'GoPay', OVO: 'OVO', SHOPEEPAY: 'ShopeePay', LINKAJA: 'LinkAja', ISAKU: 'i.saku',
  GRAB: 'Grab', MAXIM: 'Maxim',
}
export const brandLabel = (b: string) => BRAND_LABEL[b] ?? b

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
  if (b === 'SHOPEE') return 'SHOPEEPAY'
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

/**
 * Kuota (GB) dan masa aktif (hari) paket data dari namanya. Kuota pertama
 * dianggap kuota utama; "Unlimited" → quota null, unlimited true.
 */
export function dataSpec(name: string): { quotaGb: number | null; days: number | null; unlimited: boolean } {
  const n = name.toLowerCase().replace(/(\d),(\d)/g, '$1.$2')
  const q = n.match(/(\d+(?:\.\d+)?)\s*(gb|mb)\b/)
  let quotaGb = q ? Number(q[1]) / (q[2] === 'mb' ? 1000 : 1) : null
  if (quotaGb != null) quotaGb = Math.round(quotaGb * 100) / 100
  const d = n.match(/(\d+)\s*(?:h|hr|hri|hari|d|day|days)\b/)
  const days = d ? Number(d[1]) : null
  return { quotaGb, days: days && days > 0 && days <= 365 ? days : null, unlimited: /unlimited|unlimit|\bunl\b/.test(n) }
}

/** Kunci pencocokan produk antar-penjual. null = tidak bisa dicocokkan. */
export function productKey(group: PpobGroup, brand: string, name: string): string | null {
  const b = ppobBrand(brand)
  if (group === 'DATA') {
    const s = dataSpec(name)
    if (s.days == null || (s.quotaGb == null && !s.unlimited)) return null
    return `DATA|${b}|${s.unlimited ? 'UNL' : `${s.quotaGb}GB`}|${s.days}D`
  }
  const nominal = ppobNominal(name)
  return nominal != null ? `${group}|${b}|${nominal}` : null
}

export function keyLabel(key: string): string {
  const [group, brand, a, b] = key.split('|')
  if (group === 'DATA') return `${brandLabel(brand)} ${a === 'UNL' ? 'Unlimited' : a.replace('.', ',')} ${b.replace('D', '')} hari`
  return `${brandLabel(brand)} ${Number(a).toLocaleString('id-ID')}`
}

export interface CompetitorQuote {
  sourceId: string
  source: string
  product: string
  price: number
  retail: number | null
  url?: string
}

/**
 * Harga kompetitor per kunci produk; satu sumber diwakili produk termurahnya.
 * Produk yang tidak bisa dicocokkan tetap disimpan di `unmatched`.
 */
export function competitorIndex(snapshot: CompetitorSnapshot) {
  const names = new Map(snapshot.sources.map((s) => [s.id, s.name]))
  const idx = new Map<string, CompetitorQuote[]>()
  const unmatched: { group: PpobGroup; brand: string; quote: CompetitorQuote }[] = []
  for (const it of snapshot.items) {
    const group = ppobGroup(it.c)
    const quote: CompetitorQuote = { sourceId: it.s, source: names.get(it.s) ?? it.s, product: it.n, price: it.p, retail: it.r ?? null, url: it.u }
    const key = productKey(group, it.b, it.n)
    if (!key) { unmatched.push({ group, brand: ppobBrand(it.b), quote }); continue }
    const list = idx.get(key) ?? []
    const same = list.findIndex((q) => q.sourceId === it.s)
    if (same < 0) list.push(quote)
    else if (quote.price < list[same].price) list[same] = quote
    idx.set(key, list)
  }
  for (const list of idx.values()) list.sort((a, b) => a.price - b.price)
  return { idx, unmatched }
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
  /** Dicocokkan lewat kuota + masa aktif (paket data), bukan nama persis. */
  approximate: boolean
}

/**
 * Gabungkan modal Loka dengan harga kompetitor. Produk yang hanya ada di
 * kompetitor tetap muncul (modal null) supaya terlihat celah katalognya.
 */
export function buildComparison(items: ModalItem[], snapshot: CompetitorSnapshot | ReturnType<typeof competitorIndex>): ComparisonRow[] {
  const { idx, unmatched } = 'items' in snapshot ? competitorIndex(snapshot) : snapshot
  const rows: ComparisonRow[] = []
  const used = new Set<string>()
  // Termurah dulu, supaya pembanding jatuh ke SKU dengan modal terendah.
  for (const it of [...items].sort((a, b) => a.modal - b.modal)) {
    const group = ppobGroup(it.category)
    const key = productKey(group, it.brand, it.name)
    const quotes = key && !used.has(key) ? idx.get(key) ?? [] : []
    if (key) used.add(key)
    rows.push(makeRow(key ?? `${group}|${ppobBrand(it.brand)}|sku:${it.sku}`, group, ppobBrand(it.brand), it.name, it.sku, it.modal, it.margin ?? null, quotes))
  }
  for (const [key, quotes] of idx) {
    if (used.has(key)) continue
    const [group, brand] = key.split('|')
    rows.push(makeRow(key, group as PpobGroup, brand, keyLabel(key), null, null, null, quotes))
  }
  unmatched.forEach(({ group, brand, quote }, i) =>
    rows.push(makeRow(`${group}|${brand}|x:${i}`, group, brand, quote.product, null, null, null, [quote])))
  const order: PpobGroup[] = ['PULSA', 'DATA', 'PLN', 'EMONEY', 'LAIN']
  return rows.sort((a, b) =>
    order.indexOf(a.group) - order.indexOf(b.group) || a.brand.localeCompare(b.brand) ||
    (a.modal == null ? 1 : 0) - (b.modal == null ? 1 : 0) ||
    (a.nominal ?? a.cheapest?.price ?? Infinity) - (b.nominal ?? b.cheapest?.price ?? Infinity))
}

function makeRow(key: string, group: PpobGroup, brand: string, name: string, sku: string | null,
  modal: number | null, currentMargin: number | null, quotes: CompetitorQuote[]): ComparisonRow {
  const cheapest = quotes[0] ?? null
  const average = quotes.length ? Math.round(quotes.reduce((s, q) => s + q.price, 0) / quotes.length) : null
  const nominal = group === 'DATA' ? null : Number(key.split('|')[2]) || null
  return {
    key, group, brand, nominal, name, sku, modal, currentMargin, quotes, cheapest, average,
    maxMargin: modal != null && cheapest ? cheapest.price - modal : null,
    avgMargin: modal != null && average != null ? average - modal : null,
    approximate: group === 'DATA' && !key.includes('|x:') && !key.includes('|sku:'),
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

/** Ringkasan untuk baris yang punya modal dan pembanding. */
export function comparisonSummary(rows: ComparisonRow[], margin: number) {
  const compared = rows.filter((r) => r.modal != null && r.quotes.length > 0)
  return {
    compared: compared.length,
    cheapest: compared.filter((r) => pricePosition(r, margin).position === 'cheapest').length,
    expensive: compared.filter((r) => pricePosition(r, margin).position === 'expensive').length,
    avgMax: compared.length ? Math.round(compared.reduce((s, r) => s + (r.maxMargin ?? 0), 0) / compared.length) : null,
  }
}
