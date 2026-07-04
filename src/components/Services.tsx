import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CalendarClock,
  Wrench,
  Cog,
  SearchCheck,
  HardHat,
  ClipboardCheck,
  Disc3,
  Hammer,
  Package,
  Siren,
  MapPin,
  MessagesSquare,
  CheckCircle2,
  ArrowRight,
  X,
} from 'lucide-react';

interface ServicesProps {
  onSelectServiceForConsultation: (serviceTitle: string) => void;
}

export default function Services({ onSelectServiceForConsultation }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      title: 'Preventive Maintenance',
      desc: 'Perawatan berkala terjadwal untuk mencegah kerusakan sebelum terjadi dan meminimalkan risiko unplanned shutdown.',
      scope: [
        'Pemeriksaan dan penggantian filter udara & oli sesuai jadwal',
        'Pengecekan suhu, tekanan, dan parameter operasional',
        'Analisis getaran untuk deteksi dini keausan bearing',
        'Laporan kondisi mesin dan rekomendasi tindak lanjut',
      ],
      icon: CalendarClock,
    },
    {
      title: 'Corrective Maintenance',
      desc: 'Perbaikan terarah ketika komponen mengalami penurunan fungsi, berdasarkan diagnosis yang akurat.',
      scope: [
        'Identifikasi akar masalah sebelum perbaikan',
        'Perbaikan seal dan kebocoran udara',
        'Kalibrasi sensor dan penyetelan ulang valve',
        'Pengujian fungsi setelah perbaikan selesai',
      ],
      icon: Wrench,
    },
    {
      title: 'Overhaul Compressor',
      desc: 'Rekondisi menyeluruh unit compressor untuk mengembalikan performa — hanya komponen yang perlu yang diganti.',
      scope: [
        'Pembongkaran, pembersihan, dan inspeksi menyeluruh',
        'Evaluasi kelayakan setiap komponen sebelum diganti',
        'Penggantian bearing dan seal sesuai kebutuhan aktual',
        'Uji beban penuh dan serah terima dengan dokumentasi',
      ],
      icon: Cog,
    },
    {
      title: 'Troubleshooting',
      desc: 'Investigasi cepat oleh engineer berpengalaman untuk melacak kode error atau anomali pada mesin.',
      scope: [
        'Analisis data log kontroler dan riwayat operasi',
        'Diagnosis mekanikal dan elektrikal',
        'Pengecekan jalur sirkulasi oli dan udara',
        'Rekomendasi solusi permanen, bukan tambal sulam',
      ],
      icon: SearchCheck,
    },
    {
      title: 'Installation',
      desc: 'Instalasi unit compressor baru beserta jalur pipa udara tekan yang dirancang sesuai kebutuhan pabrik.',
      scope: [
        'Kalkulasi kapasitas dan diameter pipa',
        'Instalasi dryer, receiver tank, dan sistem drainase',
        'Standardisasi kelistrikan dan proteksi motor',
        'Penataan ruang mesin untuk kemudahan perawatan',
      ],
      icon: HardHat,
    },
    {
      title: 'Commissioning',
      desc: 'Pengujian performa compressor pasca-instalasi untuk memastikan unit beroperasi sesuai spesifikasi pabrikan.',
      scope: [
        'Uji beban penuh (full load test)',
        'Verifikasi parameter sensor dan sistem proteksi',
        'Analisis efisiensi daya listrik',
        'Berita acara kelaikan operasi',
      ],
      icon: ClipboardCheck,
    },
    {
      title: 'Valve Repair',
      desc: 'Rekondisi valve intake, minimum pressure, dan thermal valve — alternatif hemat dibanding beli baru.',
      scope: [
        'Inspeksi keausan dan kelayakan repair',
        'Penggantian kit seal internal',
        'Uji tekanan setelah repair',
        'Target pemulihan kualitas 70–80% dari kondisi baru',
      ],
      icon: Disc3,
    },
    {
      title: 'Sparepart Repair',
      desc: 'Perbaikan komponen yang secara teknis masih layak, untuk menekan biaya penggantian yang tidak perlu.',
      scope: [
        'Evaluasi teknis kelayakan komponen',
        'Pengerjaan presisi sesuai standar',
        'Pengujian fungsi sebelum dipasang kembali',
        'Rekomendasi jujur bila komponen memang harus diganti',
      ],
      icon: Hammer,
    },
    {
      title: 'Sparepart Supply',
      desc: 'Penyediaan spare part original maupun aftermarket berkualitas tinggi, sesuai kebutuhan dan anggaran Anda.',
      scope: [
        'Original sparepart bergaransi',
        'High quality aftermarket sebagai alternatif ekonomis',
        'Filter, separator, valve kit, oli, dan komponen lainnya',
        'Konsultasi pemilihan part sesuai kondisi mesin',
      ],
      icon: Package,
    },
    {
      title: 'Emergency Service',
      desc: 'Layanan darurat ketika compressor utama Anda berhenti — kami bergerak cepat agar produksi kembali berjalan.',
      scope: [
        'Respon prioritas untuk kondisi breakdown',
        'Analisis kerusakan langsung di lokasi',
        'Solusi sementara yang aman bila diperlukan',
        'Perbaikan permanen secepat mungkin',
      ],
      icon: Siren,
    },
    {
      title: 'On-Site Inspection',
      desc: 'Engineer datang langsung ke lokasi untuk memeriksa kondisi compressor Anda secara menyeluruh.',
      scope: [
        'Pemeriksaan fisik dan parameter operasi',
        'Identifikasi potensi masalah sejak dini',
        'Gratis untuk area Jabodetabek*',
        'Laporan kondisi dan rekomendasi tertulis',
      ],
      icon: MapPin,
    },
    {
      title: 'Technical Consultation',
      desc: 'Konsultasi teknis gratis seputar compressor Anda — dari pemilihan unit hingga strategi maintenance.',
      scope: [
        'Diskusi kebutuhan dengan engineer berpengalaman',
        'Second opinion atas rekomendasi vendor lain',
        'Strategi maintenance untuk menekan biaya',
        'Tanpa biaya dan tanpa kewajiban',
      ],
      icon: MessagesSquare,
    },
  ];

  const activeService = services.find((s) => s.title === selectedService);

  return (
    <section id="layanan" className="py-28 bg-background relative border-t border-line-soft overflow-hidden">
      <div className="absolute top-[10%] left-[-8%] w-[420px] h-[420px] glow-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className="kicker block">Layanan Kami</span>
            <h2 className="font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-on-background tracking-tight leading-tight">
              Satu mitra untuk seluruh kebutuhan compressor Anda.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-base text-steel leading-relaxed">
              Dari perawatan rutin hingga kondisi darurat — dua belas bidang layanan yang
              ditangani langsung oleh engineer berpengalaman.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.button
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                onClick={() => setSelectedService(service.title)}
                className="bg-surface border border-line-soft hover:border-electric-blue/40 rounded-xl p-6 text-left transition-colors duration-300 group cursor-pointer flex flex-col justify-between min-h-[220px]"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-lg bg-navy/60 border border-line flex items-center justify-center text-electric-blue group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-[15px] font-bold text-on-background leading-snug">
                    {service.title}
                  </h3>
                  <p className="font-sans text-[13px] text-steel leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-line-soft flex items-center justify-between text-xs font-semibold text-steel group-hover:text-electric-blue transition-colors">
                  <span>Lihat cakupan kerja</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            );
          })}
        </div>

        <p className="font-sans text-xs text-steel/70">
          *Inspeksi dan konsultasi awal gratis untuk area Jabodetabek sesuai kebijakan
          perusahaan.
        </p>
      </div>

      {/* Modal detail cakupan layanan */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-background/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative bg-surface border border-line w-full max-w-lg rounded-2xl shadow-2xl p-8 z-10"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 p-2 text-steel hover:text-on-background hover:bg-on-background/5 rounded-lg transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="kicker block">Cakupan Kerja</span>
                  <h4 className="font-display text-2xl font-extrabold text-on-background tracking-tight">
                    {activeService.title}
                  </h4>
                  <p className="font-sans text-sm text-steel leading-relaxed">
                    {activeService.desc}
                  </p>
                </div>

                <div className="space-y-3">
                  {activeService.scope.map((item) => (
                    <div key={item} className="flex gap-3 items-start">
                      <CheckCircle2 className="w-4.5 h-4.5 text-electric-blue shrink-0 mt-0.5" />
                      <span className="font-sans text-sm text-steel-light leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-line-soft flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      const title = activeService.title;
                      setSelectedService(null);
                      onSelectServiceForConsultation(title);
                    }}
                    className="flex-1 py-3.5 bg-electric-blue hover:bg-electric-dim text-white font-display text-sm font-bold rounded-md transition-all cursor-pointer"
                  >
                    Konsultasikan Layanan Ini
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-6 py-3.5 bg-transparent hover:bg-on-background/5 border border-line text-steel hover:text-on-background font-display text-sm font-bold rounded-md transition-all cursor-pointer"
                  >
                    Kembali
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
