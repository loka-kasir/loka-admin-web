// Membangun seluruh 48 posting Batch Minggu 2–4 (9 Des 2026 – 1 Jan 2027 · 192 slide 1080×1350)
// dengan 18 gaya visual anti-AI-slop + validasi ketat SOCIAL_LIMITS.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const w2 = require('./week2-data.cjs')
const w3 = require('./week3-data.cjs')
const w4 = require('./week4-data.cjs')
const comicExtra = require('./comic-art-extra.cjs')

const posts = [...w2, ...w3, ...w4]
const root = __dirname
const pagesDir = path.join(root, '.pages-w234')
fs.mkdirSync(pagesDir, { recursive: true })

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const countHashtags = text => (text.match(/#[\p{L}\p{N}_]+/gu) ?? []).length
const charCount = text => Array.from(text).length
const LOGO_MARK = '../../2026-billing-launch/assets/lokakasir-mark.svg'

const MODE_BY_STYLE = {
  'motogp-tower': { mode: 'inner-dark', acc: '#ff2d20', darkInk: false },
  '433-matchday': { mode: 'inner-dark', acc: '#00e676', darkInk: true },
  'iphone-notes': { mode: 'inner-light', acc: '#d97706', darkInk: false },
  'comic-scene': { mode: 'inner-comic', acc: '#ff3b30', darkInk: false },
  'audit-folder': { mode: 'inner-comic', acc: '#dc2626', darkInk: false },
  'f1-gp-poster': { mode: 'inner-dark', acc: '#e10600', darkInk: false },
  'collage-sticker': { mode: 'inner-light', acc: '#2563eb', darkInk: false },
  'var-check': { mode: 'inner-dark', acc: '#ffe600', darkInk: true },
  'chat-wa': { mode: 'inner-dark', acc: '#2563eb', darkInk: false },
  'slam-cover': { mode: 'inner-dark', acc: '#f97316', darkInk: false },
  'f1-radio': { mode: 'inner-dark', acc: '#e10600', darkInk: false },
  'swiss-indie': { mode: 'inner-light', acc: '#16a34a', darkInk: false },
  'gazzetta': { mode: 'inner-paper', acc: '#c8102e', darkInk: false },
  'boxing-fight': { mode: 'inner-dark', acc: '#dc2626', darkInk: false },
  'starter-pack': { mode: 'inner-light', acc: '#111827', darkInk: false },
  'pricetag-collage': { mode: 'inner-light', acc: '#b91c1c', darkInk: false },
  'receipt-thermal': { mode: 'inner-light', acc: '#dc2626', darkInk: false },
  'holiday-editorial': { mode: 'inner-paper', acc: '#92400e', darkInk: false },
}

function renderCustomVector(kind) {
  switch (kind) {
    case 'shift-mismatch':
      return `<div class="indie-art-frame" style="background:#fff;padding:26px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between;color:#111">
        <div style="background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:19px;display:flex;justify-content:space-between"><span>REKAP SHIFT RENTAL PS</span><span>LACI VS CATATAN</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;margin:16px 0">
          <div style="border:4px solid #111;padding:20px;background:#f8fafc;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#475569">CATATAN BUKU TULIS</b><span style="font-size:44px;font-weight:900">Rp645.000</span><small style="font-size:16px">TV 03 nyebrang shift?</small></div>
          <div style="border:4px solid #dc2626;padding:20px;background:#fee2e2;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#b91c1c">UANG TUNAI DI LACI</b><span style="font-size:44px;font-weight:900;color:#b91c1c">Rp600.000</span><small style="font-size:16px">Selisih -Rp45.000!</small></div>
        </div>
        <div style="background:#fef08a;border:3px solid #111;padding:12px 16px;font-weight:900;font-size:18px">Contoh hitungan: tanpa rekap shift digital, ganti jaga selalu rawan selisih.</div>
      </div>`
    case 'efaktur-check':
      return `<div class="indie-art-frame" style="background:#fff;padding:28px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between;color:#111">
        <div style="background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:18px">PRE-UPLOAD VALIDATION · e-FAKTUR</div>
        <div style="display:flex;flex-direction:column;gap:14px;margin:14px 0;font-size:21px;font-weight:800">
          <div style="padding:14px 18px;border:3px solid #16a34a;background:#dcfce7;display:flex;justify-content:space-between"><span>NPWP 16 DIGIT LAWAN TRANSAKSI</span><span>OK ✓</span></div>
          <div style="padding:14px 18px;border:3px solid #dc2626;background:#fee2e2;color:#b91c1c;display:flex;justify-content:space-between"><span>DPP + PPN VS NOTA PENJUALAN</span><span>BEDA Rp11.000!</span></div>
          <div style="padding:14px 18px;border:3px solid #16a34a;background:#dcfce7;display:flex;justify-content:space-between"><span>MASA PAJAK &amp; TANGGAL FAKTUR</span><span>OK ✓</span></div>
        </div>
        <div style="font-size:17px;font-weight:800;color:#475569">Cek 3 menit sebelum upload → bebas lembur bikin faktur pengganti.</div>
      </div>`
    case 'twin-hampers':
      return comicExtra.comicScene({
        bg: '#FFF8E7', badge: 'MEJA PICKUP · H-2',
        leftTalk: '“Ini punya Bu Rina kan?”', rightTalk: '“Lah kok nggak ada nama?!”',
        centerLabel: 'DUA KOTAK KEMBAR', prop: 'twin-boxes',
      })
    case 'cash-shortage':
      return `<div class="indie-art-frame" style="background:#fff;padding:28px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between;color:#111">
        <div style="background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:18px">AUDIT CEPAT SELISIH LACI (-Rp50.000)</div>
        <div style="display:flex;flex-direction:column;gap:14px;margin:14px 0;font-size:21px;font-weight:800">
          <div style="padding:14px 18px;border:3px solid #111;background:#fef08a">1. QRIS salah klik jadi Tunai? → CEK MUTASI HP</div>
          <div style="padding:14px 18px;border:3px solid #111;background:#dbeafe">2. Beli es batu / galon dari laci? → CEK BON KAS KELUAR</div>
          <div style="padding:14px 18px;border:3px solid #111;background:#dcfce7">3. Pesanan batal belum di-void? → CEK RIWAYAT</div>
        </div>
        <div style="font-size:18px;font-weight:800;color:#b91c1c">Cek 3 pos ini dulu sebelum menuduh siapa pun!</div>
      </div>`
    case 'member-card':
      return `<div class="indie-art-frame" style="background:#F2EFE9;border:4px solid #141414;display:flex;align-items:center;justify-content:center;padding:36px">
        <div style="width:760px;height:400px;border-radius:24px;background:#111827;color:#fff;padding:38px 44px;display:flex;flex-direction:column;justify-content:space-between;border:5px solid #141414;box-shadow:14px 14px 0 #16a34a">
          <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:20px;font-weight:800;letter-spacing:.12em;color:#86efac">MEMBER CARD · LOKA BILLING</span><span style="background:#22c55e;color:#052018;padding:6px 14px;border-radius:999px;font-weight:900;font-size:16px">AKTIF</span></div>
          <div><div style="font-size:18px;opacity:.7;letter-spacing:.08em">SISA SALDO DEPOSIT JAM</div><div style="font-family:DIN Condensed,Impact,sans-serif;font-size:96px;line-height:0.95;color:#fde047">06 JAM 30 MENIT</div></div>
          <div style="display:flex;justify-content:space-between;font-family:Courier New,monospace;font-size:20px;color:#cbd5e1"><span>RAMA PRATAMA · #MB-042</span><span>AUTO-POTONG DI TV</span></div>
        </div>
      </div>`
    case 'loyal-customer':
      return `<div class="indie-art-frame" style="background:#F2EFE9;border:4px solid #141414;display:flex;flex-direction:column;justify-content:center;gap:20px;padding:38px 44px">
        <div style="align-self:flex-start;background:#fff;border:4px solid #141414;box-shadow:8px 8px 0 #141414;padding:22px 28px;font-size:27px;font-weight:800;max-width:78%">“Kak, kok sering banget mampir ke sini? Paling suka apanya sih?”</div>
        <div style="align-self:flex-end;background:#d9f99d;border:4px solid #141414;box-shadow:8px 8px 0 #141414;padding:22px 28px;font-size:27px;font-weight:800;max-width:82%">“Jujur, kasirnya selalu ramah, kopinya konsisten, dan antreannya cepet banget!”</div>
        <div style="font-family:Courier New,monospace;font-size:19px;font-weight:800;color:#475569;text-align:center;margin-top:8px">↑ Riset pasar paling akurat &amp; gratis buat strategi 2027 ↑</div>
      </div>`
    default:
      return ''
  }
}

function renderCustomS2(kind) {
  switch (kind) {
    case 'topup-chart':
      return `<div class="in-photo" style="background:#fff7f0;color:#161412;padding:30px 36px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="border-bottom:3px solid #161412;padding-bottom:10px;font-family:Georgia,serif;font-weight:900;font-size:22px;display:flex;justify-content:space-between"><span>CONTOH · PEMBAGIAN TOP-UP Rp500.000</span><span style="color:#c8102e">BUKAN LABA PENUH</span></div>
        <div style="display:flex;flex-direction:column;gap:18px;margin:14px 0">
          <div><div style="font-weight:800;font-size:19px;margin-bottom:6px">UANG MASUK HARI INI (TOP-UP / DP)</div><div style="height:44px;width:96%;background:#161412;color:#fff;display:flex;align-items:center;padding-left:16px;font-weight:800;font-size:20px">Rp500.000 DI REKENING</div></div>
          <div><div style="font-weight:800;font-size:19px;margin-bottom:6px">WAJIB DISISIHKAN UNTUK BAHAN &amp; LAYANAN NANTI</div><div style="height:44px;width:68%;background:#c8102e;color:#fff;display:flex;align-items:center;padding-left:16px;font-weight:800;font-size:20px">Rp350.000 (MODAL LAYANAN)</div></div>
          <div><div style="font-weight:800;font-size:19px;margin-bottom:6px">BARU JADI HASIL JUALAN NYATA SAAT DIPAKAI</div><div style="height:44px;width:30%;background:#16a34a;color:#fff;display:flex;align-items:center;padding-left:14px;font-weight:800;font-size:20px">BERTAHAP</div></div>
        </div>
        <div style="font-size:16px;font-weight:700;color:#57534e">*Contoh hitungan untuk menjaga kesehatan arus kas usaha.</div>
      </div>`
    case 'laris-vs-untung':
      return `<div class="in-photo" style="background:#fff7f0;color:#161412;padding:30px 36px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="border-bottom:3px solid #161412;padding-bottom:10px;font-family:Georgia,serif;font-weight:900;font-size:22px;display:flex;justify-content:space-between"><span>CONTOH · LARIS VS UNTUNG</span><span style="color:#c8102e">DATA 2026</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;flex:1;margin:16px 0">
          <div style="border:4px solid #161412;padding:24px;background:#fff;display:flex;flex-direction:column;justify-content:center;gap:10px"><b style="font-size:18px;color:#57534e">MENU A · SUPER LARIS</b><span style="font-family:DIN Condensed,Impact,sans-serif;font-size:66px;line-height:.95">100 PORSI</span><span style="font-size:20px;font-weight:700">Untung Rp1.500 / porsi</span><div style="background:#fef08a;padding:10px 14px;font-weight:900;font-size:24px">Total: Rp150.000</div></div>
          <div style="border:4px solid #16a34a;padding:24px;background:#dcfce7;display:flex;flex-direction:column;justify-content:center;gap:10px"><b style="font-size:18px;color:#166534">MENU B · PENCETAK LABA</b><span style="font-family:DIN Condensed,Impact,sans-serif;font-size:66px;line-height:.95;color:#166534">30 PORSI</span><span style="font-size:20px;font-weight:700">Untung Rp15.000 / porsi</span><div style="background:#16a34a;color:#fff;padding:10px 14px;font-weight:900;font-size:24px">Total: Rp450.000!</div></div>
        </div>
        <div style="font-size:16px;font-weight:700;color:#57534e">*Contoh hitungan—pasangkan keduanya lewat paket bundling di 2027!</div>
      </div>`
    case 'consignment-note':
      return `<div class="in-photo" style="background:repeating-linear-gradient(180deg,#fffef8 0 46px,#dbeafe 46px 48px);color:#1e293b;padding:30px 40px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:center;gap:14px">
        <div style="font-weight:900;font-size:23px;color:#b91c1c;border-bottom:3px solid #b91c1c;padding-bottom:6px">CONTOH REKAP BARANG TITIPAN (MINGGUAN)</div>
        <div style="display:flex;justify-content:space-between;font-size:23px;font-weight:700"><span>Kue Kering Titipan (terjual 35 bks)</span><span>Rp700.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700;color:#b91c1c"><span>- Hak pemilik barang (80%)</span><span>Rp560.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:26px;font-weight:900;background:#dcfce7;padding:10px 14px;border:3px solid #111"><span>KOMISI TOKO NYATA (20%)</span><span>Rp140.000</span></div>
        <div style="font-size:18px;font-weight:700;color:#475569">↑ Jangan anggap Rp700.000 itu omzet bersih toko sendiri!</div>
      </div>`
    case 'paket-12rb':
      return `<div class="in-photo" style="background:repeating-linear-gradient(180deg,#fffef8 0 46px,#dbeafe 46px 48px);color:#1e293b;padding:30px 40px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:center;gap:14px">
        <div style="font-weight:900;font-size:23px;color:#b91c1c;border-bottom:3px solid #b91c1c;padding-bottom:6px">CONTOH HITUNGAN PAKET Rp12.000 GRATIS MINUM</div>
        <div style="display:flex;justify-content:space-between;font-size:23px;font-weight:700"><span>Harga Jual Paket</span><span>Rp12.000</span></div>
        <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700"><span>- Modal makanan utama</span><span>Rp7.500</span></div>
        <div style="display:flex;justify-content:space-between;font-size:22px;font-weight:700;color:#b91c1c"><span>- “Gratis” es teh + cup + sedotan + es</span><span>Rp2.800</span></div>
        <div style="display:flex;justify-content:space-between;font-size:26px;font-weight:900;background:#fef08a;padding:10px 14px;border:3px solid #111"><span>SISA SEBELUM LISTRIK &amp; SEWA</span><span>Rp1.700</span></div>
      </div>`
    default:
      return ''
  }
}

function renderCover(p, file) {
  const c = p.cover
  switch (p.style) {
    case 'motogp-tower':
      return `<section class="slide grain c-motogp-tower" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="mgp-tower">
          <div class="mgp-th f-cond">${esc(c.towerHead)}</div>
          ${c.rows.map(([pos, txt], i) => `<div class="mgp-row"><span class="mgp-pos ${i === 0 ? 'p1' : ''}">${esc(pos)}</span><span>${esc(txt)}</span></div>`).join('')}
        </div>
        <div class="mini-watermark wm-tr"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mgp-bottom">
          <h1 class="mgp-h1 f-cond">${c.h1}</h1>
          <p class="mgp-sub">${esc(c.sub)}</p>
        </div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case '433-matchday':
      return `<section class="slide grain c-football-433" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="scorebug">
          <div class="sb-league">${esc(c.league)}</div>
          <div class="sb-time">${esc(c.time)}</div>
          <div class="sb-score">${esc(c.score)}</div>
        </div>
        <div class="mini-watermark wm-tr"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="c433-bottom">
          <div class="c433-tag">${esc(c.tag)}</div>
          <h1 class="c433-h1 f-cond">${c.h1}</h1>
          <p class="c433-sub">${esc(c.sub)}</p>
        </div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'iphone-notes':
      return `<section class="slide c-notes" data-file="${file}">
        <div class="nt-top"><span>‹ ${esc(c.folder)}</span><span>Selesai</span></div>
        <div class="nt-date">${esc(c.date)}</div>
        <h1 class="nt-h1">${esc(c.h1)}</h1>
        <div class="nt-list">
          ${c.items.map(it => `<div class="nt-item"><span class="nt-check"></span><span>${esc(it)}</span></div>`).join('')}
        </div>
        <div class="mini-watermark wm-bl" style="color:#78716c"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#d97706">GESER →</div>
      </section>`

    case 'comic-scene':
      return `<section class="slide c-comic-indie" data-file="${file}">
        <div class="ci-top">
          <h1 class="ci-h1 f-hand">${esc(c.h1)}</h1>
          <div class="ci-ep">${esc(p.comic.badge)}</div>
        </div>
        <div style="flex:1;min-height:0">${comicExtra.comicScene(p.comic)}</div>
        <p style="font-size:24px;font-weight:700;color:#1f2937;line-height:1.35">${esc(c.sub)}</p>
        <div class="mini-watermark wm-bl" style="color:#111"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#111">GESER →</div>
      </section>`

    case 'audit-folder':
      return `<section class="slide grain c-audit-folder" data-file="${file}">
        <div class="af-tab-row">
          <div class="af-tab f-mono">${esc(c.tab)}</div>
          <div class="af-stamp f-cond">${esc(c.stamp)}</div>
        </div>
        <h1 class="af-h1">${esc(c.h1)}</h1>
        <div class="af-art">${renderCustomVector(p.customArt)}</div>
        <p class="af-foot">${esc(c.sub)}</p>
        <div class="mini-watermark wm-bl" style="color:#18181b"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#18181b">GESER →</div>
      </section>`

    case 'f1-gp-poster':
      return `<section class="slide grain c-f1-gp" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="red-stripe"></div>
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">${esc(p.product)}</div>
        <div class="f1gp-wrap">
          <div class="f1gp-stat">
            <div class="f1gp-num f-cond">${esc(c.num)}</div>
            <div class="f1gp-unit f-cond">${c.unit}</div>
          </div>
          <div>
            <h1 class="f1gp-h1 f-cond">${c.h1}</h1>
            <p class="f1gp-foot">${esc(c.foot)}</p>
          </div>
        </div>
        <div class="mini-watermark wm-bl">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'collage-sticker':
      return `<section class="slide grain c-collage" data-file="${file}">
        <div class="col-top">
          <div class="col-chip">${esc(c.chip)}</div>
          <div class="col-led">${esc(c.led)}</div>
        </div>
        <h1 class="col-h1 f-futura">${c.h1}</h1>
        <div class="col-stage">
          <div class="col-polaroid">
            <div class="tape t1"></div>
            <img src="${p.photo1}" alt="">
          </div>
          <div class="sticker-oval">${esc(c.sticker)}</div>
        </div>
        <p class="col-sub">${esc(c.sub)}</p>
        <div class="mini-watermark wm-br" style="color:#111">GESER →</div>
      </section>`

    case 'var-check':
      return `<section class="slide grain c-var-tv" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="var-box">
          <div class="var-badge f-cond">${esc(c.badge)}</div>
          <div class="var-status f-cond">${esc(c.status)}</div>
        </div>
        <div class="var-bottom">
          <div class="var-compare">
            <div class="vc-col"><b>${esc(c.leftLbl)}</b><span class="f-cond">${esc(c.leftVal)}</span></div>
            <div class="vc-vs f-cond">${esc(c.mid)}</div>
            <div class="vc-col red"><b>${esc(c.rightLbl)}</b><span class="f-cond">${esc(c.rightVal)}</span></div>
          </div>
          <h1 class="var-h1 f-cond">${esc(c.h1)}</h1>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'chat-wa':
      return `<section class="slide grain c-wa-folk" data-file="${file}">
        <div class="fk-kicker">${esc(c.kicker)}</div>
        <h1 class="fk-h1">${c.h1}</h1>
        <div class="wa-phone">
          <div class="wa-bar">
            <span>${esc(c.barTitle)}</span>
            <span style="color:#25d366;font-size:15px">${esc(c.barRight)}</span>
          </div>
          <div class="wa-chat">
            ${c.msgs.map(m => `<div class="wa-msg ${m.side}">${m.sender ? `<div class="wa-sender">${esc(m.sender)}</div>` : ''}${esc(m.text)}<small>${esc(m.time)}</small></div>`).join('')}
          </div>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'slam-cover':
      return `<section class="slide grain c-slam" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="slam-bg-type f-cond">${esc(c.bgType)}</div>
        <div class="slam-clock">
          <b class="f-cond">${esc(c.clockVal)}</b>
          <span>${esc(c.clockLbl)}</span>
        </div>
        <div class="slam-bottom">
          <div style="display:inline-block;background:#f97316;color:#fff;padding:6px 16px;font-weight:900;font-size:17px;letter-spacing:.1em;margin-bottom:14px">${esc(c.tag)}</div>
          <h1 class="slam-h1 f-cond">${c.h1}</h1>
          <p class="slam-sub">${esc(c.sub)}</p>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'f1-radio':
      return `<section class="slide grain c-f1-radio" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">${esc(p.product)}</div>
        <div class="radio-card">
          <div class="radio-head">
            <div class="radio-team f-cond">${esc(c.team)}</div>
            <div class="radio-tag f-cond">${esc(c.tag)}</div>
          </div>
          <div class="radio-wave">
            <span style="height:26%"></span><span style="height:72%"></span><span style="height:40%"></span>
            <span style="height:95%"></span><span style="height:55%"></span><span style="height:82%"></span>
            <span style="height:30%"></span><span style="height:100%"></span><span style="height:60%"></span>
            <span style="height:44%"></span><span style="height:88%"></span><span style="height:32%"></span>
            <span style="height:74%"></span><span style="height:50%"></span><span style="height:90%"></span>
          </div>
          <div class="radio-q">${esc(c.q)}</div>
          <div class="radio-a">${esc(c.a)}</div>
        </div>
        <div class="mini-watermark wm-bl">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'swiss-indie':
      return `<section class="slide c-swiss-indie" data-file="${file}">
        <div class="sw-bar"><span>${esc(c.barLeft)}</span><span>${esc(c.barMid)}</span><span>@LOKAKASIR.ID</span></div>
        <h1 class="sw-h1">${c.h1}</h1>
        <div class="sw-art">${renderCustomVector(p.customArt)}</div>
        <p class="sw-foot">${esc(c.foot)}</p>
        <div class="mini-watermark wm-br" style="color:#141414">GESER →</div>
      </section>`

    case 'gazzetta':
      return `<section class="slide grain c-gazzetta" data-file="${file}">
        <div class="gaz-mast"><div class="gaz-title f-serif">${esc(c.mast)}</div><div class="gaz-meta">${esc(c.meta)}</div></div>
        <div class="gaz-subbar"><span>${esc(c.sub1)}</span><span>@LOKAKASIR.ID</span><span>GRATIS GESER →</span></div>
        <h1 class="gaz-h1 f-serif">${esc(c.h1)}</h1>
        <div class="gaz-photo"><img src="${p.photo1}" alt=""><div class="gaz-stamp f-cond">${esc(c.stamp)}</div></div>
        <div class="gaz-deck"><div>${esc(c.deck1)}</div><div>${esc(c.deck2)}</div></div>
      </section>`

    case 'boxing-fight':
      return `<section class="slide grain c-boxing" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="bx-wrap">
          <div class="bx-top f-cond">${esc(c.topTag)}</div>
          <div class="bx-match">
            <div class="bx-f f-cond">${esc(c.leftFighter)}</div>
            <div class="bx-vs f-cond">VS</div>
            <div class="bx-f r f-cond">${esc(c.rightFighter)}</div>
          </div>
          <div>
            <h1 class="bx-h1 f-cond">${c.h1}</h1>
            <p class="bx-sub">${esc(c.sub)}</p>
          </div>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'starter-pack':
      return `<section class="slide c-starter" data-file="${file}">
        <div class="sp-tag">${esc(c.tag)}</div>
        <h1 class="sp-h1 f-cond">${c.h1}</h1>
        <div class="sp-grid">
          ${c.quads.map(([t, d]) => `<div class="sp-card"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}
        </div>
        <div class="mini-watermark wm-bl" style="color:#0f172a"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#0f172a">GESER →</div>
      </section>`

    case 'pricetag-collage':
      return `<section class="slide grain c-pricetag" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="" style="filter:brightness(0.95)">
        <div style="position:absolute;top:0;left:0;right:0;height:460px;background:linear-gradient(180deg,rgba(243,232,218,0.96) 0%,rgba(243,232,218,0.85) 68%,rgba(243,232,218,0) 100%);z-index:3"></div>
        <div class="pt-top">
          <div style="font-size:17px;font-weight:800;letter-spacing:.1em;color:#b91c1c;margin-bottom:8px">${esc(c.kicker)}</div>
          <h1 class="pt-h1 f-serif">${c.h1}</h1>
          <p class="pt-sub">${esc(c.sub)}</p>
        </div>
        ${c.tags.map(t => `<div class="price-tag" style="${t.top ? `top:${t.top};` : ''}${t.bottom ? `bottom:${t.bottom};` : ''}${t.left ? `left:${t.left};` : ''}${t.right ? `right:${t.right};` : ''}transform:rotate(${t.rot})"><b>${esc(t.lbl)}</b><span>${esc(t.val)}</span></div>`).join('')}
        <div class="mini-watermark wm-bl" style="color:#1c1917;background:rgba(255,255,255,0.8);padding:6px 12px;border-radius:8px"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#1c1917;background:rgba(255,255,255,0.8);padding:6px 12px;border-radius:8px">GESER →</div>
      </section>`

    case 'receipt-thermal':
      return `<section class="slide grain c-receipt" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">${esc(p.product)}</div>
        <div class="receipt-paper f-mono">
          <div class="rcp-head"><b>${esc(c.title)}</b><span>${esc(c.meta)}</span></div>
          <div class="rcp-lines">${c.lines.map(([l, r]) => `<div class="rcp-line"><span>${esc(l)}</span><span>${esc(r)}</span></div>`).join('')}</div>
          <div class="rcp-hl">${esc(c.hl)}</div>
          <div class="rcp-stamp">${esc(c.stamp)}</div>
          <div class="rcp-foot">${esc(c.foot)}</div>
        </div>
      </section>`

    case 'holiday-editorial':
      return `<section class="slide grain c-holiday" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="hol-wrap">
          <div class="hol-kicker">${esc(c.kicker)}</div>
          <div>
            <h1 class="hol-h1 f-serif">${c.h1}</h1>
            <p class="hol-sub">${esc(c.sub)}</p>
          </div>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    default:
      throw new Error(`Unknown style: ${p.style}`)
  }
}

function renderInner(p) {
  const st = MODE_BY_STYLE[p.style]
  const photoFallback = p.photo2 || p.photo1 || '../assets/photos/cafe-counter.jpg'
  const s2Visual = p.custom2
    ? renderCustomS2(p.custom2)
    : `<div class="in-photo"><img src="${photoFallback}" alt=""></div>`

  const s2Html = `<section class="slide grain ${st.mode}" style="--acc:${st.acc}" data-file="media/${p.code}/s2.jpg">
    <div class="in-head"><span class="in-head-l">${esc(p.product)} · ${esc(p.s2.tag)}</span><span class="in-head-r">02 / 04</span></div>
    <div class="in-stage">
      <h2 class="in-h2">${esc(p.s2.headline)}</h2>
      ${s2Visual}
      <div class="in-quote">${esc(p.s2.callout)}</div>
      <p class="in-body">${esc(p.s2.body)}</p>
    </div>
    <div class="in-foot"><span>@lokakasir.id</span><span>Geser →</span></div>
  </section>`

  const s3Html = `<section class="slide grain ${st.mode}" style="--acc:${st.acc}" data-file="media/${p.code}/s3.jpg">
    <div class="in-head"><span class="in-head-l">${esc(p.product)} · ${esc(p.s3.tag)}</span><span class="in-head-r">03 / 04</span></div>
    <div class="in-stage">
      <h2 class="in-h2">${esc(p.s3.headline)}</h2>
      <div class="in-points">
        ${p.s3.points.map(([t, d], i) => `<div class="in-pt"><div class="in-pt-n">0${i + 1}</div><div><div class="in-pt-t">${esc(t)}</div><div class="in-pt-d">${esc(d)}</div></div></div>`).join('')}
      </div>
    </div>
    <div class="in-foot"><span>@lokakasir.id</span><span>Geser →</span></div>
  </section>`

  const s4Main = p.noProductShot
    ? `<div class="warm-quote-box">${esc(p.s4.warmQuote)}</div>`
    : `<div class="in-shot-box"><div class="in-shot-img"><img src="../${p.s4.shot}" alt=""></div><div class="in-shot-cap">${esc(p.s4.shotCaption)}</div></div>`

  const s4Html = `<section class="slide grain ${st.mode}" style="--acc:${st.acc}" data-file="media/${p.code}/s4.jpg">
    <div class="in-head"><span class="in-head-l">${esc(p.product)} · ${esc(p.s4.tag)}</span><span class="in-head-r">04 / 04</span></div>
    <div class="in-stage">
      <h2 class="in-h2">${esc(p.s4.headline)}</h2>
      <p class="in-body">${esc(p.s4.body)}</p>
      ${s4Main}
      <div class="in-cta ${st.darkInk ? 'dark-ink' : ''}"><span>${esc(p.s4.cta)}</span><span>${p.noProductShot ? '🤍' : 'Cek Bio →'}</span></div>
    </div>
    <div class="in-foot"><span>@lokakasir.id</span><span>Simpan &amp; Share</span></div>
  </section>`

  return [s2Html, s3Html, s4Html].join('\n')
}

const plan = []
for (const p of posts) {
  assert(charCount(p.caption) <= 2200, `${p.code}: caption > 2200 (${charCount(p.caption)})`)
  assert(countHashtags(p.caption) <= 5, `${p.code}: hashtags > 5 (${countHashtags(p.caption)})`)
  assert(charCount(p.threads) <= 500, `${p.code}: threads > 500 (${charCount(p.threads)})`)

  fs.mkdirSync(path.join(root, 'media', p.code), { recursive: true })
  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <title>${esc(p.code)} · ${esc(p.styleLabel)}</title>
  <link rel="stylesheet" href="../slides-v2.css">
</head>
<body>
${renderCover(p, `media/${p.code}/s1.jpg`)}
${renderInner(p)}
</body>
</html>`
  fs.writeFileSync(path.join(pagesDir, `${p.code}.html`), html)

  plan.push({
    code: p.code,
    id: p.id,
    scheduled_at: p.scheduled_at,
    dateLabel: p.dateLabel,
    product: p.product,
    styleLabel: p.styleLabel,
    title: p.s2.headline,
    caption: p.caption,
    threads_text: p.threads,
    threads_enabled: true,
    files: [1, 2, 3, 4].map(i => `media/${p.code}/s${i}.jpg`),
  })
}

fs.writeFileSync(path.join(root, 'plan-w234.json'), JSON.stringify(plan, null, 2) + '\n')

// Buat galeri lengkap seluruh 62 posting sebulan (Minggu 1–4)
const planW1 = JSON.parse(fs.readFileSync(path.join(root, 'plan-w1.json'), 'utf8'))
const all62 = [...planW1, ...plan]
const cards = all62.map(p => `
  <article class="post-card">
    <div class="post-meta">
      <div><span class="badge">${esc(p.code)}</span><span class="badge prod">${esc(p.product)}</span><span class="badge style">${esc(p.styleLabel)}</span></div>
      <span class="sched">${esc(p.dateLabel)}</span>
    </div>
    <h2>${esc(p.title)}</h2>
    <div class="slides-row">${p.files.map((f, i) => `<a href="${f}" target="_blank"><img loading="lazy" src="${f}" alt="${esc(p.code)} s${i + 1}"></a>`).join('')}</div>
    <details>
      <summary>Caption IG (${charCount(p.caption)} kar, ${countHashtags(p.caption)} hashtag) &amp; Threads (${charCount(p.threads_text)} kar)</summary>
      <div class="copy-grid"><div><h4>Instagram</h4><pre>${esc(p.caption)}</pre></div><div><h4>Threads</h4><pre>${esc(p.threads_text)}</pre></div></div>
    </details>
  </article>`).join('\n')

fs.writeFileSync(path.join(root, 'index.html'), `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galeri Lengkap 1 Bulan (62 Posting · 248 Slide) · @lokakasir.id</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:-apple-system,sans-serif;background:#0d0e12;color:#f8fafc;padding:32px}header{max-width:1320px;margin:0 auto 28px}h1{margin:0 0 8px;font-size:30px}.lead{color:#94a3b8;margin:0}main{max-width:1320px;margin:0 auto;display:flex;flex-direction:column;gap:24px}.post-card{background:#16181f;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px}.post-meta{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px}.badge{display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:#1d4ed8;color:#fff;margin-right:6px}.badge.prod{background:#0f766e}.badge.style{background:#b91c1c}.sched{color:#cbd5e1;font-size:13px;font-weight:600}h2{margin:0 0 14px;font-size:18px}.slides-row{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.slides-row img{width:100%;border-radius:8px;display:block}details{margin-top:12px;background:#0d0e12;border-radius:10px;padding:10px 14px}summary{cursor:pointer;font-weight:700;color:#93c5fd;font-size:13px}.copy-grid{display:grid;grid-template-columns:1.4fr 1fr;gap:16px;margin-top:10px}pre{white-space:pre-wrap;font-family:inherit;font-size:13px;line-height:1.5;color:#e2e8f0;margin:6px 0 0}h4{margin:0;font-size:11px;text-transform:uppercase;color:#fbbf24}</style>
</head><body>
<header><h1>Loka Kasir Dobrak · 62 Posting Sebulan Penuh (2 Des 2026 – 1 Jan 2027 · 248 Slide)</h1>
<p class="lead">100% Anti-AI-Slop · Foto olahraga &amp; toko asli, komik flat indie Geng Loka, struk thermal, chat WA, catatan HP, VAR check, F1 Team Radio, MotoGP Timing Tower, Koran Gazzetta, Cover SLAM, Poster Tinju, Starter Pack.</p></header>
<main>${cards}</main></body></html>`)

console.log(`Built ALL ${plan.length} posts (${plan.length * 4} slides) for Weeks 2-4 -> plan-w234.json & full 62-post index.html`)
