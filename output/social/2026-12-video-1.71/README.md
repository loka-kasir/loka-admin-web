# Reels pembaruan 1.71.0–1.71.3 (23–29 Des 2026)

Tujuh video 1080×1920, 22–27 detik, **khusus Instagram**, tiap hari 19.45 WIB. Posting Threads di jam yang sama berdiri sendiri dan tidak diubah.

| Tanggal | Video | Versi | Dibuat dengan |
|---|---|---|---|
| 23 Des | booking: booking unit rental dari HP | 1.71.0 | Remotion |
| 24 Des | laci: setor uang laci saat tutup kasir | 1.71.0 | Remotion, tokoh garis |
| 25 Des | tanya: Tanya Loka di Beranda | 1.71.0 | Remotion |
| 26 Des | stok: catat stok masuk dari kasir | 1.71.0 | Remotion |
| 27 Des | laporan: pilih tanggal, unduh Excel/PDF | dashboard web | Remotion |
| 28 Des | kasbon: baris pelunasan kasbon | **1.71.3** | Remotion, tokoh garis |
| 29 Des | rekap: empat versi | **1.71.0–1.71.3** | HyperFrames |

**Syarat tayang 28 dan 29 Des:** 1.71.3 (aplikasi dan service-nya) harus sudah rilis. Per 23 Des pagi belum. Kalau belum rilis, geser atau batalkan dua posting itu.

Video 25 Des semula `struk` (cetak Bluetooth iPhone, HyperFrames). Diganti `tanya` atas permintaan user pada 23 Des; berkas lamanya di `video/tidak-dipakai/`.

- `posting.json`: caption. `jadwalkan.py`: unggah dan jadwalkan (`--dry-run` dulu; aman diulang). `verifikasi-jadwal.json`: bukti dari API.
- Sumber Remotion: `loka-landing-web/remotion/Update171.tsx`, `Stick.tsx`, `narasi-171/`, `public/update171/`. Render: `npx remotion render remotion/index.ts Update171-<kunci> --public-dir remotion/public`.
- Sumber HyperFrames: `hyperframes/bangun.py` menulis proyek `struk` dan `rekap`.
- `normal.sh <mentah> <hasil>`: samakan volume ke -14 LUFS dan rentang warna.
- Layar aplikasi berasal dari toko uji 1.71.3 dengan data contoh. Suara: ElevenLabs.
