// ============================================================================
// DAFTAR FOTO WEBSITE SGT — ganti foto cukup dari file ini saja.
//
// CARA MENGGANTI FOTO:
//   1. Salin file foto Anda ke folder:  public/images/
//      (nama file bebas, sebaiknya tanpa spasi, contoh: overhaul-kaeser.jpg)
//   2. Ubah alamat foto di bawah menjadi '/images/nama-file-anda.jpg'
//   3. Simpan file ini — tampilan website otomatis ter-update.
//
// Contoh: untuk mengganti foto proyek Mandalay dengan foto asli Anda,
// salin foto ke public/images/cooling-tower-mandalay.jpg lalu ubah:
//   proyekMandalay: '/images/cooling-tower-mandalay.jpg',
//
// Baris yang masih berisi alamat 'https://images.unsplash.com/...' adalah
// FOTO STOK SEMENTARA dari internet — prioritaskan menggantinya dengan
// dokumentasi asli tim SGT.
// ============================================================================

export const IMAGES = {
  // --- HALAMAN DEPAN ---
  // Foto besar di samping judul utama (engineer menangani compressor)
  hero: '/images/hero-engineer.png',

  // --- PENGALAMAN PROYEK ---
  proyekChonburi: '/images/proyek-chonburi.jpg',
  proyekSuzhou: '/images/proyek-suzhou.jpg',
  proyekMandalay: '/images/proyek-mandalay.jpg',
  proyekJabodetabek: '/images/proyek-jabodetabek.jpg',

  // --- GALERI PEKERJAAN LAPANGAN ---
  galeriKnockingCheck: '/images/galeri-knocking-check.jpg',
  galeriOverhaulKaeser: '/images/galeri-overhaul-kaeser.jpg',
  galeriOverhaulDryer: '/images/overhaul-dryer.png',
  galeriIntercooler: '/images/galeri-intercooler.jpg',
  galeriSoftStarter: '/images/galeri-soft-starter.jpg',
  galeriRefrigerant: '/images/galeri-refrigerant.jpg',

  // --- PERBANDINGAN SEBELUM / SESUDAH OVERHAUL ---
  sebelumOverhaul: '/images/sebelum-overhaul.jpg',
  sesudahOverhaul: '/images/sesudah-overhaul.jpg',

  // --- SERTIFIKAT KEAHLIAN BOGE ---
  certBogeSales2005: '/images/cert-boge-sales-2005.jpg',
  certBogeService2008: '/images/cert-boge-service-2008.jpg',
  certBogeService2005: '/images/cert-boge-service-2005.jpg',
};
