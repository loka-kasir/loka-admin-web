import assert from 'node:assert/strict'
import test from 'node:test'
import { paymentOrderPlanLabel, paymentOrderStatus, paymentOrderTypeLabel } from '../src/lib/paymentOrders.ts'

test('jenis tagihan add-on punya label sendiri', () => {
  assert.equal(paymentOrderTypeLabel('outlet_addon'), 'Tambah outlet')
  assert.equal(paymentOrderTypeLabel('user_addon'), 'Kuota karyawan')
  assert.equal(paymentOrderTypeLabel('gym_member_addon'), 'Kuota member gym')
  assert.equal(paymentOrderTypeLabel('lain'), 'lain')
})

test('rincian paket membaca kode plan tiap jenis', () => {
  assert.equal(paymentOrderPlanLabel('membership_upgrade', 'pro-yearly'), 'Pro tahunan')
  assert.equal(paymentOrderPlanLabel('outlet_addon', 'yearly'), 'Outlet tahunan')
  assert.equal(paymentOrderPlanLabel('outlet_addon', 'monthly'), 'Outlet bulanan')
  assert.equal(paymentOrderPlanLabel('user_addon', 'user-addon:2:3'), '+2 pengguna · 3 bulan')
  assert.equal(paymentOrderPlanLabel('user_addon', null), 'Tambah pengguna aktif')
  assert.equal(paymentOrderPlanLabel('gym_member_addon', 'member-150'), 'Kuota 150 member · bulanan')
  assert.equal(paymentOrderPlanLabel('gym_member_addon', 'member-unlimited-yearly'), 'Kuota tanpa batas · tahunan')
})

test('status tidak dikenal tetap tampil apa adanya', () => {
  assert.equal(paymentOrderStatus('paid').label, 'Lunas')
  assert.equal(paymentOrderStatus('aneh').label, 'aneh')
})
