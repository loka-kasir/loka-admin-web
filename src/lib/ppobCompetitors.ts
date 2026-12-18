// Data cadangan halaman /ppob-prices, dipakai selama server belum punya
// snapshot harga kompetitor (GET /admin/ppob/competitors).
//
// ppobCompetitors.json dibuat oleh scraper di loka-kasir-service
// (service/ppob_competitors.go). Perbarui dengan tombol "Perbarui harga" di
// panel, atau dari terminal:
//   cd loka-kasir-service && PPOB_COMPETITORS_OUT=$PWD/../loka-admin-web/src/lib/ppobCompetitors.json \
//     go test ./service -run TestPpobCompetitorLive -timeout 15m

import bundled from './ppobCompetitors.json'

/** Satu produk satu kompetitor (nama field pendek mengikuti JSON server). */
export interface CompetitorItem {
  s: string // id sumber
  c: string // Pulsa | Data | PLN | E-Money
  b: string // brand
  n: string // nama produk di situsnya
  p: number // harga agen / reseller
  r?: number | null // harga umum / non member
  g?: string // nama daftar di situsnya
  u?: string // halaman sumber
}

export interface CompetitorSource {
  id: string
  name: string
  url: string
  updated?: string
  note?: string
  count?: number
  error?: string
}

export interface CompetitorSnapshot {
  checked_at: string
  sources: CompetitorSource[]
  items: CompetitorItem[]
}

export const BUNDLED_COMPETITORS = bundled as CompetitorSnapshot

/**
 * Modal Digiflazz akun Loka dari layar "Produk" Digiflazz (18 Des 2026),
 * dipakai selama katalog dari API belum ada (koneksi masih development).
 */
export const DIGIFLAZZ_SNAPSHOT: { sku: string; category: string; brand: string; name: string; price: number }[] = [
  { sku: 's5', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 5.000', price: 5182 },
  { sku: 's10', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', price: 10129 },
  { sku: 's15', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 15.000', price: 14745 },
  { sku: 's20', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 20.000', price: 19799 },
  { sku: 's25', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 25.000', price: 24645 },
  { sku: 's30', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 30.000', price: 29460 },
  { sku: 's50', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 50.000', price: 49570 },
  { sku: 's100', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 100.000', price: 98850 },
]
