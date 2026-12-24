/** Pesan gagal masuk. Hanya penolakan kredensial yang menyalahkan isian. */
export function loginErrorText(error: unknown): string {
  const status = (error as { response?: { status?: number } } | null)?.response?.status
  if (status === undefined) return 'Tidak bisa terhubung ke server. Periksa koneksi internet, lalu coba lagi.'
  if (status === 429) return 'Terlalu banyak percobaan masuk. Tunggu beberapa menit, lalu coba lagi.'
  if (status === 403) return 'Akses ditolak server. Pastikan kamu masuk dari perangkat atau jaringan yang diizinkan.'
  if (status >= 500) return 'Server sedang bermasalah. Coba lagi beberapa saat lagi.'
  return 'Username atau password salah.'
}
