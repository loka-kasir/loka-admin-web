import axios from '../lib/axios'
import type { SingleResponse } from '../types'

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
  is_active: boolean
  updated_at: string
}

export interface AdminPpobCatalog {
  enabled: boolean
  products: AdminPpobProduct[]
}

export const getAdminPpobProducts = () =>
  axios.get<SingleResponse<AdminPpobCatalog>>('/admin/ppob/products').then((r) => r.data)
