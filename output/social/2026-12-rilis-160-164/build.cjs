// Builder v2 (Anti-AI-Slop Editorial Print Edition) untuk rilis Loka Kasir v1.60 - v1.64
// 6 slide JPEG 1080x1350 · Tanpa gradient gelap SaaS, tanpa card-stack generik, tanpa klise AI.
const fs = require('node:fs')
const path = require('node:path')

const root = __dirname
const mediaDir = path.join(root, 'media')
fs.mkdirSync(mediaDir, { recursive: true })

const LOGO_MARK = '../2026-billing-launch/assets/lokakasir-mark.svg'
const FONT_BASE = '../2026-nov-dec-v4/assets'
const APP_SHOT = '../2026-nov-dec-v4/assets/app/transaksi.png'

const CAPTION = [
  'Minggu ini tim Loka Kasir kebut 5 update dalam 6 hari (v1.60 sampai v1.64), hampir semuanya berangkat dari chat dan keluhan pemilik toko sendiri.',
  '',
  'Yang paling sering diminta akhirnya masuk di v1.64 hari ini: toko retail sekarang bisa pasang harga lain di satu barang (misal harga Utama, Ecer, sampai Reseller, maks. 5 harga) dan namanya langsung tercetak di struk kayak "Gula 1kg (Ecer)". Plus bidang usaha baru Rental Mobil lengkap sama papan unit, cek bentrok harian, uang jaminan, dan denda telat otomatis.',
  '',
  'Sebelumnya di v1.60 sampai v1.63 juga ikut masuk:',
  '- Metode bayar buatan sendiri (Shopee, EDC BCA, dll.) yang dirinci terpisah di Tutup Kasir & laporan shift (v1.63)',
  '- Modul Kolam & Kursus Renang dengan kuota pertemuan & Rekap Coach, plus 1 akun bisa kelola banyak bisnis dan subtotal PO ketik langsung (v1.62)',
  '- Bayar langganan lewat QRIS & e-wallet (DANA, OVO, ShopeePay, LinkAja) langsung di aplikasi, tinggal Simpan QR (v1.61)',
  '- Kartu Member siap cetak PDF A4 dengan QR cek saldo pelanggan, kasir HP 3 kolom, tampilan tablet/PC lebih lega, Happy Hour tepat jam, dan printer LAN lebih stabil (v1.60)',
  '',
  'Sudah bisa di-update ke v1.64 di Google Play Store dan Microsoft Store. Cara pakai tiap fitur juga langsung ada di menu Riwayat Pembaruan dalam aplikasi.',
  '',
  '#LokaKasir #UpdateLokaKasir #AplikasiKasir #UMKMIndonesia',
].join('\n')

const THREADS =
  '6 hari, 5 update Loka Kasir (v1.60 sampai v1.64), hampir semuanya dari chat pemilik toko: harga Ecer & Reseller untuk retail, Rental Mobil & Kursus Renang, metode bayar sendiri (Shopee/EDC) yang dirinci di Tutup Kasir, 1 akun banyak bisnis, QRIS langganan langsung di aplikasi, sampai Kartu Member cetak PDF A4. Sudah bisa update ke v1.64 di Play Store & Microsoft Store.'

const countHashtags = text => (text.match(/#[\p{L}\p{N}_]+/gu) ?? []).length
const charCount = text => Array.from(text).length

const BANNED_PHRASES = [
  /—/g,
  /\bGeser slide\b/i,
  /\bTulis di komentar\b/i,
  /\bShare di komentar\b/i,
  /\bKomen di bawah\b/i,
  /\bSpil di komentar\b/i,
  /\bAbsen di komentar\b/i,
  /\bDi era (digital|modern)\b/i,
  /\bPenting (untuk|bagi)\b/i,
  /\bMari kita simak\b/i,
  /\bTidak dapat dipungkiri\b/i,
  /\byg\b/i,
]

const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>Rilis Loka Kasir v1.60 - v1.64 (Editorial v2)</title>
<style>
@font-face { font-family: 'Jakarta'; src: url('${FONT_BASE}/Jakarta-Medium.ttf') format('truetype'); font-weight: 500; }
@font-face { font-family: 'Jakarta'; src: url('${FONT_BASE}/Jakarta-SemiBold.ttf') format('truetype'); font-weight: 600; }
@font-face { font-family: 'Jakarta'; src: url('${FONT_BASE}/Jakarta-Bold.ttf') format('truetype'); font-weight: 700; }
@font-face { font-family: 'Jakarta'; src: url('${FONT_BASE}/Jakarta-ExtraBold.ttf') format('truetype'); font-weight: 800; }

* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #141414; font-family: 'Jakarta', -apple-system, sans-serif; -webkit-font-smoothing: antialiased; }

.slide {
  position: relative;
  width: 1080px;
  height: 1350px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 50px 58px 44px;
}

/* Subtle analog print grain */
.grain::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 40;
  opacity: 0.055;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.f-cond { font-family: 'DIN Condensed', 'Impact', 'Arial Narrow', sans-serif; text-transform: uppercase; }
.f-serif { font-family: 'Georgia', 'Baskerville', serif; }
.f-mono { font-family: 'Courier New', 'Menlo', monospace; }

.paper { background: #f3eee4; color: #141414; }
.newsprint { background: #f5e6d8; color: #141414; }
.charcoal { background: #111214; color: #f6f4ef; }

.z2 { position: relative; z-index: 2; }

/* Editorial running header & footer */
.ed-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 3px solid #141414;
  margin-bottom: 26px;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.charcoal .ed-head { border-bottom-color: rgba(246, 244, 239, 0.28); color: #cbd5e1; }
.ed-brand { display: inline-flex; align-items: center; gap: 10px; }
.ed-brand img { width: 24px; height: 24px; border-radius: 5px; background: #125cff; padding: 3px; }

.ed-foot {
  margin-top: auto;
  padding-top: 18px;
  border-top: 2px solid rgba(20, 20, 20, 0.22);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 17px;
  font-weight: 800;
  color: #44403c;
}
.charcoal .ed-foot { border-top-color: rgba(246, 244, 239, 0.2); color: #9ca3af; }

/* ===================================================
   SLIDE 1: FOLKATIVE x WA REQUEST BOARD + RED STAMPS
   =================================================== */
.s1-top-meta {
  display: flex;
  justify-content: space-between;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding-bottom: 14px;
  border-bottom: 4px solid #141414;
  margin-bottom: 22px;
}
.s1-top-meta span:nth-child(2) { color: #c8102e; }
.s1-h1 {
  font-size: 92px;
  line-height: 0.94;
  letter-spacing: -0.01em;
  color: #141414;
  margin-bottom: 14px;
}
.s1-h1 mark {
  background: #fde047;
  color: #141414;
  padding: 0 10px;
}
.s1-sub {
  font-size: 24px;
  line-height: 1.38;
  font-weight: 600;
  color: #3f3f46;
  margin-bottom: 26px;
}

.wa-frame {
  flex: 1;
  background: #0b141a;
  border: 4px solid #141414;
  border-radius: 26px;
  overflow: hidden;
  box-shadow: 12px 12px 0 #141414;
  display: flex;
  flex-direction: column;
}
.wa-header {
  background: #1f2c34;
  color: #f8fafc;
  padding: 20px 26px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 20px;
  font-weight: 800;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.wa-header small { color: #25d366; font-size: 16px; font-weight: 800; }
.wa-body {
  flex: 1;
  padding: 28px 28px 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  background:
    radial-gradient(circle at 20% 20%, rgba(255,255,255,0.03), transparent 40%),
    #0b141a;
}
.wa-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.wa-item {
  background: #202c33;
  color: #f1f5f9;
  border-radius: 16px;
  border-top-left-radius: 4px;
  padding: 18px 22px;
  flex: 1;
  font-size: 23px;
  line-height: 1.38;
  font-weight: 600;
}
.wa-who {
  font-size: 15px;
  font-weight: 800;
  color: #60a5fa;
  margin-bottom: 5px;
  letter-spacing: 0.02em;
}
.wa-row:nth-child(2) .wa-who { color: #fbbf24; }
.wa-row:nth-child(3) .wa-who { color: #34d399; }
.stamp-live {
  flex: none;
  transform: rotate(-6deg);
  border: 4px solid #ef4444;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.12);
  padding: 8px 16px;
  font-size: 26px;
  font-weight: 900;
  letter-spacing: 0.07em;
  border-radius: 6px;
  white-space: nowrap;
}
.wa-row:nth-child(2) .stamp-live { transform: rotate(4deg); border-color: #fde047; color: #fde047; background: rgba(253, 224, 71, 0.1); }
.wa-row:nth-child(3) .stamp-live { transform: rotate(-4deg); border-color: #34d399; color: #34d399; background: rgba(52, 211, 153, 0.1); }
.wa-reply {
  align-self: flex-end;
  background: #005c4b;
  color: #f0fdf4;
  border-radius: 16px;
  border-top-right-radius: 4px;
  padding: 16px 22px;
  max-width: 82%;
  font-size: 21px;
  line-height: 1.4;
  font-weight: 600;
}
.wa-reply b { display: block; font-size: 14px; color: #86efac; margin-bottom: 4px; letter-spacing: 0.04em; text-transform: uppercase; }

.s1-strip {
  margin-top: 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 19px;
  font-weight: 800;
  color: #141414;
}
.s1-strip b { color: #c8102e; }

/* ===================================================
   SLIDE 2: v1.64 THERMAL RECEIPT + EDITORIAL SPLIT
   =================================================== */
.h2-big {
  font-size: 56px;
  line-height: 1.04;
  font-weight: 800;
  letter-spacing: -0.025em;
  margin-bottom: 26px;
}
.h2-big em { font-style: normal; color: #c8102e; }
.charcoal .h2-big em { color: #fde047; }

.ed-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
}

.s2-grid {
  display: grid;
  grid-template-columns: 455px 1fr;
  gap: 38px;
  align-items: center;
  margin-bottom: 36px;
}

.thermal-wrap {
  background: #ffffff;
  color: #141414;
  padding: 28px 26px 32px;
  border: 2px solid #141414;
  box-shadow: 10px 10px 0 #141414;
  transform: rotate(-1.2deg);
  position: relative;
}
.thermal-head {
  text-align: center;
  border-bottom: 2px dashed #141414;
  padding-bottom: 14px;
  margin-bottom: 16px;
}
.thermal-head b { display: block; font-size: 22px; letter-spacing: 0.06em; }
.thermal-head span { font-size: 15px; color: #52525b; }
.t-row {
  display: flex;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 700;
  padding: 8px 4px;
}
.t-row.hl {
  background: #fef08a;
  margin: 4px -6px;
  padding: 9px 10px;
}
.t-row small { display: block; font-size: 14px; color: #52525b; font-weight: 600; }
.t-total {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 2px dashed #141414;
  display: flex;
  justify-content: space-between;
  font-size: 22px;
  font-weight: 900;
}
.t-stamp {
  margin-top: 14px;
  display: inline-block;
  border: 3px solid #c8102e;
  color: #c8102e;
  padding: 4px 10px;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 0.08em;
  transform: rotate(-2deg);
}

.s2-copy h3 {
  font-size: 30px;
  line-height: 1.18;
  font-weight: 800;
  margin-bottom: 14px;
}
.s2-copy p {
  font-size: 22px;
  line-height: 1.48;
  color: #27272a;
  font-weight: 500;
  margin-bottom: 16px;
}
.s2-kicker {
  font-size: 15px;
  font-weight: 900;
  letter-spacing: 0.1em;
  color: #c8102e;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.ed-divider-block {
  border-top: 3px solid #141414;
  padding-top: 24px;
  display: grid;
  grid-template-columns: 1.25fr 0.95fr;
  gap: 32px;
}
.ed-col-sep {
  border-left: 2px solid rgba(20, 20, 20, 0.25);
  padding-left: 28px;
}
.ed-divider-block h4 {
  font-size: 25px;
  font-weight: 800;
  margin-bottom: 8px;
  line-height: 1.2;
}
.ed-divider-block p {
  font-size: 20px;
  line-height: 1.46;
  color: #27272a;
  font-weight: 500;
}

/* ===================================================
   SLIDE 3: v1.63 DARK EDITORIAL + PAPER SHIFT SLIP
   =================================================== */
.s3-lead {
  font-size: 23px;
  line-height: 1.45;
  color: #d4d4d8;
  font-weight: 500;
  margin-bottom: 28px;
  max-width: 900px;
}
.shift-paper {
  background: #fbfaf6;
  color: #141414;
  padding: 34px 38px;
  border: 3px solid #141414;
  transform: rotate(-0.6deg);
  margin-bottom: 28px;
  position: relative;
}
.sp-top {
  border-bottom: 3px solid #141414;
  padding-bottom: 14px;
  margin-bottom: 18px;
}
.sp-top b { display: block; font-size: 25px; font-weight: 900; letter-spacing: 0.04em; }
.sp-top span { display: block; font-size: 16px; font-weight: 700; color: #52525b; margin-top: 3px; }
.sp-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 12px;
  border-bottom: 1px dashed #a1a1aa;
  font-size: 23px;
  font-weight: 700;
}
.sp-row small { font-size: 18px; color: #52525b; font-weight: 600; margin-left: 10px; }
.sp-row.mark { background: #fef08a; border-bottom-color: #141414; }
.sp-total {
  margin-top: 16px;
  padding: 16px 14px;
  background: #141414;
  color: #fbfaf6;
  display: flex;
  justify-content: space-between;
  font-size: 23px;
  font-weight: 900;
}
.sp-total span:last-child { color: #fde047; }
.sp-stamp {
  position: absolute;
  top: 26px;
  right: 34px;
  border: 3px solid #c8102e;
  color: #c8102e;
  padding: 6px 13px;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 0.08em;
  transform: rotate(3deg);
  background: #fbfaf6;
}

.s3-foot-note {
  border-left: 5px solid #fde047;
  padding-left: 22px;
  font-size: 21px;
  line-height: 1.48;
  color: #e4e4e7;
  font-weight: 500;
}
.s3-foot-note b { color: #fde047; }

/* ===================================================
   SLIDE 4: v1.62 LA GAZZETTA / BROADSHEET EDITORIAL
   =================================================== */
.gaz-mast {
  border-top: 5px solid #141414;
  border-bottom: 2px solid #141414;
  padding: 12px 0;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20px;
}
.gaz-name { font-size: 36px; font-weight: 900; font-style: italic; color: #c8102e; }
.gaz-meta { font-size: 16px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; }

.gaz-h1 {
  font-size: 58px;
  line-height: 1.06;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 26px;
}
.gaz-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 34px;
  border-top: 3px solid #141414;
  border-bottom: 3px solid #141414;
  padding: 28px 0;
  margin-bottom: 26px;
}
.gaz-col:last-child {
  border-left: 2px solid rgba(20, 20, 20, 0.25);
  padding-left: 34px;
}
.gaz-num {
  font-size: 62px;
  line-height: 0.9;
  color: #c8102e;
  margin-bottom: 8px;
}
.gaz-col h3 {
  font-size: 30px;
  line-height: 1.15;
  font-weight: 800;
  margin-bottom: 12px;
}
.gaz-col p {
  font-size: 21px;
  line-height: 1.5;
  color: #27272a;
  font-weight: 500;
}
.gaz-tri {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.gaz-tri-item {
  border-left: 3px solid #c8102e;
  padding-left: 16px;
}
.gaz-tri-item b {
  display: block;
  font-size: 21px;
  font-weight: 800;
  margin-bottom: 6px;
}
.gaz-tri-item span {
  font-size: 18px;
  line-height: 1.44;
  color: #3f3f46;
  font-weight: 500;
}

/* ===================================================
   SLIDE 5: v1.60-v1.61 TACTILE MEMBER CARD + QRIS SLIP
   =================================================== */
.s5-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 28px;
}
.phys-card {
  background: linear-gradient(145deg, #27272a 0%, #09090b 100%);
  border: 2px solid #d4af37;
  border-radius: 18px;
  padding: 24px 26px;
  color: #f8fafc;
  margin-bottom: 18px;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.5);
}
.pc-top { display: flex; justify-content: space-between; font-size: 14px; font-weight: 800; letter-spacing: 0.1em; color: #fde68a; margin-bottom: 22px; }
.pc-mid { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 18px; }
.pc-mid b { display: block; font-size: 26px; font-weight: 800; }
.pc-mid span { font-size: 15px; color: #a1a1aa; }
.pc-qr {
  width: 68px;
  height: 68px;
  background: #fff;
  padding: 6px;
  border-radius: 6px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3px;
}
.pc-qr i { display: block; background: #141414; }
.pc-qr i.w { background: #fff; }
.pc-bars {
  height: 26px;
  background: repeating-linear-gradient(90deg, #f8fafc 0 3px, transparent 3px 6px, #f8fafc 6px 8px, transparent 8px 12px);
  opacity: 0.9;
  margin-bottom: 10px;
}
.pc-foot { display: flex; justify-content: space-between; font-size: 13px; color: #a1a1aa; font-weight: 700; }

.qris-slip {
  background: #fbfaf6;
  color: #141414;
  border-radius: 18px;
  padding: 24px 26px;
  margin-bottom: 18px;
  border: 2px solid #e4e4e7;
}
.qs-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font-size: 15px; font-weight: 900; letter-spacing: 0.08em; }
.qs-top span:last-child { color: #c8102e; }
.qs-center { display: flex; gap: 18px; align-items: center; margin-bottom: 16px; }
.qs-qr {
  flex: none;
  width: 96px;
  height: 96px;
  border: 3px solid #141414;
  padding: 7px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 3px;
}
.qs-qr i { display: block; background: #141414; }
.qs-qr i.w { background: transparent; }
.qs-info b { display: block; font-size: 21px; font-weight: 800; margin-bottom: 5px; }
.qs-info span { font-size: 16px; color: #52525b; font-weight: 600; line-height: 1.35; display: block; }
.qs-btn {
  background: #141414;
  color: #fde047;
  text-align: center;
  padding: 10px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 800;
}

.s5-col h3 { font-size: 26px; font-weight: 800; margin-bottom: 8px; line-height: 1.2; color: #fff; }
.s5-col p { font-size: 19px; line-height: 1.48; color: #d4d4d8; font-weight: 500; }

.s5-bottom-rule {
  border-top: 2px solid rgba(246, 244, 239, 0.25);
  padding-top: 22px;
  font-size: 20px;
  line-height: 1.5;
  color: #e4e4e7;
}
.s5-bottom-rule b { color: #fde047; }

/* ===================================================
   SLIDE 6: CLEAN REAL APP SCREENSHOT + SIMPLE CTA
   =================================================== */
.s6-body {
  font-size: 23px;
  line-height: 1.48;
  color: #3f3f46;
  font-weight: 500;
  margin-bottom: 24px;
  max-width: 920px;
}
.s6-shot-frame {
  flex: 1;
  min-height: 0;
  background: #ffffff;
  border: 3px solid #141414;
  box-shadow: 10px 10px 0 #141414;
  padding: 16px 16px 14px;
  display: flex;
  flex-direction: column;
  margin-bottom: 24px;
}
.s6-shot-img {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border: 1.5px solid #e4e4e7;
  background: #f8fafc;
}
.s6-shot-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}
.s6-shot-cap {
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  font-weight: 700;
  color: #52525b;
}
.s6-cta {
  background: #141414;
  color: #fbfaf6;
  padding: 22px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 23px;
  font-weight: 800;
}
.s6-cta span:last-child { color: #fde047; font-size: 20px; }
</style>
</head>
<body>

<!-- SLIDE 1: COVER (NEWSPRINT + REAL WA REQUESTS + LIVE RUBBER STAMPS) -->
<section class="slide grain paper" data-file="media/s1.jpg">
  <div class="s1-top-meta z2">
    <span class="ed-brand"><img src="${LOGO_MARK}" alt="">LOKA KASIR</span>
    <span>EDISI RILIS · v1.60 → v1.64</span>
    <span>27 NOV – 2 DES 2026</span>
  </div>
  <h1 class="s1-h1 f-cond z2">6 HARI. 5 UPDATE.<br>SEMUA BERAWAL DARI <mark>CHAT INI.</mark></h1>
  <p class="s1-sub z2">Bukan fitur tebak-tebakan. Hampir semua pembaruan minggu ini datang langsung dari pesan pemilik toko di lapangan.</p>

  <div class="wa-frame z2">
    <div class="wa-header">
      <span>Pesan Masuk · Pemilik Toko Loka Kasir</span>
      <small>5 RILIS TERPASANG</small>
    </div>
    <div class="wa-body">
      <div class="wa-row">
        <div class="wa-item">
          <div class="wa-who">Pemilik Toko Retail</div>
          “Min, gula 1kg bisa dibikin harga Ecer sama Reseller nggak? Biar kasir nggak hitung manual.”
        </div>
        <div class="stamp-live f-cond">v1.64 · LIVE</div>
      </div>
      <div class="wa-row">
        <div class="wa-item">
          <div class="wa-who">Owner Kafe &amp; Toko</div>
          “Toko saya terima Shopee &amp; EDC BCA. Bisa ditambah sendiri dan dirinci pas Tutup Kasir?”
        </div>
        <div class="stamp-live f-cond">v1.63 · LIVE</div>
      </div>
      <div class="wa-row">
        <div class="wa-item">
          <div class="wa-who">Pemilik Multi-Usaha</div>
          “Bisa buat Rental Mobil, Kursus Renang, 1 akun banyak bisnis, sama cetak Kartu Member?”
        </div>
        <div class="stamp-live f-cond">v1.60–64 · LIVE</div>
      </div>
      <div class="wa-reply">
        <b>Tim Loka Kasir · 2 Des 2026</b>
        Semua sudah masuk dari v1.60 sampai v1.64 hari ini. Tinggal update aplikasinya di Play Store atau Microsoft Store.
      </div>
    </div>
  </div>

  <div class="s1-strip z2">
    <span>Sudah tersedia di <b>Google Play Store</b> &amp; <b>Microsoft Store</b></span>
    <span>@lokakasir.id · GESER →</span>
  </div>
</section>

<!-- SLIDE 2: v1.64 THERMAL RECEIPT + RENTAL MOBIL -->
<section class="slide grain paper" data-file="media/s2.jpg">
  <div class="ed-head z2">
    <span class="ed-brand"><img src="${LOGO_MARK}" alt="">LOKA KASIR · v1.64 (2 DES 2026)</span>
    <span>02 / 06</span>
  </div>
  <div class="ed-body z2">
  <h2 class="h2-big">Satu barang nggak lagi dipaksa <em>satu harga.</em></h2>

  <div class="s2-grid">
    <div class="thermal-wrap f-mono">
      <div class="thermal-head">
        <b>TOKO REJEKI BARU</b>
        <span>STRUK RETAIL · v1.64</span>
      </div>
      <div class="t-row hl">
        <span>Gula 1kg (Ecer)<small>2 × Rp18.000</small></span>
        <span>36.000</span>
      </div>
      <div class="t-row hl">
        <span>Gula 1kg (Reseller)<small>5 × Rp15.500</small></span>
        <span>77.500</span>
      </div>
      <div class="t-row">
        <span>Minyak 1L<small>1 × Rp17.000</small></span>
        <span>17.000</span>
      </div>
      <div class="t-total">
        <span>TOTAL</span>
        <span>Rp130.500</span>
      </div>
      <div class="t-stamp">NAMA HARGA TERCETAK</div>
    </div>

    <div class="s2-copy">
      <div class="s2-kicker">FITUR BARU TOKO RETAIL</div>
      <h3>Harga Lain: Utama, Ecer, sampai Reseller.</h3>
      <p>Satu produk retail sekarang bisa punya sampai 5 harga berbeda. Begitu kasir mengetuk barangnya, tinggal pilih mau pakai harga yang mana.</p>
      <p>Ecer dan Reseller dari barang yang sama otomatis jadi dua baris terpisah, dan nama harganya langsung ikut tercetak di struk, riwayat, sampai laporan.</p>
    </div>
  </div>

  <div class="ed-divider-block">
    <div>
      <div class="s2-kicker">BIDANG USAHA BARU · v1.64</div>
      <h4>Rental Mobil: Papan Unit &amp; Denda Otomatis</h4>
      <p>Atur sewa harian berhari-hari lengkap dengan cek bentrok, serah terima (KM awal, BBM, uang jaminan masuk kas titipan), sampai hitung denda telat dan kembalikan jaminan otomatis.</p>
    </div>
    <div class="ed-col-sep">
      <div class="s2-kicker">PERBAIKAN TUTUP KASIR</div>
      <h4>Transaksi tertunda lunas beres sendiri</h4>
      <p>Nota offline yang sebenarnya sudah lunas di server kini selesai otomatis saat sinkron, nggak menahan Tutup Kasir lagi.</p>
    </div>
  </div>
  </div>

  <div class="ed-foot z2"><span>@lokakasir.id</span><span>Geser →</span></div>
</section>

<!-- SLIDE 3: v1.63 METODE BAYAR SENDIRI & SHIFT SLIP -->
<section class="slide grain charcoal" data-file="media/s3.jpg">
  <div class="ed-head z2">
    <span class="ed-brand"><img src="${LOGO_MARK}" alt="">LOKA KASIR · v1.63 (1 DES 2026)</span>
    <span>03 / 06</span>
  </div>
  <div class="ed-body z2">
  <h2 class="h2-big">Bikin metode bayar sendiri. <em>Tutup Kasir langsung merinci semua.</em></h2>
  <p class="s3-lead">Pemilik sekarang bisa tambah metode bayar khusus tokonya sendiri (Shopee, EDC BCA, Tokopedia, dll.) dari Kelola Toko. Bisa dipakai di kasbon dan digabung Tunai dalam satu nota.</p>

  <div class="shift-paper f-mono">
    <div class="sp-stamp">TERPISAH DI STRUK &amp; PDF</div>
    <div class="sp-top">
      <b>RINGKASAN PENJUALAN SHIFT</b>
      <span>CONTOH LAPORAN SHIFT</span>
    </div>
    <div class="sp-row"><span>Tunai<small>28 nota</small></span><span>Rp1.420.000</span></div>
    <div class="sp-row"><span>QRIS<small>19 nota</small></span><span>Rp985.000</span></div>
    <div class="sp-row"><span>Transfer<small>6 nota</small></span><span>Rp640.000</span></div>
    <div class="sp-row mark"><span>Shopee (kustom)<small>5 nota</small></span><span>Rp315.000</span></div>
    <div class="sp-row mark"><span>EDC BCA (kustom)<small>4 nota</small></span><span>Rp200.000</span></div>
    <div class="sp-total">
      <span>KAS DIHARAPKAN (KHUSUS TUNAI)</span>
      <span>Rp1.420.000</span>
    </div>
  </div>

  <div class="s3-foot-note">
    <b>Ikut dirapikan di v1.63:</b> Barang timbang cukup tekan Done di papan ketik untuk langsung masuk keranjang, kolom Jumlah di Riwayat tablet tidak terpotong lagi, dan pemilik bisa mengubah tanggal terdaftar member.
  </div>
  </div>

  <div class="ed-foot z2"><span>@lokakasir.id</span><span>Geser →</span></div>
</section>

<!-- SLIDE 4: v1.62 LA GAZZETTA BROADSHEET -->
<section class="slide grain newsprint" data-file="media/s4.jpg">
  <div class="gaz-mast z2">
    <div class="gaz-name f-serif">Catatan Rilis Loka</div>
    <div class="gaz-meta">v1.62 · 30 NOV 2026 · 04 / 06</div>
  </div>
  <div class="ed-body z2">
  <h2 class="gaz-h1 f-serif">Dari kursus renang sampai pemilik banyak bisnis dalam satu akun.</h2>

  <div class="gaz-cols">
    <div class="gaz-col">
      <div class="gaz-num f-cond">01</div>
      <h3>Kolam &amp; Kursus Renang</h3>
      <p>Jenis usaha baru khusus tempat kursus renang. Buat paket berkuota pertemuan (mis. Private 8x / 2 Bulan), atur Coach per paket, absen murid lewat QR, dan pantau <b>Rekap Coach</b> untuk hitung honor per pertemuan.</p>
      <p style="margin-top:12px">Ada juga pengingat WhatsApp otomatis saat sisa 1 pertemuan serta QR daftar online &amp; info harga.</p>
    </div>
    <div class="gaz-col">
      <div class="gaz-num f-cond">02</div>
      <h3>Satu Akun, Banyak Bisnis</h3>
      <p>Punya kafe sekaligus laundry atau toko retail? Nggak perlu bolak-balik keluar akun lagi.</p>
      <p style="margin-top:12px">Lewat menu <b>Ganti Toko</b>, pemilik bisa langsung tambah bisnis baru, pindah antar-bisnis, atau menggabungkan akun bisnis lain yang sudah jalan.</p>
    </div>
  </div>

  <div class="gaz-tri">
    <div class="gaz-tri-item">
      <b>Riwayat Urut A–Z</b>
      <span>Urutkan per pelanggan atau metode, plus pil total Tunai &amp; Transfer terpisah.</span>
    </div>
    <div class="gaz-tri-item">
      <b>Gaji Lebih Ringkas</b>
      <span>Pilih dasar Bulan/Hari/Jam/Pertemuan lalu Terbitkan Semua slip sekali ketuk.</span>
    </div>
    <div class="gaz-tri-item">
      <b>Subtotal PO Langsung</b>
      <span>Ketik subtotal persis sesuai nota supplier, harga satuan dibagi otomatis.</span>
    </div>
  </div>
  </div>

  <div class="ed-foot z2"><span>@lokakasir.id</span><span>Geser →</span></div>
</section>

<!-- SLIDE 5: v1.60 - v1.61 KARTU MEMBER + QRIS LANGGANAN -->
<section class="slide grain charcoal" data-file="media/s5.jpg">
  <div class="ed-head z2">
    <span class="ed-brand"><img src="${LOGO_MARK}" alt="">LOKA KASIR · v1.60 &amp; v1.61 (27–28 NOV)</span>
    <span>05 / 06</span>
  </div>
  <div class="ed-body z2">
  <h2 class="h2-big">Cetak 200 kartu member sendiri. <em>Bayar Pro cukup Simpan QR.</em></h2>

  <div class="s5-pair">
    <div class="s5-col">
      <div class="phys-card">
        <div class="pc-top"><span>KARTU MEMBER</span><span>#042</span></div>
        <div class="pc-mid">
          <div><b>TOKO KOPI KITA</b><span>Scan QR cek saldo &amp; poin</span></div>
          <div class="pc-qr">
            <i></i><i></i><i class="w"></i><i></i>
            <i></i><i class="w"></i><i></i><i class="w"></i>
            <i class="w"></i><i></i><i></i><i></i>
            <i></i><i class="w"></i><i></i><i></i>
          </div>
        </div>
        <div class="pc-bars"></div>
        <div class="pc-foot f-mono"><span>LKM:042-8841</span><span>powered by lokakasir.id</span></div>
      </div>
      <h3>Kartu Member Siap Cetak A4 (v1.60)</h3>
      <p>Cetak batch 1 sampai 200 kartu (PDF A4, 3 template) dengan barcode permanen. Desain cukup atur sekali, bisa Cetak Ulang, foto pelanggan muncul saat scan, QR bisa dipindai pelanggan untuk cek saldo &amp; poin, dan scan gym jalan offline.</p>
    </div>

    <div class="s5-col">
      <div class="qris-slip">
        <div class="qs-top"><span>LANGGANAN PRO</span><span>v1.61</span></div>
        <div class="qs-center">
          <div class="qs-qr">
            <i></i><i></i><i></i><i class="w"></i><i></i>
            <i></i><i class="w"></i><i></i><i></i><i class="w"></i>
            <i></i><i></i><i class="w"></i><i></i><i></i>
            <i class="w"></i><i></i><i></i><i class="w"></i><i></i>
            <i></i><i class="w"></i><i></i><i></i><i></i>
          </div>
          <div class="qs-info">
            <b>QRIS &amp; E-Wallet</b>
            <span>DANA, OVO, ShopeePay, LinkAja langsung di aplikasi.</span>
          </div>
        </div>
        <div class="qs-btn">Simpan QR ke Galeri</div>
      </div>
      <h3>Bayar Langganan di Aplikasi (v1.61)</h3>
      <p>Pilih QRIS atau e-wallet langsung sebelum tagihan dibuat. Cukup pindai dari HP lain atau tekan <b>Simpan QR</b> lalu bayar dari galeri e-wallet. Paket Pro dan add-on slot aktif otomatis begitu pembayaran terkonfirmasi.</p>
    </div>
  </div>

  <div class="s5-bottom-rule">
    <b>Juga ikut masuk di v1.60:</b> Kasir HP kini 3 kolom, tampilan tablet &amp; PC makin lega (Biliar, Laundry, Gym, Detail Transaksi 2 kolom), paket Pro 5 user aktif/outlet + add-on fleksibel (staf nonaktif langsung logout), Happy Hour tepat jam &amp; hari, batal/hapus PO pakai alasan, dan printer LAN lebih andal.
  </div>
  </div>

  <div class="ed-foot z2"><span>@lokakasir.id</span><span>Geser →</span></div>
</section>

<!-- SLIDE 6: CLOSING + REAL APP SCREENSHOT -->
<section class="slide grain paper" data-file="media/s6.jpg">
  <div class="ed-head z2">
    <span class="ed-brand"><img src="${LOGO_MARK}" alt="">LOKA KASIR · v1.64</span>
    <span>06 / 06</span>
  </div>
  <h2 class="h2-big z2">Update sekali ke v1.64, <em>semua fitur langsung masuk.</em></h2>
  <p class="s6-body z2">Tersedia hari ini di Google Play Store (Android) dan Microsoft Store (Windows). Cara pakai tiap fitur baru bisa langsung dibaca di menu <b>Riwayat Pembaruan</b> dalam aplikasi.</p>

  <div class="s6-shot-frame z2">
    <div class="s6-shot-img">
      <img src="${APP_SHOT}" alt="Layar Transaksi Loka Kasir">
    </div>
    <div class="s6-shot-cap">
      <span>Layar Kasir Loka Kasir · Android &amp; Windows</span>
      <span>Data contoh Toko Berkah Jaya</span>
    </div>
  </div>

  <div class="s6-cta z2">
    <span>lokakasir.id</span>
    <span>Update di Play Store &amp; Microsoft Store →</span>
  </div>
</section>

</body>
</html>`

const plainSlides = html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ')
const lintBlob = plainSlides + '\n' + CAPTION + '\n' + THREADS
const errors = []
for (const re of BANNED_PHRASES) {
  if (re.test(lintBlob)) errors.push(`Melanggar aturan anti-AI-slop: ${re}`)
}
if (charCount(CAPTION) > 2200) errors.push(`Caption terlalu panjang: ${charCount(CAPTION)}`)
if (countHashtags(CAPTION) > 5) errors.push(`Terlalu banyak hashtag: ${countHashtags(CAPTION)}`)
if (charCount(THREADS) > 500) errors.push(`Threads terlalu panjang: ${charCount(THREADS)}`)

if (errors.length) {
  console.error('LINT FAILED:\n' + errors.join('\n'))
  process.exit(1)
}

fs.writeFileSync(path.join(root, 'slides.html'), html)
fs.writeFileSync(path.join(root, 'caption.txt'), CAPTION + '\n')
fs.writeFileSync(path.join(root, 'threads.txt'), THREADS + '\n')
fs.writeFileSync(
  path.join(root, 'plan.json'),
  JSON.stringify(
    {
      code: 'REL-160-164',
      title: 'Rilis Loka Kasir v1.60 - v1.64 (Editorial v2)',
      scheduled_at: '2026-12-02T19:45:00+07:00',
      caption: CAPTION,
      threads_text: THREADS,
      threads_enabled: true,
      files: ['media/s1.jpg', 'media/s2.jpg', 'media/s3.jpg', 'media/s4.jpg', 'media/s5.jpg', 'media/s6.jpg'],
    },
    null,
    2,
  ) + '\n',
)

console.log(
  `Built v2 Editorial 6 slides OK! Caption: ${charCount(CAPTION)} kar (${countHashtags(CAPTION)} hashtag) · Threads: ${charCount(THREADS)} kar · 0 lint errors.`,
)
