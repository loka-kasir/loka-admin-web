import assert from 'node:assert/strict'
import test from 'node:test'
import {
  buildComparison, comparisonSummary, dataSpec, ppobBrand, ppobGroup, ppobNominal, pricePosition, productKey, suggestedMargin,
} from '../src/lib/ppob.ts'
import type { CompetitorSnapshot } from '../src/lib/ppobCompetitors.ts'

test('nominal dibaca dari nama produk', () => {
  assert.equal(ppobNominal('Telkomsel 10.000'), 10000)
  assert.equal(ppobNominal('OVO Cash 20,000'), 20000)
  assert.equal(ppobNominal('BY.U 5rb'), 5000)
  assert.equal(ppobNominal('Token PLN 100.000'), 100000)
  assert.equal(ppobNominal('Telkomsel Data 5 GB 30 Hari'), null)
  assert.equal(ppobNominal('Indosat Freedom 1GB'), null)
})

test('brand dan kategori dinormalkan', () => {
  assert.equal(ppobBrand('GO PAY'), 'GOPAY')
  assert.equal(ppobBrand('by.U'), 'BYU')
  assert.equal(ppobBrand('Three'), 'TRI')
  assert.equal(ppobBrand('SHOPEE PAY'), 'SHOPEEPAY')
  assert.equal(ppobGroup('E-Money'), 'EMONEY')
  assert.equal(ppobGroup('Token Listrik'), 'PLN')
  assert.equal(ppobGroup('Paket Data'), 'DATA')
})

test('paket data dicocokkan per kuota dan masa aktif', () => {
  assert.deepEqual(dataSpec('TSEL DATA [ 5GB All Signal 24jam 3HARI ]'), { quotaGb: 5, days: 3, unlimited: false })
  assert.deepEqual(dataSpec('AXIS DATA PURE 9GB, 30HR'), { quotaGb: 9, days: 30, unlimited: false })
  assert.deepEqual(dataSpec('XL 7,5GB 15Hari'), { quotaGb: 7.5, days: 15, unlimited: false })
  assert.deepEqual(dataSpec('Axis Data 500MB 1 Day'), { quotaGb: 0.5, days: 1, unlimited: false })
  assert.equal(productKey('DATA', 'Telkomsel', 'Telkomsel Data 5GB 30 Hari'), 'DATA|TELKOMSEL|5GB|30D')
  assert.equal(productKey('DATA', 'TELKOMSEL', 'TELKOMSE DATA COMBO SAKTI 5GB 30 HARI'), 'DATA|TELKOMSEL|5GB|30D')
  assert.equal(productKey('DATA', 'BYU', 'Data By.U Unlimited 6 Jam'), null)
})

const snapshot: CompetitorSnapshot = {
  checked_at: '2026-12-18T18:00:00+07:00',
  sources: [{ id: 'a', name: 'A', url: '' }, { id: 'b', name: 'B', url: '' }],
  items: [
    { s: 'a', c: 'Pulsa', b: 'TELKOMSEL', n: 'Telkomsel 10.000', p: 10177 },
    { s: 'a', c: 'Pulsa', b: 'TELKOMSEL', n: 'Pulsa TSEL 10.000 (promo)', p: 10400 },
    { s: 'b', c: 'Pulsa', b: 'TELKOMSEL', n: 'Telkomsel 10.000', p: 10275 },
    { s: 'a', c: 'PLN', b: 'PLN', n: 'Token PLN 20.000', p: 20050 },
    { s: 'a', c: 'Data', b: 'TELKOMSEL', n: 'Combo Sakti 5GB 30 Hari', p: 45525 },
    { s: 'b', c: 'Data', b: 'TELKOMSEL', n: 'Internet 5 GB 30hr', p: 44000 },
    { s: 'a', c: 'Data', b: 'BYU', n: 'Unlimited 6 Jam', p: 4025 },
  ],
}

test('margin maks = kompetitor termurah − modal', () => {
  const rows = buildComparison([{ sku: 's10', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', modal: 10129 }], snapshot)
  const tsel = rows.find((r) => r.sku === 's10')!
  // Satu sumber diwakili produk termurahnya.
  assert.equal(tsel.quotes.length, 2)
  assert.equal(tsel.cheapest?.price, 10177)
  assert.equal(tsel.maxMargin, 48)
  assert.equal(tsel.average, 10226)
  assert.equal(tsel.avgMargin, 97)
  assert.equal(suggestedMargin(tsel), 25)
  assert.equal(suggestedMargin(tsel, 50), null)
  assert.deepEqual(pricePosition(tsel, 500), { position: 'expensive', cheaperThan: 0 })
  assert.deepEqual(pricePosition(tsel, 100), { position: 'middle', cheaperThan: 1 })
  assert.deepEqual(pricePosition(tsel, 48), { position: 'cheapest', cheaperThan: 2 })
  assert.deepEqual(comparisonSummary(rows, 500), { compared: 1, cheapest: 0, expensive: 1, avgMax: 48 })

  // Produk yang hanya dijual kompetitor tetap tampil tanpa modal.
  const pln = rows.find((r) => r.key === 'PLN|PLN|20000')!
  assert.equal(pln.modal, null)
  assert.equal(pln.name, 'PLN 20.000')
  const data = rows.find((r) => r.key === 'DATA|TELKOMSEL|5GB|30D')!
  assert.equal(data.quotes.length, 2)
  assert.equal(data.cheapest?.price, 44000)
  assert.equal(data.approximate, true)
  // Paket tanpa kuota/masa aktif yang terbaca tetap tampil sendiri.
  assert.ok(rows.some((r) => r.name === 'Unlimited 6 Jam' && r.quotes.length === 1 && !r.approximate))
})

test('SKU ganda untuk nominal sama tidak menggandakan pembanding', () => {
  const rows = buildComparison([
    { sku: 'x2', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', modal: 10200 },
    { sku: 'x1', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', modal: 10100 },
  ], snapshot)
  const withQuotes = rows.filter((r) => r.group === 'PULSA' && r.quotes.length > 0)
  assert.equal(withQuotes.length, 1)
  assert.equal(withQuotes[0].sku, 'x1')
})
