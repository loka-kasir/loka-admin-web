import assert from 'node:assert/strict'
import test from 'node:test'
import { loginErrorText } from '../src/lib/loginError.ts'

const failed = (status: number) => ({ response: { status } })

test('hanya kredensial yang ditolak yang menyalahkan username atau password', () => {
  assert.equal(loginErrorText(failed(401)), 'Username atau password salah.')
  assert.equal(loginErrorText(failed(400)), 'Username atau password salah.')
  for (const error of [new Error('Network Error'), undefined, failed(403), failed(429), failed(500), failed(503)]) {
    assert.doesNotMatch(loginErrorText(error), /password salah/)
  }
})
