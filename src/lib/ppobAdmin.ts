import { competitorIndex, ppobGroup, productKey, type CompetitorQuote } from './ppob.ts'

// Panel admin PPOB: pengaturan margin dan pemantauan pesanan
// (loka-kasir-service controller/ppob_controller.go, Admin*).

export type PpobOrderStatus = 'pending' | 'success' | 'failed'

export const ORDER_STATUS: Record<PpobOrderStatus, { label: string; variant: 'warning' | 'success' | 'danger' }> = {
  pending: { label: 'Diproses', variant: 'warning' },
  success: { label: 'Sukses', variant: 'success' },
  failed: { label: 'Gagal', variant: 'danger' },
}

/** Pending lebih lama dari ini dianggap macet (sama dengan backend). */
export const STUCK_MINUTES = 10

export function isStuck(o: { status: string; created_at: string }, now = Date.now()): boolean {
  return o.status === 'pending' && now - new Date(o.created_at).getTime() > STUCK_MINUTES * 60_000
}

export type ProductState = 'active' | 'hidden' | 'inactive'

export const PRODUCT_STATE: Record<ProductState, { label: string; variant: 'success' | 'neutral' | 'danger'; hint: string }> = {
  active: { label: 'Tampil', variant: 'success', hint: 'Bisa dibeli toko.' },
  hidden: { label: 'Disembunyikan', variant: 'neutral', hint: 'Disembunyikan admin; tidak tampil di kasir.' },
  inactive: { label: 'Gangguan', variant: 'danger', hint: 'Dimatikan Digiflazz (stok habis/gangguan); tampil lagi otomatis saat pulih.' },
}

/** Yang menentukan tampil di kasir: penyembunyian admin lebih dulu, lalu status agregator. */
export function productState(p: { is_active: boolean; hidden: boolean }): ProductState {
  if (p.hidden) return 'hidden'
  return p.is_active ? 'active' : 'inactive'
}

/**
 * Kelompokkan margin baru per nilainya, supaya bisa dikirim sebagai sedikit
 * PATCH (satu PATCH = satu margin untuk banyak SKU). SKU yang marginnya
 * tidak berubah dibuang.
 */
export function marginBatches(changes: { sku: string; margin: number; current: number }[]): { margin: number; skus: string[] }[] {
  const byMargin = new Map<number, string[]>()
  for (const c of changes) {
    if (c.margin === c.current) continue
    const list = byMargin.get(c.margin) ?? []
    if (!list.includes(c.sku)) list.push(c.sku)
    byMargin.set(c.margin, list)
  }
  return [...byMargin].sort((a, b) => a[0] - b[0]).map(([margin, skus]) => ({ margin, skus }))
}

/** Margin sah: bilangan bulat Rp0–max. null bila tidak sah. */
export function parseMargin(raw: string, max: number): number | null {
  const t = raw.trim().replace(/\./g, '')
  if (!/^\d+$/.test(t)) return null
  const n = Number(t)
  return n <= max ? n : null
}

/** Harga kompetitor termurah untuk satu produk katalog Loka. */
export function competitorFor(index: ReturnType<typeof competitorIndex>, p: { category: string; brand: string; name: string }): CompetitorQuote | null {
  const key = productKey(ppobGroup(p.category), p.brand, p.name)
  return key ? index.idx.get(key)?.[0] ?? null : null
}

/** Rentang tanggal bawaan pemantauan: 7 hari terakhir (WIB), format YYYY-MM-DD. */
export function defaultRange(now = new Date()): { from: string; to: string } {
  const wib = (d: Date) => new Date(d.getTime() + 7 * 3600_000).toISOString().slice(0, 10)
  return { from: wib(new Date(now.getTime() - 6 * 86400_000)), to: wib(now) }
}

/**
 * Margin terbesar yang membuat harga Loka ≤ kompetitor termurah, dibulatkan
 * ke bawah kelipatan `step` dan dibatasi `max`. null bila tidak ada
 * pembanding atau modal sudah di atas harga kompetitor.
 */
export function marginToMatch(modal: number, cheapest: number | null | undefined, max: number, step = 25): number | null {
  if (cheapest == null) return null
  const room = cheapest - modal
  if (room < 0) return null
  return Math.min(max, Math.floor(room / step) * step)
}
