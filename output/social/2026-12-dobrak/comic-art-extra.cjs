// Adegan komik & kartun flat indie tambahan (SVG bersih 2D, garis tinta hitam tegas, warna datar cetak)
// untuk Batch Minggu 2–4 (9 Desember 2026 – 1 Januari 2027).

function comicScene({ bg = '#FFFDF5', badge = 'GENG LOKA', leftTalk, rightTalk, centerLabel, centerColor = '#EF4444', prop = 'box' }) {
  const propSvg =
    prop === 'empty-shelf'
      ? `<g transform="translate(305,155)">
          <rect x="0" y="0" width="310" height="235" rx="8" fill="#E2E8F0" stroke="#111" stroke-width="5"/>
          <line x1="0" y1="78" x2="310" y2="78" stroke="#111" stroke-width="5"/>
          <line x1="0" y1="156" x2="310" y2="156" stroke="#111" stroke-width="5"/>
          <rect x="46" y="92" width="218" height="48" rx="8" fill="${centerColor}" stroke="#111" stroke-width="4" transform="rotate(-4 155 116)"/>
          <text x="155" y="124" text-anchor="middle" font-family="Impact,sans-serif" font-size="28" fill="#FFE600">${centerLabel}</text>
        </g>`
      : prop === 'cups'
      ? `<g transform="translate(310,165)">
          <rect x="20" y="95" width="72" height="125" rx="10" fill="#92400E" stroke="#111" stroke-width="5"/>
          <rect x="115" y="95" width="72" height="125" rx="10" fill="#B45309" stroke="#111" stroke-width="5"/>
          <rect x="210" y="95" width="72" height="125" rx="10" fill="#78350F" stroke="#111" stroke-width="5"/>
          <rect x="20" y="88" width="72" height="22" fill="#FEF3C7" stroke="#111" stroke-width="4"/>
          <rect x="115" y="88" width="72" height="22" fill="#FEF3C7" stroke="#111" stroke-width="4"/>
          <rect x="210" y="88" width="72" height="22" fill="#FEF3C7" stroke="#111" stroke-width="4"/>
          <rect x="40" y="14" width="225" height="50" rx="8" fill="${centerColor}" stroke="#111" stroke-width="4"/>
          <text x="152" y="47" text-anchor="middle" font-family="Impact,sans-serif" font-size="25" fill="#fff">${centerLabel}</text>
        </g>`
      : prop === 'twin-boxes'
      ? `<g transform="translate(300,175)">
          <rect x="18" y="40" width="128" height="150" rx="8" fill="#D97706" stroke="#111" stroke-width="5"/>
          <line x1="82" y1="40" x2="82" y2="190" stroke="#EF4444" stroke-width="14"/>
          <rect x="174" y="40" width="128" height="150" rx="8" fill="#D97706" stroke="#111" stroke-width="5"/>
          <line x1="238" y1="40" x2="238" y2="190" stroke="#EF4444" stroke-width="14"/>
          <text x="82" y="128" text-anchor="middle" font-family="Impact,sans-serif" font-size="44" fill="#fff">?</text>
          <text x="238" y="128" text-anchor="middle" font-family="Impact,sans-serif" font-size="44" fill="#fff">?</text>
          <rect x="44" y="-16" width="232" height="44" rx="8" fill="#111"/>
          <text x="160" y="13" text-anchor="middle" font-family="Courier New,monospace" font-weight="900" font-size="20" fill="#FFE600">${centerLabel}</text>
        </g>`
      : `<g transform="translate(310,165)">
          <rect x="16" y="18" width="270" height="205" rx="10" fill="#fff" stroke="#111" stroke-width="5"/>
          <rect x="16" y="18" width="270" height="50" rx="8" fill="#111"/>
          <text x="151" y="51" text-anchor="middle" font-family="Impact,sans-serif" font-size="24" fill="#FFE600">${centerLabel}</text>
          <line x1="42" y1="102" x2="260" y2="102" stroke="#111" stroke-width="6" stroke-linecap="round"/>
          <line x1="42" y1="138" x2="220" y2="138" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
          <line x1="42" y1="174" x2="185" y2="174" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
        </g>`

  return `
  <div class="indie-art-frame" style="background:${bg};border:5px solid #111;box-shadow:10px 10px 0 #111">
    <svg viewBox="0 0 920 520" style="width:100%;height:100%;display:block">
      <rect width="920" height="520" fill="${bg}"/>
      <rect x="0" y="390" width="920" height="130" fill="#E5C39C" stroke="#111" stroke-width="5"/>
      <!-- Badge atas -->
      <rect x="345" y="20" width="230" height="42" rx="8" fill="#FFE600" stroke="#111" stroke-width="4"/>
      <text x="460" y="48" text-anchor="middle" font-family="Impact,sans-serif" font-size="22" fill="#111">${badge}</text>

      ${propSvg}

      <!-- Karakter Kiri (Owner / Bang Jaka) -->
      <g transform="translate(55,155)">
        <rect x="-32" y="-92" width="290" height="68" rx="14" fill="#fff" stroke="#111" stroke-width="4"/>
        <text x="113" y="-52" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="17" fill="#111">${leftTalk}</text>
        <path d="M52,54 C48,8 140,8 136,54 Z" fill="#111827" stroke="#111" stroke-width="5"/>
        <circle cx="94" cy="70" r="42" fill="#F2B88C" stroke="#111" stroke-width="5"/>
        <circle cx="80" cy="68" r="5" fill="#111"/><circle cx="108" cy="68" r="5" fill="#111"/>
        <path d="M78,90 Q94,80 110,90" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M40,260 L50,124 Q94,112 138,124 L148,260 Z" fill="#1E3A5F" stroke="#111" stroke-width="5"/>
      </g>

      <!-- Karakter Kanan (Sari si Kasir) -->
      <g transform="translate(670,155)">
        <rect x="-65" y="-92" width="290" height="68" rx="14" fill="#FFE600" stroke="#111" stroke-width="4"/>
        <text x="80" y="-52" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="17" fill="#111">${rightTalk}</text>
        <path d="M45,58 C40,0 135,0 130,58 L138,125 L36,125 Z" fill="#1E1E24" stroke="#111" stroke-width="5"/>
        <circle cx="88" cy="72" r="40" fill="#F6C39A" stroke="#111" stroke-width="5"/>
        <circle cx="72" cy="70" r="12" fill="#fff" stroke="#111" stroke-width="4"/>
        <circle cx="104" cy="70" r="12" fill="#fff" stroke="#111" stroke-width="4"/>
        <circle cx="72" cy="70" r="3.5" fill="#111"/><circle cx="104" cy="70" r="3.5" fill="#111"/>
        <path d="M74,94 Q88,104 102,94" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>
        <path d="M38,260 L48,124 Q88,112 128,124 L138,260 Z" fill="#2563EB" stroke="#111" stroke-width="5"/>
      </g>
    </svg>
  </div>`
}

module.exports = { comicScene }
