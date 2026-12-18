// Harga agen kompetitor PPOB, dicatat manual dari halaman harga publik
// mereka pada 18 Des 2026. Ini harga yang dibayar AGEN/RESELLER (setara harga
// Loka ke toko), bukan harga jual ke pembeli. Harga berubah harian: perbarui
// berkala dan ganti CHECKED_AT.
//
// Pulsaku hanya terbaca halaman pertama tiap kategori dan sebagian dari
// ringkasan otomatis — cek ulang sebelum dijadikan patokan.

export const COMPETITORS_CHECKED_AT = '2026-12-18'

export interface CompetitorSource {
  id: string
  name: string
  url: string
  /** Tanggal pembaruan yang tertulis di halamannya, bila ada. */
  updated?: string
  note?: string
}

export const COMPETITOR_SOURCES: CompetitorSource[] = [
  { id: 'juragan', name: 'Juragan Pulsa', url: 'https://juraganpulsa.co.id/harga', note: 'Harga reseller, real-time' },
  { id: 'marketpulsa', name: 'Market Pulsa', url: 'https://marketagenpulsa.com/daftar-harga/', updated: '2026-12-18' },
  { id: 'pulsaku', name: 'Pulsaku', url: 'https://pulsaku.co.id/harga/pulsa/telkomsel', note: 'Harga agen; hanya halaman 1, perlu dicek ulang' },
  { id: 'isipulsa', name: 'Isipulsa', url: 'https://isipulsa.web.id/harga/token-pln/pln' },
  { id: 'pulsaitc', name: 'Pulsa ITC', url: 'https://pulsa-itc.com/daftar-harga/', updated: '2026-12-12', note: 'Harga modal server' },
]

/** [kategori, brand, nominal, harga agen] per sumber. */
type Row = [category: string, brand: string, nominal: number, price: number]

export const COMPETITOR_PRICES: Record<string, Row[]> = {
  juragan: [
    ['Pulsa', 'TELKOMSEL', 5000, 5210], ['Pulsa', 'TELKOMSEL', 10000, 10177], ['Pulsa', 'TELKOMSEL', 15000, 14785],
    ['Pulsa', 'TELKOMSEL', 20000, 19810], ['Pulsa', 'TELKOMSEL', 25000, 24645], ['Pulsa', 'TELKOMSEL', 30000, 29510],
    ['Pulsa', 'TELKOMSEL', 50000, 49245], ['Pulsa', 'TELKOMSEL', 100000, 96625], ['Pulsa', 'TELKOMSEL', 200000, 194350],
  ],
  marketpulsa: [
    ['Pulsa', 'TELKOMSEL', 5000, 5325], ['Pulsa', 'TELKOMSEL', 10000, 10275], ['Pulsa', 'TELKOMSEL', 15000, 15025],
    ['Pulsa', 'TELKOMSEL', 20000, 20025], ['Pulsa', 'TELKOMSEL', 25000, 24925], ['Pulsa', 'TELKOMSEL', 30000, 29825],
    ['Pulsa', 'TELKOMSEL', 50000, 49775], ['Pulsa', 'TELKOMSEL', 100000, 98525], ['Pulsa', 'TELKOMSEL', 200000, 196525],
    ['Pulsa', 'INDOSAT', 5000, 6725], ['Pulsa', 'INDOSAT', 10000, 11675], ['Pulsa', 'INDOSAT', 15000, 15875],
    ['Pulsa', 'INDOSAT', 30000, 30525], ['Pulsa', 'INDOSAT', 50000, 49525], ['Pulsa', 'INDOSAT', 100000, 97525],
    ['Pulsa', 'INDOSAT', 200000, 198275],
    ['Pulsa', 'AXIS', 5000, 5975], ['Pulsa', 'AXIS', 10000, 10975], ['Pulsa', 'AXIS', 15000, 15125],
    ['Pulsa', 'AXIS', 25000, 25225], ['Pulsa', 'AXIS', 30000, 30225], ['Pulsa', 'AXIS', 50000, 50225],
    ['Pulsa', 'AXIS', 100000, 100025], ['Pulsa', 'AXIS', 200000, 199525],
    ['Pulsa', 'TRI', 5000, 5275], ['Pulsa', 'TRI', 10000, 10275], ['Pulsa', 'TRI', 15000, 14825],
    ['Pulsa', 'TRI', 20000, 19925], ['Pulsa', 'TRI', 25000, 24825], ['Pulsa', 'TRI', 30000, 29525],
    ['Pulsa', 'TRI', 40000, 39325], ['Pulsa', 'TRI', 50000, 48525], ['Pulsa', 'TRI', 100000, 95525],
    ['Pulsa', 'SMARTFREN', 45000, 45225], ['Pulsa', 'SMARTFREN', 55000, 55225], ['Pulsa', 'SMARTFREN', 70000, 70525],
    ['Pulsa', 'BYU', 5000, 5325], ['Pulsa', 'BYU', 10000, 10275], ['Pulsa', 'BYU', 15000, 15075],
    ['Pulsa', 'BYU', 20000, 20075], ['Pulsa', 'BYU', 25000, 25025], ['Pulsa', 'BYU', 30000, 29925],
    ['Pulsa', 'BYU', 50000, 49925], ['Pulsa', 'BYU', 100000, 98425], ['Pulsa', 'BYU', 200000, 198525],
    ['Pulsa', 'XL', 90000, 90175],
    ['PLN', 'PLN', 20000, 21975], ['PLN', 'PLN', 50000, 51975], ['PLN', 'PLN', 100000, 101975], ['PLN', 'PLN', 200000, 201975],
  ],
  pulsaku: [
    ['Pulsa', 'TELKOMSEL', 5000, 5300],
    ['Pulsa', 'XL', 5000, 5956], ['Pulsa', 'XL', 10000, 10950], ['Pulsa', 'XL', 15000, 15050],
    ['Pulsa', 'XL', 25000, 25105], ['Pulsa', 'XL', 30000, 30090], ['Pulsa', 'XL', 50000, 50155],
    ['Pulsa', 'INDOSAT', 5000, 6775], ['Pulsa', 'INDOSAT', 10000, 11855], ['Pulsa', 'INDOSAT', 15000, 15840],
    ['Pulsa', 'INDOSAT', 20000, 20950],
    ['Pulsa', 'AXIS', 5000, 5925], ['Pulsa', 'AXIS', 10000, 10915], ['Pulsa', 'AXIS', 15000, 15090],
    ['Pulsa', 'AXIS', 25000, 25050], ['Pulsa', 'AXIS', 30000, 30085], ['Pulsa', 'AXIS', 50000, 50185],
    ['Pulsa', 'TRI', 5000, 5200], ['Pulsa', 'TRI', 10000, 10330], ['Pulsa', 'TRI', 15000, 14842],
    ['Pulsa', 'TRI', 20000, 19950], ['Pulsa', 'TRI', 25000, 24745], ['Pulsa', 'TRI', 30000, 29655],
    ['Pulsa', 'TRI', 40000, 39665],
    ['Pulsa', 'SMARTFREN', 5000, 5143], ['Pulsa', 'SMARTFREN', 10000, 10158], ['Pulsa', 'SMARTFREN', 15000, 15115],
    ['Pulsa', 'SMARTFREN', 20000, 20110],
    ['PLN', 'PLN', 5000, 6995], ['PLN', 'PLN', 10000, 11995], ['PLN', 'PLN', 15000, 16995], ['PLN', 'PLN', 20000, 22195],
    ['PLN', 'PLN', 25000, 27995], ['PLN', 'PLN', 50000, 52195], ['PLN', 'PLN', 100000, 102195],
    ['PLN', 'PLN', 200000, 202195], ['PLN', 'PLN', 500000, 502195],
    ['E-Money', 'OVO', 10000, 10960], ['E-Money', 'OVO', 20000, 20960], ['E-Money', 'OVO', 25000, 25960],
    ['E-Money', 'OVO', 50000, 50960],
    ['E-Money', 'SHOPEEPAY', 10000, 10347], ['E-Money', 'SHOPEEPAY', 20000, 20347], ['E-Money', 'SHOPEEPAY', 25000, 25347],
    ['E-Money', 'SHOPEEPAY', 50000, 50347],
  ],
  isipulsa: [
    ['PLN', 'PLN', 5000, 6760], ['PLN', 'PLN', 10000, 11699], ['PLN', 'PLN', 15000, 16760], ['PLN', 'PLN', 20000, 21840],
    ['PLN', 'PLN', 25000, 26844], ['PLN', 'PLN', 50000, 51795], ['PLN', 'PLN', 100000, 101820],
    ['PLN', 'PLN', 200000, 201920], ['PLN', 'PLN', 500000, 501865],
  ],
  pulsaitc: [
    ['Pulsa', 'INDOSAT', 5000, 5650], ['Pulsa', 'INDOSAT', 10000, 10175],
    ['Pulsa', 'XL', 5000, 5350], ['Pulsa', 'XL', 10000, 10150], ['Pulsa', 'AXIS', 5000, 5350], ['Pulsa', 'AXIS', 10000, 10150],
    ['Pulsa', 'TRI', 5000, 5150], ['Pulsa', 'TRI', 10000, 10050],
    ['Pulsa', 'SMARTFREN', 5000, 5050], ['Pulsa', 'SMARTFREN', 10000, 10025],
    ['PLN', 'PLN', 20000, 20050], ['PLN', 'PLN', 50000, 50050], ['PLN', 'PLN', 100000, 100050],
    ['PLN', 'PLN', 200000, 200050], ['PLN', 'PLN', 500000, 500050],
    ['E-Money', 'DANA', 20000, 20250], ['E-Money', 'DANA', 50000, 50250], ['E-Money', 'GOPAY', 20000, 20450],
    ['E-Money', 'OVO', 20000, 20400], ['E-Money', 'SHOPEEPAY', 20000, 20350],
  ],
}

/**
 * Modal Digiflazz akun Loka dari layar "Produk" Digiflazz (18 Des 2026),
 * dipakai selama katalog dari API belum ada (koneksi masih development).
 */
export const DIGIFLAZZ_SNAPSHOT: { sku: string; category: string; brand: string; name: string; price: number }[] = [
  { sku: 's5', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 5.000', price: 5182 },
  { sku: 's10', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 10.000', price: 10129 },
  { sku: 's15', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 15.000', price: 14745 },
  { sku: 's20', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 20.000', price: 19799 },
  { sku: 's25', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 25.000', price: 24645 },
  { sku: 's30', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 30.000', price: 29460 },
  { sku: 's50', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 50.000', price: 49570 },
  { sku: 's100', category: 'Pulsa', brand: 'TELKOMSEL', name: 'Telkomsel 100.000', price: 98850 },
]
