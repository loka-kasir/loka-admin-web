/**
 * Setelah deploy, tab lama masih menunjuk nama berkas halaman yang sudah tidak
 * ada di server. Memuat ulang sekali mengambil daftar berkas terbaru.
 */
const KEY = 'loka-admin-chunk-reload'
const WINDOW_MS = 60_000

export function isChunkLoadError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error)
  return /dynamically imported module|Importing a module script failed|Unable to preload CSS/i.test(message)
}

/** `false` bila baru saja dimuat ulang, supaya tidak berputar tanpa henti. */
export function reloadForStaleChunk(): boolean {
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) < WINDOW_MS) return false
    sessionStorage.setItem(KEY, String(Date.now()))
  } catch {
    return false
  }
  window.location.reload()
  return true
}
