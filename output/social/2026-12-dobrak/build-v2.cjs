// Membangun SELURUH 14 posting Minggu 1 (56 slide JPEG 1080×1350) dengan 14 gaya editorial/komik/organik
// yang benar-benar berbeda-beda & 100% BEBAS AI SLOP.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const posts = require('./week1-data.cjs')
const comic = require('./comic-art.cjs')

const root = __dirname
const pagesDir = path.join(root, '.pages-v2')
fs.mkdirSync(pagesDir, { recursive: true })

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const countHashtags = text => (text.match(/#[\p{L}\p{N}_]+/gu) ?? []).length
const charCount = text => Array.from(text).length
const LOGO_MARK = '../../2026-billing-launch/assets/lokakasir-mark.svg'

const STYLE_MAP = {
  'W1-01': { mode: 'inner-dark', acc: '#00e676', darkInk: true, photo2: '../assets/photos/football-pitch.jpg', label: '433 Matchday Broadcast' },
  'W1-02': { mode: 'inner-dark', acc: '#e10600', darkInk: false, photo2: '../assets/photos/f1-pitstop.jpg', label: 'F1 Grand Prix Poster' },
  'W1-03': { mode: 'inner-paper', acc: '#c8102e', darkInk: false, custom2: 'gazzetta-chart', label: 'Koran Gazzetta · MotoGP' },
  'W1-04': { mode: 'inner-comic', acc: '#ff3b30', darkInk: false, custom2: 'comic-zoom', label: 'Komik 4-Panel Flat Indie' },
  'W1-05': { mode: 'inner-light', acc: '#2563eb', darkInk: false, photo2: '../assets/photos/gaming-room.jpg', label: 'Cretivox Sticker Collage' },
  'W1-06': { mode: 'inner-light', acc: '#dc2626', darkInk: false, photo2: '../assets/photos/cafe-counter.jpg', label: 'Struk Kasir Thermal' },
  'W1-07': { mode: 'inner-light', acc: '#16a34a', darkInk: false, custom2: 'paper-mess', label: 'Swiss Editorial × Flat Indie' },
  'W1-08': { mode: 'inner-dark', acc: '#ffe600', darkInk: true, custom2: 'var-replay', label: 'TV Broadcast VAR Check' },
  'W1-09': { mode: 'inner-dark', acc: '#2563eb', darkInk: false, photo2: '../assets/photos/gaming-room.jpg', label: 'Folkative × Chat WA' },
  'W1-10': { mode: 'inner-light', acc: '#b91c1c', darkInk: false, custom2: 'hpp-notebook', label: 'Price-Tag Editorial Collage' },
  'W1-11': { mode: 'inner-dark', acc: '#f97316', darkInk: false, photo2: '../assets/photos/basketball-court.jpg', label: 'Cover Majalah SLAM Basket' },
  'W1-12': { mode: 'inner-dark', acc: '#e10600', darkInk: false, photo2: '../assets/photos/f1-pitwall.jpg', label: 'F1 Team Radio Broadcast' },
  'W1-13': { mode: 'inner-comic', acc: '#dc2626', darkInk: false, custom2: 'spreadsheet-mystery', label: 'Map Audit × Komik Saling Tunjuk' },
  'W1-14': { mode: 'inner-dark', acc: '#ff2d20', darkInk: false, photo2: '../assets/photos/motogp-grid.jpg', label: 'MotoGP Live Timing Tower' },
}

function renderCover(post, file) {
  const s = post.slides[0]
  switch (post.code) {
    case 'W1-01':
      return `<section class="slide grain c-football-433" data-file="${file}">
        <img class="photo-full" src="../assets/photos/football-stadium.jpg" alt="">
        <div class="scrim"></div>
        <div class="scorebug">
          <div class="sb-league">LOKA HRIS</div>
          <div class="sb-time">75'</div>
          <div class="sb-score">SKUAD 8 <em>vs</em> 11</div>
        </div>
        <div class="mini-watermark wm-tr"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="c433-bottom">
          <div class="c433-tag">MATCHDAY · STRATEGI TIM</div>
          <h1 class="c433-h1 f-cond">SKUAD TANPA CADANGAN?<br>SIAP KEDODORAN DI MENIT 75.</h1>
          <p class="c433-sub">${esc(s.sub)}</p>
        </div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'W1-02':
      return `<section class="slide grain c-f1-gp" data-file="${file}">
        <img class="photo-full" src="../assets/photos/f1-pitwall.jpg" alt="">
        <div class="scrim"></div>
        <div class="red-stripe"></div>
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">LOKA KASIR · 12.12 PREP</div>
        <div class="f1gp-wrap">
          <div class="f1gp-stat">
            <div class="f1gp-num f-cond">1.9s</div>
            <div class="f1gp-unit f-cond">REKOR PIT STOP F1.<br>ANTREAN KASIRMU?</div>
          </div>
          <div>
            <h1 class="f1gp-h1 f-cond">12.12 RAMAI.<br>JANGAN SAMPAI MACET DI KASIR.</h1>
            <p class="f1gp-foot">Pelanggan rela antre kalau cepat—bukan kalau kasirnya ikut bingung cari harga promo.</p>
          </div>
        </div>
        <div class="mini-watermark wm-bl">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'W1-03':
      return `<section class="slide grain c-gazzetta" data-file="${file}">
        <div class="gaz-mast">
          <div class="gaz-title f-serif">La Gazzetta Loka</div>
          <div class="gaz-meta">KAMIS, 3 DES 2026 · ACCOUNTING</div>
        </div>
        <div class="gaz-subbar">
          <span>EDISI MOTOGP &amp; ARUS KAS</span>
          <span>@LOKAKASIR.ID</span>
          <span>HARGA: GRATIS GESER →</span>
        </div>
        <h1 class="gaz-h1 f-serif">Miring 60° di Tikungan Biaya: Salah Hitung, Langsung Lowside!</h1>
        <div class="gaz-photo">
          <img src="../assets/photos/motogp-corner.jpg" alt="">
          <div class="gaz-stamp f-cond">LEAN ANGLE 60°</div>
        </div>
        <div class="gaz-deck">
          <div>Omzet kencang di lintasan lurus percuma kalau rem biaya dan bunga cicilan nggak dikontrol.</div>
          <div>Geser buat cek 3 angka wajib di pit board keuangan usahamu tiap pekan.</div>
        </div>
      </section>`

    case 'W1-04':
      return `<section class="slide c-comic-indie" data-file="${file}">
        <div class="ci-top">
          <h1 class="ci-h1 f-hand">“Diskonnya buat semua, kan?!”</h1>
          <div class="ci-ep">GENG LOKA · EPS 01</div>
        </div>
        ${comic.comicPanelGengLoka4Panel()}
        <div class="mini-watermark wm-bl" style="color:#111"><img src="${LOGO_MARK}" alt="">@lokakasir.id · KOMIK UMKM</div>
        <div class="mini-watermark wm-br" style="color:#111">GESER →</div>
      </section>`

    case 'W1-05':
      return `<section class="slide grain c-collage" data-file="${file}">
        <div class="col-top">
          <div class="col-chip">LOKA KASIR BILLING · RENTAL PS</div>
          <div class="col-led">01:30:00</div>
        </div>
        <h1 class="col-h1 f-futura">RENTAL PS<br><span>NAIK LEVEL.</span></h1>
        <div class="col-stage">
          <div class="col-polaroid">
            <div class="tape t1"></div>
            <img src="../assets/photos/ps5-controller.jpg" alt="">
          </div>
          <div class="sticker-oval">TIMER AUTO DI TV!</div>
        </div>
        <p class="col-sub">Lupakan stopwatch manual dan buku coretan. Timer TV, kasir, dan order cemilan nyambung otomatis.</p>
        <div class="mini-watermark wm-br" style="color:#111">GESER →</div>
      </section>`

    case 'W1-06':
      return `<section class="slide grain c-receipt" data-file="${file}">
        <img class="photo-full" src="../assets/photos/cafe-counter.jpg" alt="">
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">LOKA KASIR · JAM RAMAI</div>
        <div class="receipt-paper f-mono">
          <div class="rcp-head">
            <b>KITCHEN TICKET #042</b>
            <span>JUMAT, 4 DES 2026 · 12:14 WIB</span>
          </div>
          <div class="rcp-lines">
            <div class="rcp-line"><span>12x KOPI SUSU AREN</span><span>ANTRIAN #1</span></div>
            <div class="rcp-line"><span>8x NASI GORENG SPESIAL</span><span>ANTRIAN #2</span></div>
            <div class="rcp-line"><span>30x BOX MENDADAK (WA)</span><span>BARU MASUK!</span></div>
          </div>
          <div class="rcp-hl">“Bisa jadi sejam lagi, Kak?!”</div>
          <div class="rcp-stamp">BOSS FIGHT DAPUR</div>
          <div class="rcp-foot">JANGAN BILANG “IYA” SEBELUM CEK ANTREAN DAPUR · GESER →</div>
        </div>
      </section>`

    case 'W1-07':
      return `<section class="slide c-swiss-indie" data-file="${file}">
        <div class="sw-bar">
          <span>LOKA KASIR HRIS</span>
          <span>EDISI DATA UPAH</span>
          <span>@LOKAKASIR.ID</span>
        </div>
        <h1 class="sw-h1">Data upah rapi,<br>tim kerja <em>pakai hati.</em></h1>
        <div class="sw-art">${comic.flatIndieHrisHero()}</div>
        <p class="sw-foot">Dari slip gaji bulanan sampai arsip data karyawan—semuanya berawal dari catatan pemberi kerja yang rapi.</p>
        <div class="mini-watermark wm-br" style="color:#141414">GESER →</div>
      </section>`

    case 'W1-08':
      return `<section class="slide grain c-var-tv" data-file="${file}">
        <img class="photo-full" src="../assets/photos/football-var.jpg" alt="">
        <div class="scrim"></div>
        <div class="var-box">
          <div class="var-badge f-cond">VAR CHECK</div>
          <div class="var-status f-cond">CHECKING POSSIBLE PRICE MISMATCH…</div>
        </div>
        <div class="var-bottom">
          <div class="var-compare">
            <div class="vc-col"><b>POSTER DEPAN</b><span class="f-cond">Rp18.000</span></div>
            <div class="vc-vs f-cond">OFFSIDE!</div>
            <div class="vc-col red"><b>LAYAR KASIR</b><span class="f-cond">Rp20.000</span></div>
          </div>
          <h1 class="var-h1 f-cond">SELISIH Rp2.000 BISA BIKIN PELANGGAN KASIH KARTU MERAH.</h1>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'W1-09':
      return `<section class="slide grain c-wa-folk" data-file="${file}">
        <div class="fk-kicker">LOKA KASIR BILLING · DRAMA WEEKEND RENTAL PS</div>
        <h1 class="fk-h1">Weekend full-house.<br>Booking jangan nyasar.</h1>
        <div class="wa-phone">
          <div class="wa-bar">
            <span>Grup Rental PS · TV 01–08</span>
            <span style="color:#25d366;font-size:15px">ONLINE</span>
          </div>
          <div class="wa-chat">
            <div class="wa-msg in">
              <div class="wa-sender">Rombongan Mas Dimas</div>
              Bang, TV 4 udah aku keep jam 14.00 dari semalam kan? Ini kita udah di depan 😤
              <small>13:58</small>
            </div>
            <div class="wa-msg out">
              Waduh bentar Mas, tadi shift pagi nggak tulis di buku… TV 4 barusan dipakai orang 😭
              <small>13:59 ✓✓</small>
            </div>
            <div class="wa-msg in">
              <div class="wa-sender">Rombongan Mas Dimas</div>
              Yaudah kita pindah sebelah aja Bang.
              <small>14:00</small>
            </div>
          </div>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'W1-10':
      return `<section class="slide grain c-pricetag" data-file="${file}">
        <img class="photo-full" src="../../2026-nov-dec-v3/assets/art/035.png" alt="">
        <div class="pt-top">
          <div style="font-size:17px;font-weight:800;letter-spacing:.1em;color:#b91c1c;margin-bottom:8px">MUSIM HAMPERS DESEMBER · CEK HPP</div>
          <h1 class="pt-h1 f-serif">Hampers cantik.<br>Kotaknya sudah dihitung?</h1>
          <p class="pt-sub">Angka di label adalah contoh hitungan biaya kemasan yang sering lupa masuk modal.</p>
        </div>
        <div class="price-tag" style="top:540px;right:64px;transform:rotate(4deg)">
          <b>KOTAK RIGID</b><span>Rp16.000</span>
        </div>
        <div class="price-tag" style="top:770px;left:56px;transform:rotate(-5deg)">
          <b>ISI KUE &amp; TOPLES</b><span>Rp65.000</span>
        </div>
        <div class="price-tag" style="bottom:145px;right:78px;transform:rotate(-3deg)">
          <b>PITA + KARTU + BAG</b><span>Rp11.000</span>
        </div>
        <div class="mini-watermark wm-bl" style="color:#1c1917"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#1c1917">GESER →</div>
      </section>`

    case 'W1-11':
      return `<section class="slide grain c-slam" data-file="${file}">
        <img class="photo-full" src="../assets/photos/basketball-dunk.jpg" alt="">
        <div class="scrim"></div>
        <div class="slam-bg-type f-cond">Q4</div>
        <div class="slam-clock">
          <b class="f-cond">24</b>
          <span>SHOT CLOCK</span>
        </div>
        <div class="slam-bottom">
          <div style="display:inline-block;background:#f97316;color:#fff;padding:6px 16px;font-weight:900;font-size:17px;letter-spacing:.1em;margin-bottom:14px">LOKA KASIR HRIS · PAYROLL 2027</div>
          <h1 class="slam-h1 f-cond">SIAPKAN GAME PLAN<br>PAYROLL 2027 SEBELUM BUZZER!</h1>
          <p class="slam-sub">${esc(s.sub)}</p>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'W1-12':
      return `<section class="slide grain c-f1-radio" data-file="${file}">
        <img class="photo-full" src="../assets/photos/f1-racecar.jpg" alt="">
        <div class="scrim"></div>
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">LOKA KASIR · EVALUASI DESEMBER</div>
        <div class="radio-card">
          <div class="radio-head">
            <div class="radio-team f-cond">OWNER #01</div>
            <div class="radio-tag f-cond">TEAM RADIO</div>
          </div>
          <div class="radio-wave">
            <span style="height:22%"></span><span style="height:68%"></span><span style="height:40%"></span>
            <span style="height:95%"></span><span style="height:55%"></span><span style="height:82%"></span>
            <span style="height:30%"></span><span style="height:100%"></span><span style="height:60%"></span>
            <span style="height:44%"></span><span style="height:88%"></span><span style="height:32%"></span>
            <span style="height:74%"></span><span style="height:50%"></span><span style="height:90%"></span>
            <span style="height:28%"></span><span style="height:64%"></span><span style="height:38%"></span>
          </div>
          <div class="radio-q">“Minggu pertama Desember sepi nih. Kita ganti semua menu sekaligus aja?”</div>
          <div class="radio-a">PIT WALL: “Negative. Baca telemetri jam ramai &amp; menu laris dulu, jangan panik.”</div>
        </div>
        <div class="mini-watermark wm-bl">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'W1-13':
      return `<section class="slide grain c-audit-folder" data-file="${file}">
        <div class="af-tab-row">
          <div class="af-tab f-mono">CASE FILE #08 · ACCOUNTING</div>
          <div class="af-stamp f-cond">AUDIT TRAIL</div>
        </div>
        <h1 class="af-h1">Angka berubah sendiri?<br>Jejak audit nggak bisa bohong.</h1>
        <div class="af-art">${comic.comicPointing3Way()}</div>
        <p class="af-foot">Kalau semua pakai 1 akun bersama di spreadsheet polos, akhir bulan cuma jadi drama saling tunjuk.</p>
        <div class="mini-watermark wm-bl" style="color:#18181b"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#18181b">GESER →</div>
      </section>`

    case 'W1-14':
      return `<section class="slide grain c-motogp-tower" data-file="${file}">
        <img class="photo-full" src="../assets/photos/motogp-corner.jpg" alt="">
        <div class="scrim"></div>
        <div class="mgp-tower">
          <div class="mgp-th f-cond">MOTOGP · FREE PRACTICE</div>
          <div class="mgp-row"><span class="mgp-pos p1">FP1</span><span>5 TRANSAKSI SIMULASI</span></div>
          <div class="mgp-row"><span class="mgp-pos">FP2</span><span>DISKON &amp; BATAL ITEM</span></div>
          <div class="mgp-row"><span class="mgp-pos">FP3</span><span>BUKA &amp; TUTUP LACI</span></div>
        </div>
        <div class="mini-watermark wm-tr"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mgp-bottom">
          <h1 class="mgp-h1 f-cond">MOTOGP AJA ADA FREE PRACTICE.<br>KASIR BARU LANGSUNG RACE?!</h1>
          <p class="mgp-sub">${esc(s.sub)}</p>
        </div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`
  }
}

function renderInnerSlide(post, slide, idx, total) {
  const file = `media/${post.code}/s${idx + 1}.jpg`
  const st = STYLE_MAP[post.code]
  const num = `0${idx + 1} / 0${total}`

  if (slide.kind === 'story') {
    let visual = ''
    if (st.custom2 === 'paper-mess') {
      visual = `<div class="in-photo" style="border-width:4px">${comic.flatIndiePaperMess()}</div>`
    } else if (st.custom2 === 'gazzetta-chart') {
      visual = `<div class="in-photo" style="background:#fff7f0;color:#161412;padding:32px 36px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;justify-content:space-between;border-bottom:3px solid #161412;padding-bottom:10px;font-family:Georgia,serif;font-weight:900;font-size:22px">
          <span>GRAFIK CONTOH · OMZET VS SISA KAS</span><span style="color:#c8102e">DESEMBER</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px;margin:16px 0">
          <div><div style="font-weight:800;font-size:19px;margin-bottom:6px">OMZET NAIK (+30%)</div><div style="height:44px;width:94%;background:#161412;color:#fff;display:flex;align-items:center;padding-left:16px;font-weight:800;font-size:20px">KELIHATAN KENCANG</div></div>
          <div><div style="font-weight:800;font-size:19px;margin-bottom:6px">BEBAN BAHAN + BUNGA + DISKON</div><div style="height:44px;width:82%;background:#c8102e;color:#fff;display:flex;align-items:center;padding-left:16px;font-weight:800;font-size:20px">MAKAN MARGIN DIAM-DIAM</div></div>
          <div><div style="font-weight:800;font-size:19px;margin-bottom:6px">SISA KAS BERSIH</div><div style="height:44px;width:16%;background:#f59e0b;color:#111;display:flex;align-items:center;padding-left:14px;font-weight:900;font-size:20px">TIPIS!</div></div>
        </div>
        <div style="font-size:16px;font-weight:700;color:#57534e">*Ilustrasi contoh untuk pembacaan arus kas usaha.</div>
      </div>`
    } else if (st.custom2 === 'var-replay') {
      visual = `<div class="in-photo" style="background:#0a0e18;padding:30px;display:flex;flex-direction:column;justify-content:space-between;border-color:#ffe600">
        <div style="display:flex;justify-content:space-between;font-family:Courier New,monospace;font-weight:900;font-size:18px;color:#ffe600">
          <span>● VAR REPLAY · CAM 02 (MEJA KASIR)</span><span>00:02:14</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;flex:1;align-items:center;margin:18px 0">
          <div style="background:#fff;color:#111;padding:28px;border:5px solid #22c55e;text-align:center">
            <div style="font-size:16px;font-weight:800;letter-spacing:.1em;color:#15803d">BANNER DEPAN TOKO</div>
            <div style="font-family:DIN Condensed,Impact,sans-serif;font-size:88px;line-height:1;margin:10px 0">Rp18.000</div>
            <div style="font-size:18px;font-weight:700;color:#475569">Harga bulan lalu (lupa dicopot)</div>
          </div>
          <div style="background:#1e293b;color:#fff;padding:28px;border:5px solid #ef4444;text-align:center">
            <div style="font-size:16px;font-weight:800;letter-spacing:.1em;color:#fca5a5">LAYAR KASIR &amp; STRUK</div>
            <div style="font-family:DIN Condensed,Impact,sans-serif;font-size:88px;line-height:1;margin:10px 0;color:#f87171">Rp20.000</div>
            <div style="font-size:18px;font-weight:700;color:#cbd5e1">Harga baru (baru di-update)</div>
          </div>
        </div>
        <div style="background:#dc2626;color:#fff;text-align:center;padding:12px;font-family:DIN Condensed,Impact,sans-serif;font-size:30px;letter-spacing:.08em">KEPUTUSAN VAR: PELANGGAN KECEWA · KARTU MERAH KEPERCAYAAN</div>
      </div>`
    } else if (st.custom2 === 'hpp-notebook') {
      visual = `<div class="in-photo" style="background:repeating-linear-gradient(180deg,#fffef8 0 46px,#dbeafe 46px 48px);color:#1e293b;padding:30px 40px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:center;gap:14px">
        <div style="font-weight:900;font-size:24px;color:#b91c1c;border-bottom:3px solid #b91c1c;padding-bottom:6px">CATATAN CONTOH HITUNGAN HPP HAMPERS</div>
        <div style="display:flex;justify-content:space-between;font-size:24px;font-weight:700"><span>Harga Jual Paket</span><span>Rp100.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700"><span>- Isi kue &amp; toples</span><span>Rp65.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700;color:#b91c1c"><span>- Kotak rigid (sering lupa!)</span><span>Rp16.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700;color:#b91c1c"><span>- Pita + kartu ucapan</span><span>Rp5.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700;color:#b91c1c"><span>- Paper bag + bubble wrap</span><span>Rp6.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:28px;font-weight:900;background:#fef08a;padding:10px 14px;border:3px solid #111"><span>SISA BERSIH SEBELUM ONGKIR</span><span>Rp8.000</span></div>
      </div>`
    } else if (st.custom2 === 'spreadsheet-mystery') {
      visual = `<div class="in-photo" style="background:#fff;color:#111;padding:28px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;justify-content:space-between;background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:18px">
          <span>LAPORAN_KAS_FINAL_REVISI3.XLSX</span><span>USER: ADMIN_TOKO</span>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:20px;font-weight:700;margin:14px 0">
          <tr style="background:#f1f5f9"><th style="border:2px solid #111;padding:12px;text-align:left">TGL</th><th style="border:2px solid #111;padding:12px;text-align:left">KETERANGAN</th><th style="border:2px solid #111;padding:12px;text-align:right">NOMINAL</th><th style="border:2px solid #111;padding:12px">DIEDIT OLEH</th></tr>
          <tr><td style="border:2px solid #111;padding:12px">03/12</td><td style="border:2px solid #111;padding:12px">Setoran Kasir</td><td style="border:2px solid #111;padding:12px;text-align:right">Rp4.200.000</td><td style="border:2px solid #111;padding:12px;text-align:center">???</td></tr>
          <tr style="background:#fee2e2;color:#b91c1c"><td style="border:2px solid #111;padding:12px">04/12</td><td style="border:2px solid #111;padding:12px">Koreksi Saldo</td><td style="border:2px solid #111;padding:12px;text-align:right">-Rp1.500.000</td><td style="border:2px solid #111;padding:12px;text-align:center">TIDAK TERCATAT!</td></tr>
          <tr><td style="border:2px solid #111;padding:12px">05/12</td><td style="border:2px solid #111;padding:12px">Belanja Bahan</td><td style="border:2px solid #111;padding:12px;text-align:right">Rp1.850.000</td><td style="border:2px solid #111;padding:12px;text-align:center">???</td></tr>
        </table>
        <div style="background:#fef08a;border:3px solid #111;padding:12px 16px;font-weight:900;font-size:19px">↑ Contoh spreadsheet tanpa audit log: angka hilang, tim saling curiga.</div>
      </div>`
    } else if (st.custom2 === 'comic-zoom') {
      visual = `<div class="in-photo" style="background:#FFF3C4;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:36px;text-align:center;gap:14px">
        <div style="background:#FF3B30;color:#FFE600;font-family:Impact,sans-serif;font-size:108px;line-height:0.95;padding:18px 44px;border:6px solid #111;box-shadow:10px 10px 0 #111">DISKON 30%*</div>
        <div style="font-family:Courier New,monospace;font-size:13px;color:#64748b;margin-top:16px">*hanya berlaku untuk pembelian es teh tawar ukuran S jam 07.01–07.05 khusus hari Selasa</div>
        <div style="font-size:24px;font-weight:800;color:#111;margin-top:8px">↑ Syarat sekecil ini sumber keributan di meja kasir ↑</div>
      </div>`
    } else {
      visual = `<div class="in-photo"><img src="${st.photo2}" alt=""></div>`
    }

    return `<section class="slide grain ${st.mode}" style="--acc:${st.acc}" data-file="${file}">
      <div class="in-head">
        <span class="in-head-l">${esc(post.product)} · ${esc(slide.tag)}</span>
        <span class="in-head-r">${num}</span>
      </div>
      <div class="in-stage">
        <h2 class="in-h2">${esc(slide.headline)}</h2>
        ${visual}
        <div class="in-quote">${esc(slide.callout)}</div>
        <p class="in-body">${esc(slide.body)}</p>
      </div>
      <div class="in-foot"><span>@lokakasir.id</span><span>Geser →</span></div>
    </section>`
  }

  if (slide.kind === 'tactics') {
    const pts = slide.points.map(([t, d], i) => `
      <div class="in-pt">
        <div class="in-pt-n">0${i + 1}</div>
        <div>
          <div class="in-pt-t">${esc(t)}</div>
          <div class="in-pt-d">${esc(d)}</div>
        </div>
      </div>`).join('')
    return `<section class="slide grain ${st.mode}" style="--acc:${st.acc}" data-file="${file}">
      <div class="in-head">
        <span class="in-head-l">${esc(post.product)} · ${esc(slide.tag)}</span>
        <span class="in-head-r">${num}</span>
      </div>
      <div class="in-stage">
        <h2 class="in-h2">${esc(slide.headline)}</h2>
        <div class="in-points">${pts}</div>
      </div>
      <div class="in-foot"><span>@lokakasir.id</span><span>Geser →</span></div>
    </section>`
  }

  // product
  return `<section class="slide grain ${st.mode}" style="--acc:${st.acc}" data-file="${file}">
    <div class="in-head">
      <span class="in-head-l">${esc(post.product)} · ${esc(slide.tag)}</span>
      <span class="in-head-r">${num}</span>
    </div>
    <div class="in-stage">
      <h2 class="in-h2">${esc(slide.headline)}</h2>
      <p class="in-body">${esc(slide.body)}</p>
      <div class="in-shot-box">
        <div class="in-shot-img"><img src="../${slide.shot}" alt=""></div>
        <div class="in-shot-cap">${esc(slide.shotCaption)}</div>
      </div>
      <div class="in-cta ${st.darkInk ? 'dark-ink' : ''}">
        <span>${esc(slide.cta)}</span>
        <span>Cek Bio →</span>
      </div>
    </div>
    <div class="in-foot"><span>@lokakasir.id</span><span>Simpan &amp; Share</span></div>
  </section>`
}

const plan = []
for (const post of posts) {
  assert(charCount(post.caption) <= 2200, `${post.code}: caption > 2200`)
  assert(countHashtags(post.caption) <= 5, `${post.code}: hashtags > 5`)
  assert(charCount(post.threads) <= 500, `${post.code}: threads > 500`)

  fs.mkdirSync(path.join(root, 'media', post.code), { recursive: true })
  const slidesHtml = post.slides.map((s, i) =>
    i === 0 ? renderCover(post, `media/${post.code}/s1.jpg`) : renderInnerSlide(post, s, i, post.slides.length),
  ).join('\n')

  fs.writeFileSync(path.join(pagesDir, `${post.code}.html`), `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>${esc(post.code)} · ${esc(post.title)}</title>
  <link rel="stylesheet" href="../slides-v2.css">
</head>
<body>
${slidesHtml}
</body>
</html>`)

  plan.push({
    code: post.code,
    id: post.id,
    scheduled_at: post.scheduled_at,
    dateLabel: post.dateLabel,
    product: post.product,
    styleLabel: STYLE_MAP[post.code].label,
    title: post.title,
    caption: post.caption,
    threads_text: post.threads,
    threads_enabled: true,
    files: post.slides.map((_, i) => `media/${post.code}/s${i + 1}.jpg`),
  })
}

fs.writeFileSync(path.join(root, 'plan-w1.json'), JSON.stringify(plan, null, 2) + '\n')

// Galeri preview HTML lengkap 14 posting (56 slide)
const cards = plan.map(p => `
  <article class="post-card">
    <div class="post-meta">
      <div>
        <span class="badge">${esc(p.code)}</span>
        <span class="badge prod">${esc(p.product)}</span>
        <span class="badge style">${esc(p.styleLabel)}</span>
      </div>
      <span class="sched">${esc(p.dateLabel)}</span>
    </div>
    <h2>${esc(p.title)}</h2>
    <div class="slides-row">
      ${p.files.map((f, i) => `<a href="${f}" target="_blank"><img loading="lazy" src="${f}" alt="${esc(p.code)} slide ${i + 1}"></a>`).join('')}
    </div>
    <details>
      <summary>Lihat Caption Instagram (${charCount(p.caption)} kar, ${countHashtags(p.caption)} hashtag) &amp; Teks Threads (${charCount(p.threads_text)} kar)</summary>
      <div class="copy-grid">
        <div><h4>Instagram Caption</h4><pre>${esc(p.caption)}</pre></div>
        <div><h4>Threads</h4><pre>${esc(p.threads_text)}</pre></div>
      </div>
    </details>
  </article>`).join('\n')

fs.writeFileSync(path.join(root, 'index.html'), `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Preview Batch Minggu 1 v2 (Anti-AI-Slop · 14 Gaya Unik) · @lokakasir.id</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #0d0e12; color: #f8fafc; padding: 32px; }
    header { max-width: 1320px; margin: 0 auto 32px; }
    h1 { margin: 0 0 8px; font-size: 32px; }
    .lead { color: #94a3b8; font-size: 16px; margin: 0; }
    main { max-width: 1320px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px; }
    .post-card { background: #16181f; border: 1px solid rgba(255,255,255,0.1); border-radius: 18px; padding: 22px; }
    .post-meta { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }
    .badge { display: inline-block; padding: 5px 11px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #1d4ed8; color: #fff; margin-right: 6px; }
    .badge.prod { background: #0f766e; }
    .badge.style { background: #b91c1c; }
    .sched { color: #cbd5e1; font-size: 13px; font-weight: 600; }
    h2 { margin: 0 0 16px; font-size: 20px; }
    .slides-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
    .slides-row img { width: 100%; height: auto; border-radius: 10px; display: block; border: 1px solid rgba(255,255,255,0.14); }
    details { margin-top: 14px; background: #0d0e12; border-radius: 10px; padding: 12px 16px; }
    summary { cursor: pointer; font-weight: 700; color: #93c5fd; font-size: 14px; }
    .copy-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 18px; margin-top: 12px; }
    pre { white-space: pre-wrap; font-family: inherit; font-size: 13px; line-height: 1.5; color: #e2e8f0; margin: 6px 0 0; }
    h4 { margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: #fbbf24; }
  </style>
</head>
<body>
  <header>
    <h1>Loka Kasir Dobrak v2 · 14 Posting Minggu 1 (2–8 Des 2026) · 100% Editorial, Komik Indie &amp; Organik</h1>
    <p class="lead">56 slide 1080×1350 · 14 desain sampul berbeda total: Foto F1/MotoGP/Bola/Basket asli + Komik 4-panel flat + Struk thermal + Chat WA + VAR Check + F1 Team Radio + Koran Gazzetta + Stiker kolase.</p>
  </header>
  <main>${cards}</main>
</body>
</html>`)

console.log(`Built ALL ${plan.length} posts (${plan.length * 4} slides) -> .pages-v2/, plan-w1.json, index.html`)
