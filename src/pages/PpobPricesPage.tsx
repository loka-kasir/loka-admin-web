import { AlertTriangle, ExternalLink, RefreshCw } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import Badge from '../components/ui/Badge'
import ButtonIcon from '../components/ui/ButtonIcon'
import Pagination from '../components/ui/Pagination'
import {
  getAdminPpobProducts, getPpobCompetitors, refreshPpobCompetitors,
  type AdminPpobCatalog, type CompetitorRefreshStatus,
} from '../api/ppob'
import {
  brandLabel, buildComparison, competitorIndex, comparisonSummary, PPOB_GROUP_LABEL, pricePosition, suggestedMargin,
  type ComparisonRow, type ModalItem, type PpobGroup, type PricePosition,
} from '../lib/ppob'
import { BUNDLED_COMPETITORS, DIGIFLAZZ_SNAPSHOT, type CompetitorSnapshot } from '../lib/ppobCompetitors'
import { apiErrorText } from '../lib/salesReferral'
import { formatMoney } from '../lib/sales'

const POSITION_BADGE: Record<PricePosition, { label: string; variant: 'success' | 'warning' | 'danger' | 'neutral' }> = {
  cheapest: { label: 'Termurah', variant: 'success' },
  middle: { label: 'Tengah', variant: 'warning' },
  expensive: { label: 'Kemahalan', variant: 'danger' },
  unknown: { label: '—', variant: 'neutral' },
}
const GROUPS: (PpobGroup | 'ALL')[] = ['ALL', 'PULSA', 'DATA', 'PLN', 'EMONEY']
const PAGE_SIZE = 50
const POLL_MS = 5000
const inputCls = 'px-3 py-2 border border-slate-200 rounded-lg text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500'

const signed = (n: number | null) => (n == null ? '—' : `${n < 0 ? '−' : ''}${formatMoney(Math.abs(n))}`)
const marginCls = (n: number | null, target: number) =>
  n == null ? 'text-slate-400' : n < 0 ? 'text-red-700' : n < target ? 'text-amber-700' : 'text-emerald-700'
const fmtTime = (iso: string) => {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : format(d, 'dd MMM yyyy HH:mm', { locale: localeId })
}

/**
 * Harga PPOB: modal Digiflazz akun Loka dibandingkan harga agen kompetitor,
 * untuk menentukan margin per produk. Harga kompetitor diambil server
 * (tombol "Perbarui harga"); margin belum bisa diubah dari sini.
 */
export default function PpobPricesPage() {
  const [catalog, setCatalog] = useState<AdminPpobCatalog | null>(null)
  const [catalogError, setCatalogError] = useState('')
  const [serverSnapshot, setServerSnapshot] = useState<CompetitorSnapshot | null>(null)
  const [refresh, setRefresh] = useState<CompetitorRefreshStatus | null>(null)
  const [competitorError, setCompetitorError] = useState('')
  const [notice, setNotice] = useState('')
  const [margin, setMargin] = useState('500')
  const [group, setGroup] = useState<PpobGroup | 'ALL'>('ALL')
  const [brand, setBrand] = useState('ALL')
  const [search, setSearch] = useState('')
  const [onlyCompared, setOnlyCompared] = useState(true)
  const [onlyLoka, setOnlyLoka] = useState(false)
  const [page, setPage] = useState(1)

  useEffect(() => {
    let active = true
    getAdminPpobProducts()
      .then((res) => { if (active) setCatalog(res.data) })
      .catch((err) => { if (active) setCatalogError(apiErrorText(err, 'Katalog PPOB belum bisa dimuat.')) })
    return () => { active = false }
  }, [])

  const loadCompetitors = useCallback(async () => {
    try {
      const res = await getPpobCompetitors()
      if (res.data.snapshot) setServerSnapshot(res.data.snapshot)
      setRefresh(res.data.status)
      setCompetitorError('')
      return res.data.status
    } catch (err) {
      setCompetitorError(apiErrorText(err, 'Harga kompetitor di server belum bisa dimuat.'))
      return null
    }
  }, [])

  useEffect(() => {
    let active = true
    getPpobCompetitors()
      .then((res) => {
        if (!active) return
        if (res.data.snapshot) setServerSnapshot(res.data.snapshot)
        setRefresh(res.data.status)
      })
      .catch((err) => { if (active) setCompetitorError(apiErrorText(err, 'Harga kompetitor di server belum bisa dimuat.')) })
    return () => { active = false }
  }, [])

  // Selama server mengambil harga, pantau tiap 5 detik.
  const running = !!refresh?.running
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(async () => {
      const status = await loadCompetitors()
      if (status && !status.running) {
        setNotice(status.last_error ? '' : 'Harga kompetitor sudah diperbarui.')
      }
    }, POLL_MS)
    return () => window.clearInterval(id)
  }, [running, loadCompetitors])

  const startRefresh = async () => {
    setNotice('')
    try {
      const res = await refreshPpobCompetitors()
      setRefresh(res.data.status)
      setCompetitorError('')
    } catch (err) {
      const status = (err as { response?: { status?: number } }).response?.status
      if (status === 409) { void loadCompetitors(); return }
      setCompetitorError(apiErrorText(err, 'Gagal memulai pengambilan harga.'))
    }
  }

  const snapshot = serverSnapshot ?? BUNDLED_COMPETITORS
  const live = !!catalog?.enabled && catalog.products.length > 0
  const items: ModalItem[] = useMemo(() => live
    ? catalog!.products.map((p) => ({ sku: p.sku, category: p.category, brand: p.brand, name: p.name, modal: p.provider_price, margin: p.loka_margin }))
    : DIGIFLAZZ_SNAPSHOT.map((p) => ({ ...p, modal: p.price })), [catalog, live])

  const index = useMemo(() => competitorIndex(snapshot), [snapshot])
  const rows = useMemo(() => buildComparison(items, index), [items, index])
  const marginValue = Math.max(0, Math.round(Number(margin) || 0))

  const brands = useMemo(() => {
    const set = new Set(rows.filter((r) => group === 'ALL' || r.group === group).map((r) => r.brand))
    return [...set].sort((a, b) => brandLabel(a).localeCompare(brandLabel(b)))
  }, [rows, group])

  const q = search.trim().toLowerCase()
  const visible = useMemo(() => rows.filter((r) =>
    (group === 'ALL' || r.group === group) &&
    (brand === 'ALL' || r.brand === brand) &&
    (!onlyCompared || r.quotes.length > 0) &&
    (!onlyLoka || r.modal != null) &&
    (!q || r.name.toLowerCase().includes(q) || (r.sku ?? '').toLowerCase().includes(q) ||
      r.quotes.some((x) => x.product.toLowerCase().includes(q)))), [rows, group, brand, onlyCompared, onlyLoka, q])
  const summary = comparisonSummary(visible, marginValue)
  const pageRows = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  // Filter berubah → kembali ke halaman 1.
  const resetPage = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1) }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Harga PPOB vs Kompetitor</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Modal Digiflazz Loka dibandingkan harga <strong>agen</strong> kompetitor (harga yang dibayar toko, bukan harga jual ke pembeli).
            Margin maks = harga kompetitor termurah − modal.
          </p>
        </div>
        <div className="shrink-0 text-right">
          <button type="button" onClick={startRefresh} disabled={running}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold rounded-lg">
            <RefreshCw className={`w-4 h-4 ${running ? 'animate-spin' : ''}`} />
            {running ? 'Mengambil harga…' : 'Perbarui harga kompetitor'}
          </button>
          <p className="text-xs text-slate-400 mt-1">
            {running && refresh?.started_at ? `Mulai ${fmtTime(refresh.started_at)} · biasanya 3–5 menit` :
              `Data: ${serverSnapshot ? 'server' : 'bawaan panel'} · ${fmtTime(snapshot.checked_at)} · ${snapshot.items.length.toLocaleString('id-ID')} produk`}
          </p>
        </div>
      </div>

      {notice && <p role="status" className="text-sm text-emerald-700">{notice}</p>}
      {(competitorError || refresh?.last_error) && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {competitorError || `Pengambilan terakhir gagal: ${refresh?.last_error}`}
          {competitorError && ' Selama itu dipakai data bawaan panel.'}
        </div>
      )}

      {!live && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 space-y-1">
          <p className="font-semibold"><ButtonIcon icon={AlertTriangle} />Modal Loka masih dari salinan layar Digiflazz (Telkomsel saja)</p>
          <p>
            {catalogError || (catalog && !catalog.enabled ? 'PPOB belum aktif di server (PPOB_PROVIDER kosong).' : 'Katalog PPOB di server masih kosong.')}{' '}
            Produk lain tampil dengan harga kompetitor saja. Setelah koneksi API Digiflazz production aktif dan katalog tersinkron, modal semua produk muncul otomatis.
          </p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Produk dibandingkan (filter ini)" value={String(summary.compared)} />
        <Stat label={`Termurah di margin ${formatMoney(marginValue)}`} value={`${summary.cheapest} / ${summary.compared}`} tone="good" />
        <Stat label={`Kemahalan di margin ${formatMoney(marginValue)}`} value={`${summary.expensive} / ${summary.compared}`} tone={summary.expensive ? 'bad' : undefined} />
        <Stat label="Rata-rata margin maks" value={signed(summary.avgMax)} />
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Simulasi margin Loka (Rp)</span>
          <input type="number" min={0} step={25} value={margin} onChange={(e) => setMargin(e.target.value)} className={`${inputCls} w-28 tabular-nums`} />
        </label>
        <div className="flex flex-wrap gap-1">
          {GROUPS.map((g) => (
            <button key={g} type="button" onClick={() => { setGroup(g); setBrand('ALL'); setPage(1) }}
              className={`px-3 py-2 text-sm rounded-lg border ${group === g ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {g === 'ALL' ? 'Semua' : PPOB_GROUP_LABEL[g]}
            </button>
          ))}
        </div>
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Provider</span>
          <select value={brand} onChange={(e) => resetPage(setBrand)(e.target.value)} className={`${inputCls} w-40`}>
            <option value="ALL">Semua provider</option>
            {brands.map((b) => <option key={b} value={b}>{brandLabel(b)}</option>)}
          </select>
        </label>
        <input value={search} onChange={(e) => resetPage(setSearch)(e.target.value)} placeholder="Cari produk / SKU" className={`${inputCls} w-48`} />
        <div className="flex flex-col gap-1 text-sm text-slate-600">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={onlyCompared} onChange={(e) => resetPage(setOnlyCompared)(e.target.checked)} className="rounded border-slate-300" />
            Hanya yang ada pembanding
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={onlyLoka} onChange={(e) => resetPage(setOnlyLoka)(e.target.checked)} className="rounded border-slate-300" />
            Hanya produk di katalog Loka
          </label>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Perbandingan harga PPOB">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {['Produk', 'Modal Loka', 'Kompetitor termurah', 'Rata-rata', 'Margin maks', 'Margin @ rata-rata', 'Saran margin', `Harga Loka (+${formatMoney(marginValue)})`, 'Posisi'].map((h, i) => (
                  <th key={h} className={`px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap ${i === 0 || i === 8 ? 'text-left' : 'text-right'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr><td colSpan={9} className="px-4 py-10 text-center text-slate-400">Tidak ada produk.</td></tr>
              ) : pageRows.map((r) => <Row key={`${r.key}-${r.sku ?? ''}`} row={r} margin={marginValue} />)}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-slate-100 space-y-2">
          <Pagination page={page} total={visible.length} limit={PAGE_SIZE} onChange={setPage} />
          <p className="text-xs text-slate-400">
            Saran margin = margin maks dibulatkan ke bawah kelipatan Rp25, supaya harga Loka tetap ≤ kompetitor termurah. Arahkan kursor ke harga kompetitor untuk melihat semua penjual.
            Paket data bertanda ≈ dicocokkan menurut provider + kuota + masa aktif, jadi isi paketnya bisa sedikit berbeda (mis. kuota lokal).
          </p>
        </div>
      </div>

      <div className="card p-4 text-sm text-slate-600 space-y-2">
        <p className="font-semibold text-slate-700">Sumber harga kompetitor (diambil {fmtTime(snapshot.checked_at)})</p>
        <ul className="space-y-1">
          {snapshot.sources.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer" className="text-indigo-700 hover:underline inline-flex items-center gap-1">
                {s.name} <ExternalLink className="w-3 h-3" />
              </a>
              {s.count != null && <span className="text-slate-400"> · {s.count.toLocaleString('id-ID')} produk</span>}
              {s.updated && <span className="text-slate-400"> · update {s.updated}</span>}
              {s.note && <span className="text-slate-400"> · {s.note}</span>}
              {s.error && <span className="text-red-700"> · gagal: {s.error}</span>}
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-400">
          Pulsa, PLN, dan e-wallet dicocokkan menurut nominal. Voucher fisik, roaming, paket lokal/regional, saldo driver, dan produk gangguan tidak diambil.
        </p>
      </div>
    </div>
  )
}

function Row({ row: r, margin }: { row: ComparisonRow; margin: number }) {
  const pos = pricePosition(r, margin)
  const badge = POSITION_BADGE[pos.position]
  const suggestion = suggestedMargin(r)
  const quotesTitle = r.quotes.map((q) => `${q.source}: ${formatMoney(q.price)} — ${q.product}${q.retail ? ` (umum ${formatMoney(q.retail)})` : ''}`).join('\n')
  return (
    <tr className="border-b border-slate-100 last:border-0 text-slate-700">
      <td className="px-3 py-2.5">
        <p className="font-medium">{r.approximate && <span className="text-slate-400" title="Dicocokkan menurut kuota + masa aktif">≈ </span>}{r.name}</p>
        <p className="text-xs text-slate-400">
          {PPOB_GROUP_LABEL[r.group]} · {brandLabel(r.brand)}{r.sku && <> · <span className="font-mono">{r.sku}</span></>}
          {r.currentMargin != null && <> · margin tersimpan {formatMoney(r.currentMargin)}</>}
          {r.modal == null && <> · belum ada modal Loka</>}
        </p>
      </td>
      <td className="px-3 py-2.5 text-right tabular-nums">{formatMoney(r.modal)}</td>
      <td className="px-3 py-2.5 text-right tabular-nums cursor-help" title={quotesTitle}>
        {r.cheapest ? <>{formatMoney(r.cheapest.price)}<p className="text-xs text-slate-400">{r.cheapest.source}{r.quotes.length > 1 && ` +${r.quotes.length - 1}`}</p></> : '—'}
      </td>
      <td className="px-3 py-2.5 text-right tabular-nums">{formatMoney(r.average)}</td>
      <td className={`px-3 py-2.5 text-right tabular-nums font-semibold ${marginCls(r.maxMargin, margin)}`}>{signed(r.maxMargin)}</td>
      <td className={`px-3 py-2.5 text-right tabular-nums ${marginCls(r.avgMargin, margin)}`}>{signed(r.avgMargin)}</td>
      <td className="px-3 py-2.5 text-right tabular-nums">{r.maxMargin == null ? '—' : suggestion == null ? <span className="text-red-700 text-xs">tidak bisa bersaing</span> : formatMoney(suggestion)}</td>
      <td className="px-3 py-2.5 text-right tabular-nums">{r.modal == null ? '—' : formatMoney(r.modal + margin)}</td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        <Badge variant={badge.variant}>{badge.label}</Badge>
        {pos.position === 'middle' && <span className="text-xs text-slate-400 ml-1">≤ {pos.cheaperThan}/{r.quotes.length}</span>}
      </td>
    </tr>
  )
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: 'good' | 'bad' }) {
  return (
    <div className="card p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className={`text-xl font-bold tabular-nums mt-1 ${tone === 'good' ? 'text-emerald-700' : tone === 'bad' ? 'text-red-700' : 'text-slate-800'}`}>{value}</p>
    </div>
  )
}
