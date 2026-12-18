import { AlertTriangle, ExternalLink } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import Badge from '../components/ui/Badge'
import ButtonIcon from '../components/ui/ButtonIcon'
import { getAdminPpobProducts, type AdminPpobCatalog } from '../api/ppob'
import {
  buildComparison, PPOB_GROUP_LABEL, pricePosition, suggestedMargin,
  type ComparisonRow, type ModalItem, type PpobGroup, type PricePosition,
} from '../lib/ppob'
import { COMPETITOR_SOURCES, COMPETITORS_CHECKED_AT, DIGIFLAZZ_SNAPSHOT } from '../lib/ppobCompetitors'
import { apiErrorText } from '../lib/salesReferral'
import { formatMoney } from '../lib/sales'

const POSITION_BADGE: Record<PricePosition, { label: string; variant: 'success' | 'warning' | 'danger' | 'neutral' }> = {
  cheapest: { label: 'Termurah', variant: 'success' },
  middle: { label: 'Tengah', variant: 'warning' },
  expensive: { label: 'Kemahalan', variant: 'danger' },
  unknown: { label: '—', variant: 'neutral' },
}
const GROUPS: (PpobGroup | 'ALL')[] = ['ALL', 'PULSA', 'DATA', 'PLN', 'EMONEY']
const inputCls = 'px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500'

const signed = (n: number | null) => (n == null ? '—' : `${n < 0 ? '−' : ''}${formatMoney(Math.abs(n))}`)
const marginCls = (n: number | null, target: number) =>
  n == null ? 'text-slate-400' : n < 0 ? 'text-red-600' : n < target ? 'text-amber-600' : 'text-emerald-700'

/**
 * Harga PPOB: modal Digiflazz akun Loka dibandingkan harga agen kompetitor,
 * untuk menentukan margin per produk. Hanya-baca; margin belum bisa diubah
 * dari sini.
 */
export default function PpobPricesPage() {
  const [catalog, setCatalog] = useState<AdminPpobCatalog | null>(null)
  const [error, setError] = useState('')
  const [margin, setMargin] = useState('500')
  const [group, setGroup] = useState<PpobGroup | 'ALL'>('ALL')
  const [search, setSearch] = useState('')
  const [onlyCompared, setOnlyCompared] = useState(true)

  useEffect(() => {
    let active = true
    getAdminPpobProducts()
      .then((res) => { if (active) setCatalog(res.data) })
      .catch((err) => { if (active) setError(apiErrorText(err, 'Katalog PPOB belum bisa dimuat.')) })
    return () => { active = false }
  }, [])

  // Katalog API kosong (PPOB belum aktif / koneksi Digiflazz masih development)
  // → pakai salinan modal dari layar Digiflazz.
  const live = !!catalog?.enabled && catalog.products.length > 0
  const items: ModalItem[] = useMemo(() => live
    ? catalog!.products.map((p) => ({ sku: p.sku, category: p.category, brand: p.brand, name: p.name, modal: p.provider_price, margin: p.loka_margin }))
    : DIGIFLAZZ_SNAPSHOT.map((p) => ({ ...p, modal: p.price })), [catalog, live])

  const rows = useMemo(() => buildComparison(items), [items])
  const marginValue = Math.max(0, Math.round(Number(margin) || 0))
  const q = search.trim().toLowerCase()
  const visible = rows.filter((r) =>
    (group === 'ALL' || r.group === group) &&
    (!onlyCompared || r.quotes.length > 0) &&
    (!q || r.name.toLowerCase().includes(q) || r.brand.toLowerCase().includes(q) || (r.sku ?? '').toLowerCase().includes(q)))

  const compared = rows.filter((r) => r.modal != null && r.quotes.length > 0)
  const summary = {
    compared: compared.length,
    cheapest: compared.filter((r) => pricePosition(r, marginValue).position === 'cheapest').length,
    expensive: compared.filter((r) => pricePosition(r, marginValue).position === 'expensive').length,
    avgMax: compared.length ? Math.round(compared.reduce((s, r) => s + (r.maxMargin ?? 0), 0) / compared.length) : null,
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Harga PPOB vs Kompetitor</h2>
        <p className="text-sm text-slate-500 mt-0.5">
          Modal Digiflazz Loka dibandingkan harga <strong>agen</strong> kompetitor (harga yang dibayar toko, bukan harga jual ke pembeli).
          Margin maks = harga kompetitor termurah − modal.
        </p>
      </div>

      {!live && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 space-y-1">
          <p className="font-semibold"><ButtonIcon icon={AlertTriangle} />Modal masih dari salinan layar Digiflazz (Telkomsel saja)</p>
          <p>
            {error || (catalog && !catalog.enabled ? 'PPOB belum aktif di server (PPOB_PROVIDER kosong).' : 'Katalog PPOB di server masih kosong.')}{' '}
            Setelah koneksi API Digiflazz diubah ke production dan katalog tersinkron, semua produk dan modal terbaru tampil otomatis di sini.
          </p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Produk dibandingkan" value={String(summary.compared)} />
        <Stat label={`Termurah di margin ${formatMoney(marginValue)}`} value={`${summary.cheapest} / ${summary.compared}`} tone="good" />
        <Stat label={`Kemahalan di margin ${formatMoney(marginValue)}`} value={`${summary.expensive} / ${summary.compared}`} tone={summary.expensive ? 'bad' : undefined} />
        <Stat label="Rata-rata margin maks" value={signed(summary.avgMax)} />
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="block text-xs font-medium text-slate-500 mb-1">Simulasi margin Loka (Rp)</span>
          <input type="number" min={0} step={25} value={margin} onChange={(e) => setMargin(e.target.value)} className={`${inputCls} w-32 tabular-nums`} />
        </label>
        <div className="flex flex-wrap gap-1">
          {GROUPS.map((g) => (
            <button key={g} type="button" onClick={() => setGroup(g)}
              className={`px-3 py-2 text-sm rounded-lg border ${group === g ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {g === 'ALL' ? 'Semua' : PPOB_GROUP_LABEL[g]}
            </button>
          ))}
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari produk / SKU" className={`${inputCls} w-48`} />
        <label className="flex items-center gap-2 text-sm text-slate-600 pb-2">
          <input type="checkbox" checked={onlyCompared} onChange={(e) => setOnlyCompared(e.target.checked)} className="rounded border-slate-300" />
          Hanya yang ada pembanding
        </label>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {['Produk', 'Modal Loka', 'Kompetitor termurah', 'Rata-rata kompetitor', 'Margin maks', 'Margin @ rata-rata', 'Saran margin', `Harga Loka (+${formatMoney(marginValue)})`, 'Posisi'].map((h, i) => (
                  <th key={h} className={`px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap ${i === 0 || i === 8 ? 'text-left' : 'text-right'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {!catalog && !error ? (
                <tr><td colSpan={9} className="px-4 py-10 text-center text-slate-400">Memuat…</td></tr>
              ) : visible.length === 0 ? (
                <tr><td colSpan={9} className="px-4 py-10 text-center text-slate-400">Tidak ada produk.</td></tr>
              ) : visible.map((r) => <Row key={`${r.key}-${r.sku ?? ''}`} row={r} margin={marginValue} />)}
            </tbody>
          </table>
        </div>
        <p className="px-4 py-2 text-xs text-slate-400 border-t border-slate-100">
          Saran margin = margin maks dibulatkan ke bawah kelipatan Rp25, supaya harga Loka tetap ≤ kompetitor termurah. Arahkan kursor ke harga kompetitor untuk melihat semua sumber.
          Merah = modal Loka sudah di atas harga agen kompetitor termurah.
        </p>
      </div>

      <div className="card p-4 text-sm text-slate-600 space-y-2">
        <p className="font-semibold text-slate-700">Sumber harga kompetitor (dicek {COMPETITORS_CHECKED_AT})</p>
        <ul className="space-y-1">
          {COMPETITOR_SOURCES.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline inline-flex items-center gap-1">
                {s.name} <ExternalLink className="w-3 h-3" />
              </a>
              {s.updated && <span className="text-slate-400"> · update {s.updated}</span>}
              {s.note && <span className="text-slate-400"> · {s.note}</span>}
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-400">Data dicatat manual di <code>src/lib/ppobCompetitors.ts</code>; harga agen berubah harian, perbarui berkala.</p>
      </div>
    </div>
  )
}

function Row({ row: r, margin }: { row: ComparisonRow; margin: number }) {
  const pos = pricePosition(r, margin)
  const badge = POSITION_BADGE[pos.position]
  const suggestion = suggestedMargin(r)
  const quotesTitle = r.quotes.map((q) => `${q.name}: ${formatMoney(q.price)}`).join('\n')
  return (
    <tr className="border-b border-slate-100 last:border-0 text-slate-700">
      <td className="px-3 py-2.5">
        <p className="font-medium">{r.name}</p>
        <p className="text-xs text-slate-400">
          {PPOB_GROUP_LABEL[r.group]}{r.sku && <> · <span className="font-mono">{r.sku}</span></>}
          {r.currentMargin != null && <> · margin tersimpan {formatMoney(r.currentMargin)}</>}
          {r.modal == null && <> · belum ada di katalog Loka</>}
        </p>
      </td>
      <td className="px-3 py-2.5 text-right tabular-nums">{formatMoney(r.modal)}</td>
      <td className="px-3 py-2.5 text-right tabular-nums" title={quotesTitle}>
        {r.cheapest ? <>{formatMoney(r.cheapest.price)}<p className="text-xs text-slate-400">{r.cheapest.name}{r.quotes.length > 1 && ` +${r.quotes.length - 1}`}</p></> : '—'}
      </td>
      <td className="px-3 py-2.5 text-right tabular-nums">{formatMoney(r.average)}</td>
      <td className={`px-3 py-2.5 text-right tabular-nums font-semibold ${marginCls(r.maxMargin, margin)}`}>{signed(r.maxMargin)}</td>
      <td className={`px-3 py-2.5 text-right tabular-nums ${marginCls(r.avgMargin, margin)}`}>{signed(r.avgMargin)}</td>
      <td className="px-3 py-2.5 text-right tabular-nums">{r.maxMargin == null ? '—' : suggestion == null ? <span className="text-red-600 text-xs">tidak bisa bersaing</span> : formatMoney(suggestion)}</td>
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
      <p className={`text-xl font-bold tabular-nums mt-1 ${tone === 'good' ? 'text-emerald-700' : tone === 'bad' ? 'text-red-600' : 'text-slate-800'}`}>{value}</p>
    </div>
  )
}
