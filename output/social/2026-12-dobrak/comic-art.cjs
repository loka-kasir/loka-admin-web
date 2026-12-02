// Ilustrasi kartun & komik strip 2D flat indie (gaya garis tinta hitam tegas + warna solid cetak,
// ala Tahilalats / Komik Faktap / editorial indie) — 100% hand-crafted SVG, nol AI slop.

function comicPanelGengLoka4Panel() {
  return `
  <div class="comic-4grid">
    <!-- PANEL 1 -->
    <div class="c-panel" style="background:#FFF3C4">
      <div class="c-sfx" style="top:10px;right:12px;background:#FF3B30;color:#fff">BORONG!!</div>
      <svg viewBox="0 0 420 340" class="c-svg">
        <!-- Counter -->
        <rect x="0" y="255" width="420" height="85" fill="#E5C39C" stroke="#111" stroke-width="5"/>
        <!-- Mbak Rina (pelanggan heboh) -->
        <g transform="translate(155,70)">
          <!-- Rambut -->
          <path d="M25,45 C15,-5 105,-5 95,45 L105,105 L15,105 Z" fill="#1E1E24" stroke="#111" stroke-width="5"/>
          <!-- Kacamata di kepala -->
          <rect x="30" y="14" width="25" height="16" rx="6" fill="#FF3B30" stroke="#111" stroke-width="4"/>
          <rect x="63" y="14" width="25" height="16" rx="6" fill="#FF3B30" stroke="#111" stroke-width="4"/>
          <line x1="55" y1="22" x2="63" y2="22" stroke="#111" stroke-width="4"/>
          <!-- Wajah -->
          <circle cx="60" cy="66" r="34" fill="#F9C9A2" stroke="#111" stroke-width="5"/>
          <!-- Mata berbinar -->
          <circle cx="48" cy="62" r="5" fill="#111"/><circle cx="72" cy="62" r="5" fill="#111"/>
          <circle cx="46" cy="60" r="2" fill="#fff"/><circle cx="70" cy="60" r="2" fill="#fff"/>
          <!-- Mulut nyengir lebar -->
          <path d="M44,76 Q60,94 76,76 Z" fill="#fff" stroke="#111" stroke-width="4"/>
          <!-- Badan jaket koral -->
          <path d="M18,185 L28,108 Q60,98 92,108 L102,185 Z" fill="#FF6B4A" stroke="#111" stroke-width="5"/>
        </g>
        <!-- Keranjang penuh -->
        <g transform="translate(20,165)">
          <rect x="18" y="0" width="38" height="58" rx="6" fill="#2563EB" stroke="#111" stroke-width="4" transform="rotate(-12 37 29)"/>
          <rect x="52" y="-12" width="44" height="68" rx="6" fill="#22C55E" stroke="#111" stroke-width="4" transform="rotate(6 74 22)"/>
          <circle cx="110" cy="18" r="24" fill="#FACC15" stroke="#111" stroke-width="4"/>
          <polygon points="8,45 142,45 128,112 22,112" fill="#EF4444" stroke="#111" stroke-width="5"/>
          <line x1="42" y1="45" x2="48" y2="112" stroke="#111" stroke-width="4"/>
          <line x1="75" y1="45" x2="75" y2="112" stroke="#111" stroke-width="4"/>
          <line x1="108" y1="45" x2="102" y2="112" stroke="#111" stroke-width="4"/>
        </g>
      </svg>
      <div class="c-bubble bottom">“Mbak, ini semua kena DISKON 30% kan?!”</div>
    </div>

    <!-- PANEL 2 -->
    <div class="c-panel" style="background:#E0F2FE">
      <svg viewBox="0 0 420 340" class="c-svg">
        <!-- Poster promo di dinding -->
        <rect x="20" y="24" width="165" height="200" rx="6" fill="#fff" stroke="#111" stroke-width="5"/>
        <rect x="30" y="34" width="145" height="90" fill="#FF3B30" stroke="#111" stroke-width="4"/>
        <text x="102" y="74" text-anchor="middle" font-family="Impact,sans-serif" font-size="30" fill="#FFE600">DISKON</text>
        <text x="102" y="114" text-anchor="middle" font-family="Impact,sans-serif" font-size="42" fill="#fff">30%*</text>
        <!-- Syarat mikroskopis -->
        <text x="102" y="214" text-anchor="middle" font-family="Courier New,monospace" font-size="8" fill="#64748B">*khusus es teh ukuran S jam 07.01</text>
        <!-- Sari (kasir berkacamata pegang kaca pembesar) -->
        <g transform="translate(215,62)">
          <path d="M25,48 C20,0 110,0 105,48 L112,115 L18,115 Z" fill="#1E1E24" stroke="#111" stroke-width="5"/>
          <circle cx="65" cy="70" r="34" fill="#F6C39A" stroke="#111" stroke-width="5"/>
          <!-- Kacamata bulat -->
          <circle cx="51" cy="67" r="12" fill="#fff" stroke="#111" stroke-width="4"/>
          <circle cx="79" cy="67" r="12" fill="#fff" stroke="#111" stroke-width="4"/>
          <line x1="63" y1="67" x2="67" y2="67" stroke="#111" stroke-width="4"/>
          <!-- Mata melotot pasrah -->
          <circle cx="51" cy="67" r="3.5" fill="#111"/><circle cx="79" cy="67" r="3.5" fill="#111"/>
          <line x1="54" y1="88" x2="76" y2="88" stroke="#111" stroke-width="4" stroke-linecap="round"/>
          <!-- Apron biru Loka -->
          <path d="M22,195 L32,112 Q65,104 98,112 L108,195 Z" fill="#2563EB" stroke="#111" stroke-width="5"/>
          <!-- Tangan pegang kaca pembesar -->
          <line x1="25" y1="150" x2="-48" y2="145" stroke="#111" stroke-width="9" stroke-linecap="round"/>
          <circle cx="-68" cy="142" r="28" fill="rgba(186,230,253,0.65)" stroke="#111" stroke-width="6"/>
        </g>
      </svg>
      <div class="c-bubble bottom">“Syaratnya ada di pojok bawah Bu, ukuran font 4…”</div>
    </div>

    <!-- PANEL 3 -->
    <div class="c-panel" style="background:#FEE2E2">
      <div class="c-sfx" style="top:12px;left:12px;background:#111;color:#FFE600">AWKWARD…</div>
      <svg viewBox="0 0 420 340" class="c-svg">
        <!-- Bang Jaka (owner keringat dingin deadpan) -->
        <g transform="translate(130,52)">
          <!-- Keringat komik -->
          <path d="M132,38 Q144,58 132,70 Q120,58 132,38 Z" fill="#38BDF8" stroke="#111" stroke-width="3.5"/>
          <path d="M148,76 Q156,90 148,98 Q140,90 148,76 Z" fill="#38BDF8" stroke="#111" stroke-width="3"/>
          <!-- Rambut pendek -->
          <path d="M34,54 C30,10 120,8 116,54 Z" fill="#111827" stroke="#111" stroke-width="5"/>
          <!-- Kepala -->
          <rect x="34" y="42" width="82" height="82" rx="34" fill="#F2B88C" stroke="#111" stroke-width="5"/>
          <!-- Mata titik deadpan khas komik lokal -->
          <circle cx="58" cy="78" r="4.5" fill="#111"/><circle cx="92" cy="78" r="4.5" fill="#111"/>
          <line x1="48" y1="66" x2="66" y2="70" stroke="#111" stroke-width="4" stroke-linecap="round"/>
          <line x1="102" y1="66" x2="84" y2="70" stroke="#111" stroke-width="4" stroke-linecap="round"/>
          <!-- Mulut gelombang panik -->
          <path d="M56,102 Q64,96 72,102 Q80,108 88,102 Q94,97 98,102" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>
          <!-- Kaos krem + apron navy -->
          <path d="M18,225 L28,132 Q75,122 122,132 L132,225 Z" fill="#FEF3C7" stroke="#111" stroke-width="5"/>
          <rect x="44" y="138" width="62" height="87" fill="#1E3A5F" stroke="#111" stroke-width="5"/>
        </g>
        <!-- Antrean di belakang (siluet cemberut) -->
        <circle cx="55" cy="145" r="22" fill="#94A3B8" stroke="#111" stroke-width="4"/>
        <path d="M25,220 C25,175 85,175 85,220 Z" fill="#64748B" stroke="#111" stroke-width="4"/>
        <circle cx="365" cy="145" r="22" fill="#94A3B8" stroke="#111" stroke-width="4"/>
        <path d="M335,220 C335,175 395,175 395,220 Z" fill="#64748B" stroke="#111" stroke-width="4"/>
      </svg>
      <div class="c-bubble bottom">Owner: “Niat promo, malah debat 15 menit…”</div>
    </div>

    <!-- PANEL 4 -->
    <div class="c-panel" style="background:#DCFCE7">
      <div class="c-sfx" style="top:10px;right:12px;background:#16A34A;color:#fff">BERES!</div>
      <svg viewBox="0 0 420 340" class="c-svg">
        <!-- Papan aturan jelas -->
        <rect x="22" y="28" width="185" height="175" rx="12" fill="#fff" stroke="#111" stroke-width="5"/>
        <rect x="22" y="28" width="185" height="44" rx="8" fill="#111"/>
        <text x="114" y="57" text-anchor="middle" font-family="Impact,sans-serif" font-size="22" fill="#FFE600">ATURAN PROMO</text>
        <text x="38" y="102" font-family="sans-serif" font-weight="800" font-size="16" fill="#111">1. Khusus Kopi Susu</text>
        <text x="38" y="132" font-family="sans-serif" font-weight="800" font-size="16" fill="#111">2. Min. belanja 50rb</text>
        <text x="38" y="162" font-family="sans-serif" font-weight="800" font-size="16" fill="#16A34A">3. Auto di kasir!</text>
        <!-- Sari senyum santai -->
        <g transform="translate(230,72)">
          <path d="M25,48 C20,0 110,0 105,48 L112,115 L18,115 Z" fill="#1E1E24" stroke="#111" stroke-width="5"/>
          <circle cx="65" cy="70" r="34" fill="#F6C39A" stroke="#111" stroke-width="5"/>
          <circle cx="51" cy="67" r="11" fill="#fff" stroke="#111" stroke-width="4"/>
          <circle cx="79" cy="67" r="11" fill="#fff" stroke="#111" stroke-width="4"/>
          <path d="M46,67 Q51,61 56,67" fill="none" stroke="#111" stroke-width="3.5"/>
          <path d="M74,67 Q79,61 84,67" fill="none" stroke="#111" stroke-width="3.5"/>
          <path d="M51,84 Q65,97 79,84" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>
          <path d="M22,195 L32,112 Q65,104 98,112 L108,195 Z" fill="#2563EB" stroke="#111" stroke-width="5"/>
        </g>
      </svg>
      <div class="c-bubble bottom">Tulis jelas + pasang diskon otomatis di Loka Kasir!</div>
    </div>
  </div>`
}

function comicPointing3Way() {
  return `
  <div class="indie-art-frame" style="background:#FFF8E7">
    <svg viewBox="0 0 920 500" style="width:100%;height:100%;display:block">
      <!-- Latar kantor datar editorial -->
      <rect width="920" height="500" fill="#FFF8E7"/>
      <rect x="0" y="390" width="920" height="110" fill="#E2E8F0" stroke="#111" stroke-width="5"/>
      <!-- Meja & laptop error di tengah belakang -->
      <rect x="335" y="255" width="250" height="145" fill="#CBD5E1" stroke="#111" stroke-width="5"/>
      <rect x="395" y="160" width="130" height="92" rx="8" fill="#1E293B" stroke="#111" stroke-width="5"/>
      <rect x="407" y="172" width="106" height="68" fill="#FEE2E2"/>
      <polygon points="460,182 486,230 434,230" fill="#EF4444" stroke="#111" stroke-width="4"/>
      <text x="460" y="222" text-anchor="middle" font-family="Impact,sans-serif" font-size="28" fill="#fff">!</text>
      <text x="460" y="128" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="22" fill="#DC2626">SELISIH -Rp1.500.000</text>

      <!-- KARAKTER KIRI (tunjuk ke kanan) -->
      <g transform="translate(85,115)">
        <!-- Balon kata -->
        <rect x="-15" y="-65" width="195" height="52" rx="14" fill="#fff" stroke="#111" stroke-width="4"/>
        <text x="82" y="-32" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#111">“BUKAN AKU!!”</text>
        <!-- Kepala -->
        <circle cx="85" cy="65" r="38" fill="#F4C29F" stroke="#111" stroke-width="5"/>
        <path d="M47,60 C45,15 125,15 123,60 Z" fill="#1E1E24" stroke="#111" stroke-width="5"/>
        <circle cx="74" cy="65" r="5" fill="#111"/><circle cx="100" cy="65" r="5" fill="#111"/>
        <ellipse cx="88" cy="84" rx="11" ry="8" fill="#111"/>
        <!-- Badan oranye -->
        <path d="M42,275 L50,115 Q85,104 120,115 L128,275 Z" fill="#F97316" stroke="#111" stroke-width="5"/>
        <!-- Lengan kanan menunjuk tegas ke kanan (2 lengan total!) -->
        <path d="M116,138 L225,132 L225,154 L116,162 Z" fill="#F97316" stroke="#111" stroke-width="5"/>
        <circle cx="232" cy="143" r="14" fill="#F4C29F" stroke="#111" stroke-width="4"/>
        <line x1="244" y1="143" x2="268" y2="143" stroke="#111" stroke-width="7" stroke-linecap="round"/>
      </g>

      <!-- KARAKTER TENGAH (tunjuk ke kanan & kiri dengan 2 tangan normal) -->
      <g transform="translate(375,145)">
        <rect x="-12" y="-92" width="195" height="50" rx="14" fill="#FFE600" stroke="#111" stroke-width="4"/>
        <text x="85" y="-60" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="20" fill="#111">“DIA YANG EDIT!”</text>
        <circle cx="85" cy="60" r="36" fill="#F8CAA6" stroke="#111" stroke-width="5"/>
        <path d="M48,54 C48,14 122,14 122,54 Z" fill="#334155" stroke="#111" stroke-width="5"/>
        <!-- Kacamata -->
        <rect x="60" y="50" width="22" height="16" rx="4" fill="#fff" stroke="#111" stroke-width="3.5"/>
        <rect x="88" y="50" width="22" height="16" rx="4" fill="#fff" stroke="#111" stroke-width="3.5"/>
        <circle cx="71" cy="58" r="3.5" fill="#111"/><circle cx="99" cy="58" r="3.5" fill="#111"/>
        <path d="M72,80 Q85,72 98,80" fill="none" stroke="#111" stroke-width="4"/>
        <path d="M46,245 L54,108 Q85,98 116,108 L124,245 Z" fill="#2563EB" stroke="#111" stroke-width="5"/>
        <!-- Tangan kiri tunjuk ke kiri -->
        <line x1="54" y1="138" x2="-8" y2="128" stroke="#111" stroke-width="10" stroke-linecap="round"/>
        <!-- Tangan kanan tunjuk ke kanan -->
        <line x1="116" y1="138" x2="178" y2="128" stroke="#111" stroke-width="10" stroke-linecap="round"/>
      </g>

      <!-- KARAKTER KANAN (tunjuk ke kiri) -->
      <g transform="translate(650,115)">
        <rect x="-32" y="-65" width="218" height="52" rx="14" fill="#fff" stroke="#111" stroke-width="4"/>
        <text x="77" y="-32" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="19" fill="#111">“KEMARIN UDAH GITU!”</text>
        <circle cx="85" cy="65" r="38" fill="#EBB489" stroke="#111" stroke-width="5"/>
        <path d="M47,56 C46,16 124,16 123,56 Z" fill="#111827" stroke="#111" stroke-width="5"/>
        <circle cx="70" cy="65" r="5" fill="#111"/><circle cx="96" cy="65" r="5" fill="#111"/>
        <path d="M68,84 L100,84" stroke="#111" stroke-width="4" stroke-linecap="round"/>
        <path d="M42,275 L50,115 Q85,104 120,115 L128,275 Z" fill="#16A34A" stroke="#111" stroke-width="5"/>
        <!-- Lengan kiri tunjuk tegas ke kiri -->
        <path d="M54,138 L-55,132 L-55,154 L54,162 Z" fill="#16A34A" stroke="#111" stroke-width="5"/>
        <circle cx="-62" cy="143" r="14" fill="#EBB489" stroke="#111" stroke-width="4"/>
        <line x1="-74" y1="143" x2="-98" y2="143" stroke="#111" stroke-width="7" stroke-linecap="round"/>
      </g>
    </svg>
  </div>`
}

function flatIndieHrisHero() {
  return `
  <div class="indie-art-frame" style="background:#F2EFE9;border:3px solid #141414">
    <svg viewBox="0 0 920 560" style="width:100%;height:100%;display:block">
      <!-- Background grid editorial -->
      <rect width="920" height="560" fill="#F2EFE9"/>
      <g stroke="#141414" stroke-opacity="0.08" stroke-width="2">
        <line x1="0" y1="112" x2="920" y2="112"/><line x1="0" y1="224" x2="920" y2="224"/>
        <line x1="0" y1="336" x2="920" y2="336"/><line x1="0" y1="448" x2="920" y2="448"/>
        <line x1="184" y1="0" x2="184" y2="560"/><line x1="368" y1="0" x2="368" y2="560"/>
        <line x1="552" y1="0" x2="552" y2="560"/><line x1="736" y1="0" x2="736" y2="560"/>
      </g>
      <!-- Bentuk geometris editorial -->
      <circle cx="460" cy="310" r="215" fill="#D9F99D" stroke="#141414" stroke-width="5"/>
      <!-- Amplop slip gaji besar di tengah -->
      <g transform="translate(270,130) rotate(-3)">
        <rect x="0" y="0" width="380" height="260" rx="18" fill="#FFFFFF" stroke="#141414" stroke-width="6"/>
        <rect x="0" y="0" width="380" height="62" rx="14" fill="#141414"/>
        <text x="26" y="40" font-family="Courier New,monospace" font-weight="700" font-size="22" fill="#D9F99D">SLIP GAJI · DES 2026</text>
        <line x1="26" y1="108" x2="210" y2="108" stroke="#141414" stroke-width="7" stroke-linecap="round"/>
        <line x1="26" y1="146" x2="165" y2="146" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
        <line x1="26" y1="184" x2="240" y2="184" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
        <rect x="26" y="206" width="328" height="34" rx="8" fill="#DCFCE7" stroke="#141414" stroke-width="3"/>
        <text x="190" y="229" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#166534">TERCATAT RAPI · TRANSPARAN</text>
        <!-- Stamp centang hijau -->
        <circle cx="322" cy="130" r="38" fill="#22C55E" stroke="#141414" stroke-width="5"/>
        <polyline points="304,130 317,143 342,116" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <!-- Karakter flat kiri senyum lega -->
      <g transform="translate(88,255)">
        <circle cx="65" cy="58" r="38" fill="#F8C8A0" stroke="#141414" stroke-width="5"/>
        <path d="M28,50 C30,8 102,8 102,50 Z" fill="#141414"/>
        <circle cx="52" cy="56" r="4.5" fill="#141414"/><circle cx="78" cy="56" r="4.5" fill="#141414"/>
        <path d="M52,72 Q65,86 78,72" fill="none" stroke="#141414" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M22,260 L34,108 Q65,98 96,108 L108,260 Z" fill="#2563EB" stroke="#141414" stroke-width="5"/>
      </g>
      <!-- Karakter flat kanan acung jempol -->
      <g transform="translate(705,255)">
        <circle cx="65" cy="58" r="38" fill="#EBB489" stroke="#141414" stroke-width="5"/>
        <path d="M25,62 C22,6 108,6 105,62 L112,102 L18,102 Z" fill="#141414"/>
        <circle cx="52" cy="56" r="4.5" fill="#141414"/><circle cx="78" cy="56" r="4.5" fill="#141414"/>
        <path d="M52,72 Q65,86 78,72" fill="none" stroke="#141414" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M22,260 L34,108 Q65,98 96,108 L108,260 Z" fill="#FF6B4A" stroke="#141414" stroke-width="5"/>
      </g>
    </svg>
  </div>`
}

function flatIndiePaperMess() {
  return `
  <div class="indie-art-frame" style="background:#FEF3C7;border:4px solid #141414">
    <svg viewBox="0 0 920 460" style="width:100%;height:100%;display:block">
      <rect width="920" height="460" fill="#FEF3C7"/>
      <!-- Kertas berterbangan gaya flat editorial -->
      <g stroke="#141414" stroke-width="4">
        <rect x="65" y="50" width="170" height="115" rx="6" fill="#fff" transform="rotate(-14 150 107)"/>
        <rect x="685" y="45" width="165" height="115" rx="6" fill="#FEE2E2" transform="rotate(12 767 102)"/>
        <rect x="115" y="255" width="160" height="105" rx="6" fill="#DBEAFE" transform="rotate(9 195 307)"/>
        <rect x="650" y="245" width="175" height="110" rx="6" fill="#fff" transform="rotate(-11 737 300)"/>
      </g>
      <text x="148" y="102" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="16" fill="#141414" transform="rotate(-14 150 107)">REKAP_FINAL_V9</text>
      <text x="765" y="100" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="16" fill="#DC2626" transform="rotate(12 767 102)">CHAT WA LAMA?</text>
      <text x="195" y="308" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="15" fill="#1E3A8A" transform="rotate(9 195 307)">LEMBUR AGUSTUS</text>
      <text x="735" y="300" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="15" fill="#141414" transform="rotate(-11 737 300)">SLIP HILANG ??</text>
      <!-- Karakter flat pusing di tengah -->
      <g transform="translate(370,105)">
        <circle cx="90" cy="80" r="52" fill="#F8C8A0" stroke="#141414" stroke-width="5"/>
        <path d="M36,72 C36,15 144,15 144,72 Z" fill="#141414"/>
        <!-- Mata spiral/pusing -->
        <circle cx="70" cy="80" r="10" fill="#fff" stroke="#141414" stroke-width="4"/>
        <circle cx="110" cy="80" r="10" fill="#fff" stroke="#141414" stroke-width="4"/>
        <circle cx="70" cy="80" r="3" fill="#141414"/><circle cx="110" cy="80" r="3" fill="#141414"/>
        <path d="M68,108 Q90,94 112,108" fill="none" stroke="#141414" stroke-width="5" stroke-linecap="round"/>
        <path d="M28,330 L42,145 Q90,132 138,145 L152,330 Z" fill="#141414"/>
        <!-- Tangan pegang kepala -->
        <path d="M32,165 Q-10,120 38,78" fill="none" stroke="#141414" stroke-width="14" stroke-linecap="round"/>
        <path d="M148,165 Q190,120 142,78" fill="none" stroke="#141414" stroke-width="14" stroke-linecap="round"/>
      </g>
    </svg>
  </div>`
}

module.exports = {
  comicPanelGengLoka4Panel,
  comicPointing3Way,
  flatIndieHrisHero,
  flatIndiePaperMess,
}
