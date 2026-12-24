import assert from 'node:assert/strict'
import { test } from 'node:test'
import { confirmDialog, splitQuestion, useConfirmStore } from '../src/lib/confirm.ts'

test('pertanyaan menjadi judul, sisanya penjelasan', () => {
  assert.deepEqual(splitQuestion('Hapus prospek ini?'), { title: 'Hapus prospek ini?' })
  assert.deepEqual(splitQuestion('Muat daftar? Aman diulang.'), { title: 'Muat daftar?', body: 'Aman diulang.' })
})

test('pertanyaan baru membatalkan yang belum dijawab', async () => {
  const first = confirmDialog('A?', { confirmLabel: 'Ya' })
  const second = confirmDialog('B?', { confirmLabel: 'Ya' })
  useConfirmStore.getState().settle(true)
  assert.equal(await first, false)
  assert.equal(await second, true)
  assert.equal(useConfirmStore.getState().request, null)
})
