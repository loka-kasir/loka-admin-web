import assert from 'node:assert/strict'
import test from 'node:test'
import { competitorFor, defaultRange, isStuck, marginBatches, marginToMatch, parseMargin, productState } from '../src/lib/ppobAdmin.ts'
import { competitorIndex } from '../src/lib/ppob.ts'
import type { CompetitorSnapshot } from '../src/lib/ppobCompetitors.ts'

test('margin dikelompokkan per nilai; yang tidak berubah dibuang', () => {
  assert.deepEqual(marginBatches([
    { sku: 'a', margin: 300, current: 500 },
    { sku: 'b', margin: 500, current: 500 },
    { sku: 'c', margin: 300, current: 0 },
    { sku: 'c', margin: 300, current: 0 },
    { sku: 'd', margin: 0, current: 500 },
  ]), [{ margin: 0, skus: ['d'] }, { margin: 300, skus: ['a', 'c'] }])
})

test('margin hanya bilangan bulat Rp0–maks', () => {
  assert.equal(parseMargin('500', 50_000), 500)
  assert.equal(parseMargin(' 1.000 ', 50_000), 1000)
  assert.equal(parseMargin('0', 50_000), 0)
  assert.equal(parseMargin('', 50_000), null)
  assert.equal(parseMargin('-5', 50_000), null)
  assert.equal(parseMargin('12,5', 50_000), null)
  assert.equal(parseMargin('50001', 50_000), null)
})

test('margin saran menyamai kompetitor termurah', () => {
  assert.equal(marginToMatch(10_300, 10_420, 50_000), 100)
  assert.equal(marginToMatch(10_300, 10_300, 50_000), 0)
  assert.equal(marginToMatch(10_300, 10_299, 50_000), null)
  assert.equal(marginToMatch(10_300, null, 50_000), null)
  assert.equal(marginToMatch(1_000, 900_000, 50_000), 50_000)
})

test('status produk: disembunyikan admin mengalahkan status agregator', () => {
  assert.equal(productState({ is_active: true, hidden: false }), 'active')
  assert.equal(productState({ is_active: false, hidden: false }), 'inactive')
  assert.equal(productState({ is_active: false, hidden: true }), 'hidden')
})

test('pending macet setelah 10 menit', () => {
  const now = Date.parse('2026-12-18T10:00:00Z')
  assert.equal(isStuck({ status: 'pending', created_at: '2026-12-18T09:49:00Z' }, now), true)
  assert.equal(isStuck({ status: 'pending', created_at: '2026-12-18T09:55:00Z' }, now), false)
  assert.equal(isStuck({ status: 'failed', created_at: '2026-12-18T09:00:00Z' }, now), false)
})

test('rentang bawaan 7 hari menurut WIB', () => {
  // 18 Des 20:00 UTC = 19 Des 03:00 WIB.
  assert.deepEqual(defaultRange(new Date('2026-12-18T20:00:00Z')), { from: '2026-12-13', to: '2026-12-19' })
})

test('kompetitor termurah dicocokkan ke produk katalog', () => {
  const snap: CompetitorSnapshot = {
    checked_at: '2026-12-18T00:00:00Z',
    sources: [{ id: 'a', name: 'A', url: '' }, { id: 'b', name: 'B', url: '' }],
    items: [
      { s: 'a', c: 'Pulsa', b: 'TELKOMSEL', n: 'Telkomsel 10.000', p: 10_450 },
      { s: 'b', c: 'Pulsa', b: 'Telkomsel', n: 'Tsel 10rb', p: 10_400 },
    ],
  } as CompetitorSnapshot
  const idx = competitorIndex(snap)
  assert.equal(competitorFor(idx, { category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000' })?.price, 10_400)
  assert.equal(competitorFor(idx, { category: 'Pulsa', brand: 'XL', name: 'XL 10.000' }), null)
})
