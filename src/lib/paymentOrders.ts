// Label tagihan langganan Pro dan add-on (outlet, kuota pengguna/karyawan,
// kuota member gym). Dipakai halaman Pembayaran dan daftar tagihan per bisnis.

export type PaymentOrderType = 'membership_upgrade' | 'outlet_addon' | 'user_addon' | 'gym_member_addon' | 'accounting_addon'
export type PaymentOrderStatus = 'pending' | 'paid' | 'expired' | 'cancelled'

export const PAYMENT_ORDER_TYPES: { value: PaymentOrderType; label: string }[] = [
  { value: 'membership_upgrade', label: 'Langganan Pro' },
  { value: 'outlet_addon', label: 'Tambah outlet' },
  { value: 'user_addon', label: 'Kuota karyawan' },
  { value: 'gym_member_addon', label: 'Kuota member gym' },
  { value: 'accounting_addon', label: 'Add-on Akuntansi' },
]

export function paymentOrderTypeLabel(type: string): string {
  return PAYMENT_ORDER_TYPES.find((t) => t.value === type)?.label ?? type
}

const proPlans: Record<string, string> = { pro: 'Pro bulanan', 'pro-yearly': 'Pro tahunan', 'pro-3year': 'Pro 3 tahun' }

/** Rincian paket: durasi, jumlah slot, atau ukuran kuota. */
export function paymentOrderPlanLabel(type: string, plan: string | null): string {
  if (type === 'membership_upgrade') return (plan && proPlans[plan]) || plan || 'Pro'
  if (type === 'outlet_addon') return plan === 'yearly' || plan === 'pro-yearly' ? 'Outlet tahunan' : 'Outlet bulanan'
  if (type === 'user_addon') {
    // Kode "user-addon:<slot>:<bulan>"; order lama bisa tanpa rincian.
    const [, slots, months] = (plan ?? '').split(':').map(Number)
    if (!slots) return 'Tambah pengguna aktif'
    return months ? `+${slots} pengguna · ${months} bulan` : `+${slots} pengguna`
  }
  if (type === 'gym_member_addon') {
    const m = /^member-(\d+|unlimited)(-yearly)?$/.exec(plan ?? '')
    if (!m) return plan || 'Kuota member'
    const size = m[1] === 'unlimited' ? 'tanpa batas' : `${m[1]} member`
    return `Kuota ${size} · ${m[2] ? 'tahunan' : 'bulanan'}`
  }
  if (type === 'accounting_addon') return plan === 'accounting-yearly' ? 'Akuntansi tahunan' : 'Akuntansi bulanan'
  return plan || type
}

export const PAYMENT_ORDER_STATUSES: { value: PaymentOrderStatus; label: string; variant: 'success' | 'warning' | 'neutral' | 'danger' }[] = [
  { value: 'paid', label: 'Lunas', variant: 'success' },
  { value: 'pending', label: 'Menunggu', variant: 'warning' },
  { value: 'expired', label: 'Kedaluwarsa', variant: 'neutral' },
  { value: 'cancelled', label: 'Dibatalkan', variant: 'danger' },
]

export function paymentOrderStatus(status: string) {
  return PAYMENT_ORDER_STATUSES.find((s) => s.value === status) ?? { value: status, label: status, variant: 'neutral' as const }
}
