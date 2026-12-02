// Engine Builder v3 (Storytelling Edition) untuk SELURUH 62 POSTING (2 Des 2026 – 1 Jan 2027 · 248 slide).
// Menjalankan Strict Anti-AI-Slop Linter + SOCIAL_LIMITS check sebelum membangun HTML & plan JSON.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const comic1 = require('./comic-art.cjs')
const comicExtra = require('./comic-art-extra.cjs')

const w1 = require('./v3-story-w1.cjs')
const w2 = require('./v3-story-w2.cjs')
const w3 = require('./v3-story-w3.cjs')
const w4 = require('./v3-story-w4.cjs')
const allPosts = [...w1, ...w2, ...w3, ...w4]

const root = __dirname
const pagesDir = path.join(root, '.pages-v3')
fs.mkdirSync(pagesDir, { recursive: true })

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const countHashtags = text => (text.match(/#[\p{L}\p{N}_]+/gu) ?? []).length
const charCount = text => Array.from(text).length
const LOGO_MARK = '../../2026-billing-launch/assets/lokakasir-mark.svg'

const MODE_BY_STYLE = {
  'motogp-tower': { mode: 'inner-dark', acc: '#ff2d20', darkInk: false },
  '433-matchday': { mode: 'inner-dark', acc: '#00e676', darkInk: true },
  'iphone-notes': { mode: 'inner-light', acc: '#d97706', darkInk: false },
  'comic-4panel': { mode: 'inner-comic', acc: '#ff3b30', darkInk: false },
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

// ==========================================
// STRICT ANTI-AI-SLOP LINTER
// ==========================================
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

const lintErrors = []
let bukanTicCount = 0
for (const p of allPosts) {
  const blob = JSON.stringify({ cover: p.cover, s2: p.s2, s3: p.s3, s4: p.s4, caption: p.caption, threads: p.threads })
  for (const re of BANNED_PHRASES) {
    if (re.test(blob)) lintErrors.push(`${p.code}: melanggar aturan anti-AI (${re})`)
  }
  const socialText = `${p.caption}\n${p.threads}`
  if (/\(contoh hitungan\)/i.test(socialText)) {
    lintErrors.push(`${p.code}: hapus "(contoh hitungan)" kaku di caption/threads`)
  }
  const bukanHits = blob.match(/\bbukan (karena|cuma|hanya|soal)\b/gi)
  if (bukanHits) bukanTicCount += bukanHits.length
  if (charCount(p.caption) > 2200) lintErrors.push(`${p.code}: caption > 2200`)
  if (countHashtags(p.caption) > 5) lintErrors.push(`${p.code}: hashtag > 5`)
  if (charCount(p.threads) > 500) lintErrors.push(`${p.code}: threads > 500 (${charCount(p.threads)})`)
}
if (lintErrors.length) {
  console.error('ANTI-AI-SLOP LINTER FAILED:\n' + lintErrors.join('\n'))
  process.exit(1)
}
console.log(`Anti-AI-Slop Linter: 62/62 posting LOLOS (0 em-dash, 0 CTA bot, 0 singkatan yg, 0 klise AI; pola "bukan..." = ${bukanTicCount}x)!`)

function renderCustomVector(kind, code) {
  if (code === 'W1-07') return comic1.flatIndieHrisHero()
  if (code === 'W1-13') return comic1.comicPointing3Way()
  switch (kind) {
    case 'shift-mismatch':
      return `<div class="indie-art-frame" style="background:#fff;padding:26px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between;color:#111">
        <div style="background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:19px;display:flex;justify-content:space-between"><span>GANTI SHIFT · 16.00 WIB</span><span>5 TV MASIH NYALA</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;margin:16px 0">
          <div style="border:4px solid #111;padding:20px;background:#f8fafc;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#475569">SHIFT PAGI (PULANG)</b><span style="font-size:38px;font-weight:900">TV 1,3,5,6,8</span><small style="font-size:16px">Belum bayar · 3 kopi</small></div>
          <div style="border:4px solid #dc2626;padding:20px;background:#fee2e2;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#b91c1c">SHIFT SORE (MASUK)</b><span style="font-size:38px;font-weight:900;color:#b91c1c">JAM MULAI ???</span><small style="font-size:16px">Oper pakai mulut = kacau!</small></div>
        </div>
        <div style="background:#fef08a;border:3px solid #111;padding:12px 16px;font-weight:900;font-size:18px">Uang 5 TV yang lintas shift ini masuk rekap shift siapa?</div>
      </div>`
    case 'efaktur-check':
      return `<div class="indie-art-frame" style="background:#fff;padding:28px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between;color:#111">
        <div style="background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:18px">CORETAX DJP · INVOICE #412 · Rp48.000.000</div>
        <div style="display:flex;flex-direction:column;gap:14px;margin:14px 0;font-size:21px;font-weight:800">
          <div style="padding:14px 18px;border:3px solid #dc2626;background:#fee2e2;color:#b91c1c;display:flex;justify-content:space-between"><span>NPWP 16 DIGIT + NITKU</span><span>KELIRU 1 DIGIT!</span></div>
          <div style="padding:14px 18px;border:3px solid #dc2626;background:#fee2e2;color:#b91c1c;display:flex;justify-content:space-between"><span>STATUS FAKTUR PENGGANTI</span><span>WAITING APPROVAL</span></div>
          <div style="padding:14px 18px;border:3px solid #111;background:#fef08a;display:flex;justify-content:space-between"><span>TRANSFER KLIEN (CUTI NATAL)</span><span>GESER JANUARI!</span></div>
        </div>
        <div style="font-size:17px;font-weight:800;color:#475569">Di Coretax, Amend wajib disetujui pembeli &amp; revisi e-Faktur lama tidak sinkron.</div>
      </div>`
    case 'twin-hampers':
      return `<div class="indie-art-frame" style="background:#fff;padding:26px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between;color:#111">
        <div style="background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:18px;display:flex;justify-content:space-between"><span>PICKUP H-2 NATAL</span><span>10.05 WIB</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;margin:16px 0">
          <div style="border:4px solid #dc2626;padding:20px;background:#fee2e2;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#b91c1c">DRIVER DI PINTU</b><span style="font-size:58px;font-weight:900;color:#b91c1c">12 OJOL</span><small style="font-size:16px">Semua disuruh datang 10.00</small></div>
          <div style="border:4px solid #111;padding:20px;background:#f8fafc;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#475569">HAMPERS SIAP</b><span style="font-size:58px;font-weight:900">4 KOTAK</span><small style="font-size:16px">8 sisanya masih diikat pita!</small></div>
        </div>
        <div style="background:#fef08a;border:3px solid #111;padding:12px 16px;font-weight:900;font-size:18px">Satu chat “ambil jam 10 pagi” bikin parkiran &amp; meja pickup terkunci.</div>
      </div>`
    case 'cash-shortage':
      return `<div class="indie-art-frame" style="background:#fff;padding:28px;font-family:Courier New,monospace;display:flex;flex-direction:column;justify-content:space-between;color:#111">
        <div style="background:#18181b;color:#fde047;padding:12px 18px;font-weight:900;font-size:18px;display:flex;justify-content:space-between"><span>TUTUP KASIR</span><span>JAM 22.05 WIB</span></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;flex:1;margin:16px 0">
          <div style="border:4px solid #111;padding:20px;background:#f8fafc;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#475569">CATATAN TUNAI</b><span style="font-size:40px;font-weight:900">Rp1.285.000</span><small style="font-size:16px">Total di layar kasir</small></div>
          <div style="border:4px solid #dc2626;padding:20px;background:#fee2e2;display:flex;flex-direction:column;justify-content:center;gap:8px"><b style="font-size:18px;color:#b91c1c">UANG DI LACI</b><span style="font-size:40px;font-weight:900;color:#b91c1c">Rp1.200.000</span><small style="font-size:16px">Selisih -Rp85.000!</small></div>
        </div>
        <div style="background:#dcfce7;border:3px solid #16a34a;padding:12px 16px;font-weight:900;font-size:18px;color:#14532d">Tunggu: uangnya sering nggak hilang. Cek 3 catatan ini di slide 2 →</div>
      </div>`
    case 'member-card':
      return `<div class="indie-art-frame" style="background:#F2EFE9;border:4px solid #141414;display:flex;align-items:center;justify-content:center;padding:30px">
        <div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:24px">
          <div style="border-radius:20px;background:#fff;color:#111;padding:30px;display:flex;flex-direction:column;justify-content:space-between;border:4px solid #141414;min-height:360px">
            <span style="font-size:17px;font-weight:900;letter-spacing:.08em;color:#dc2626">RENTAL SEBERANG · BARU</span>
            <div><div style="font-family:DIN Condensed,Impact,sans-serif;font-size:84px;line-height:0.95">Rp6.000</div><div style="font-size:20px;font-weight:700;color:#475569">per jam · Promo Buka</div></div>
            <div style="background:#fee2e2;color:#b91c1c;padding:10px 14px;border-radius:10px;font-weight:900;font-size:18px">STATUS: MASIH BANYAK KOSONG</div>
          </div>
          <div style="border-radius:20px;background:#111827;color:#fff;padding:30px;display:flex;flex-direction:column;justify-content:space-between;border:4px solid #141414;box-shadow:10px 10px 0 #16a34a;min-height:360px">
            <span style="font-size:17px;font-weight:900;letter-spacing:.08em;color:#86efac">RENTAL LAMA · HARGA NORMAL</span>
            <div><div style="font-family:DIN Condensed,Impact,sans-serif;font-size:84px;line-height:0.95;color:#fde047">Rp8.000</div><div style="font-size:20px;font-weight:700;color:#cbd5e1">per jam · Tanpa Diskon</div></div>
            <div style="background:#22c55e;color:#052018;padding:10px 14px;border-radius:10px;font-weight:900;font-size:18px">STATUS: PENUH TIAP MALAM →</div>
          </div>
        </div>
      </div>`
    case 'loyal-customer':
      return `<div class="indie-art-frame" style="background:#F2EFE9;border:4px solid #141414;display:flex;align-items:center;justify-content:center;padding:30px">
        <div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:24px">
          <div style="border-radius:20px;background:#111827;color:#fff;padding:30px;display:flex;flex-direction:column;justify-content:space-between;border:4px solid #141414;min-height:360px">
            <span style="font-size:17px;font-weight:900;letter-spacing:.08em;color:#fca5a5">JCPENNEY · FEB 2012</span>
            <div><div style="font-family:DIN Condensed,Impact,sans-serif;font-size:88px;line-height:0.95;color:#f87171">-24,8%</div><div style="font-size:20px;font-weight:700;color:#cbd5e1">Omzet anjlok $4,3 Miliar</div></div>
            <div style="background:#dc2626;color:#fff;padding:10px 14px;border-radius:10px;font-weight:900;font-size:17px">HAPUS KUPON TANPA TANYA</div>
          </div>
          <div style="border-radius:20px;background:#fff;color:#111;padding:30px;display:flex;flex-direction:column;justify-content:space-between;border:4px solid #141414;box-shadow:10px 10px 0 #16a34a;min-height:360px">
            <span style="font-size:17px;font-weight:900;letter-spacing:.08em;color:#15803d">RISET 60 DETIK · 2027</span>
            <div><div style="font-family:DIN Condensed,Impact,sans-serif;font-size:84px;line-height:0.95;color:#111">5 ORANG</div><div style="font-size:20px;font-weight:700;color:#475569">Tanya langganan paling setia</div></div>
            <div style="background:#dcfce7;color:#14532d;padding:10px 14px;border-radius:10px;font-weight:900;font-size:17px">BIAYA Rp0 · ANTI SALAH ROMBAK</div>
          </div>
        </div>
      </div>`
    default:
      return ''
  }
}

function renderCover(p, file) {
  const c = p.cover
  switch (p.style) {
    case '433-matchday':
      return `<section class="slide grain c-football-433" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div>
        <div class="scorebug"><div class="sb-league">${esc(c.league)}</div><div class="sb-time">${esc(c.time)}</div><div class="sb-score">${esc(c.score)}</div></div>
        <div class="mini-watermark wm-tr"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="c433-bottom"><div class="c433-tag">${esc(c.tag)}</div><h1 class="c433-h1 f-cond">${c.h1}</h1><p class="c433-sub">${esc(c.sub)}</p></div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'f1-gp-poster':
      return `<section class="slide grain c-f1-gp" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="">
        <div class="scrim"></div><div class="red-stripe"></div>
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">${esc(p.product)}</div>
        <div class="f1gp-wrap">
          <div class="f1gp-stat"><div class="f1gp-num f-cond">${esc(c.num)}</div><div class="f1gp-unit f-cond">${c.unit}</div></div>
          <div><h1 class="f1gp-h1 f-cond">${c.h1}</h1><p class="f1gp-foot">${esc(c.foot)}</p></div>
        </div>
        <div class="mini-watermark wm-bl">@lokakasir.id</div><div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'gazzetta':
      return `<section class="slide grain c-gazzetta" data-file="${file}">
        <div class="gaz-mast"><div class="gaz-title f-serif">${esc(c.mast)}</div><div class="gaz-meta">${esc(c.meta)}</div></div>
        <div class="gaz-subbar"><span>${esc(c.sub1)}</span><span>@LOKAKASIR.ID</span><span>LANJUT BACA →</span></div>
        <h1 class="gaz-h1 f-serif">${esc(c.h1)}</h1>
        <div class="gaz-photo"><img src="${p.photo1}" alt=""><div class="gaz-stamp f-cond">${esc(c.stamp)}</div></div>
        <div class="gaz-deck"><div>${esc(c.deck1)}</div><div>${esc(c.deck2)}</div></div>
      </section>`

    case 'comic-4panel':
      return `<section class="slide c-comic-indie" data-file="${file}">
        <div class="ci-top"><h1 class="ci-h1 f-hand">${esc(c.h1)}</h1><div class="ci-ep">${esc(c.ep)}</div></div>
        ${comic1.comicPanelGengLoka4Panel()}
        <div class="mini-watermark wm-bl" style="color:#111"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#111">GESER →</div>
      </section>`

    case 'comic-scene':
      return `<section class="slide c-comic-indie" data-file="${file}">
        <div class="ci-top"><h1 class="ci-h1 f-hand">${esc(c.h1)}</h1><div class="ci-ep">${esc(p.comic.badge)}</div></div>
        <div style="flex:1;min-height:0">${comicExtra.comicScene(p.comic)}</div>
        <p style="font-size:24px;font-weight:700;color:#1f2937;line-height:1.35">${esc(c.sub)}</p>
        <div class="mini-watermark wm-bl" style="color:#111"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#111">GESER →</div>
      </section>`

    case 'collage-sticker':
      return `<section class="slide grain c-collage" data-file="${file}">
        <div class="col-top"><div class="col-chip">${esc(c.chip)}</div><div class="col-led">${esc(c.led)}</div></div>
        <h1 class="col-h1 f-futura">${c.h1}</h1>
        <div class="col-stage"><div class="col-polaroid"><div class="tape t1"></div><img src="${p.photo1}" alt=""></div><div class="sticker-oval">${esc(c.sticker)}</div></div>
        <p class="col-sub">${esc(c.sub)}</p>
        <div class="mini-watermark wm-br" style="color:#111">GESER →</div>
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

    case 'swiss-indie':
      return `<section class="slide c-swiss-indie" data-file="${file}">
        <div class="sw-bar"><span>${esc(c.barLeft)}</span><span>${esc(c.barMid)}</span><span>@LOKAKASIR.ID</span></div>
        <h1 class="sw-h1">${c.h1}</h1>
        <div class="sw-art">${renderCustomVector(p.customArt, p.code)}</div>
        <p class="sw-foot">${esc(c.foot)}</p>
        <div class="mini-watermark wm-br" style="color:#141414">GESER →</div>
      </section>`

    case 'var-check':
      return `<section class="slide grain c-var-tv" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt=""><div class="scrim"></div>
        <div class="var-box"><div class="var-badge f-cond">${esc(c.badge)}</div><div class="var-status f-cond">${esc(c.status)}</div></div>
        <div class="var-bottom">
          <div class="var-compare"><div class="vc-col"><b>${esc(c.leftLbl)}</b><span class="f-cond">${esc(c.leftVal)}</span></div><div class="vc-vs f-cond">${esc(c.mid)}</div><div class="vc-col red"><b>${esc(c.rightLbl)}</b><span class="f-cond">${esc(c.rightVal)}</span></div></div>
          <h1 class="var-h1 f-cond">${esc(c.h1)}</h1>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div><div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'chat-wa':
      return `<section class="slide grain c-wa-folk" data-file="${file}">
        <div class="fk-kicker">${esc(c.kicker)}</div><h1 class="fk-h1">${c.h1}</h1>
        <div class="wa-phone">
          <div class="wa-bar"><span>${esc(c.barTitle)}</span><span style="color:#25d366;font-size:15px">${esc(c.barRight)}</span></div>
          <div class="wa-chat">${c.msgs.map(m => `<div class="wa-msg ${m.side}">${m.sender ? `<div class="wa-sender">${esc(m.sender)}</div>` : ''}${esc(m.text)}</div>`).join('')}</div>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div><div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'pricetag-collage':
      return `<section class="slide grain c-pricetag" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt="" style="filter:brightness(0.95)">
        <div style="position:absolute;top:0;left:0;right:0;height:520px;background:linear-gradient(180deg,rgba(243,232,218,0.97) 0%,rgba(243,232,218,0.9) 70%,rgba(243,232,218,0) 100%);z-index:3"></div>
        <div class="pt-top"><div style="font-size:17px;font-weight:800;letter-spacing:.1em;color:#b91c1c;margin-bottom:8px">${esc(c.kicker)}</div><h1 class="pt-h1 f-serif">${c.h1}</h1><p class="pt-sub">${esc(c.sub)}</p></div>
        ${c.tags.map(t => `<div class="price-tag" style="${t.top ? `top:${t.top};` : ''}${t.bottom ? `bottom:${t.bottom};` : ''}${t.left ? `left:${t.left};` : ''}${t.right ? `right:${t.right};` : ''}transform:rotate(${t.rot})"><b>${esc(t.lbl)}</b><span>${esc(t.val)}</span></div>`).join('')}
        <div class="mini-watermark wm-bl" style="color:#1c1917;background:rgba(255,255,255,0.82);padding:6px 12px;border-radius:8px"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#1c1917;background:rgba(255,255,255,0.82);padding:6px 12px;border-radius:8px">GESER →</div>
      </section>`

    case 'slam-cover':
      return `<section class="slide grain c-slam" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt=""><div class="scrim"></div>
        <div class="slam-bg-type f-cond">${esc(c.bgType)}</div>
        <div class="slam-clock"><b class="f-cond">${esc(c.clockVal)}</b><span>${esc(c.clockLbl)}</span></div>
        <div class="slam-bottom"><div style="display:inline-block;background:#f97316;color:#fff;padding:6px 16px;font-weight:900;font-size:17px;letter-spacing:.1em;margin-bottom:14px">${esc(c.tag)}</div><h1 class="slam-h1 f-cond">${c.h1}</h1><p class="slam-sub">${esc(c.sub)}</p></div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div><div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'f1-radio':
      return `<section class="slide grain c-f1-radio" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt=""><div class="scrim"></div>
        <div class="mini-watermark wm-tl"><img src="${LOGO_MARK}" alt="">${esc(p.product)}</div>
        <div class="radio-card">
          <div class="radio-head"><div class="radio-team f-cond">${esc(c.team)}</div><div class="radio-tag f-cond">${esc(c.tag)}</div></div>
          <div class="radio-wave"><span style="height:26%"></span><span style="height:72%"></span><span style="height:40%"></span><span style="height:95%"></span><span style="height:55%"></span><span style="height:82%"></span><span style="height:30%"></span><span style="height:100%"></span><span style="height:60%"></span><span style="height:44%"></span><span style="height:88%"></span><span style="height:32%"></span><span style="height:74%"></span><span style="height:50%"></span><span style="height:90%"></span></div>
          <div class="radio-q">${esc(c.q)}</div><div class="radio-a">${esc(c.a)}</div>
        </div>
        <div class="mini-watermark wm-bl">@lokakasir.id</div><div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'audit-folder':
      return `<section class="slide grain c-audit-folder" data-file="${file}">
        <div class="af-tab-row"><div class="af-tab f-mono">${esc(c.tab)}</div><div class="af-stamp f-cond">${esc(c.stamp)}</div></div>
        <h1 class="af-h1">${esc(c.h1)}</h1>
        <div class="af-art">${renderCustomVector(p.customArt, p.code)}</div>
        <p class="af-foot">${esc(c.sub)}</p>
        <div class="mini-watermark wm-bl" style="color:#18181b"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#18181b">GESER →</div>
      </section>`

    case 'motogp-tower':
      return `<section class="slide grain c-motogp-tower" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt=""><div class="scrim"></div>
        <div class="mgp-tower"><div class="mgp-th f-cond">${esc(c.towerHead)}</div>${c.rows.map(([pos, txt], i) => `<div class="mgp-row"><span class="mgp-pos ${i === 0 ? 'p1' : ''}">${esc(pos)}</span><span>${esc(txt)}</span></div>`).join('')}</div>
        <div class="mini-watermark wm-tr"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mgp-bottom"><h1 class="mgp-h1 f-cond">${c.h1}</h1><p class="mgp-sub">${esc(c.sub)}</p></div>
        <div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'iphone-notes':
      return `<section class="slide c-notes" data-file="${file}">
        <div class="nt-top"><span>‹ ${esc(c.folder)}</span><span>Selesai</span></div>
        <div class="nt-date">${esc(c.date)}</div><h1 class="nt-h1">${esc(c.h1)}</h1>
        <div class="nt-list">${c.items.map(it => `<div class="nt-item"><span class="nt-check"></span><span>${esc(it)}</span></div>`).join('')}</div>
        <div class="mini-watermark wm-bl" style="color:#78716c"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#d97706">GESER →</div>
      </section>`

    case 'boxing-fight':
      return `<section class="slide grain c-boxing" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt=""><div class="scrim"></div>
        <div class="bx-wrap">
          <div class="bx-top f-cond">${esc(c.topTag)}</div>
          <div class="bx-match"><div class="bx-f f-cond">${esc(c.leftFighter)}</div><div class="bx-vs f-cond">VS</div><div class="bx-f r f-cond">${esc(c.rightFighter)}</div></div>
          <div><h1 class="bx-h1 f-cond">${c.h1}</h1><p class="bx-sub">${esc(c.sub)}</p></div>
        </div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div><div class="mini-watermark wm-br">GESER →</div>
      </section>`

    case 'starter-pack':
      return `<section class="slide c-starter" data-file="${file}">
        <div class="sp-tag">${esc(c.tag)}</div><h1 class="sp-h1 f-cond">${c.h1}</h1>
        <div class="sp-grid">${c.quads.map(([t, d]) => `<div class="sp-card"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div>
        <div class="mini-watermark wm-bl" style="color:#0f172a"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div>
        <div class="mini-watermark wm-br" style="color:#0f172a">GESER →</div>
      </section>`

    case 'holiday-editorial':
      return `<section class="slide grain c-holiday" data-file="${file}">
        <img class="photo-full" src="${p.photo1}" alt=""><div class="scrim"></div>
        <div class="hol-wrap"><div class="hol-kicker">${esc(c.kicker)}</div><div><h1 class="hol-h1 f-serif">${c.h1}</h1><p class="hol-sub">${esc(c.sub)}</p></div></div>
        <div class="mini-watermark wm-bl"><img src="${LOGO_MARK}" alt="">@lokakasir.id</div><div class="mini-watermark wm-br">GESER →</div>
      </section>`
  }
}

function renderStorySlide(p, s, idx) {
  const st = MODE_BY_STYLE[p.style]
  const file = `media/${p.code}/s${idx + 1}.jpg`
  const num = `0${idx + 1} / 04`
  const footRight = idx < 3 ? 'Geser →' : 'Simpan & Share'
  let body = ''

  if (s.type === 'big-stat') {
    body = `<div class="v3-bigstat">
      <div class="v3-stat-kicker">${esc(s.kicker)}</div>
      <div class="v3-stat-num">${esc(s.num)}</div>
      <div class="v3-stat-body">${esc(s.body)}</div>
      <div class="v3-stat-note">${esc(s.note)}</div>
    </div>`
  } else if (s.type === 'dialogue') {
    body = `<h2 class="in-h2">${esc(s.headline)}</h2>
      <div class="v3-dialogue">${s.msgs.map(m => `<div class="v3-msg ${m.side} ${m.side === 'right' && st.darkInk ? 'dark-ink' : ''}"><b>${esc(m.who)}</b>${esc(m.text)}</div>`).join('')}</div>`
  } else if (s.type === 'versus') {
    body = `<h2 class="in-h2">${esc(s.headline)}</h2>
      <div class="v3-versus">
        <div class="v3-col">
          <div class="v3-col-tag"><span>${esc(s.leftTag)}</span></div>
          <div class="v3-col-h">${esc(s.leftTitle)}</div>
          <div class="v3-col-list">${s.leftItems.map(it => `<div>${esc(it)}</div>`).join('')}</div>
        </div>
        <div class="v3-col right">
          <div class="v3-col-tag"><span>${esc(s.rightTag)}</span></div>
          <div class="v3-col-h">${esc(s.rightTitle)}</div>
          <div class="v3-col-list">${s.rightItems.map(it => `<div>${esc(it)}</div>`).join('')}</div>
        </div>
      </div>`
  } else if (s.type === 'breakdown') {
    body = `<h2 class="in-h2">${esc(s.headline)}</h2>
      <div class="v3-breakdown">
        <div class="v3-bd-title">${esc(s.title)}</div>
        ${s.rows.map(([l, r]) => `<div class="v3-bd-row"><span>${esc(l)}</span><span>${esc(r)}</span></div>`).join('')}
        <div class="v3-bd-row hl ${st.darkInk ? 'dark-ink' : ''}"><span>${esc(s.total[0])}</span><span>${esc(s.total[1])}</span></div>
        <div class="v3-bd-foot">${esc(s.foot)}</div>
      </div>`
  } else if (s.type === 'manifesto') {
    body = `<div class="v3-manifesto">
      <h2 class="in-h2" style="opacity:.78;font-size:34px">${esc(s.headline)}</h2>
      <div class="v3-man-big ${st.darkInk ? 'dark-mark' : ''}">${s.big}</div>
      <div class="v3-man-sub">${esc(s.sub)}</div>
    </div>`
  } else if (s.type === 'checklist') {
    body = `<h2 class="in-h2">${esc(s.headline)}</h2>
      <div class="v3-check">${s.items.map(it => `<div class="v3-chk-row"><span class="v3-chk-box">✓</span><span>${esc(it)}</span></div>`).join('')}</div>`
  } else if (s.type === 'product') {
    body = `<h2 class="in-h2">${esc(s.headline)}</h2>
      <p class="in-body">${esc(s.body)}</p>
      <div class="in-shot-box"><div class="in-shot-img"><img src="../${s.shot}" alt=""></div><div class="in-shot-cap">${esc(s.shotCaption)}</div></div>
      <div class="in-cta ${st.darkInk ? 'dark-ink' : ''}"><span>${esc(s.cta)}</span><span>Cek Bio →</span></div>`
  } else if (s.type === 'end') {
    body = `<div class="v3-end">
      <div class="v3-end-box">
        <div class="v3-end-h">${esc(s.headline)}</div>
        <div class="v3-end-p">${esc(s.body)}</div>
      </div>
      <div class="v3-end-note"><span>${esc(s.leftNote)}</span><span style="color:var(--acc)">${esc(s.rightNote)}</span></div>
    </div>`
  } else if (s.type === 'warm') {
    body = `<h2 class="in-h2">${esc(s.headline)}</h2>
      <p class="in-body">${esc(s.body)}</p>
      <div class="warm-quote-box">${esc(s.warmQuote)}</div>
      <div class="in-cta"><span>${esc(s.cta)}</span><span>🤍</span></div>`
  }

  return `<section class="slide grain ${st.mode}" style="--acc:${st.acc}" data-file="${file}">
    <div class="in-head"><span class="in-head-l">${esc(p.product)} · ${esc(s.tag)}</span><span class="in-head-r">${num}</span></div>
    <div class="in-stage">${body}</div>
    <div class="in-foot"><span>@lokakasir.id</span><span>${footRight}</span></div>
  </section>`
}

const planAll = []
for (const p of allPosts) {
  fs.mkdirSync(path.join(root, 'media', p.code), { recursive: true })
  const html = `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><title>${esc(p.code)}</title><link rel="stylesheet" href="../slides-v2.css"></head>
<body>
${renderCover(p, `media/${p.code}/s1.jpg`)}
${renderStorySlide(p, p.s2, 1)}
${renderStorySlide(p, p.s3, 2)}
${renderStorySlide(p, p.s4, 3)}
</body></html>`
  fs.writeFileSync(path.join(pagesDir, `${p.code}.html`), html)

  planAll.push({
    code: p.code,
    id: p.id,
    scheduled_at: p.scheduled_at,
    dateLabel: p.dateLabel,
    product: p.product,
    styleLabel: p.styleLabel,
    title: p.cover.h1 ? p.cover.h1.replace(/<[^>]+>/g, ' ') : p.styleLabel,
    caption: p.caption,
    threads_text: p.threads,
    threads_enabled: true,
    files: [1, 2, 3, 4].map(i => `media/${p.code}/s${i}.jpg`),
  })
}

fs.writeFileSync(path.join(root, 'plan-v3-all.json'), JSON.stringify(planAll, null, 2) + '\n')
fs.writeFileSync(path.join(root, 'plan-v4-all.json'), JSON.stringify(planAll, null, 2) + '\n')

// Update galeri index.html lengkap 62 posting
const cards = planAll.map(p => `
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
<title>Loka Kasir v3 Story-Hook Edition (62 Posting · 248 Slide)</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:-apple-system,sans-serif;background:#0d0e12;color:#f8fafc;padding:32px}header{max-width:1320px;margin:0 auto 28px}h1{margin:0 0 8px;font-size:30px}.lead{color:#94a3b8;margin:0}main{max-width:1320px;margin:0 auto;display:flex;flex-direction:column;gap:24px}.post-card{background:#16181f;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px}.post-meta{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px}.badge{display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:#1d4ed8;color:#fff;margin-right:6px}.badge.prod{background:#0f766e}.badge.style{background:#b91c1c}.sched{color:#cbd5e1;font-size:13px;font-weight:600}h2{margin:0 0 14px;font-size:18px}.slides-row{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.slides-row img{width:100%;border-radius:8px;display:block}details{margin-top:12px;background:#0d0e12;border-radius:10px;padding:10px 14px}summary{cursor:pointer;font-weight:700;color:#93c5fd;font-size:13px}.copy-grid{display:grid;grid-template-columns:1.4fr 1fr;gap:16px;margin-top:10px}pre{white-space:pre-wrap;font-family:inherit;font-size:13px;line-height:1.5;color:#e2e8f0;margin:6px 0 0}h4{margin:0;font-size:11px;text-transform:uppercase;color:#fbbf24}</style>
</head><body>
<header><h1>Loka Kasir Dobrak v3 · Story-Hook Edition (62 Posting · 248 Slide · 13.45 &amp; 19.45 WIB)</h1>
<p class="lead">Open-loop hook, kisah nyata olahraga &amp; kasus lapangan, plot twist, 7 format slide isi variatif, 0 em-dash, 0 template 3-tips, 0 CTA bot.</p></header>
<main>${cards}</main></body></html>`)

console.log(`Built ALL ${planAll.length} posts (${planAll.length * 4} slides) -> .pages-v3/, plan-v3-all.json, index.html`)
