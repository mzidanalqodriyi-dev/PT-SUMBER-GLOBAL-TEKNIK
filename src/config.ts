// Data kontak & identitas perusahaan — cukup ubah di file ini,
// seluruh halaman akan mengikuti otomatis.

export const COMPANY = {
  name: 'PT Sumber Global Teknik',
  shortName: 'SGT',
  tagline: 'Industrial Compressor Engineering Partner',
  founded: 2018,
  engineerSince: 2007,

  address:
    'Jl. Hasyim Ashari RT 007 RW 005 No. 90, Cipondoh, Kota Tangerang, Banten',

  contacts: [
    {
      name: 'M. Didin Badarrudin',
      phoneDisplay: '+62 813-9931-4139',
      phoneHref: 'tel:+6281399314139',
    },
    {
      name: 'Andri Irwansyah',
      phoneDisplay: '+62 812-8463-262',
      phoneHref: 'tel:+628128463262',
    },
  ],

  // Nomor WhatsApp utama untuk form konsultasi & tombol chat
  // (format internasional tanpa tanda +)
  whatsappNumber: '6281399314139',

  // TODO: ganti dengan email resmi perusahaan
  email: 'sumberglobalteknik@gmail.com',

  mapsUrl: 'https://maps.google.com/?q=PT+Sumber+Global+Teknik+Tangerang',
};

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${COMPANY.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
