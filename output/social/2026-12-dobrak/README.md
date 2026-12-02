# Rombak Total Konten Sosial `@lokakasir.id` — 1 Bulan Penuh (2 Des 2026 – 1 Jan 2027)

**Status:** Seluruh **62 posting (248 slide JPEG 1080×1350 · 0 masalah tata letak)** — edisi **v4 Real-Source Ultra-Hook** berbasis **40+ sumber terverifikasi** dan sudah lolos evaluasi pembaca kritis + pemeriksa fakta — terpasang di antrean produksi pada jam tayang **13.45 dan 19.45 WIB** (seluruh hari besar tetap di tanggal aslinya).

- [Bank Sumber & Fakta Terverifikasi (40+ Kasus, Riset & Regulasi 2026–2027)](RESEARCH-SOURCES.md)
- [Master Plan 62 Slot (2 Des 2026 – 1 Jan 2027)](MASTER-PLAN.md)
- [Galeri Lengkap 62 Posting (248 Slide + Caption IG + Threads)](index.html)
- [Contact Sheet Minggu 1 (14 posting)](preview-v3-w1.jpg) · [Minggu 2 (14 posting)](preview-v3-w2.jpg) · [Minggu 3 (14 posting)](preview-v3-w3.jpg) · [Minggu 4 (20 posting)](preview-v3-w4.jpg)
- [Contoh 6 Carousel Lengkap (Slide 1–4)](preview-v3-sample-slides.jpg)
- [Validasi Tata Letak (248 slide, 0 masalah)](layout-validation-v3.json)
- [Bukti Verifikasi API Produksi v4 (62 posting, 248 media baru aktif)](release-verification-v4-all.json)
- [Bukti Verifikasi Geser Jam 13.45 & 19.45 WIB (93 posting)](release-verification-reschedule.json)
- [Atribusi Foto Editorial (Wikimedia Commons)](assets/photos/credits.json)

## Edisi v3: Story-Hook & Anti-AI-Slop

- **Struktur cerita:** Open-loop hook tanpa spoiler di Slide 1 → kisah nyata olahraga / konflik lapangan konkret di Slide 2 → plot twist / kontras di Slide 3 → payoff & layar produk di Slide 4.
- **7 format slide isi variatif:** `big-stat`, `dialogue`, `versus`, `breakdown`, `manifesto`, `checklist`, plus penutup `product` / `end` / `warm` (khusus Hari Ibu, Natal, dan Malam Tahun Baru).
- **Linter anti-AI-slop otomatis (`build-v3.cjs`):** 0 em-dash (`—`), 0 template `3 tips`, 0 CTA bot komentar, 0 singkatan SMS (`yg`), 0 label `(contoh hitungan)` kaku di caption/Threads, seluruh angka dan kisah olahraga terverifikasi (UCL 2022 Bernabeu, F1 Monaco 2021 Bottas, MotoGP Austin 2019 Marquez, NBA Finals 2013 Ray Allen, Kinshasa 1974 Ali vs Foreman).

## 18 Gaya Visual Anti-AI-Slop

Foto olahraga & UMKM asli berlisensi terbuka (F1, MotoGP, sepak bola, basket, tinju, marathon, kafe, bakery, Natal, tahun baru) dipadukan dengan tipografi editorial & format organik sosmed:

1. **433 Matchday Broadcast** (scorebug TV + foto stadion/laga)
2. **F1 Grand Prix Poster** (B&W kontras tinggi + angka merah raksasa)
3. **F1 Team Radio Broadcast** (kotak radio tim + spektrum equalizer suara)
4. **MotoGP Live Timing Tower** (`FP1 / FP2 / FP3`, kelas PS4/PS5, & Red Flag)
5. **Koran Olahraga *La Gazzetta Loka*** (kertas koran peach + grafik cetak)
6. **TV Broadcast VAR CHECK** (foto wasit/laga + perbandingan angka + replay)
7. **Cover Majalah Basket *SLAM*** (foto 35mm + tipografi raksasa + shot clock)
8. **Poster Tinju Retro Championship** (main event VS)
9. **Komik Strip 4-Panel & Adegan Flat Indie "Geng Loka" Eps. 1–7** (Bang Jaka, Sari, Mbak Rina — garis tinta hitam tegas, warna datar)
10. **Cretivox / Hypebeast Sticker Collage** (polaroid + selotip + LED + stiker)
11. **Struk Kasir Thermal Raksasa** (tiket dapur/kasir bergerigi + stabilo & stempel)
12. **Folkative × Screenshot Chat WA Realistis**
13. **Apple Notes / Catatan HP Asli**
14. **Meme Starter Pack 2×2 Grid**
15. **Price-Tag Editorial Collage** + catatan HPP bergaris
16. **Swiss Editorial × Flat Indie Minimalis**
17. **Map Folder Investigasi Audit** + kartu perbandingan
18. **Editorial Hangat 35mm** (khusus Hari Ibu 22 Des, Natal 25 Des, dan Malam Tahun Baru 31 Des — tanpa hard-sell)

## Cara Build, Render, dan Deploy (v3)

```sh
node output/social/2026-12-dobrak/build-v3.cjs
node output/social/2026-12-dobrak/render-v3.cjs
python3 output/social/2026-12-dobrak/tools/apply.py --plan=plan-v3-all.json --dry-run
python3 output/social/2026-12-dobrak/tools/apply.py --plan=plan-v3-all.json
```
