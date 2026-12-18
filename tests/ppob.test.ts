import assert from 'node:assert/strict'
import test from 'node:test'
import { buildComparison, ppobBrand, ppobGroup, ppobNominal, pricePosition, suggestedMargin } from '../src/lib/ppob.ts'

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
  assert.equal(ppobGroup('E-Money'), 'EMONEY')
  assert.equal(ppobGroup('Token Listrik'), 'PLN')
  assert.equal(ppobGroup('Paket Data'), 'DATA')
})

const idx = new Map([
  ['PULSA|TELKOMSEL|10000', [{ sourceId: 'a', name: 'A', price: 10177 }, { sourceId: 'b', name: 'B', price: 10275 }]],
  ['PLN|PLN|20000', [{ sourceId: 'a', name: 'A', price: 20050 }]],
])

test('margin maks = kompetitor termurah − modal', () => {
  const rows = buildComparison([{ sku: 's10', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', modal: 10129 }], idx)
  const tsel = rows.find((r) => r.sku === 's10')!
  assert.equal(tsel.cheapest?.price, 10177)
  assert.equal(tsel.maxMargin, 48)
  assert.equal(tsel.average, 10226)
  assert.equal(tsel.avgMargin, 97)
  assert.equal(suggestedMargin(tsel), 25)
  assert.equal(suggestedMargin(tsel, 50), null)
  assert.deepEqual(pricePosition(tsel, 500), { position: 'expensive', cheaperThan: 0 })
  assert.deepEqual(pricePosition(tsel, 100), { position: 'middle', cheaperThan: 1 })
  assert.deepEqual(pricePosition(tsel, 48), { position: 'cheapest', cheaperThan: 2 })
  // Produk yang hanya dijual kompetitor tetap tampil tanpa modal.
  const pln = rows.find((r) => r.key === 'PLN|PLN|20000')!
  assert.equal(pln.modal, null)
  assert.equal(pln.maxMargin, null)
})

test('SKU ganda untuk nominal sama tidak menggandakan pembanding', () => {
  const rows = buildComparison([
    { sku: 'x1', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', modal: 10100 },
    { sku: 'x2', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', modal: 10200 },
  ], idx)
  assert.equal(rows.filter((r) => r.quotes.length > 0 && r.group === 'PULSA').length, 1)
})
