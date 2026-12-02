// Penulisan ulang total (v3 · Anti-AI-Slop) untuk Batch Minggu 1 (14 slot: 2–8 Des 2026).
// Prinsip: 0 em-dash, 0 template 3-tips seragam, cerita & fakta nyata, variasi format slide isi,
// caption pendek-luwes ala manusia, penutup natural (campuran produk & editorial punchline).

module.exports = {
  'W1-01': {
    coverSub: 'Satu orang izin mendadak pas bulan padat, satu shift langsung pincang.',
    s2: {
      type: 'dialogue',
      tag: 'GRUP WA TOKO · 07.42 WIB',
      headline: 'Drama klasik pagi hari yang bikin owner gagal sarapan.',
      msgs: [
        { side: 'left', who: 'Raka (Shift Pagi)', text: 'Pak maaf banget, badan saya panas dari semalam. Hari ini izin dulu ya Pak.' },
        { side: 'right', who: 'Owner', text: 'Waduh, hari ini rame loh Ka. Dini bisa gantiin pagi nggak?' },
        { side: 'left', who: 'Dini (Shift Sore)', text: 'Aku kemarin udah double shift Pak, ini masih di rumah ortu.' },
        { side: 'right', who: 'Owner', text: 'Yaudah... saya yang buka toko pagi ini.' },
      ],
    },
    s3: {
      type: 'versus',
      tag: 'BEDANYA',
      headline: 'Skuad asal jalan vs skuad yang punya cadangan.',
      leftTag: 'ASAL JALAN',
      leftTitle: 'Jadwal di chat WA',
      leftItems: [
        'Tukar shift cuma lewat omongan, sering lupa.',
        'Lembur dihitung kira-kira pas akhir bulan.',
        'Begitu 1 orang tumbang, owner langsung jaga kasir.',
      ],
      rightTag: 'TERTATA',
      rightTitle: 'Shift & hak jelas',
      rightItems: [
        'Jadwal pekanan plus nama cadangan sudah fix dari Minggu.',
        'Cuti dan jam lembur tercatat otomatis.',
        'Gaji dan tunjangan aman, tim juga enak kerjanya.',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR HRIS',
      headline: 'Jadwal shift, cuti, sampai payroll ada di satu layar.',
      body: 'Biar nggak lagi bongkar chat WA buat ngecek siapa yang jaga hari ini. Bisa intip langsung lewat mode demo.',
      cta: 'hris.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/hris-shift.png',
      shotCaption: 'Jadwal shift di Loka Kasir HRIS (data contoh)',
    },
    caption:
      'Pelatih bola nggak pernah masuk stadion cuma bawa 11 pemain tanpa bangku cadangan. Masalahnya, banyak usaha masuk bulan Desember yang super padat justru dengan skuad pas-pasan dan jadwal yang cuma ditaruh di grup WA.\n\nBegitu satu orang demam jam 7 pagi, ujung-ujungnya owner lagi yang batalin semua agenda buat jaga toko.\n\nRapikan rotasi shift dan catatan lembur dari awal bulan. Kalau mau lihat contoh alurnya, coba mode demo di hris.lokakasir.id.\n\n#LokaKasirHRIS #KelolaTim #BisnisUMKM',
    threads:
      'Jam 7.42 pagi ada WA masuk: "Pak maaf saya meriang, izin hari ini." Kalau jadwal shift masih di chat dan nggak ada rotasi cadangan, udah pasti owner yang langsung turun ke kasir. Rapikan shift & payroll di hris.lokakasir.id.',
  },

  'W1-02': {
    coverNum: '1.80s',
    coverUnit: 'REKOR PIT STOP F1.<br>ANTREAN KASIRMU?',
    coverFoot: 'McLaren di Qatar butuh 1,80 detik buat ganti 4 ban. Di kasir pas 12.12, kadang cari harga promo aja 3 menit.',
    s2: {
      type: 'big-stat',
      tag: 'FAKTA PIT LANE F1',
      num: '1,80s',
      kicker: 'MCLAREN · QATAR GRAND PRIX',
      body: 'Dua puluh kru ganti 4 ban dalam kurang dari dua detik. Nol teriakan. Kenapa bisa secepat itu? Karena nggak ada yang baru nyari kunci pas waktu mobil sudah berhenti.',
      note: 'Bandingkan sama toko pas 12.12: antrean udah 8 orang, kasir baru nanya ke belakang, "Kak, kopi susu kena diskon juga nggak sih?"',
    },
    s3: {
      type: 'versus',
      tag: 'PIT LANE VS MEJA KASIR',
      headline: 'Yang bikin antrean jalan cepat itu persiapan H-1, bukan tangan ajaib.',
      leftTag: 'KASIR PANIK 12.12',
      leftTitle: 'Serba dadakan',
      leftItems: [
        'Hitung potongan 12% pakai kalkulator HP.',
        'Stok menu promo baru dicek pas udah habis.',
        'Uang kembalian habis, lari tukar ke warung sebelah.',
      ],
      rightTag: 'KASIR SIAP',
      rightTitle: 'Semua sudah disetel',
      rightItems: [
        'Harga promo dan paket sudah dikunci di layar kasir.',
        'Stok 20% produk paling laris diprioritaskan di depan.',
        'QRIS, recehan, dan roll struk siap sebelum pintu dibuka.',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR',
      headline: 'Kasir tinggal tap, stok kepotong, struk langsung keluar.',
      body: 'Nggak perlu jadi kru F1 buat bikin antrean 12.12 jalan mulus. Cukup rapiin menu dan diskonnya dari sekarang.',
      cta: 'lokakasir.id',
      shot: '../2026-nov-dec-v4/assets/app/transaksi.png',
      shotCaption: 'Layar Transaksi Loka Kasir (data contoh Toko Berkah Jaya)',
    },
    caption:
      'Rekor pit stop tercepat F1 itu 1,80 detik. Dua puluh orang kerja bareng, nol teriakan, selesai.\n\nCoba bandingin sama meja kasir pas tanggal kembar. Satu orang baru nanya "ini kena promo nggak ya?", satu lagi nyari uang kembalian, antrean ke-5 udah cabut duluan.\n\nMenjelang 12.12, kuncinya bukan borong semua stok. Kunci harga promo di sistem kasir dari H-1 biar pas ramai staf tinggal tap, bukan mikir.\n\n#LokaKasir #Promo1212 #Formula1',
    threads:
      'Rekor pit stop F1 1,80 detik bukan karena krunya superhuman. Cuma karena nggak ada yang baru nyari kunci pas waktu mobil sudah berhenti. Pas 12.12 nanti, pasang harga promo di layar kasir dari H-1. lokakasir.id',
  },

  'W1-03': {
    coverDeck1: 'Motor MotoGP bisa miring 60 derajat lebih bukan karena pembalapnya nekat. Semua sensor traksi dan suhu ban dicek tiap lap.',
    coverDeck2: 'Di bisnis, banyak yang nekat gas diskon gede pas biaya naik tapi jarang buka laporan margin.',
    s2: {
      type: 'breakdown',
      tag: 'CONTOH HITUNGAN · BONGKAR OMZET',
      headline: 'Kelihatan ngebut di omzet, padahal napas kas udah tipis.',
      title: 'CONTOH REKAP BULANAN (ILUSTRASI)',
      rows: [
        ['Omzet Desember (naik 30%)', 'Rp65.000.000'],
        ['HPP bahan baku (harga naik)', '-Rp39.000.000'],
        ['Diskon promo & biaya platform', '-Rp9.500.000'],
        ['Sewa, listrik, gaji, cicilan bunga', '-Rp15.200.000'],
      ],
      total: ['SISA KAS BERSIH', 'Rp1.300.000'],
      foot: 'Angka di atas contoh hitungan. Omzet gede gampang menipu kalau beban biaya dan bunga nggak ikut dipantau.',
    },
    s3: {
      type: 'manifesto',
      tag: 'REALITA TIKUNGAN AKHIR TAHUN',
      headline: 'Omzet itu speedometer. Margin bersih itu rem.',
      big: 'Ngebut di bisnis tanpa baca <mark>laporan laba-rugi</mark> itu persis miring 60° di aspal basah pakai ban botak.',
      sub: 'Saat suku bunga pembiayaan ketat dan harga bahan naik, jangan cuma rayakan penjualan kotor. Cek sisa margin, jadwal tagihan, dan realisasi anggaran tiap pekan.',
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR ACCOUNTING',
      headline: 'Lihat arus kas, utang, dan laba-rugi tanpa nunggu akhir bulan.',
      body: 'Begitu transaksi dicatat, dasbor pembukuan langsung kasih tahu posisi usahamu masih aman atau mulai miring.',
      cta: 'Coba 14 hari · accounting.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/acc-dashboard.png',
      shotCaption: 'Dasbor Loka Kasir Accounting (data contoh)',
    },
    caption:
      'Di MotoGP, pembalap bisa miring 60 derajat di tikungan tanpa jatuh bukan karena nekat. Tiap lap sensor traksi, rem, dan suhu ban dipantau ketat.\n\nDi bisnis, banyak yang cuma melototin angka omzet naik 30%, lupa kalau harga bahan naik, cicilan jalan, dan potongan promo ikut ngegerus margin. Pas akhir bulan baru kaget saldo bank kok segitu-gitu aja.\n\nMau cek arus kas dan laba-rugi lebih rapi? Ada trial 14 hari di accounting.lokakasir.id.\n\n#LokaKasirAccounting #ArusKas #MotoGP',
    threads:
      'Omzet itu speedometer, margin bersih itu rem. Di MotoGP nggak ada pembalap miring 60 derajat tanpa baca kondisi ban. Di bisnis juga jangan cuma senang lihat penjualan naik kalau laporan laba-rugi nggak pernah dibuka. accounting.lokakasir.id',
  },

  'W1-04': {
    s2: {
      type: 'dialogue',
      tag: 'LANJUTAN GENG LOKA · EPS 01',
      headline: 'Debat 10 menit yang sebenarnya bisa dicegah 10 detik.',
      msgs: [
        { side: 'left', who: 'Mbak Rina (Pelanggan)', text: 'Lho Mbak, di depan posternya segede pintu tulisannya DISKON 30% kok!' },
        { side: 'right', who: 'Sari (Kasir)', text: 'Iya Bu, tapi di pojok kanan bawah ada tulisan kecil khusus es teh ukuran S...' },
        { side: 'left', who: 'Mbak Rina', text: 'Lah mana kelihatan! Masa beli kopi pakai kaca pembesar dulu?' },
        { side: 'right', who: 'Bang Jaka (Owner, bisik dari belakang)', text: 'Sar, kasih aja deh diskonnya daripada antrean belakang pada kabur...' },
      ],
    },
    s3: {
      type: 'versus',
      tag: 'POSTER PROMO',
      headline: 'Poster niat jebak vs poster yang beneran bikin orang beli.',
      leftTag: 'BIKIN RIBUT',
      leftTitle: '“DISKON UP TO 50%*”',
      leftItems: [
        'Syarat pakai font ukuran 5 di pojok.',
        'Kasir harus jelasin ulang ke setiap pembeli.',
        'Pembeli merasa dikerjain, kapok balik.',
      ],
      rightTag: 'ANTI DEBAT',
      rightTitle: 'Tulis tegas di depan',
      rightItems: [
        '“Diskon 20% khusus Kopi Susu & Croissant.”',
        '“Berlaku Senin sampai Jumat, jam 13.00-17.00.”',
        'Potongan langsung kepasang di layar kasir.',
      ],
    },
    s4: {
      type: 'end',
      tag: 'PENUTUP · GENG LOKA',
      headline: 'Promo yang bagus nggak butuh tanda bintang (*).',
      body: 'Kalau syaratnya harus disembunyikan pakai huruf seukuran semut, berarti promonya sendiri yang perlu dibenerin. Di Loka Kasir, diskon bisa diatur per produk biar kasir tinggal pilih menu tanpa debat.',
      leftNote: 'Geng Loka · Eps 01',
      rightNote: 'lokakasir.id',
    },
    caption:
      'Kenalan sama Geng Loka: Bang Jaka (owner), Sari (kasir yang sabarnya setipis tisu), sama Mbak Rina (pelanggan paling teliti se-kecamatan).\n\nSumpah, kalimat "lho diskonnya buat semua kan?" itu 99% bukan salah pelanggannya. Salah posternya yang nulis DISKON 30% segede gaban tapi syaratnya seukuran semut di pojok bawah.\n\nKalau mau promo 12.12 nanti damai sejahtera, tulis item dan syaratnya gede-gede. Nggak usah main petak umpet pakai tanda bintang.\n\n#GengLoka #KomikUMKM #LokaKasir',
    threads:
      'Kalau poster promomu tulisannya "DISKON 30%*" segede pintu tapi syaratnya butuh kaca pembesar di pojok bawah, jangan salahkan pelanggan kalau ribut di kasir. Promo yang jujur nggak butuh tanda bintang.',
  },

  'W1-05': {
    coverSub: 'Nggak perlu lagi pegang 4 stopwatch sambil teriak "TV 3 waktunya habis Bang!" dari meja kasir.',
    s2: {
      type: 'dialogue',
      tag: 'REALITA RENTAL PS · SABTU MALAM',
      headline: 'Percakapan yang terjadi tiap 15 menit di rental tanpa billing.',
      msgs: [
        { side: 'left', who: 'Pemain TV 04', text: 'Bang, 5 menit lagi ya, tanggung final nih!' },
        { side: 'right', who: 'Penjaga Rental', text: 'Oke Mas... (terus lupa gara-gara bikin 3 Indomie)' },
        { side: 'left', who: '35 menit kemudian · Pemain TV 04', text: 'Bang udah selesai ya, tadi 2 jam kan? Jadi Rp16 ribu.' },
        { side: 'right', who: 'Penjaga Rental (batin)', text: 'Lah tadi mulai jam 19.15 atau 19.45 ya...' },
      ],
    },
    s3: {
      type: 'checklist',
      tag: 'CARA KERJA LOKA KASIR BILLING',
      headline: 'Empat hal yang langsung beres begitu TV nyambung ke kasir.',
      items: [
        'Timer jalan langsung di layar Android TV tiap unit',
        'Ada peringatan otomatis sebelum waktu paket habis',
        'Kasir bisa start, pause, pindah TV, atau tambah jam dari 1 layar',
        'Order Indomie & es teh langsung gabung ke tagihan sesi',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR BILLING',
      headline: 'Ini tampilan timer di TV saat sesi lagi jalan.',
      body: 'Pemain lihat sisa menitnya sendiri, penjaga nggak perlu ngejar-ngejar. Gratis coba 14 hari tanpa kartu kredit.',
      cta: 'billing.lokakasir.id',
      shot: '../2026-billing-launch/assets/shots/tv-playing.png',
      shotCaption: 'Tampilan Android TV Loka Kasir Billing (data contoh)',
    },
    caption:
      'Punya rental PS 8 TV tapi masih pantau jam main pakai buku tulis sama alarm HP? Salut sih kalau nggak pusing.\n\nBegitu malam Minggu penuh plus ada yang pesan Indomie sama es teh, dijamin ada aja sesi yang lewat 15 menit tanpa ketagih.\n\nDi Loka Kasir Billing, timer tampil langsung di layar Android TV dan dikontrol dari meja kasir. Bisa coba gratis 14 hari tanpa kartu kredit di billing.lokakasir.id.\n\n#LokaKasirBilling #RentalPS #BisnisRentalPS',
    threads:
      'Masih mantau 8 TV rental PS pakai buku tulis dan alarm HP? Begitu ramai plus bikin Indomie, pasti ada sesi yang lolos 15 menit. Pasang timer langsung di Android TV yang nyambung ke kasir. Gratis 14 hari: billing.lokakasir.id',
  },

  'W1-06': {
    s2: {
      type: 'dialogue',
      tag: 'JAM 12.15 WIB · DEPAN VS BELAKANG',
      headline: 'Satu kalimat "iya bisa Kak" tanpa nengok ke dapur.',
      msgs: [
        { side: 'left', who: 'Pelanggan (depan kasir)', text: 'Kak, 20 nasi kotak bisa jadi jam 1 siang nggak?' },
        { side: 'right', who: 'Kasir (takut kehilangan order)', text: 'Bisa banget Kak, langsung kita bikinin ya!' },
        { side: 'left', who: 'Koki (melongok dari dapur)', text: 'HEH?! Di kompor aja masih ada 14 pesanan dine-in belum kelar!!' },
      ],
    },
    s3: {
      type: 'manifesto',
      tag: 'ATURAN EMAS JAM RAMAI',
      headline: 'Menolak order itu rugi satu transaksi. Telat 40 menit itu rugi sepuluh pelanggan.',
      big: 'Jangan pernah kasih jam jadi sebelum <mark>cek antrean dapur</mark>. Tambah buffer 15 menit biar aman.',
      sub: 'Pembeli jauh lebih menghargai kasir yang bilang "sekitar 45 menit ya Kak, lagi padat" daripada yang bilang "15 menit" lalu bikin mereka nunggu sejam.',
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR',
      headline: 'Kasir dan dapur lihat daftar antrean yang sama.',
      body: 'Lewat layar Pesanan Berjalan, tim depan langsung tahu berapa order yang sedang dimasak sebelum mengiyakan pesanan baru.',
      cta: 'lokakasir.id',
      shot: '../2026-nov-dec-v4/assets/app/dapur.png',
      shotCaption: 'Pesanan Berjalan Loka Kasir (data contoh Toko Berkah Jaya)',
    },
    caption:
      'Momen paling bikin tekanan darah naik di bisnis kuliner: kasir bilang "bisa jadi sejam lagi ya Kak!", sementara di dapur masih ada 14 tiket belum disentuh.\n\nNiatnya biar pembeli senang, eh jadinya bukan cuma satu orang yang kesal. Semua meja lain ikut kena imbas molor.\n\nKasih estimasi jujur plus buffer 15 menit. Lebih enak dibilang "wah cepet banget udah jadi" daripada ditanyain tiap 5 menit.\n\n#LokaKasir #BisnisKuliner #ManajemenDapur',
    threads:
      'Satu kalimat "iya bisa Kak!" dari kasir tanpa nengok ke antrean dapur bisa bikin satu shift berantakan. Mending jujur kasih estimasi agak longgar plus buffer 15 menit. Pembeli lebih senang selesai lebih cepat daripada molor.',
  },

  'W1-07': {
    coverFoot: 'Bukan cuma soal angka di rekening. Slip gaji yang rapi bikin karyawan merasa dihargai.',
    s2: {
      type: 'photo',
      tag: 'TANGGAL 28 TIAP BULAN',
      headline: 'Transfer gaji polos tanpa rincian, pas butuh data malah bongkar chat.',
      callout: '“Pak, boleh minta slip gaji 3 bulan terakhir buat syarat administrasi?”',
      body: 'Baru kerasa ribetnya pas staf butuh surat keterangan upah, atau ada verifikasi data pekerja. File absensi di satu folder, hitungan lembur di chat WA, bukti transfer di mutasi bank.',
    },
    s3: {
      type: 'checklist',
      tag: 'STANDAR MINIMAL USAHA RAPI',
      headline: 'Biar nggak kalah rapi sama perusahaan besar, cukup mulai dari 4 ini.',
      items: [
        'Gaji pokok, tunjangan, lembur, dan potongan ditulis jelas tiap bulan',
        'Jadwal siklus gajian konsisten, nggak mundur-mundur',
        'Riwayat slip gaji tersimpan per karyawan, bukan di chat',
        'Data karyawan aktif selalu diperbarui kalau ada yang masuk atau keluar',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR HRIS',
      headline: 'Profil upah dan siklus payroll tertata rapi di satu ruang kerja.',
      body: 'Kalau tim tenang soal haknya, mereka juga lebih sepenuh hati jaga tokomu. Intip langsung di mode demo.',
      cta: 'hris.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/hris-profil-upah.png',
      shotCaption: 'Profil Upah Loka Kasir HRIS (data contoh)',
    },
    caption:
      'Banyak pemilik usaha yang baik banget sama karyawannya, gaji nggak pernah telat, tapi masih kirim transferan polos tanpa rincian.\n\nPadahal rincian slip gaji yang jelas itu bikin staf tenang: mereka tahu lemburannya beneran dihitung, potongannya jelas, dan kalau suatu hari butuh bukti upah buat keperluan administrasi tinggal ambil.\n\nBisa intip alur pengelolaannya di mode demo hris.lokakasir.id.\n\n#LokaKasirHRIS #PayrollUMKM #KelolaKaryawan',
    threads:
      'Gaji nggak pernah telat itu bagus, tapi kirim transferan polos tanpa rincian slip sering bikin ribet pas karyawan butuh data upah atau pas rekap akhir tahun. Rapikan profil upah dan arsip slip gaji di hris.lokakasir.id.',
  },

  'W1-08': {
    s2: {
      type: 'big-stat',
      tag: 'SELISIH KECIL · DAMPAK GEDE',
      num: 'Rp2.000',
      kicker: 'BANNER Rp18.000 VS KASIR Rp20.000',
      body: 'Di sepak bola, wasit lari ke monitor VAR cuma buat cek beda 2 sentimeter. Di toko, beda Rp2.000 antara poster sama mesin kasir cukup buat bikin pelanggan merasa dijebak.',
      note: 'Paling kasihan? Kasirnya. Bukan dia yang naikin harga, bukan dia yang lupa ganti poster, tapi dia yang kena tatapan sinis pembeli.',
    },
    s3: {
      type: 'checklist',
      tag: 'ATURAN MAIN TIAP UBAH HARGA',
      headline: 'Jangan ganti harga di kasir doang terus pulang.',
      items: [
        'Update harga di katalog kasir dulu sebagai sumber utama',
        'Ganti papan menu, stiker rak, dan harga ojol sebelum toko buka',
        'Kalau banner baru belum jadi, tempel stiker harga baru yang rapi',
        'Kasih tahu shift pagi dan sore menu mana saja yang berubah',
      ],
    },
    s4: {
      type: 'end',
      tag: 'KEPUTUSAN VAR',
      headline: 'Kalau terlanjur beda di depan pembeli, kasih harga yang lebih rendah.',
      body: 'Rugi Rp2.000 hari ini jauh lebih murah daripada kehilangan pelanggan selamanya. Setelah itu, langsung samakan harga di papan menu dan katalog Loka Kasir.',
      leftNote: 'Full Time · Clean Sheet',
      rightNote: 'lokakasir.id',
    },
    caption:
      'Di bola, beda 2 sentimeter aja wasit langsung cek VAR. Di kasir, poster depan tulisannya Rp18.000 tapi pas di-scan keluar Rp20.000.\n\nBuat toko mungkin cuma selisih Rp2.000. Buat pembeli, rasanya kayak kena prank. Dan kalau sudah terlanjur kejadian di depan meja kasir, kasih aja harga yang di poster, minta maaf, lalu langsung beresin papan menunya hari itu juga.\n\n#LokaKasir #PelayananPelanggan #SepakBola',
    threads:
      'Kalau harga di poster Rp18.000 tapi di layar kasir Rp20.000, jangan malah debat sama pembeli. Kasih harga poster buat transaksi itu, minta maaf, lalu detik itu juga samakan papan menu sama katalog kasir.',
  },

  'W1-09': {
    s2: {
      type: 'big-stat',
      tag: 'REALITA WEEKEND RENTAL PS',
      num: '2 GENG',
      kicker: '1 SOFA · 1 TV · 2 SHIFT BERBEDA',
      body: 'Geng pertama booking lewat WA ke penjaga malam. Geng kedua datang langsung dan dikasih masuk penjaga pagi karena buku catatan nggak kebaca.',
      note: 'Hasilnya: satu rombongan pindah ke rental sebelah. Padahal satu rombongan main 3 jam plus jajan bisa Rp120 ribu sendiri.',
    },
    s3: {
      type: 'versus',
      tag: 'BOOKING RENTAL',
      headline: 'Keep via chat WA vs jadwal booking di layar kasir.',
      leftTag: 'LEWAT CHAT WA',
      leftTitle: 'Gampang ketimbun',
      leftItems: [
        'Chat nyangkut di HP pribadi operator shift sebelumnya.',
        'Shift berikutnya nggak tahu TV 4 udah di-keep.',
        'Datang barengan, rebutan sofa.',
      ],
      rightTag: 'DI KASIR BILLING',
      rightTitle: 'Satu kalender bareng',
      rightItems: [
        'Slot TV 4 jam 14.00 terkunci di layar monitor kasir.',
        'Ganti shift 3 kali sehari pun semua lihat jadwal sama.',
        'Pelanggan datang, sofa dan TV langsung siap.',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR BILLING',
      headline: 'Jadwal booking tiap TV rapi di satu monitor.',
      body: 'Cocok buat rental yang akhir pekannya selalu penuh. Coba gratis 14 hari tanpa kartu kredit.',
      cta: 'billing.lokakasir.id',
      shot: '../2026-billing-launch/assets/shots/kasir-booking.png',
      shotCaption: 'Menu Booking Loka Kasir Billing (data contoh)',
    },
    caption:
      'Hari Minggu jam 2 siang, rental lagi penuh-penuhnya, eh dua rombongan rebutan TV 4 gara-gara booking WA semalam lupa dioper ke shift pagi.\n\nSayang banget kehilangan rombongan 4 orang yang niat main 3 jam cuma karena salah catat.\n\nKunci slot booking langsung di layar kasir Loka Kasir Billing biar ganti shift nggak pernah miss. Gratis 14 hari di billing.lokakasir.id.\n\n#LokaKasirBilling #RentalPS5 #UsahaRentalPS',
    threads:
      'Drama paling nyesek di rental PS hari Minggu: rombongan udah datang buat main 3 jam, eh TV yang di-booking semalam lewat WA udah dipakai orang gara-gara lupa dioper ke shift pagi. Kunci jadwal booking di billing.lokakasir.id.',
  },

  'W1-10': {
    coverSub: 'Contoh hitungan biaya kemasan yang sering lupa masuk modal pas buka PO Desember.',
    s2: {
      type: 'breakdown',
      tag: 'BEDAH HPP HAMPERS · CONTOH HITUNGAN',
      headline: 'Kirain untung Rp35 ribu per paket. Ternyata tinggal Rp8 ribu.',
      title: 'CONTOH HITUNGAN 1 PAKET HAMPERS',
      rows: [
        ['Harga jual ke pembeli', 'Rp100.000'],
        ['Isi kue & 2 toples', '-Rp65.000'],
        ['Kotak rigid tebal', '-Rp16.000'],
        ['Pita satin + kartu ucapan', '-Rp5.000'],
        ['Paper bag + bubble wrap + segel', '-Rp6.000'],
      ],
      total: ['SISA SEBELUM TENAGA & LISTRIK', 'Rp8.000'],
      foot: 'Angka di atas contoh hitungan. Banyak yang cuma hitung modal kue Rp65rb lalu merasa untung Rp35rb.',
    },
    s3: {
      type: 'manifesto',
      tag: 'SEBELUM BUKA PO 50 PAKET',
      headline: 'Kemasan itu bukan bonus. Kemasan itu HPP.',
      big: 'Jual 50 hampers kalau sisa bersihnya cuma Rp8.000, itu bukan panen Desember. Itu <mark>kerja bakti pakai pita cantik</mark>.',
      sub: 'Tulis seluruh printilan kemasan sampai selotip dan bubble wrap sebelum menentukan harga jual. Sediakan 2-3 kelas paket biar pembeli tetap punya pilihan sesuai budget.',
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR',
      headline: 'Pantau omzet dan perkiraan laba kotor tiap hari dari Beranda.',
      body: 'Begitu modal tiap paket dimasukkan rapi, kamu langsung lihat jualan hampers bulan ini beneran cuan atau cuma ramai.',
      cta: 'lokakasir.id',
      shot: '../2026-nov-dec-v4/assets/app/beranda.png',
      shotCaption: 'Beranda Loka Kasir (data contoh Toko Berkah Jaya)',
    },
    caption:
      'Musim PO hampers resmi rame. Tapi coba cek ulang kalkulatormu sebelum nge-blast harga ke WA story.\n\nSering banget kejadian: modal isi kue Rp65 ribu, dijual Rp100 ribu, dalam kepala udah ngitung untung Rp35 ribu. Lupa kalau kotak rigid, pita, kartu ucapan, paper bag, sama bubble wrap kalau ditotal bisa Rp27 ribu sendiri (contoh hitungan).\n\nHitung semua printilan sampai habis dulu, baru pasang harga. Biar capek lembur bungkusnya beneran jadi untung.\n\n#LokaKasir #HampersDesember #HitungHPP',
    threads:
      'Jebakan tahunan jualan hampers: cuma hitung modal kuenya Rp65rb, dijual Rp100rb, kirain untung Rp35rb. Lupa kotak rigid, pita, kartu ucapan, bubble wrap, sama paper bag bisa makan Rp27rb sendiri. Hitung semua dulu sebelum buka PO!',
  },

  'W1-11': {
    coverSub: 'Penyesuaian UMP Januari bukan kejutan mendadak. Tim yang tenang nyiapin hitungannya dari sekarang.',
    s2: {
      type: 'big-stat',
      tag: 'HITUNGAN SEDERHANA',
      num: '× 12',
      kicker: 'KENAIKAN PER ORANG × JUMLAH TIM × 12 BULAN',
      body: 'Penyesuaian upah Rp150 ribu per bulan kelihatan ringan kalau dilihat satuan. Begitu dikali 8 staf lalu dikali 12 bulan plus THR, dampaknya belasan juta setahun.',
      note: 'Itu sebabnya rapat anggaran gaji paling enak dilakukan di minggu pertama Desember, bukan tanggal 25 Januari pas udah mepet bayar.',
    },
    s3: {
      type: 'checklist',
      tag: 'TIME-OUT DESEMBER · 4 CEK CEPAT',
      headline: 'Bereskan di 1 sesi duduk bareng minggu ini.',
      items: [
        'Perbarui daftar karyawan aktif, posisi, dan status kontraknya',
        'Cek aturan UMP/UMK terbaru di wilayah usahamu',
        'Simulasikan total beban payroll 2027 terhadap target omzet bulanan',
        'Siapkan info jelas ke tim sebelum masuk pekan pertama Januari',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR HRIS',
      headline: 'Data karyawan dan laporan payroll siap dibuka kapan saja.',
      body: 'Nggak perlu kumpulin 12 file terpisah cuma buat bikin proyeksi gaji tahun depan. Cek tampilannya di mode demo.',
      cta: 'hris.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/hris-laporan.png',
      shotCaption: 'Laporan Payroll Loka Kasir HRIS (data contoh)',
    },
    caption:
      'Di basket, pelatih nggak nunggu sisa 2 detik baru gambar strategi kuarter empat.\n\nBuat pemilik usaha yang punya tim, awal Desember ini waktu paling enak buat ambil time-out sebentar dan hitung ulang proyeksi payroll 2027. Cek daftar staf aktif, lihat penyesuaian UMP daerahmu, lalu kalikan 12 bulan supaya Januari nanti arus kas nggak kaget.\n\nLihat contoh laporan payroll rapi di mode demo hris.lokakasir.id.\n\n#LokaKasirHRIS #Payroll2027 #UMP2027',
    threads:
      'Kenaikan upah Rp150rb per orang kelihatan kecil kalau dilihat sebulan. Dikali 8 karyawan dikali 12 bulan plus THR baru kerasa. Ambil time-out di awal Desember ini buat simulasi payroll 2027, jangan tunggu 25 Januari.',
  },

  'W1-12': {
    s2: {
      type: 'dialogue',
      tag: 'PIT WALL RADIO · SENIN MALAM',
      headline: 'Reaksi panik paling umum pas minggu pertama agak pelan.',
      msgs: [
        { side: 'left', who: 'Owner', text: 'Baru tanggal 7 tapi omzet turun 20% dari bulan lalu. Kayaknya menu kita udah bosenin, ganti semua aja kali ya?' },
        { side: 'right', who: 'Data Kasir', text: 'Tunggu. Yang turun cuma jam 10.00-14.00 pas hujan. Jam 17.00-21.00 malah naik.' },
        { side: 'left', who: 'Owner', text: 'Oh... berarti bukan menunya yang salah dong?' },
      ],
    },
    s3: {
      type: 'versus',
      tag: 'BEDA CARA BACA',
      headline: 'Main perasaan vs baca data telemetri toko.',
      leftTag: 'MAIN PERASAAN',
      leftTitle: 'Ubah semuanya sekaligus',
      leftItems: [
        'Hapus 8 menu, ganti resep, sekaligus banting harga.',
        'Keluar modal baru, pelanggan lama malah bingung.',
        'Kalau naik pun nggak tahu mana yang ngaruh.',
      ],
      rightTag: 'BACA DATA',
      rightTitle: 'Setel 1 bagian yang tepat',
      rightItems: [
        'Cek jam mana yang turun: pagi, siang, atau malam.',
        'Cek apakah jumlah pembelinya turun atau nilai struknya.',
        'Ubah satu hal paling relevan, lalu pantau 7 hari.',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR',
      headline: 'Grafik Jam Ramai sudah kebaca otomatis di aplikasi.',
      body: 'Persis kayak layar pit wall F1: lihat sektor mana yang melambat dulu sebelum mutusin ganti setelan.',
      cta: 'lokakasir.id',
      shot: '../2026-nov-dec-v4/assets/app/jamramai.png',
      shotCaption: 'Grafik Jam Ramai Loka Kasir (data contoh Toko Berkah Jaya)',
    },
    caption:
      'Pernah dengar team radio F1 pas pembalap mulai panik di lap 5? Insinyurnya hampir selalu jawab datar: "Stay calm, we are checking data."\n\nKalau minggu pertama Desember tokomu terasa agak sepi, jangan langsung bongkar semua menu dan banting harga. Cek dulu grafik jam ramai sama produk terlaris. Kadang masalahnya bukan di menunya, cuma jam siangnya lagi sering hujan.\n\n#LokaKasir #DataPenjualan #Formula1',
    threads:
      'Di F1, kalau pembalap panik di lap 5, pit wall selalu bilang "stay calm, we are checking data." Minggu pertama Desember agak sepi? Jangan langsung ganti semua menu. Cek dulu grafik jam ramai dan nilai struknya. lokakasir.id',
  },

  'W1-13': {
    coverSub: 'Begitu satu file dipakai 4 orang tanpa log aktivitas, akhir bulan berubah jadi sidang saling tunjuk.',
    s2: {
      type: 'photo',
      tag: 'TKP · SPREADSHEET POLOS',
      headline: 'Angka selisih Rp1,5 juta. Semua bilang nggak pernah sentuh filenya.',
      callout: '“Lho kemarin angkanya emang udah segitu kok, bukan aku yang ubah!”',
      body: 'Masalah di spreadsheet biasa atau login barengan bukan cuma soal data salah ketimpa. Yang lebih mahal adalah suasana tim yang mendadak saling curiga gara-gara nggak ada bukti.',
    },
    s3: {
      type: 'manifesto',
      tag: 'FUNGSI ASLI AUDIT TRAIL',
      headline: 'Jejak audit bukan buat nyari kambing hitam.',
      big: 'Jejak audit justru <mark>melindungi staf yang jujur</mark>, karena siapa, kapan, dan apa yang diubah terekam jelas.',
      sub: 'Tiap anggota tim punya akun masing-masing. Kalau ada angka keliru, tinggal telusuri sumbernya dan perbaiki bareng tanpa drama tunjuk-tunjukan.',
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR ACCOUNTING',
      headline: 'Setiap perubahan pembukuan terekam otomatis di Jejak Audit.',
      body: 'Bisa dicek per pengguna, tanggal, dan aktivitas. Coba gratis 14 hari.',
      cta: 'accounting.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/acc-audit.png',
      shotCaption: 'Jejak Audit Loka Kasir Accounting (data contoh)',
    },
    caption:
      'Paling nggak enak jadi owner atau manajer keuangan pas angka laporan beda Rp1,5 juta tapi pas ditanya, semua orang bilang "bukan aku".\n\nKalau masih pakai spreadsheet polos atau 1 login admin buat rame-rame, kamu nggak akan pernah tahu itu salah ketik, salah rumus, atau kehapus.\n\nJejak audit bukan buat nyurigain tim. Justru buat ngelindungin yang jujur biar nggak ikut ketuduh. Coba gratis 14 hari di accounting.lokakasir.id.\n\n#LokaKasirAccounting #JejakAudit #PembukuanRapi',
    threads:
      'Jejak audit (audit trail) itu bukan alat buat nyari siapa yang salah. Justru buat melindungi staf yang jujur biar akhir bulan nggak ada drama saling tunjuk pas angka laporan selisih. Gratis 14 hari: accounting.lokakasir.id',
  },

  'W1-14': {
    coverSub: 'Pembalap juara dunia aja tetap ikut latihan bebas sebelum balapan Minggu. Kasir baru jangan langsung dilempar ke jam makan siang.',
    s2: {
      type: 'dialogue',
      tag: 'HARI PERTAMA · JAM 12.10 WIB',
      headline: 'Bedanya "udah dijelasin" sama "udah pernah nyoba sendiri".',
      msgs: [
        { side: 'left', who: 'Owner (kemarin sore)', text: 'Gampang kok, tinggal klik menu, klik bayar, selesai. Paham ya?' },
        { side: 'right', who: 'Kasir Baru', text: 'Paham Pak!' },
        { side: 'right', who: 'Kasir Baru (hari ini, antrean 9 orang)', text: 'Pak!! Pelanggannya minta batalin satu menu terus bayar separuh QRIS separuh tunai, tombolnya di mana?!' },
      ],
    },
    s3: {
      type: 'breakdown',
      tag: 'SIMULASI 20 MENIT SEBELUM TOKO BUKA',
      headline: 'Bikin 3 sesi Free Practice singkat buat staf barumu.',
      title: 'JADWAL LATIHAN KASIR BARU (20 MENIT)',
      rows: [
        ['FP1 · 5 menit', 'Input 5 order campuran (tunai + QRIS + bungkus)'],
        ['FP2 · 7 menit', 'Skenario ribet: batal item, diskon, ganti pesanan'],
        ['FP3 · 8 menit', 'Buka kasir, input modal awal, hitung tutup laci'],
      ],
      total: ['HASIL', 'STAF TENANG · ANTREAN LANCAR'],
      foot: 'Biarkan jarinya sendiri yang pencet layar, jangan cuma nonton owner ngeklik.',
    },
    s4: {
      type: 'end',
      tag: 'READY TO RACE · 12.12',
      headline: 'Dua puluh menit latihan pagi ini menyelamatkan satu hari penuh pas 12.12.',
      body: 'Tampilan Loka Kasir memang dibuat sederhana biar gampang dipelajari. Tapi tetap kasih staf baru waktu pegang sendiri sebelum jam ramai datang.',
      leftNote: 'MotoGP Free Practice · Kasir',
      rightNote: 'lokakasir.id',
    },
    caption:
      'Di MotoGP, pembalap juara dunia sekalipun tetap wajib ikut FP1, FP2, dan FP3 sebelum balapan hari Minggu. Nggak ada yang langsung taruh motor di grid start.\n\nKasir baru juga sama. Dijelasin sambil nonton owner ngeklik itu kelihatannya gampang. Begitu antrean 9 orang datang plus ada yang minta batalin satu menu, langsung buyar.\n\nKasih 20 menit simulasi pegang layar sendiri sebelum toko buka. Besok pas 12.12 udah jauh lebih tenang.\n\n#LokaKasir #TrainingKasir #MotoGP',
    threads:
      'Pembalap MotoGP juara dunia aja tetap butuh Free Practice sebelum race. Jangan cuma jelasin cara pakai kasir lewat omongan terus langsung lepas staf baru di jam makan siang. Kasih 20 menit simulasi pegang layar sendiri dulu.',
  },
}
