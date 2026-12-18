import axios from '../lib/axios'
import type { SingleResponse } from '../types'
import type { CompetitorSnapshot } from '../lib/ppobCompetitors'
import type { PpobOrderStatus } from '../lib/ppobAdmin'

// Katalog PPOB Loka (controller/ppob_controller.go AdminProducts).
// provider_price = modal agregator, price = modal + loka_margin.
export interface AdminPpobProduct {
  sku: string
  category: string
  brand: string
  name: string
  provider_price: number
  loka_margin: number
  price: number
  /** false = dimatikan Digiflazz (gangguan/stok habis). */
  is_active: boolean
  /** true = disembunyikan admin; tidak tampil di kasir. */
  hidden: boolean
  /** true = margin mengikuti aturan otomatis; false = dikunci manual dari panel. */
  margin_auto: boolean
  updated_at: string
}

export interface AdminPpobCatalog extends Partial<AdminPpobCatalogSettings> {
  enabled: boolean
  products: AdminPpobProduct[]
}

export const getAdminPpobProducts = () =>
  axios.get<SingleResponse<AdminPpobCatalog>>('/admin/ppob/products').then((r) => r.data)

export interface CompetitorRefreshStatus {
  running: boolean
  started_at?: string
  last_error?: string
}

/** Snapshot harga kompetitor di server; null bila belum pernah diambil. */
export const getPpobCompetitors = () =>
  axios.get<SingleResponse<{ snapshot: CompetitorSnapshot | null; status: CompetitorRefreshStatus }>>('/admin/ppob/competitors').then((r) => r.data)

/** Mulai ambil ulang di server (± 3–5 menit). 409 bila sedang berjalan. */
export const refreshPpobCompetitors = () =>
  axios.post<SingleResponse<{ status: CompetitorRefreshStatus }>>('/admin/ppob/competitors/refresh').then((r) => r.data)

export interface AdminPpobCatalogSettings {
  /** Margin untuk produk yang baru masuk katalog (PPOB_DEFAULT_MARGIN). */
  default_margin: number
  max_margin: number
  /** Aturan margin otomatis: ikut kompetitor termurah, minimal `min`, maksimal `max`. */
  auto_margin: { enabled: boolean; min: number; max: number; step: number }
}

/**
 * Ubah margin dan/atau sembunyikan beberapa SKU. Field yang tidak dikirim tidak
 * diubah. `margin` mengunci margin manual; `auto: true` mengembalikannya ke
 * aturan otomatis (langsung dihitung ulang).
 */
export const updateAdminPpobProducts = (body: { skus: string[]; margin?: number; hidden?: boolean; auto?: true }) =>
  axios.patch<SingleResponse<{ updated: number }>>('/admin/ppob/products', body).then((r) => r.data)

export interface AdminPpobOrder {
  id: string
  business_id: string
  business_name: string
  outlet_id: string | null
  sku: string
  product_name: string
  category: string
  brand: string
  customer_no: string
  /** Modal agregator saat pesanan dibuat. */
  provider_price: number
  /** Dipotong dari Saldo PPOB toko (modal + margin Loka). */
  price: number
  /** Harga jual toko ke pembeli. */
  sell_price: number
  status: PpobOrderStatus
  serial_number: string
  message: string
  created_by: string
  created_at: string
  updated_at: string
  completed_at: string | null
}

export interface AdminPpobOrderSummary {
  total: number
  pending: number
  success: number
  failed: number
  stuck_pending: number
  revenue: number
  margin: number
}

export interface AdminPpobOrderQuery {
  status?: PpobOrderStatus | ''
  q?: string
  business_id?: string
  /** YYYY-MM-DD (WIB); to ikut dihitung. */
  from?: string
  to?: string
  limit?: number
  offset?: number
}

export const getAdminPpobOrders = (params: AdminPpobOrderQuery) =>
  axios.get<SingleResponse<{ enabled: boolean; orders: AdminPpobOrder[]; summary: AdminPpobOrderSummary }>>('/admin/ppob/orders', {
    params: Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null)),
  }).then((r) => r.data)

export interface PpobWalletEntry {
  id: string
  type: 'topup' | 'purchase' | 'refund'
  amount: number
  balance_after: number
  reference_id: string
  created_at: string
}

export const getAdminPpobOrder = (id: string) =>
  axios.get<SingleResponse<{ order: AdminPpobOrder; entries: PpobWalletEntry[] }>>(`/admin/ppob/orders/${id}`).then((r) => r.data)

/** Tanya status ke Digiflazz sekarang. 429 bila baru dicek (< 90 detik). */
export const checkAdminPpobOrder = (id: string) =>
  axios.post<SingleResponse<AdminPpobOrder>>(`/admin/ppob/orders/${id}/check`).then((r) => r.data)

/** Tutup pesanan pending secara manual. failed = Saldo PPOB toko dikembalikan. */
export const resolveAdminPpobOrder = (id: string, body: { status: 'success' | 'failed'; serial_number?: string; note: string }) =>
  axios.post<SingleResponse<AdminPpobOrder>>(`/admin/ppob/orders/${id}/resolve`, body).then((r) => r.data)
