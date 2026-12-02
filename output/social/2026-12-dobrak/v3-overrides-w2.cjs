// Penulisan ulang total (v3 · Anti-AI-Slop) untuk Batch Minggu 2 (14 slot: 9–15 Des 2026).

module.exports = {
  'W2-01': {
    coverSub: '“Bentar lagi Bang, tanggung final.” Kalimat paling ramah yang pelan-pelan bikin omzet rental bocor.',
    s2: {
      type: 'breakdown',
      tag: 'CONTOH HITUNGAN · KEBOCORAN RENTAL',
      headline: 'Cuma lewat 10 menit per sesi. Coba lihat angka sebulannya.',
      title: 'SIMULASI 8 UNIT TV (CONTOH HITUNGAN)',
      rows: [
        ['Tarif main per jam', 'Rp8.000'],
        ['Lolos 10 menit × 5 sesi/hari/TV', '400 menit / hari'],
        ['Nilai waktu lolos per hari', 'Rp53.300'],
      ],
      total: ['TERBUANG DALAM 30 HARI', '± Rp1.600.000'],
      foot: 'Angka contoh hitungan. Cukup buat bayar listrik rental sebulan sendiri.',
    },
    s3: {
      type: 'manifesto',
      tag: 'BUKAN SALAH PENJAGA RENTAL',
      headline: 'Nggak mungkin satu orang melototin 8 stopwatch sambil masak Indomie.',
      big: 'Pasang <mark>timer langsung di layar TV</mark>. Pemain lihat sendiri sisa menitnya, nggak ada drama nagih.',
      sub: 'Begitu waktu paket habis, layar otomatis berhenti sampai tambah jam disetujui di meja kasir. Adil buat pemain, aman buat pemilik.',
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR BILLING',
      headline: 'Peringatan sisa waktu tampil otomatis di Android TV.',
      body: 'Nggak perlu lagi teriak dari meja kasir buat ngingetin waktu habis. Gratis coba 14 hari tanpa kartu kredit.',
      cta: 'billing.lokakasir.id',
      shot: '../2026-billing-launch/assets/shots/tv-warning.png',
      shotCaption: 'Peringatan waktu Android TV Loka Kasir Billing (data contoh)',
    },
    caption:
      'Di rental PS, musuh terbesar omzet itu seringnya bukan sepi. Tapi kalimat "lima menit lagi Bang, tanggung nih babak tambahan."\n\nCoba hitung kasar: 8 TV, masing-masing lolos 10 menit di 5 sesi sehari pada tarif Rp8.000/jam. Sebulan bisa Rp1,6 juta sendiri yang menguap (contoh hitungan).\n\nBiar nggak saling nggak enak sama pemain, taruh timernya langsung di TV. Coba gratis 14 hari di billing.lokakasir.id.\n\n#LokaKasirBilling #RentalPS #MotoGP',
    threads:
      'Contoh hitungan di rental PS: 8 TV lolos 10 menit x 5 sesi/hari di tarif Rp8.000/jam = sekitar Rp1,6 juta sebulan hilang cuma gara-gara kalimat "tanggung 5 menit lagi Bang". Pasang timer langsung di TV: billing.lokakasir.id',
  },

  'W2-02': {
    coverSub: 'Poster 12.12 sudah naik di IG, spanduk sudah dipasang, tapi kasirnya baru tahu dari HP pembeli.',
    s2: {
      type: 'dialogue',
      tag: 'H-2 12.12 · DEPAN MEJA KASIR',
      headline: 'Kejadian paling bikin kikuk di depan antrean.',
      msgs: [
        { side: 'left', who: 'Pembeli (nunjukin IG Story toko)', text: 'Kak, mau yang paket 12.12 dong. Bisa tukar es teh jadi lemon tea kan?' },
        { side: 'right', who: 'Kasir (nyipit lihat layar HP pembeli)', text: 'Eh... bentar ya Kak, ini promo yang baru di-upload tadi ya? Saya telepon bos dulu.' },
      ],
    },
    s3: {
      type: 'checklist',
      tag: 'BRIEFING 5 MENIT SEBELUM BUKA',
      headline: 'Cukup samakan 4 hal ini ke semua shift sebelum 12.12 mulai.',
      items: [
        'Kasih 1 kalimat pendek buat jawab pertanyaan promo ke pembeli',
        'Jelas mana menu ikut promo dan mana yang tidak',
        'Sepakati boleh atau nggak digabung sama voucher lain',
        'Pastikan tombol diskonnya sudah aktif di layar kasir',
      ],
    },
    s4: {
      type: 'end',
      tag: 'TIM KOMPAK · SIAP 12.12',
      headline: 'Pembeli paling cepat percaya sama toko yang kasirnya nggak bingung.',
      body: 'Spanduk sebagus apa pun percuma kalau tim depan gelagapan ditanya syaratnya. Briefing 5 menit pagi ini, pasang diskon di katalog Loka Kasir, beres.',
      leftNote: 'Pre-Match 12.12',
      rightNote: 'lokakasir.id',
    },
    caption:
      'Sebelum 12.12 meledak tiga hari lagi, cek satu hal yang paling sering kelewat: kasir pagi sama kasir sore udah hafal aturan promonya belum?\n\nNggak ada yang lebih bikin canggung selain staf baru tahu ada promo justru dari layar HP pembeli. Luangkan 5 menit briefing sebelum buka, lalu kunci aturannya di kasir.\n\n#LokaKasir #Promo1212 #KelolaToko',
    threads:
      'Paling bikin kikuk pas musim promo: spanduk udah gede di depan toko, tapi kasir baru tahu ada promo dari IG Story di HP pembeli. Briefing 5 menit sebelum buka, pasang potongannya di kasir, beres.',
  },

  'W2-03': {
    s2: {
      type: 'versus',
      tag: 'PPh FINAL VS TARIF UMUM',
      headline: 'Kenapa badan usaha (CV/PT) wajib mulai rapiin bukti biaya.',
      leftTag: 'SAAT MASIH FINAL 0,5%',
      leftTitle: 'Hitung dari omzet',
      leftItems: [
        'Cukup catat total penjualan kotor bulanan.',
        'Banyak nota belanja bahan sering dibiarin tercecer.',
        'Punya batas masa berlaku sesuai aturan pajak.',
      ],
      rightTag: 'SAAT MASUK TARIF UMUM',
      rightTitle: 'Hitung dari laba bersih',
      rightItems: [
        'Biaya operasional jadi pengurang pajak yang sah.',
        'Nota bahan, sewa, listrik, gaji wajib lengkap.',
        'Tanpa bukti biaya rapi, pajak kerasa jauh lebih berat.',
      ],
    },
    s3: {
      type: 'manifesto',
      tag: 'CATATAN AKHIR 2026',
      headline: 'Bukti pengeluaran yang kamu buang hari ini bisa jadi bikin pajakmu lebih mahal tahun depan.',
      big: 'Jangan tunggu Maret baru panik nyari <mark>nota setahun ke belakang</mark>.',
      sub: 'Mulai dari pisahkan rekening usaha dan pribadi, catat semua bon pembelian rutin, lalu cek laporan laba-rugi tiap akhir bulan.',
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR ACCOUNTING',
      headline: 'Catat pembelian, biaya, sampai rekap pajak dalam satu alur.',
      body: 'Biar pas usaha naik kelas ke pembukuan normal, datanya sudah siap pakai. Ada trial 14 hari.',
      cta: 'accounting.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/acc-pajak.png',
      shotCaption: 'Menu Pajak Loka Kasir Accounting (data contoh)',
    },
    caption:
      'Buat pemilik CV atau PT yang selama ini pakai PPh Final UMKM 0,5%, coba cek lagi sisa masa berlakunya ya.\n\nKalau nanti beralih ke pembukuan umum, pajak dihitung dari laba bersih. Artinya setiap nota bahan baku, sewa tempat, listrik, dan gaji itu penting banget dicatat biar perhitungan pajaknya adil.\n\nMumpung mau ganti tahun, mulai rapikan pembukuan dari sekarang. Coba gratis 14 hari di accounting.lokakasir.id.\n\n#LokaKasirAccounting #PajakUMKM #Pembukuan',
    threads:
      'Reminder buat pemilik CV/PT: tarif PPh Final UMKM 0,5% ada batas masa berlakunya. Begitu pindah ke pembukuan normal, pajak dihitung dari laba bersih. Kalau bukti biaya nggak dicatat rapi dari sekarang, kamu sendiri yang rugi nanti. accounting.lokakasir.id',
  },

  'W2-04': {
    coverSub: 'Udah jauh-jauh mampir ngejar banner promo, pas sampai depan kasir dijawab: “Maaf kosong Kak.”',
    s2: {
      type: 'dialogue',
      tag: 'LANJUTAN GENG LOKA · EPS 02',
      headline: 'Kecewa pas ngejar promo itu nyeseknya dua kali lipat.',
      msgs: [
        { side: 'left', who: 'Pembeli (udah parkir & antre)', text: 'Mbak, Paket Hemat 12.12 dua ya.' },
        { side: 'right', who: 'Sari (Kasir)', text: 'Aduh maaf banget Kak, paket itu udah habis dari jam 11 siang tadi.' },
        { side: 'left', who: 'Pembeli (nengok ke pintu)', text: 'Lah itu banner di pinggir jalan masih mejeng gede banget. Nggak jadi deh.' },
      ],
    },
    s3: {
      type: 'checklist',
      tag: 'PROSEDUR DARURAT STOK TIPIS',
      headline: 'Begitu stok promo tinggal 20%, langsung jalankan ini.',
      items: [
        'Kasir kasih peringatan ke owner sebelum angkanya nol',
        'Begitu habis, tempel stiker HABIS di banner depan & matikan di menu online',
        'Siapkan 1 paket alternatif biar pembeli nggak pulang tangan kosong',
        'Pantau sisa stok langsung dari daftar produk di kasir',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR',
      headline: 'Lihat sisa stok produk langsung dari layar kasir.',
      body: 'Tim depan langsung tahu barang mana yang tinggal sedikit tanpa harus lari ke gudang dulu.',
      cta: 'lokakasir.id',
      shot: '../2026-nov-dec-v4/assets/app/produk.png',
      shotCaption: 'Daftar Stok Loka Kasir (data contoh Toko Berkah Jaya)',
    },
    caption:
      'Geng Loka Eps. 2. Jujur aja, paling males kan kalau udah bela-belain mampir lihat banner promo gede di depan toko, eh pas sampai kasir dibilang habis dari jam 11?\n\nKalau stok barang promo udah nol, jangan dibiarin mejeng terus. Tempel tanda habis secepatnya, tutup di aplikasi ojol, dan siapin menu pengganti yang setara.\n\n#GengLoka #LokaKasir #StokToko',
    threads:
      'Pelanggan rela dibilang stok habis kalau dari awal jelas. Yang bikin kapok itu banner promo masih gede di pinggir jalan tapi barangnya udah ludes dari jam 11 siang. Begitu nol, langsung tandai.',
  },

  'W2-05': {
    coverSub: 'Uang di laci beda Rp45 ribu sama catatan buku. Bukan selalu curang, seringnya serah terima shift asal-asalan.',
    s2: {
      type: 'dialogue',
      tag: 'JAM 16.00 WIB · GANTI SHIFT RENTAL',
      headline: 'Sumber utama uang selisih di rental yang buka seharian.',
      msgs: [
        { side: 'left', who: 'Shift Pagi (udah pakai jaket)', text: 'Bro gua duluan ya. TV 3 sama TV 6 masih main, tadi ada yang pesan 2 Indomie belum bayar.' },
        { side: 'right', who: 'Shift Sore', text: 'TV 3 mulai jam berapa tadi? Yang Indomie meja mana?' },
        { side: 'left', who: 'Shift Pagi (udah di parkiran)', text: 'Cek aja di buku coretan bawah meja!' },
      ],
    },
    s3: {
      type: 'versus',
      tag: 'TUTUP SHIFT RENTAL',
      headline: 'Oper shift pakai ingatan vs rekap shift di sistem.',
      leftTag: 'PAKAI BUKU',
      leftTitle: 'Ujungnya saling curiga',
      leftItems: [
        'Sesi gantung lintas shift sering lupa jam mulainya.',
        'Uang tunai kecampur transfer QRIS.',
        'Akhir pekan omzet beda sama isi laci.',
      ],
      rightTag: 'PAKAI BILLING',
      rightTitle: '3 menit beres',
      rightItems: [
        'Tiap operator login pakai akun sendiri.',
        'Total tunai di laci dipisah jelas dari QRIS.',
        'Hitung fisik di depan shift berikutnya, langsung klop.',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR BILLING',
      headline: 'Rekap kas per shift otomatis di kasir Billing.',
      body: 'Semua sesi TV, pesanan cemilan, tunai, dan QRIS terpisah rapi per shift. Gratis 14 hari.',
      cta: 'billing.lokakasir.id',
      shot: '../2026-billing-launch/assets/shots/kasir-shift.png',
      shotCaption: 'Rekap Shift Loka Kasir Billing (data contoh)',
    },
    caption:
      'Di rental PS yang buka 16 sampai 24 jam, selisih kas Rp30-50 ribu tiap ganti shift itu kejadian klasik. Seringnya bukan karena operator nakal, tapi gara-gara TV yang masih nyala lintas shift plus nota Indomie yang cuma diingat di kepala.\n\nDengan rekap shift per akun di Loka Kasir Billing, serah terima shift jelas angkanya. Tim tenang, owner juga nggak was-was. Gratis 14 hari di billing.lokakasir.id.\n\n#LokaKasirBilling #RentalPS #ShiftKasir',
    threads:
      'Selisih Rp30-50 ribu pas ganti shift rental PS seringnya bukan karena nakal. Gara-gara sesi TV yang nyebrang shift plus catatan mie yang cuma ditaruh di kertas robekan. Pakai rekap shift otomatis di billing.lokakasir.id.',
  },

  'W2-06': {
    coverFoot: 'Di F1 selalu ada kualifikasi hari Sabtu sebelum balapan Minggu. Malam ini tes dulu tokomu sebelum 12.12 besok.',
    s2: {
      type: 'manifesto',
      tag: 'TES 10 MENIT MALAM INI',
      headline: 'Keluar dari belakang meja kasir. Masuk lagi lewat pintu depan sebagai pembeli.',
      big: 'Hal kecil yang bikin besok macet itu <mark>baru kelihatan kalau kamu nyoba beli sendiri</mark>.',
      sub: 'Coba baca poster promomu dari jarak 2 meter. Coba scan QRIS pakai HP-mu. Coba klik satu transaksi promo di layar kasir. Lihat sendiri lancar atau bikin mikir.',
    },
    s3: {
      type: 'checklist',
      tag: 'QUALIFYING CHECK · H-1 12.12',
      headline: 'Empat hal yang dicek 10 menit sebelum matikan lampu malam ini.',
      items: [
        'Tes 1 transaksi promo penuh di layar kasir sampai cetak struk',
        'Pastikan kertas struk cadangan dan uang receh kembalian sudah di laci',
        'Scan QRIS di meja kasir, pastikan tidak buram atau ketutup pajangan',
        'Pastikan harga di poster depan, menu online, dan kasir 100% sama',
      ],
    },
    s4: {
      type: 'product',
      tag: 'SIAP START · LOKA KASIR',
      headline: 'Buka kasir besok pagi tanpa drama dari transaksi pertama.',
      body: 'Modal awal, katalog promo, dan perangkat kasir sudah siap sebelum antrean pertama datang.',
      cta: 'lokakasir.id',
      shot: '../2026-nov-dec-v4/assets/app/bukakasir.png',
      shotCaption: 'Persiapan Kasir Loka Kasir (data contoh Toko Berkah Jaya)',
    },
    caption:
      'Besok 12.12. Sebelum gembok toko malam ini, coba 10 menit pura-pura jadi pelanggan tokomu sendiri.\n\nJalan dari luar pintu, baca poster promo dari jarak 2 meter, tes input satu order promo di kasir, cek gulungan kertas struk sama uang receh. Persiapan kecil malam ini yang bikin besok kamu fokus jualan, bukan panik benerin masalah sepele.\n\n#LokaKasir #Harbolnas1212 #Formula1',
    threads:
      'H-1 12.12. Sebelum tutup toko malam ini, keluar dari belakang kasir terus masuk lagi lewat pintu depan sebagai pembeli. Tes baca poster, tes 1 transaksi promo, cek kertas struk dan recehan. Biar besok gaspol tanpa macet.',
  },

  'W2-07': {
    coverSub: 'Beli mesin kopi atau kulkas Rp24 juta hari ini, tapi lupa hitung penyusutannya. Tiga tahun lagi pas rusak langsung kaget cari modal.',
    s2: {
      type: 'breakdown',
      tag: 'CONTOH HITUNGAN · PENYUSUTAN ALAT',
      headline: 'Untung kelihatan tebal gara-gara alat kerja dianggap awet selamanya.',
      title: 'CONTOH PENYUSUTAN MESIN KERJA',
      rows: [
        ['Harga beli mesin espresso / oven', 'Rp24.000.000'],
        ['Perkiraan umur pakai', '4 tahun (48 bulan)'],
        ['Biaya penyusutan per bulan', 'Rp500.000 / bulan'],
      ],
      total: ['DANA GANTI ALAT DI TAHUN KE-4', 'Rp24.000.000 SIAP'],
      foot: 'Angka contoh hitungan. Kalau Rp500rb/bulan ini nggak masuk laporan, laba bulanan kelihatan lebih besar dari aslinya.',
    },
    s3: {
      type: 'manifesto',
      tag: 'KEJADIAN TAHUN KE-3',
      headline: 'Bukan mesinnya yang tiba-tiba jahat.',
      big: 'Yang bikin banyak usaha kolaps di tahun ke-3 adalah <mark>alat kerja rusak barengan</mark> tanpa ada dana cadangan.',
      sub: 'Catat tanggal beli, harga, dan umur pakai tiap aset utama. Jadikan angka penyusutan bulanan sebagai patokan nabung buat peremajaan alat.',
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR ACCOUNTING',
      headline: 'Daftar aset tetap dan nilai bukunya terhitung rapi.',
      body: 'Nggak perlu bikin rumus penyusutan manual di spreadsheet. Coba gratis 14 hari.',
      cta: 'accounting.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/acc-aset.png',
      shotCaption: 'Aset Tetap Loka Kasir Accounting (data contoh)',
    },
    caption:
      'Salah satu jebakan pembukuan paling halus di kafe, bakery, dan restoran: beli mesin kopi atau freezer Rp24 juta di awal buka, habis itu nggak pernah dicatat penyusutannya.\n\nKalau umur pakainya 4 tahun, sebenarnya ada biaya Rp500 ribu tiap bulan (contoh hitungan). Catat di laporan supaya laba yang kamu baca jujur dan ada dana siap pakai pas alatnya minta pensiun.\n\nCoba gratis 14 hari di accounting.lokakasir.id.\n\n#LokaKasirAccounting #AsetTetap #PembukuanUMKM',
    threads:
      'Beli mesin kopi atau freezer Rp24 juta lalu lupa hitung penyusutan? Contoh hitungan umur pakai 4 tahun = Rp500rb/bulan. Catat penyusutan biar laba nggak kelihatan kegedean dan pas tahun ke-4 rusak kamu nggak kaget cari modal ganti. accounting.lokakasir.id',
  },

  'W2-08': {
    s2: {
      type: 'big-stat',
      tag: 'HARI RAMAI 12.12',
      num: '40 STRUK',
      kicker: '1 SALAH SETEL × KECEPATAN ANTREAN',
      body: 'Di hari biasa, salah input diskon paling kejadian 1-2 kali. Di 12.12 yang transaksinya ngebut, satu kesalahan setelan bisa keulang 40 struk sebelum ada yang sadar.',
      note: 'Jangan tunggu tutup kasir jam 10 malam. Ambil 2 menit di jam 14.00 dan jam 18.00 buat intip 5 struk terakhir.',
    },
    s3: {
      type: 'checklist',
      tag: 'AUDIT 2 MENIT TENGAH HARI',
      headline: 'Berhenti sebentar jam 2 siang ini, cek 4 hal cepat.',
      items: [
        'Buka 5 struk terakhir: cek apakah ada diskon keinput dobel',
        'Cocokkan total QRIS masuk di HP dengan catatan kasir',
        'Cek produk promo mana yang stoknya paling cepat menipis',
        'Pastikan kasir sore tahu update stok sebelum ganti shift',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR',
      headline: 'Intip riwayat penjualan kapan aja langsung dari HP.',
      body: 'Nggak harus nunggu toko tutup buat memastikan semua transaksi 12.12 hari ini aman.',
      cta: 'lokakasir.id',
      shot: '../2026-nov-dec-v4/assets/app/riwayat.png',
      shotCaption: 'Riwayat Penjualan Loka Kasir (data contoh Toko Berkah Jaya)',
    },
    caption:
      'Selamat berperang di 12.12! Sempatin 2 menit jam 2 siang nanti buat intip 5 struk terakhir di riwayat transaksi.\n\nDi hari seramai ini, satu setelan promo yang keliru atau kepotong dobel bisa keburu terulang di puluhan nota kalau baru ketahuan pas tutup toko jam 10 malam. Cepat dicek, cepat aman.\n\n#LokaKasir #Promo1212 #KasirDigital',
    threads:
      'Pejuang 12.12, ambil jeda 2 menit jam 2 siang ini buat cek 5 struk terakhir. Pastikan nggak ada diskon keinput dobel dan mutasi QRIS klop. Jangan tunggu tutup toko jam 10 malam baru kaget.',
  },

  'W2-09': {
    s2: {
      type: 'manifesto',
      tag: 'OMZET TERSEMBUNYI RENTAL PS',
      headline: 'Pemain yang lagi seri menit 85 nggak bakal berdiri jalan ke meja kasir.',
      big: 'Banyak order Indomie dan es teh <mark>batal cuma gara-gara pemainnya mager pause game</mark>.',
      sub: 'Padahal di banyak rental PS, margin makanan dan minuman itu penopang utama selain tarif sewa per jam. Makin gampang dipesan, makin tebal tagihan tiap meja.',
    },
    s3: {
      type: 'versus',
      tag: 'ORDER F&B DI RENTAL',
      headline: 'Teriak dari sofa vs klik menu langsung di TV.',
      leftTag: 'TERIAK DARI SOFA',
      leftTitle: 'Sering salah dengar',
      leftItems: [
        '“Bang mie goreng dua!” — kedengerannya mie kuah.',
        'Penjaga lupa masukin ke nota TV 5.',
        'Pemain malas manggil pas suara game kencang.',
      ],
      rightTag: 'KLIK DI LAYAR TV',
      rightTitle: 'Masuk kasir otomatis',
      rightItems: [
        'Pilih menu dan jumlah pakai remote, harga jelas.',
        'Notifikasi langsung muncul di monitor kasir.',
        'Otomatis gabung ke tagihan akhir sesi TV 5.',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR BILLING',
      headline: 'Menu pesan makanan langsung tampil di Android TV.',
      body: 'Pemain tetap fokus main, dapur dapat pesanan jelas, kasir nggak lupa nagih. Coba gratis 14 hari.',
      cta: 'billing.lokakasir.id',
      shot: '../2026-billing-launch/assets/shots/tv-order_menu.png',
      shotCaption: 'Order Makanan dari TV Loka Kasir Billing (data contoh)',
    },
    caption:
      'Fakta lapangan bisnis rental PS: cuan paling kencang seringnya bukan cuma dari jam main, tapi dari Indomie telur, es teh jumbo, dan gorengan yang muter terus.\n\nMasalahnya pemain sering batal pesan karena mager pause pertandingan. Di Loka Kasir Billing, mereka tinggal klik menu dari layar TV dan tagihannya langsung nyambung ke kasir. Gratis 14 hari di billing.lokakasir.id.\n\n#LokaKasirBilling #RentalPS #UsahaRental',
    threads:
      'Di rental PS, pemain yang lagi asyik tanding sering batal jajan cuma gara-gara mager berdiri ke meja kasir. Kasih mereka menu order langsung di layar TV, tagihan otomatis gabung ke sesi main. Gratis 14 hari: billing.lokakasir.id',
  },

  'W2-10': {
    coverSub: 'Euforia 12.12 kemarin itu lonjakan promo, bukan rata-rata Senin biasa.',
    s2: {
      type: 'big-stat',
      tag: 'JEBAKAN HARI SENIN',
      num: '120 → 45',
      kicker: 'CONTOH PENJUALAN 12.12 VS SENIN NORMAL',
      body: 'Kemarin laku 120 porsi, malam ini langsung belanja bahan buat 120 porsi lagi. Besok Senin normal ternyata cuma keluar 45. Untung 12.12 habis buat nutup bahan layu di kulkas.',
      note: 'Paling rawan buat bisnis F&B dengan bahan segar kayak susu, ayam, sayur, dan roti harian.',
    },
    s3: {
      type: 'versus',
      tag: 'CARA RESTOK WARAS',
      headline: 'Belanja ikut semangat kemarin vs belanja ikut rata-rata.',
      leftTag: 'IKUT EUFORIA',
      leftTitle: 'Beli 2x lipat semua',
      leftItems: [
        'Patokan belanja pakai angka puncak 12.12.',
        'Kulkas kepenuhan, bahan segar kebuang.',
        'Uang tunai langsung kering di hari Senin.',
      ],
      rightTag: 'PAKAI RATA-RATA',
      rightTitle: 'Tahan diri di bahan segar',
      rightItems: [
        'Pakai rata-rata 2 pekan biasa untuk bahan cepat basi.',
        'Stok lebih boleh, tapi khusus barang kering dan kemasan.',
        'Tambah stok hanya di menu yang tetap laris pas harga normal.',
      ],
    },
    s4: {
      type: 'end',
      tag: 'MINGGU MALAM · SEBELUM BELANJA',
      headline: 'Cek dulu riwayat penjualan Senin minggu lalu sebelum ke pasar besok subuh.',
      body: 'Data 14 hari terakhir di Loka Kasir kasih gambaran jauh lebih jujur daripada euforia satu hari promo.',
      leftNote: 'Pasca 12.12 · Manajemen Stok',
      rightNote: 'lokakasir.id',
    },
    caption:
      'Habis 12.12 meledak, godaan paling gede Minggu malam itu langsung belanja stok dua kali lipat buat besok Senin.\n\nTahan dulu. Angka kemarin itu anomali promo, bukan hari biasa. Kalau bahan kering dan kemasan sih aman, tapi kalau bahan segar kamu samain sama angka 12.12, siap-siap untung kemarin habis buat nutup bahan kebuang.\n\nCek dulu rata-rata Senin minggu lalu di riwayat penjualanmu.\n\n#LokaKasir #ManajemenStok #Pasca1212',
    threads:
      'Jangan belanja stok Senin besok pakai patokan angka 12.12 kemarin. Itu lonjakan promo, bukan rata-rata harian. Bahan kering boleh dilebihkan, bahan segar tetap pakai rata-rata pekan normal.',
  },

  'W2-11': {
    s2: {
      type: 'big-stat',
      tag: 'TANGGAL 14 DESEMBER',
      num: '90%',
      kicker: 'JATAH BUDGET BULANAN · BARU TENGAH BULAN',
      body: 'Habis gaspol promo 12.12, beli kotak hampers, dan lembur tim, sering banget baru tanggal 14 pengeluaran sudah makan hampir seluruh jatah Desember.',
      note: 'Kalau baru ketahuan pas tanggal 28, nggak ada lagi yang bisa direm. Cek hari ini masih sempat atur ulang prioritas 2 minggu ke depan.',
    },
    s3: {
      type: 'checklist',
      tag: 'CEK BAHAN BAKAR TENGAH BULAN',
      headline: 'Bandingkan rencana vs pengeluaran nyata di 4 pos ini hari ini.',
      items: [
        'Biaya iklan & potongan promo 12.12 kemarin',
        'Total nota belanja bahan dan kemasan sejauh ini',
        'Pengeluaran operasional & lembur dua pekan pertama',
        'Sisa kas yang wajib diamankan sampai gaji akhir bulan',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR ACCOUNTING',
      headline: 'Pantau Anggaran vs Realisasi langsung di satu tabel.',
      body: 'Langsung kelihatan pos mana yang masih longgar dan mana yang udah nyentuh garis merah. Gratis 14 hari.',
      cta: 'accounting.lokakasir.id',
      shot: '../2026-viral-accounting-hris/assets/shots/acc-anggaran.png',
      shotCaption: 'Anggaran vs Realisasi Loka Kasir Accounting (data contoh)',
    },
    caption:
      'Tanggal 14 Desember, pas tengah bulan. Waktunya cek sisa bensin anggaran sebelum masuk gelombang Natal dan Tahun Baru.\n\nHabis 12.12 dan beli stok hampers, pengeluaran dua minggu pertama biasanya lumayan kencang. Bandingkan lagi rencana awal sama realisasi hari ini biar dua minggu terakhir nggak ngos-ngosan.\n\nCoba pantau otomatis di accounting.lokakasir.id (gratis 14 hari).\n\n#LokaKasirAccounting #AnggaranUsaha #Formula1',
    threads:
      'Tanggal 14 Desember. Sebelum masuk pekan Natal, cek dulu realisasi pengeluaranmu vs anggaran awal bulan. Jangan sampai baru sadar budget operasional udah habis pas tanggal 25. accounting.lokakasir.id',
  },

  'W2-12': {
    coverSub: 'Kuenya enak, pitanya cakep. Tapi kalau kartu ucapannya ketuker nama klien, pembeli nggak bakal lupa.',
    s2: {
      type: 'dialogue',
      tag: 'LANJUTAN GENG LOKA · EPS 03',
      headline: 'Satu kesalahan kecil pas kurir udah keburu jalan.',
      msgs: [
        { side: 'left', who: 'WA Pembeli (Bu Rina)', text: 'Kak, hampersnya udah sampai rumah bosku. Tapi kok di kartunya tulisannya "Selamat Natal dari Kel. Pak Budi"?!' },
        { side: 'right', who: 'Bang Jaka (keringat dingin)', text: 'WADUH... Sar, kotak yang tadi pagi dibawa ojol belum dikasih stiker nama di luarnya?!' },
      ],
    },
    s3: {
      type: 'checklist',
      tag: 'RITUAL 10 MENIT MALAM H-1',
      headline: 'Cocokkan 4 detail ini sebelum hampers ditumpuk di meja pickup.',
      items: [
        'Tulis nama pemesan + nomor order di stiker tempel luar kotak',
        'Cek ulang isi kartu ucapan (nama pengirim dan penerima)',
        'Pastikan varian khusus (tanpa kacang / kurang manis) terpisah jelas',
        'Tandai mana yang sudah lunas dan mana yang masih DP',
      ],
    },
    s4: {
      type: 'end',
      tag: 'GENG LOKA · EPS 03',
      headline: 'Hampers itu dibeli buat jaga muka pembeli di depan orang penting.',
      body: 'Jadi satu kartu yang ketuker rasanya jauh lebih fatal daripada sekadar salah menu biasa. Simpan detail dan status tiap order di Pesanan Berjalan Loka Kasir biar besok pagi tinggal serah terima.',
      leftNote: 'Geng Loka · Hampers',
      rightNote: 'lokakasir.id',
    },
    caption:
      'Geng Loka Eps. 3. Mimpi buruk tiap musim hampers: kuenya enak banget, kotaknya mewah, eh kartu ucapannya ketuker sama pesanan orang lain pas udah nyampe rumah bos pembeli.\n\nMalam sebelum diambil besok pagi, biasakan tempel stiker nama di luar kotak dan cocokkan lagi isi kartu, varian, sama status pelunasannya.\n\n#GengLoka #HampersNatal #LokaKasir',
    threads:
      'Pesanan hampers besok diambil? Luangkan 10 menit malam ini buat cek ulang: stiker nama di luar kotak, tulisan kartu ucapan (pengirim & penerima), varian khusus, dan status pelunasan. Jangan sampai ketuker pas kurir udah jalan.',
  },

  'W2-13': {
    coverFoot: 'Pemain yang masih punya sisa 3 jam di akun membernya hampir pasti balik ke tempatmu minggu depan.',
    s2: {
      type: 'manifesto',
      tag: 'RAHASIA RENTAL YANG AWET',
      headline: 'Rental yang bertahan lama menang di langganan rutin, bukan pemain lewat.',
      big: 'Begitu pemain punya <mark>saldo deposit jam</mark> di tempatmu, rental sebelah kasih promo pun dia tetap balik ke sini.',
      sub: 'Plus buat pemilik rental, uang masuk duluan di depan dan tiap kali member datang transaksi di kasir jauh lebih cepat.',
    },
    s3: {
      type: 'versus',
      tag: 'KARTU KERTAS VS SALDO DIGITAL',
      headline: 'Sistem member yang sering gagal vs yang beneran jalan.',
      leftTag: 'KARTU STEMPEL KERTAS',
      leftTitle: 'Gampang hilang',
      leftItems: [
        'Kartunya ketinggalan di rumah terus.',
        'Susah tahu total sisa jam semua member.',
        'Sering bikin ribet pas ganti penjaga shift.',
      ],
      rightTag: 'MEMBER DI BILLING',
      rightTitle: 'Tercatat per nama',
      rightItems: [
        'Beli paket 5 atau 10 jam, saldo masuk akun member.',
        'Tiap main otomatis kepotong sesuai durasi.',
        'Owner bisa lihat siapa langganan paling setia.',
      ],
    },
    s4: {
      type: 'product',
      tag: 'LOKA KASIR BILLING',
      headline: 'Kelola daftar member dan saldo deposit langsung dari kasir.',
      body: 'Nggak perlu cetak kartu kertas lagi. Coba gratis 14 hari tanpa kartu kredit.',
      cta: 'billing.lokakasir.id',
      shot: '../2026-billing-launch/assets/shots/kasir-member.png',
      shotCaption: 'Menu Member & Deposit Loka Kasir Billing (data contoh)',
    },
    caption:
      'Kenapa ada rental PS yang hari Senin-Kamis tetap jalan terus padahal pesaing di sekitar makin banyak?\n\nSalah satu kuncinya ada di paket deposit member. Begitu anak tongkrongan masih punya sisa 4 jam di akun membernya, otomatis tempatmu jadi markas tetap mereka tiap minggu.\n\nKelola saldo member tanpa kartu kertas di Loka Kasir Billing. Gratis 14 hari di billing.lokakasir.id.\n\n#LokaKasirBilling #MemberRentalPS #BisnisRental',
    threads:
      'Biar rental PS nggak cuma ramai pas weekend: bikin paket member deposit jam (misal paket 5 atau 10 jam). Begitu pemain punya sisa jam di akunnya, mereka bakal balik terus tiap minggu. Atur otomatis di billing.lokakasir.id.',
  },

  'W2-14': {
    coverDeck1: 'Uang masuk di depan memang bikin rekening kelihatan manis. Tapi barang atau jam mainnya belum kamu serahkan.',
    coverDeck2: 'Beda tipis di pencatatan ini sering bikin kas bulan depan mendadak seret.',
    s2: {
      type: 'breakdown',
      tag: 'CONTOH HITUNGAN · UANG TOP-UP / DP',
      headline: 'Saldo rekening Rp500 ribu hari ini bukan berarti untung Rp500 ribu.',
      title: 'CONTOH SAAT MEMBER TOP-UP Rp500.000',
      rows: [
        ['Uang tunai masuk hari ini', 'Rp500.000'],
        ['Kewajiban layanan/bahan nanti (~70%)', '-Rp350.000'],
        ['Yang baru diakui saat dipakai', 'Bertahap per kunjungan'],
      ],
      total: ['JANGAN LANGSUNG HABISKAN', 'SISIHKAN MODALNYA'],
      foot: 'Angka contoh hitungan. Berlaku untuk top-up member, voucher prabayar, maupun DP hampers.',
    },
    s3: {
      type: 'manifesto',
      tag: 'JEBAKAN BULAN DEPAN',
      headline: 'Kalau uang DP habis dipakai hari ini, bulan depan kamu keluar bahan tanpa ada uang masuk.',
      big: 'Uang top-up dan DP itu <mark>uang titipan kerja</mark>, belum 100% hasil jualan.',
      sub: 'Pisahkan catatannya dari penjualan yang sudah selesai. Begitu pelanggan menukar saldo atau mengambil pesanan, baru hitung sebagai realisasi penjualan.',
    },
    s4: {
      type: 'end',
      tag: 'ARUS KAS SEHAT · AKHIR TAHUN',
      headline: 'Senang dapat DP di depan itu wajar. Asal modal bahannya tetap diamankan.',
      body: 'Catat pemasukan harian dan pisahkan transaksi selesai dari uang muka di Loka Kasir biar bulan depan nggak kaget pas saldo ditukar.',
      leftNote: 'La Gazzetta Loka · Kas',
      rightNote: 'lokakasir.id',
    },
    caption:
      'Banyak member top-up atau pelanggan bayar DP hampers di depan itu memang bikin saldo rekening langsung adem.\n\nCuma ingat satu hal: uang itu belum sepenuhnya untung. Barang atau layanannya baru bakal kamu serahkan minggu atau bulan depan. Kalau uangnya keburu kepakai semua sekarang, nanti pas mereka menukar saldo kamu malah pusing cari uang belanja.\n\nSisihkan porsi modalnya sejak hari pertama uang masuk.\n\n#LokaKasir #ArusKasUMKM #KeuanganToko',
    threads:
      'Member top-up saldo atau pelanggan bayar DP Rp500 ribu hari ini, jangan langsung dianggap untung bersih semua. Itu masih kewajiban layanan buat minggu/bulan depan. Sisihkan porsi modalnya biar kas bulan depan nggak seret.',
  },
}
