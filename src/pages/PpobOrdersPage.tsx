import { AlertTriangle, CheckCircle2, RefreshCw, Search, XCircle } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import Badge from '../components/ui/Badge'
import ButtonIcon from '../components/ui/ButtonIcon'
import Modal from '../components/ui/Modal'
import Pagination from '../components/ui/Pagination'
import { FilterBar, SearchField, filterControl } from '../components/ui/FilterBar'
import {
  checkAdminPpobOrder, getAdminPpobOrder, getAdminPpobOrders, resolveAdminPpobOrder,
  type AdminPpobOrder, type AdminPpobOrderSummary, type PpobWalletEntry,
} from '../api/ppob'
import { defaultRange, isStuck, ORDER_STATUS, STUCK_MINUTES, type PpobOrderStatus } from '../lib/ppobAdmin'
import { apiErrorText } from '../lib/salesReferral'
import { formatMoney } from '../lib/sales'

const PAGE_SIZE = 50
const REFRESH_MS = 30_000
const fmtTime = (iso: string | null) => {
  if (!iso) return '—'
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : format(d, 'dd MMM yyyy HH:mm:ss', { locale: localeId })
}
const ENTRY_LABEL: Record<PpobWalletEntry['type'], string> = { topup: 'Isi saldo', purchase: 'Potong saldo', refund: 'Saldo dikembalikan' }

/**
 * Pesanan PPOB semua toko. Pesanan pending biasanya selesai sendiri lewat
 * webhook atau worker (cek tiap menit); yang macet bisa dicek ulang ke
 * Digiflazz atau ditutup manual dari detailnya.
 */
export default function PpobOrdersPage() {
  const [range, setRange] = useState(defaultRange)
  const [status, setStatus] = useState<PpobOrderStatus | ''>('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [orders, setOrders] = useState<AdminPpobOrder[]>([])
  const [summary, setSummary] = useState<AdminPpobOrderSummary | null>(null)
  const [enabled, setEnabled] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)

  // Jawaban lama (filter sudah berganti) dibuang.
  const latest = useRef(0)
  const load = useCallback(() => {
    const seq = ++latest.current
    return getAdminPpobOrders({ ...range, status, q: search, limit: PAGE_SIZE, offset: (page - 1) * PAGE_SIZE })
      .then((res) => {
        if (seq !== latest.current) return
        setOrders(res.data.orders)
        setSummary(res.data.summary)
        setEnabled(res.data.enabled)
        setError('')
      })
      .catch((err) => { if (seq === latest.current) setError(apiErrorText(err, 'Pesanan PPOB belum bisa dimuat.')) })
      .finally(() => { if (seq === latest.current) setLoading(false) })
  }, [range, status, search, page])

  useEffect(() => {
    void load()
    const id = window.setInterval(() => { if (document.visibilityState === 'visible') void load() }, REFRESH_MS)
    return () => window.clearInterval(id)
  }, [load])

  const reload = () => { setLoading(true); void load() }

  const resetPage = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1) }
  const total = summary ? (status ? summary[status] : summary.total) : 0

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Pesanan PPOB</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Semua pesanan pulsa, data, token PLN, dan e-wallet dari semua toko. Diperbarui otomatis tiap 30 detik.
          </p>
        </div>
        <button type="button" onClick={reload} disabled={loading}
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-sm rounded-lg disabled:opacity-60">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />Muat ulang
        </button>
      </div>

      {!enabled && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-900">
          <ButtonIcon icon={AlertTriangle} />PPOB belum aktif di server (PPOB_PROVIDER kosong). Cek status ke Digiflazz tidak bisa dipakai.
        </div>
      )}
      {summary && summary.stuck_pending > 0 && (
        <button type="button" onClick={() => { setStatus('pending'); setPage(1) }}
          className="w-full text-left bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-800 hover:bg-red-100">
          <ButtonIcon icon={AlertTriangle} />
          <strong>{summary.stuck_pending} pesanan</strong> masih diproses lebih dari {STUCK_MINUTES} menit. Saldo toko sudah terpotong; buka pesanannya untuk cek ulang ke Digiflazz.
        </button>
      )}
      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      {summary && (
        <div className="grid gap-3 grid-cols-2 lg:grid-cols-5">
          <Stat label="Pesanan" value={summary.total.toLocaleString('id-ID')} />
          <Stat label="Sukses" value={summary.success.toLocaleString('id-ID')} sub={summary.total ? `${Math.round(summary.success / summary.total * 100)}%` : undefined} />
          <Stat label="Gagal (saldo dikembalikan)" value={summary.failed.toLocaleString('id-ID')} />
          <Stat label="Omzet sukses (harga ke toko)" value={formatMoney(summary.revenue)} />
          <Stat label="Margin Loka" value={formatMoney(summary.margin)} tone="good" />
        </div>
      )}

      <FilterBar
        search={<SearchField value={search} onSearch={resetPage(setSearch)} placeholder="Nomor tujuan, SN, produk, toko, atau ID" label="Cari pesanan PPOB" />}
        controls={<>
          <select aria-label="Status" value={status} onChange={(e) => resetPage(setStatus)(e.target.value as PpobOrderStatus | '')} className={filterControl}>
            <option value="">Semua status</option>
            {(Object.keys(ORDER_STATUS) as PpobOrderStatus[]).map((s) => <option key={s} value={s}>{ORDER_STATUS[s].label}</option>)}
          </select>
          <input type="date" aria-label="Dari tanggal" value={range.from} max={range.to}
            onChange={(e) => e.target.value && resetPage(setRange)({ ...range, from: e.target.value })} className={filterControl} />
          <input type="date" aria-label="Sampai tanggal" value={range.to} min={range.from}
            onChange={(e) => e.target.value && resetPage(setRange)({ ...range, to: e.target.value })} className={filterControl} />
        </>}
        summary={summary ? `${total.toLocaleString('id-ID')} pesanan` : undefined}
      />

      <div className="card overflow-hidden">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Daftar pesanan PPOB">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {['Waktu', 'Toko', 'Produk', 'Tujuan', 'Harga ke toko', 'Margin', 'Status'].map((h, i) => (
                  <th key={h} className={`px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap ${i === 4 || i === 5 ? 'text-right' : 'text-left'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-400">{loading ? 'Memuat…' : 'Belum ada pesanan pada rentang ini.'}</td></tr>
              ) : orders.map((o) => {
                const st = ORDER_STATUS[o.status]
                const stuck = isStuck(o)
                return (
                  <tr key={o.id} onClick={() => setOpenId(o.id)} className={`border-b border-slate-100 last:border-0 text-slate-700 cursor-pointer hover:bg-slate-50 ${stuck ? 'bg-red-50/50' : ''}`}>
                    <td className="px-3 py-2.5 whitespace-nowrap tabular-nums">{fmtTime(o.created_at)}</td>
                    <td className="px-3 py-2.5">{o.business_name || <span className="font-mono text-xs">{o.business_id.slice(0, 8)}</span>}</td>
                    <td className="px-3 py-2.5">
                      <p className="font-medium">{o.product_name}</p>
                      <p className="text-xs text-slate-400 font-mono">{o.sku}</p>
                    </td>
                    <td className="px-3 py-2.5 font-mono">{o.customer_no}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{formatMoney(o.price)}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-slate-500">{formatMoney(o.price - o.provider_price)}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <Badge variant={st.variant}>{st.label}</Badge>
                      {stuck && <span className="ml-1 text-xs text-red-700">macet</span>}
                      {o.status === 'success' && o.serial_number && <p className="text-xs text-slate-400 font-mono truncate max-w-40" title={o.serial_number}>SN {o.serial_number}</p>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-slate-100">
          <Pagination page={page} total={total} limit={PAGE_SIZE} onChange={setPage} />
        </div>
      </div>

      {openId && <OrderModal id={openId} onClose={() => setOpenId(null)} onChanged={() => void load()} />}
    </div>
  )
}

function OrderModal({ id, onClose, onChanged }: { id: string; onClose: () => void; onChanged: () => void }) {
  const [order, setOrder] = useState<AdminPpobOrder | null>(null)
  const [entries, setEntries] = useState<PpobWalletEntry[]>([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [resolve, setResolve] = useState<'success' | 'failed' | null>(null)
  const [note, setNote] = useState('')
  const [sn, setSn] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await getAdminPpobOrder(id)
      setOrder(res.data.order)
      setEntries(res.data.entries)
    } catch (err) {
      setError(apiErrorText(err, 'Pesanan belum bisa dimuat.'))
    }
  }, [id])

  useEffect(() => {
    let active = true
    getAdminPpobOrder(id)
      .then((res) => { if (active) { setOrder(res.data.order); setEntries(res.data.entries) } })
      .catch((err) => { if (active) setError(apiErrorText(err, 'Pesanan belum bisa dimuat.')) })
    return () => { active = false }
  }, [id])

  const check = async () => {
    setBusy(true); setError(''); setNotice('')
    try {
      const res = await checkAdminPpobOrder(id)
      setNotice(res.data.status === 'pending' ? 'Digiflazz masih memproses pesanan ini. Coba cek lagi beberapa menit lagi.' : `Status dari Digiflazz: ${ORDER_STATUS[res.data.status].label}.`)
      await load()
      onChanged()
    } catch (err) {
      setError(apiErrorText(err, 'Gagal mengecek status ke Digiflazz.'))
    } finally {
      setBusy(false)
    }
  }

  const submitResolve = async () => {
    if (!resolve) return
    setBusy(true); setError(''); setNotice('')
    try {
      await resolveAdminPpobOrder(id, { status: resolve, serial_number: sn.trim() || undefined, note: note.trim() })
      setNotice(resolve === 'failed' ? 'Pesanan ditandai gagal; Saldo PPOB toko sudah dikembalikan.' : 'Pesanan ditandai sukses.')
      setResolve(null); setNote(''); setSn('')
      await load()
      onChanged()
    } catch (err) {
      setError(apiErrorText(err, 'Pesanan gagal ditutup.'))
      await load()
    } finally {
      setBusy(false)
    }
  }

  const st = order ? ORDER_STATUS[order.status] : null
  return (
    <Modal title="Detail pesanan PPOB" open onClose={onClose}>
      {!order ? (
        <p className="text-sm text-slate-500">{error || 'Memuat…'}</p>
      ) : (
        <div className="space-y-4 text-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-slate-800">{order.product_name}</p>
              <p className="text-slate-500">ke <span className="font-mono">{order.customer_no}</span></p>
            </div>
            {st && <Badge variant={st.variant}>{st.label}</Badge>}
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            <Field label="Toko">{order.business_name || '—'} <span className="font-mono text-xs text-slate-400">{order.business_id}</span></Field>
            <Field label="ID pesanan"><span className="font-mono text-xs">{order.id}</span></Field>
            <Field label="SKU"><span className="font-mono">{order.sku}</span> · {order.category} · {order.brand}</Field>
            <Field label="Modal Digiflazz">{formatMoney(order.provider_price)}</Field>
            <Field label="Harga ke toko">{formatMoney(order.price)} <span className="text-slate-400">(margin {formatMoney(order.price - order.provider_price)})</span></Field>
            <Field label="Harga jual toko">{formatMoney(order.sell_price)}</Field>
            <Field label="SN / token">{order.serial_number ? <span className="font-mono break-all">{order.serial_number}</span> : '—'}</Field>
            <Field label="Pesan">{order.message || '—'}</Field>
            <Field label="Dibuat">{fmtTime(order.created_at)}</Field>
            <Field label="Terakhir dicek">{fmtTime(order.updated_at)}</Field>
            <Field label="Selesai">{fmtTime(order.completed_at)}</Field>
          </dl>

          <div>
            <p className="font-medium text-slate-700 mb-1">Mutasi Saldo PPOB toko</p>
            {entries.length === 0 ? <p className="text-slate-400">Tidak ada.</p> : (
              <ul className="space-y-0.5">
                {entries.map((e) => (
                  <li key={e.id} className="flex justify-between gap-3 tabular-nums">
                    <span>{ENTRY_LABEL[e.type]} <span className="text-slate-400">· {fmtTime(e.created_at)}</span></span>
                    <span className={e.amount < 0 ? 'text-red-700' : 'text-emerald-700'}>{e.amount < 0 ? '−' : '+'}{formatMoney(Math.abs(e.amount))}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {notice && <p role="status" className="text-emerald-700">{notice}</p>}
          {error && <p role="alert" className="text-red-700">{error}</p>}

          {order.status === 'pending' && (
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={check} disabled={busy}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold rounded-lg">
                  <Search className="w-4 h-4" />Cek status ke Digiflazz
                </button>
                <button type="button" onClick={() => setResolve(resolve === 'success' ? null : 'success')} disabled={busy}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />Tandai sukses
                </button>
                <button type="button" onClick={() => setResolve(resolve === 'failed' ? null : 'failed')} disabled={busy}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg">
                  <XCircle className="w-4 h-4 text-red-700" />Tandai gagal &amp; kembalikan saldo
                </button>
              </div>
              <p className="text-xs text-slate-500">
                Utamakan cek status. Tutup manual hanya setelah memastikan hasilnya di dasbor Digiflazz: menandai gagal pesanan yang ternyata terkirim
                berarti Loka menanggung modalnya.
              </p>
              {resolve && (
                <div className={`rounded-lg border p-3 space-y-2 ${resolve === 'failed' ? 'border-red-200 bg-red-50' : 'border-emerald-200 bg-emerald-50'}`}>
                  <p className="font-medium">
                    {resolve === 'failed'
                      ? `Tandai gagal: ${formatMoney(order.price)} dikembalikan ke Saldo PPOB toko.`
                      : 'Tandai sukses: saldo toko tidak berubah.'}
                  </p>
                  {resolve === 'success' && (
                    <input value={sn} onChange={(e) => setSn(e.target.value)} placeholder="SN / token dari dasbor Digiflazz"
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white font-mono" />
                  )}
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} maxLength={500}
                    placeholder="Alasan (wajib), mis. dikonfirmasi gagal di dasbor Digiflazz"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white" />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setResolve(null)} className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white">Batal</button>
                    <button type="button" onClick={submitResolve} disabled={busy || note.trim().length < 5}
                      className={`px-3 py-1.5 rounded-lg text-white font-semibold disabled:opacity-60 ${resolve === 'failed' ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
                      {busy ? 'Menyimpan…' : 'Konfirmasi'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <>
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-slate-800 min-w-0">{children}</dd>
    </>
  )
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'good' }) {
  return (
    <div className="card p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className={`text-xl font-bold tabular-nums mt-1 ${tone === 'good' ? 'text-emerald-700' : 'text-slate-800'}`}>
        {value}{sub && <span className="ml-1 text-sm font-medium text-slate-400">{sub}</span>}
      </p>
    </div>
  )
}
