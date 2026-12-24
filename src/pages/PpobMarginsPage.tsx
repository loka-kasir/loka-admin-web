import { AlertTriangle, Eye, EyeOff, RotateCcw, Save, Sparkles } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Badge from '../components/ui/Badge'
import ButtonIcon from '../components/ui/ButtonIcon'
import Pagination from '../components/ui/Pagination'
import { FilterBar, SearchField, filterControl } from '../components/ui/FilterBar'
import { getAdminPpobProducts, getPpobCompetitors, updateAdminPpobProducts, type AdminPpobCatalog, type AdminPpobProduct } from '../api/ppob'
import { brandLabel, competitorIndex, PPOB_GROUP_LABEL, ppobBrand, ppobGroup, type PpobGroup } from '../lib/ppob'
import { competitorFor, marginBatches, marginToMatch, parseMargin, PRODUCT_STATE, productState, type ProductState } from '../lib/ppobAdmin'
import { BUNDLED_COMPETITORS, type CompetitorSnapshot } from '../lib/ppobCompetitors'
import { apiErrorText } from '../lib/salesReferral'
import { formatMoney } from '../lib/sales'

const PAGE_SIZE = 50
const GROUPS: (PpobGroup | 'ALL')[] = ['ALL', 'PULSA', 'DATA', 'PLN', 'EMONEY', 'LAIN']
const inputCls = 'px-2 py-1.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500'
const signed = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${formatMoney(Math.abs(n))}`

/**
 * Margin PPOB: margin Loka per produk (harga ke toko = modal Digiflazz +
 * margin) dan produk yang disembunyikan dari kasir. Margin diubah di tabel
 * lalu disimpan sekaligus; sembunyikan/tampilkan langsung tersimpan.
 */
export default function PpobMarginsPage() {
  const [catalog, setCatalog] = useState<AdminPpobCatalog | null>(null)
  const [snapshot, setSnapshot] = useState<CompetitorSnapshot>(BUNDLED_COMPETITORS)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  // Margin yang diubah tapi belum disimpan, per SKU (teks apa adanya).
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [bulkMargin, setBulkMargin] = useState('')
  const [group, setGroup] = useState<PpobGroup | 'ALL'>('ALL')
  const [brand, setBrand] = useState('ALL')
  const [state, setState] = useState<ProductState | 'ALL'>('ALL')
  const [mode, setMode] = useState<'ALL' | 'auto' | 'manual'>('ALL')
  const [onlyPricier, setOnlyPricier] = useState(false)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const load = useCallback(async () => {
    try {
      const res = await getAdminPpobProducts()
      setCatalog(res.data)
      setError('')
    } catch (err) {
      setError(apiErrorText(err, 'Katalog PPOB belum bisa dimuat.'))
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminPpobProducts()
      .then((res) => { if (active) setCatalog(res.data) })
      .catch((err) => { if (active) setError(apiErrorText(err, 'Katalog PPOB belum bisa dimuat.')) })
    getPpobCompetitors()
      .then((res) => { if (active && res.data.snapshot) setSnapshot(res.data.snapshot) })
      .catch(() => { /* data bawaan panel tetap dipakai */ })
    return () => { active = false }
  }, [])

  const maxMargin = catalog?.max_margin ?? 50_000
  const products = useMemo(() => catalog?.products ?? [], [catalog])
  const index = useMemo(() => competitorIndex(snapshot), [snapshot])
  const cheapest = useMemo(() => new Map(products.map((p) => [p.sku, competitorFor(index, p)])), [products, index])

  /** Margin yang berlaku di layar: draf bila sah, selain itu yang tersimpan. */
  const marginOf = useCallback((p: AdminPpobProduct) => {
    const raw = draft[p.sku]
    return raw == null ? p.loka_margin : parseMargin(raw, maxMargin) ?? p.loka_margin
  }, [draft, maxMargin])

  const brands = useMemo(() => {
    const set = new Set(products.filter((p) => group === 'ALL' || ppobGroup(p.category) === group).map((p) => ppobBrand(p.brand)))
    return [...set].sort((a, b) => brandLabel(a).localeCompare(brandLabel(b)))
  }, [products, group])

  const q = search.toLowerCase()
  const visible = useMemo(() => products.filter((p) => {
    if (group !== 'ALL' && ppobGroup(p.category) !== group) return false
    if (brand !== 'ALL' && ppobBrand(p.brand) !== brand) return false
    if (state !== 'ALL' && productState(p) !== state) return false
    if (mode !== 'ALL' && p.margin_auto !== (mode === 'auto')) return false
    if (q && !p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false
    if (onlyPricier) {
      const c = cheapest.get(p.sku)
      if (!c || p.provider_price + marginOf(p) <= c.price) return false
    }
    return true
  }), [products, group, brand, state, mode, q, onlyPricier, cheapest, marginOf])
  const pageRows = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const invalid = Object.entries(draft).filter(([, raw]) => parseMargin(raw, maxMargin) == null).map(([sku]) => sku)
  const pending = marginBatches(products.filter((p) => draft[p.sku] != null && parseMargin(draft[p.sku], maxMargin) != null)
    .map((p) => ({ sku: p.sku, margin: parseMargin(draft[p.sku], maxMargin)!, current: p.loka_margin })))
  const pendingCount = pending.reduce((n, b) => n + b.skus.length, 0)
  const selectedVisible = visible.filter((p) => selected.has(p.sku))
  const allVisibleSelected = visible.length > 0 && selectedVisible.length === visible.length

  const resetPage = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1) }

  /** Pasang draf margin; SKU yang nilainya null dilewati. */
  const setDraftFor = (skus: string[], value: (p: AdminPpobProduct) => number | null) => {
    const bySku = new Map(products.map((p) => [p.sku, p]))
    setDraft((d) => {
      const next = { ...d }
      for (const sku of skus) {
        const p = bySku.get(sku)
        const v = p ? value(p) : null
        if (v != null) next[sku] = String(v)
      }
      return next
    })
  }

  const applyBulk = () => {
    const m = parseMargin(bulkMargin, maxMargin)
    if (m == null) { setError(`Margin harus Rp0–${formatMoney(maxMargin)}.`); return }
    setError('')
    setDraftFor([...selected], () => m)
    setNotice(`Margin ${formatMoney(m)} dipasang ke ${selected.size} produk. Klik Simpan untuk menerapkan.`)
  }

  const applySuggestion = () => {
    const skus = [...selected]
    const skipped = skus.filter((sku) => {
      const p = products.find((x) => x.sku === sku)
      return !p || marginToMatch(p.provider_price, cheapest.get(sku)?.price, maxMargin) == null
    }).length
    setDraftFor(skus, (p) => marginToMatch(p.provider_price, cheapest.get(p.sku)?.price, maxMargin))
    setError('')
    setNotice(`Margin saran dipasang ke ${skus.length - skipped} produk` +
      (skipped ? `; ${skipped} dilewati karena tidak ada pembanding atau modal sudah di atas kompetitor termurah.` : '.') +
      ' Klik Simpan untuk menerapkan.')
  }

  const save = async () => {
    if (invalid.length) { setError(`Ada ${invalid.length} margin tidak sah (harus Rp0–${formatMoney(maxMargin)}).`); return }
    setBusy(true); setError(''); setNotice('')
    let done = 0
    try {
      for (const b of pending) {
        // Batasi ukuran satu permintaan (backend menerima maks 5.000 SKU).
        for (let i = 0; i < b.skus.length; i += 1000) {
          await updateAdminPpobProducts({ skus: b.skus.slice(i, i + 1000), margin: b.margin })
          done += Math.min(1000, b.skus.length - i)
        }
      }
      setDraft({})
      setNotice(`Margin ${done} produk tersimpan dan dikunci manual (tidak diubah aturan otomatis). Harga baru langsung berlaku di kasir.`)
    } catch (err) {
      setError(`${done ? `${done} produk sudah tersimpan, sisanya gagal: ` : ''}${apiErrorText(err, 'Margin gagal disimpan.')}`)
    } finally {
      setBusy(false)
      await load()
    }
  }

  const resetAuto = async (skus: string[]) => {
    if (!skus.length) return
    setBusy(true); setError(''); setNotice('')
    try {
      const res = await updateAdminPpobProducts({ skus, auto: true })
      setNotice(`${res.data.updated} produk kembali memakai margin otomatis.`)
      setSelected(new Set())
      setDraft((d) => Object.fromEntries(Object.entries(d).filter(([sku]) => !skus.includes(sku))))
    } catch (err) {
      setError(apiErrorText(err, 'Gagal mengembalikan ke otomatis.'))
    } finally {
      setBusy(false)
      await load()
    }
  }

  const setHidden = async (skus: string[], hidden: boolean) => {
    if (!skus.length) return
    setBusy(true); setError(''); setNotice('')
    try {
      const res = await updateAdminPpobProducts({ skus, hidden })
      setNotice(`${res.data.updated} produk ${hidden ? 'disembunyikan dari' : 'ditampilkan lagi di'} kasir.`)
      setSelected(new Set())
    } catch (err) {
      setError(apiErrorText(err, 'Gagal mengubah produk.'))
    } finally {
      setBusy(false)
      await load()
    }
  }

  const toggleAll = () => setSelected((s) => {
    const next = new Set(s)
    for (const p of visible) {
      if (allVisibleSelected) next.delete(p.sku)
      else next.add(p.sku)
    }
    return next
  })

  const stats = useMemo(() => {
    const shown = products.filter((p) => productState(p) === 'active')
    const compared = shown.filter((p) => cheapest.get(p.sku))
    return {
      shown: shown.length,
      hidden: products.filter((p) => p.hidden).length,
      inactive: products.filter((p) => !p.hidden && !p.is_active).length,
      pricier: compared.filter((p) => p.provider_price + p.loka_margin > cheapest.get(p.sku)!.price).length,
      compared: compared.length,
    }
  }, [products, cheapest])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-800">Margin PPOB</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Harga ke toko = modal Digiflazz + margin Loka. Mengubah margin langsung mengubah harga di kasir; kasir yang masih memegang harga lama diminta memuat ulang daftar produk.
        </p>
        {catalog?.auto_margin && (
          <p className="text-sm text-slate-600 mt-2">
            <ButtonIcon icon={Sparkles} />
            {catalog.auto_margin.enabled ? <>
              <strong>Margin otomatis aktif:</strong> mengikuti harga agen kompetitor termurah (kelipatan {formatMoney(catalog.auto_margin.step)}),
              minimal {formatMoney(catalog.auto_margin.min)}, maksimal {formatMoney(catalog.auto_margin.max)}; tanpa pembanding {formatMoney(catalog.default_margin ?? 500)}.
              Dihitung ulang tiap sinkron katalog (30 menit) dan tiap harga kompetitor diperbarui (harian). Margin yang diubah di sini dikunci manual.
            </> : <>Margin otomatis mati (PPOB_AUTO_MARGIN=false); produk baru memakai margin {formatMoney(catalog.default_margin ?? 500)}.</>}
          </p>
        )}
      </div>

      {catalog && !catalog.enabled && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
          <ButtonIcon icon={AlertTriangle} />PPOB belum aktif di server (PPOB_PROVIDER kosong). Margin tetap bisa diatur untuk produk yang sudah ada di katalog.
        </div>
      )}
      {catalog && products.length === 0 && (
        <div className="card p-6 text-sm text-slate-500">
          Katalog PPOB masih kosong. Katalog terisi otomatis dari Digiflazz (tiap 30 menit) setelah koneksi API aktif.
        </div>
      )}

      {notice && <p role="status" className="text-sm text-emerald-700">{notice}</p>}
      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      {products.length > 0 && (
        <>
          <div className="grid gap-3 sm:grid-cols-4">
            <Stat label="Tampil di kasir" value={stats.shown.toLocaleString('id-ID')} />
            <Stat label="Disembunyikan admin" value={stats.hidden.toLocaleString('id-ID')} />
            <Stat label="Gangguan dari Digiflazz" value={stats.inactive.toLocaleString('id-ID')} />
            <Stat label="Lebih mahal dari kompetitor termurah" value={`${stats.pricier} / ${stats.compared}`} tone={stats.pricier ? 'bad' : undefined} />
          </div>

          <FilterBar
            search={<SearchField value={search} onSearch={resetPage(setSearch)} placeholder="Cari produk / SKU" label="Cari produk PPOB" />}
            controls={<>
              <select aria-label="Provider" value={brand} onChange={(e) => resetPage(setBrand)(e.target.value)} className={filterControl}>
                <option value="ALL">Semua provider</option>
                {brands.map((b) => <option key={b} value={b}>{brandLabel(b)}</option>)}
              </select>
              <select aria-label="Mode margin" value={mode} onChange={(e) => resetPage(setMode)(e.target.value as 'ALL' | 'auto' | 'manual')} className={filterControl}>
                <option value="ALL">Semua mode</option>
                <option value="auto">Otomatis</option>
                <option value="manual">Manual</option>
              </select>
              <select aria-label="Status" value={state} onChange={(e) => resetPage(setState)(e.target.value as ProductState | 'ALL')} className={filterControl}>
                <option value="ALL">Semua status</option>
                {(Object.keys(PRODUCT_STATE) as ProductState[]).map((s) => <option key={s} value={s}>{PRODUCT_STATE[s].label}</option>)}
              </select>
            </>}
            summary={`${visible.length.toLocaleString('id-ID')} produk`}
          >
            <div className="flex flex-wrap gap-1">
              {GROUPS.map((g) => (
                <button key={g} type="button" onClick={() => { setGroup(g); setBrand('ALL'); setPage(1) }}
                  className={`px-3 h-10 text-sm rounded-lg border ${group === g ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  {g === 'ALL' ? 'Semua' : PPOB_GROUP_LABEL[g]}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" checked={onlyPricier} onChange={(e) => resetPage(setOnlyPricier)(e.target.checked)} className="rounded border-slate-300" />
              Hanya yang lebih mahal dari kompetitor
            </label>
          </FilterBar>

          {selected.size > 0 && (
            <div className="card p-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium text-slate-700">{selected.size} produk dipilih</span>
              <input value={bulkMargin} onChange={(e) => setBulkMargin(e.target.value)} inputMode="numeric" placeholder="Margin (Rp)"
                aria-label="Margin untuk produk terpilih" className={`${inputCls} w-28 tabular-nums`} />
              <button type="button" onClick={applyBulk} className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50">Pasang margin</button>
              <button type="button" onClick={applySuggestion} className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50"
                title="Margin terbesar yang membuat harga Loka ≤ kompetitor termurah (kelipatan Rp25)">Pakai margin saran</button>
              <button type="button" disabled={busy} onClick={() => resetAuto([...selected])} className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-60">
                <ButtonIcon icon={Sparkles} />Kembalikan ke otomatis
              </button>
              <button type="button" disabled={busy} onClick={() => setHidden([...selected], true)} className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-60">
                <ButtonIcon icon={EyeOff} />Sembunyikan
              </button>
              <button type="button" disabled={busy} onClick={() => setHidden([...selected], false)} className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-60">
                <ButtonIcon icon={Eye} />Tampilkan
              </button>
              <button type="button" onClick={() => setSelected(new Set())} className="ml-auto text-slate-500 hover:text-slate-700">Batal pilih</button>
            </div>
          )}

          {(pendingCount > 0 || invalid.length > 0) && (
            <div className="sticky top-2 z-10 card p-3 flex flex-wrap items-center gap-2 text-sm border-indigo-200 bg-indigo-50">
              <span className="text-indigo-900">
                {pendingCount} perubahan margin belum disimpan{invalid.length > 0 && <span className="text-red-700"> · {invalid.length} tidak sah</span>}
              </span>
              <button type="button" onClick={() => setDraft({})} disabled={busy} className="ml-auto px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50">
                <ButtonIcon icon={RotateCcw} />Batalkan
              </button>
              <button type="button" onClick={save} disabled={busy || pendingCount === 0}
                className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold">
                <ButtonIcon icon={Save} />{busy ? 'Menyimpan…' : 'Simpan'}
              </button>
            </div>
          )}

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-3 w-8">
                      <input type="checkbox" aria-label="Pilih semua produk hasil filter" checked={allVisibleSelected} onChange={toggleAll} className="rounded border-slate-300" />
                    </th>
                    {['Produk', 'Modal', 'Margin', 'Harga ke toko', 'Kompetitor termurah', 'Selisih', 'Status'].map((h, i) => (
                      <th key={h} className={`px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap ${i === 0 || i === 6 ? 'text-left' : 'text-right'}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pageRows.length === 0 ? (
                    <tr><td colSpan={8} className="px-4 py-10 text-center text-slate-400">Tidak ada produk.</td></tr>
                  ) : pageRows.map((p) => {
                    const raw = draft[p.sku]
                    const bad = raw != null && parseMargin(raw, maxMargin) == null
                    const changed = raw != null && !bad && parseMargin(raw, maxMargin) !== p.loka_margin
                    const margin = marginOf(p)
                    const price = p.provider_price + margin
                    const c = cheapest.get(p.sku)
                    const diff = c ? price - c.price : null
                    const st = PRODUCT_STATE[productState(p)]
                    return (
                      <tr key={p.sku} className={`border-b border-slate-100 last:border-0 text-slate-700 ${selected.has(p.sku) ? 'bg-indigo-50/40' : ''}`}>
                        <td className="px-3 py-2.5">
                          <input type="checkbox" aria-label={`Pilih ${p.name}`} checked={selected.has(p.sku)} className="rounded border-slate-300"
                            onChange={() => setSelected((s) => { const n = new Set(s); if (n.has(p.sku)) n.delete(p.sku); else n.add(p.sku); return n })} />
                        </td>
                        <td className="px-3 py-2.5">
                          <p className="font-medium">{p.name}</p>
                          <p className="text-xs text-slate-400">{PPOB_GROUP_LABEL[ppobGroup(p.category)]} · {brandLabel(ppobBrand(p.brand))} · <span className="font-mono">{p.sku}</span></p>
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums">{formatMoney(p.provider_price)}</td>
                        <td className="px-3 py-2.5 text-right">
                          <input value={raw ?? String(p.loka_margin)} inputMode="numeric" aria-label={`Margin ${p.name}`} aria-invalid={bad}
                            onChange={(e) => setDraft((d) => ({ ...d, [p.sku]: e.target.value }))}
                            className={`${inputCls} w-24 text-right tabular-nums ${bad ? 'border-red-400 ring-1 ring-red-300' : changed ? 'border-indigo-400 bg-indigo-50' : ''}`} />
                          {changed ? <p className="text-xs text-slate-400 mt-0.5">semula {formatMoney(p.loka_margin)} · jadi manual</p>
                            : p.margin_auto ? <p className="text-xs text-emerald-700 mt-0.5">otomatis</p>
                              : <p className="text-xs text-amber-700 mt-0.5">manual · <button type="button" disabled={busy} onClick={() => resetAuto([p.sku])} className="underline disabled:opacity-60">otomatis</button></p>}
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums font-medium">{formatMoney(price)}</td>
                        <td className="px-3 py-2.5 text-right tabular-nums" title={c ? `${c.source}: ${c.product}` : 'Tidak ada pembanding'}>
                          {c ? <>{formatMoney(c.price)}<p className="text-xs text-slate-400">{c.source}</p></> : '—'}
                        </td>
                        <td className={`px-3 py-2.5 text-right tabular-nums ${diff == null ? 'text-slate-400' : diff > 0 ? 'text-red-700 font-semibold' : 'text-emerald-700'}`}>
                          {diff == null ? '—' : signed(diff)}
                        </td>
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <span title={st.hint}><Badge variant={st.variant}>{st.label}</Badge></span>
                          <button type="button" disabled={busy} onClick={() => setHidden([p.sku], !p.hidden)}
                            className="ml-2 text-xs text-indigo-700 hover:underline disabled:opacity-60">
                            {p.hidden ? 'Tampilkan' : 'Sembunyikan'}
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-slate-100 space-y-2">
              <Pagination page={page} total={visible.length} limit={PAGE_SIZE} onChange={setPage} />
              <p className="text-xs text-slate-400">
                Selisih = harga ke toko − harga agen kompetitor termurah (merah = Loka lebih mahal). Pembanding dari halaman Harga PPOB, data {new Date(snapshot.checked_at).toLocaleDateString('id-ID')}.
                Status Gangguan diatur Digiflazz dan pulih otomatis; Disembunyikan hanya bisa dibuka dari sini.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: 'bad' }) {
  return (
    <div className="card p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className={`text-xl font-bold tabular-nums mt-1 ${tone === 'bad' ? 'text-red-700' : 'text-slate-800'}`}>{value}</p>
    </div>
  )
}
