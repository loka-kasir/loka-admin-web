import { useCallback, useMemo, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import ButtonIcon from '../components/ui/ButtonIcon'
import Select from '../components/ui/Select'
import DetailLink from '../components/ui/DetailLink'
import DetailModal from '../components/ui/DetailModal'
import BusinessFilter from '../components/ui/BusinessFilter'
import Badge from '../components/ui/Badge'
import Pagination from '../components/ui/Pagination'
import { MetricCard } from '../components/analytics/AnalyticsUI'
import { useListQuery, usePageBounds } from '../hooks/useListQuery'
import { useAdminData } from '../hooks/useAdminData'
import { getPaymentOrders, type PaymentOrderRow } from '../api/adminData'
import { formatDate, formatNumber } from '../lib/analytics'
import { formatMoney, wibDate } from '../lib/sales'
import { PAYMENT_ORDER_STATUSES, PAYMENT_ORDER_TYPES, paymentOrderPlanLabel, paymentOrderStatus, paymentOrderTypeLabel } from '../lib/paymentOrders'

const LIMIT = 20

/** Outlet yang diaktifkan atau karyawan yang ikut diaktifkan saat membeli. */
function target(o: PaymentOrderRow) {
  if (o.type === 'outlet_addon') return o.outlet_name ? `Outlet: ${o.outlet_name}` : 'Outlet sudah dihapus'
  if (o.type === 'user_addon' && o.employee_name) return `Untuk: ${o.employee_name}`
  return ''
}

/**
 * Tagihan langganan Pro dan add-on (outlet, kuota karyawan, kuota member gym)
 * seluruh bisnis. Untuk mengecek ulang ke Duitku, buka detail bisnisnya.
 */
export default function PaymentsPage() {
  const { params, page, setPage, setFilters } = useListQuery()
  const businessId = params.get('business_id') ?? ''
  const today = wibDate()
  const custom = params.get('period') === 'custom'
  const start_date = params.get('start_date') ?? (custom ? '' : today.slice(0, 7) + '-01')
  const end_date = params.get('end_date') ?? (custom ? '' : today)
  const search = params.get('search') ?? ''
  const type = params.get('type') ?? ''
  const status = params.get('status') ?? ''
  const applied = useMemo(() => ({ search, type, status, start_date, end_date }), [search, type, status, start_date, end_date])
  const [draft, setDraft] = useState({ applied, values: applied })
  const form = draft.applied === applied ? draft.values : applied
  const setForm = (values: typeof applied) => setDraft({ applied, values })
  const invalidDates = !!form.start_date && !!form.end_date && form.start_date > form.end_date

  const fetcher = useCallback(async () => {
    const r = await getPaymentOrders({ search, type, status, start_date, end_date, business_id: businessId, page, limit: LIMIT })
    if (!r.status) throw new Error(r.message)
    return r.data
  }, [search, type, status, start_date, end_date, businessId, page])
  const { data, loading, error, refresh } = useAdminData(fetcher)
  usePageBounds(page, data?.pagination.total, LIMIT, setPage)
  const totalPaid = data?.summary.reduce((n, s) => n + s.paid_amount, 0)

  return <div className="space-y-4">
    <DetailModal kind="business" onChanged={refresh} />
    <div className="flex flex-wrap justify-between items-start gap-3">
      <div><h1 className="text-2xl font-bold text-slate-900">Pembayaran</h1><p className="mt-1 text-sm text-slate-500">Tagihan langganan Pro, tambah outlet, kuota karyawan, dan kuota member gym dari seluruh bisnis.</p></div>
      <button disabled={loading} onClick={refresh} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm disabled:opacity-50"><ButtonIcon icon={RefreshCw} />Perbarui</button>
    </div>

    <div className="space-y-3 card p-4"><BusinessFilter value={businessId} onChange={id => setFilters({ business_id: id })} />
      <form onSubmit={e => { e.preventDefault(); if (!invalidDates) setFilters({ ...form, search: form.search.trim(), period: 'custom' }) }} className="flex flex-wrap items-end gap-3">
        <label className="min-w-48 flex-1 text-xs text-slate-500">Pencarian<input value={form.search} onChange={e => setForm({ ...form, search: e.target.value })} placeholder="Nama bisnis, ID tagihan, referensi Duitku…" className="mt-1 block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800" /></label>
        <label className="text-xs text-slate-500">Dari (WIB)<input type="date" value={form.start_date} onChange={e => setForm({ ...form, start_date: e.target.value })} className="mt-1 block rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800" /></label>
        <label className="text-xs text-slate-500">Sampai (WIB)<input type="date" value={form.end_date} onChange={e => setForm({ ...form, end_date: e.target.value })} className="mt-1 block rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800" /></label>
        <label className="text-xs text-slate-500">Jenis<Select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="mt-1 flex rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800"><option value="">Semua jenis</option>{PAYMENT_ORDER_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}</Select></label>
        <label className="text-xs text-slate-500">Status<Select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="mt-1 flex rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800"><option value="">Semua status</option>{PAYMENT_ORDER_STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}</Select></label>
        <button disabled={invalidDates} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white disabled:opacity-50">Terapkan</button>
        <button type="button" onClick={() => { const cleared = { search: '', type: '', status: '', start_date: '', end_date: '' }; setForm(cleared); setFilters({ ...cleared, period: 'custom' }) }} className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600">Semua periode</button>
      </form>{invalidDates && <p role="alert" className="text-sm text-red-700">Tanggal akhir harus sama dengan atau setelah tanggal awal.</p>}
    </div>

    {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error} <button onClick={refresh} className="underline">Coba lagi</button></div>}

    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {PAYMENT_ORDER_TYPES.map(t => {
        const s = data?.summary.find(x => x.type === t.value)
        return <MetricCard key={t.value} label={t.label} accent={type === t.value}
          value={loading ? '…' : formatMoney(s?.paid_amount ?? 0)}
          detail={loading ? 'Memuat…' : `${formatNumber(s?.paid_count ?? 0)} lunas · ${formatNumber(s?.pending_count ?? 0)} menunggu`} />
      })}
    </div>
    <p className="text-xs leading-5 text-slate-500">Kartu menjumlah tagihan lunas per jenis sesuai periode, bisnis, dan pencarian (tanpa filter jenis/status){totalPaid != null && !loading ? `; total ${formatMoney(totalPaid)}` : ''}. Nominal adalah yang ditagih dalam rupiah, setelah potongan referral. Bisnis demo dan pembayaran QRIS transaksi kasir tidak ikut. Periode berdasarkan tanggal tagihan dibuat (WIB).</p>

    <div className="overflow-hidden card"><div className="overflow-x-auto"><table className="w-full text-left text-sm">
      <thead className="bg-slate-50 text-xs text-slate-500"><tr>{['Dibuat (WIB)', 'Bisnis', 'Jenis / paket', 'Status', 'Nominal', 'Dibayar (WIB)'].map(h => <th key={h} className="whitespace-nowrap px-4 py-3">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-100">
        {loading || !data?.orders.length ? <tr><td colSpan={6} className="px-4 py-12 text-center text-slate-400">{loading ? 'Memuat tagihan…' : error ? 'Data belum berhasil dimuat.' : 'Tidak ada tagihan sesuai filter.'}</td></tr>
          : data.orders.map(o => {
            const badge = paymentOrderStatus(o.status)
            const extra = target(o)
            return <tr key={o.id} className="hover:bg-slate-50">
              <td className="px-4 py-3"><p className="whitespace-nowrap">{formatDate(o.created_at, true)}</p><p className="text-xs text-slate-400 font-mono" title={o.id}>{o.id.slice(0, 8)}</p></td>
              <td className="px-4 py-3"><DetailLink className="text-indigo-700 hover:underline" kind="business" id={o.business_id}>{o.business_name}</DetailLink></td>
              <td className="px-4 py-3"><p className="font-medium">{paymentOrderTypeLabel(o.type)}</p><p className="text-xs text-slate-500">{paymentOrderPlanLabel(o.type, o.plan)}{extra && ` · ${extra}`}</p></td>
              <td className="px-4 py-3"><div className="flex flex-wrap gap-1"><Badge variant={badge.variant}>{badge.label}</Badge>{o.is_prorata && <Badge variant="info">Prorata</Badge>}{o.provider === 'paddle' && <Badge variant="neutral">Paddle</Badge>}</div></td>
              <td className="whitespace-nowrap px-4 py-3 font-medium tabular-nums">{formatMoney(o.amount)}{o.referral_discount > 0 && <p className="text-xs font-normal text-slate-500">Potongan {formatMoney(o.referral_discount)}</p>}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-600">{o.paid_at ? formatDate(o.paid_at, true) : '—'}</td>
            </tr>
          })}
      </tbody>
    </table></div>{data && !loading && <div className="p-4"><Pagination page={page} limit={LIMIT} total={data.pagination.total} onChange={setPage} /></div>}</div>
  </div>
}
