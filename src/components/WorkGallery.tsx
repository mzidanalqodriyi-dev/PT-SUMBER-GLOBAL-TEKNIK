import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Eye, Award } from 'lucide-react';
import { IMAGES } from '../images';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  procedure: string[];
}

interface CertificateItem {
  id: string;
  title: string;
  recipient: string;
  issuer: string;
  year: string;
  image: string;
  description: string;
}

const certificates: CertificateItem[] = [
  {
    id: 'boge-service-2008',
    title: 'BOGE Service Seminar',
    recipient: 'M. Didin Badarrudin (Mr Badarrudin Didin)',
    issuer: 'BOGE Kompressoren (Jerman)',
    year: '2008',
    image: IMAGES.certBogeService2008,
    description: 'Sertifikasi kompetensi teknis tingkat lanjut untuk perbaikan, pemeliharaan berkala, dan penanganan gangguan sistem BOGE Kompressoren di Indonesia.',
  },
  {
    id: 'boge-service-2005',
    title: 'BOGE South East Asia Service Seminar',
    recipient: 'M. Didin Badarrudin (Mr. Didin)',
    issuer: 'BOGE Kompressoren (Jerman)',
    year: '2005',
    image: IMAGES.certBogeService2005,
    description: 'Sertifikasi teknis servis mekanis dan troubleshooting sistem compressor BOGE tingkat regional Asia Tenggara.',
  },
  {
    id: 'boge-sales-2005',
    title: 'BOGE South East Asia Sales Seminar',
    recipient: 'M. Didin Badarrudin (Mr. Didin)',
    issuer: 'BOGE Kompressoren (Jerman)',
    year: '2005',
    image: IMAGES.certBogeSales2005,
    description: 'Seminar kualifikasi teknologi produk, pemetaan kapasitas unit efisien, dan analisis sistem udara tekan industri.',
  },
];

const galleryItems: GalleryItem[] = [
  {
    id: 'knocking-check',
    title: 'Knocking Check',
    category: 'Diagnostik Mekanis',
    image: IMAGES.galeriKnockingCheck,
    description:
      'Inspeksi suara ketukan (knocking) pada crankcase dan piston untuk mendeteksi dini keausan bearing atau kelonggaran pin piston — sebelum menjadi kerusakan besar.',
    procedure: [
      'Pemeriksaan akustik area crankcase dengan alat bantu diagnostik',
      'Pengukuran clearance pin piston dan bearing connecting rod',
      'Analisis kelonggaran silinder dengan dial gauge presisi',
      'Laporan hasil pengukuran dan rekomendasi tindak lanjut',
    ],
  },
  {
    id: 'kaeser-overhaul',
    title: 'Overhaul Compressor Kaeser',
    category: 'Overhaul',
    image: IMAGES.galeriOverhaulKaeser,
    description:
      'Overhaul unit compressor Kaeser meliputi penggantian bearing airend, penyetelan celah rotor, dan kalibrasi kopling — dengan evaluasi kelayakan setiap komponen terlebih dahulu.',
    procedure: [
      'Pembongkaran unit rotor airend secara menyeluruh',
      'Evaluasi kelayakan dan penggantian bearing presisi bila diperlukan',
      'Penyetelan clearance rotor menggunakan shim-spacer sesuai standar',
      'Uji putaran dan pemantauan vibrasi setelah perakitan',
    ],
  },
  {
    id: 'overhaul-dryer',
    title: 'Overhaul Air Dryer',
    category: 'Sistem Air Dryer',
    image: IMAGES.galeriOverhaulDryer,
    description:
      'Rekondisi refrigeration/desiccant air dryer: pembersihan kondensor, penggantian auto-drain, pembersihan separator, dan kalibrasi dew point.',
    procedure: [
      'Flushing jalur penukar panas (evaporator dan kondensor)',
      'Overhaul katup ekspansi termal dan penggantian solenoid drain',
      'Penggantian desiccant atau filter sesuai tipe unit',
      'Pengujian kestabilan dew point di bawah beban operasional',
    ],
  },
  {
    id: 'intercooler-maintenance',
    title: 'Perawatan Intercooler',
    category: 'Perawatan Termal',
    image: IMAGES.galeriIntercooler,
    description:
      'Pembersihan kerak mineral (descaling) pada pipa intercooler dengan flushing kimiawi untuk mengembalikan efisiensi transfer panas.',
    procedure: [
      'Pelepasan bundel tube penukar panas dari shell compressor',
      'Pembersihan kerak dan karat dengan chemical descaler khusus',
      'Uji kebocoran (hydrostatic pressure test) untuk memastikan integritas pipa',
      'Pemasangan gasket baru sebelum perakitan kembali',
    ],
  },
  {
    id: 'soft-starter-setting',
    title: 'Setting Soft Starter',
    category: 'Sistem Elektrikal',
    image: IMAGES.galeriSoftStarter,
    description:
      'Konfigurasi parameter elektrikal, kurva akselerasi start, dan proteksi arus lebih pada modul soft starter untuk meminimalkan beban kejut listrik saat mesin menyala.',
    procedure: [
      'Penyetelan waktu ramp-up dan tegangan awal',
      'Kalibrasi proteksi arus beban penuh (overload protection)',
      'Pemeriksaan kekencangan terminal daya utama',
      'Simulasi kegagalan fasa untuk menguji respons pengaman',
    ],
  },
  {
    id: 'refrigerant-charging',
    title: 'Pengisian Refrigerant',
    category: 'Refrigerasi Industri',
    image: IMAGES.galeriRefrigerant,
    description:
      'Pengisian refrigerant pada sirkuit refrigerasi dryer menggunakan manifold gauge presisi untuk menjaga kestabilan dew point udara tekan.',
    procedure: [
      'Evakuasi sirkuit refrigerasi dengan pompa vakum',
      'Deteksi kebocoran dengan leak detector elektronik',
      'Pengisian refrigerant sesuai berat standar spesifikasi pabrikan',
      'Pemeriksaan tekanan suction dan discharge saat unit beroperasi',
    ],
  },
];

export default function WorkGallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="work-gallery" className="py-28 bg-surface/40 border-t border-line-soft relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className="kicker block">Galeri Pekerjaan</span>
            <h2 className="font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-on-background tracking-tight leading-tight">
              Dokumentasi pengerjaan di lapangan.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-base text-steel leading-relaxed">
              Beberapa contoh pekerjaan teknis yang rutin ditangani tim engineer SGT —
              lengkap dengan prosedur standar yang kami jalankan.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group bg-background border border-line-soft hover:border-electric-blue/40 rounded-2xl overflow-hidden transition-colors duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 px-2.5 py-1 bg-background/85 backdrop-blur-md border border-line text-[10px] font-mono font-semibold text-electric-blue tracking-widest uppercase rounded-md">
                  {item.category}
                </span>
              </div>

              <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display text-base font-bold text-on-background">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[13px] text-steel line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedItem(item)}
                  className="flex items-center gap-2 text-[13px] font-semibold text-electric-blue hover:text-on-background transition-colors cursor-pointer w-fit"
                >
                  <Eye className="w-4 h-4" />
                  Lihat prosedur kerja
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pembatas dan Seksi Sertifikasi */}
        <div className="border-t border-line-soft pt-16 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex p-2.5 bg-navy/60 border border-line rounded-lg text-electric-blue mb-2">
              <Award className="w-5 h-5" />
            </div>
            <span className="kicker block">Sertifikasi & Kredensial Tim</span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-on-background tracking-tight leading-tight">
              Sertifikasi Kompetensi Resmi
            </h3>
            <p className="font-sans text-sm sm:text-base text-steel leading-relaxed">
              Engineer kami memegang sertifikasi teknis resmi dari produsen compressor dunia, salah satunya **BOGE Kompressoren (Jerman)**, untuk menjamin penanganan unit Anda sesuai standar manufaktur global.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => setSelectedCert(cert)}
                className="group bg-background border border-line-soft hover:border-electric-blue/40 rounded-xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer hover:scale-[1.01]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface-raised flex items-center justify-center p-4">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain shadow-md group-hover:scale-102 transition-transform duration-500 rounded"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-4 py-2 bg-electric-blue text-white text-xs font-semibold rounded-md shadow-lg flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      Perbesar Sertifikat
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-grow flex flex-col justify-between border-t border-line-soft">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-electric-blue uppercase tracking-wider">
                        {cert.issuer}
                      </span>
                      <span className="text-[10px] font-mono text-steel">
                        Tahun {cert.year}
                      </span>
                    </div>
                    <h4 className="font-display text-sm font-bold text-on-background group-hover:text-electric-blue transition-colors leading-snug">
                      {cert.title}
                    </h4>
                    <p className="font-sans text-[12px] text-steel line-clamp-3 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal prosedur */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-surface border border-line rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative z-10"
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-background/70 backdrop-blur-md text-steel hover:text-on-background border border-line rounded-lg transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-64 md:h-auto md:min-h-[420px]">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent md:bg-gradient-to-r" />
                </div>

                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <span className="kicker block">{selectedItem.category}</span>
                    <h3 className="font-display text-2xl font-extrabold text-on-background tracking-tight">
                      {selectedItem.title}
                    </h3>
                  </div>

                  <p className="font-sans text-sm text-steel leading-relaxed">
                    {selectedItem.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-display text-sm font-bold text-on-background">
                      Prosedur Standar SGT
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedItem.procedure.map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4.5 h-4.5 text-electric-blue shrink-0 mt-0.5" />
                          <span className="font-sans text-sm text-steel-light leading-relaxed">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Zoom Sertifikat */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-surface border border-line rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative z-10 flex flex-col"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-background/70 backdrop-blur-md text-steel hover:text-on-background border border-line rounded-lg transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-4 bg-surface-raised flex items-center justify-center border-b border-line-soft max-h-[70vh] overflow-hidden">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[60vh] object-contain shadow-lg rounded"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-electric-blue uppercase tracking-wider">
                    {selectedCert.issuer}
                  </span>
                  <span className="text-xs font-mono text-steel">
                    Tahun {selectedCert.year}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-extrabold text-on-background">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-steel-light">
                    Penerima: <span className="text-on-background font-semibold">{selectedCert.recipient}</span>
                  </p>
                </div>
                <p className="font-sans text-sm text-steel leading-relaxed font-normal">
                  {selectedCert.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
