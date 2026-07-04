import { motion } from 'motion/react';
import { Search, LineChart, FileCheck2, Wrench, RefreshCw } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      no: '01',
      title: 'Inspeksi On-Site',
      desc: 'Engineer kami datang ke lokasi dan memeriksa kondisi aktual mesin secara langsung — bukan menebak dari jauh.',
      icon: Search,
    },
    {
      no: '02',
      title: 'Analisis & Diagnosis',
      desc: 'Data operasional dan temuan lapangan dievaluasi menyeluruh untuk menemukan akar masalah yang sebenarnya.',
      icon: LineChart,
    },
    {
      no: '03',
      title: 'Rekomendasi Jujur',
      desc: 'Kami sampaikan opsi terbaik sesuai kondisi mesin: komponen yang masih layak tidak perlu diganti.',
      icon: FileCheck2,
    },
    {
      no: '04',
      title: 'Pengerjaan & Serah Terima',
      desc: 'Pekerjaan dilakukan sesuai standar teknis, diuji, dan diserahterimakan dengan dokumentasi hasil yang jelas.',
      icon: Wrench,
    },
  ];

  return (
    <section id="pendekatan" className="py-28 bg-surface/40 relative overflow-hidden border-t border-line-soft">
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        <div className="max-w-2xl space-y-5">
          <span className="kicker block">Pendekatan Kami</span>
          <h2 className="font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-on-background tracking-tight leading-tight">
            Inspeksi dulu, rekomendasi kemudian.
          </h2>
          <p className="font-sans text-base text-steel leading-relaxed">
            Kami tidak pernah menyarankan penggantian sebelum memahami kondisi mesin Anda.
            Setiap pekerjaan SGT mengikuti alur yang sama — transparan dari awal sampai akhir.
          </p>
        </div>

        {/* Empat langkah kerja */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.no}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-background border border-line-soft rounded-xl p-7 relative group hover:border-electric-blue/40 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-lg bg-navy/60 border border-line flex items-center justify-center text-electric-blue group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-line select-none">
                    {step.no}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-on-background mb-2.5">
                  {step.title}
                </h3>
                <p className="font-sans text-sm text-steel leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Sorotan: Repair Before Replace */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-navy/40 border border-electric-blue/25 rounded-2xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-2 flex lg:justify-center">
            <div className="w-16 h-16 rounded-xl bg-electric-blue/15 border border-electric-blue/30 flex items-center justify-center text-electric-blue">
              <RefreshCw className="w-7 h-7" />
            </div>
          </div>
          <div className="lg:col-span-10 space-y-3">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-on-background">
              Repair Before Replace
            </h3>
            <p className="font-sans text-sm sm:text-[15px] text-steel-light leading-relaxed max-w-3xl">
              Valve dan spare part yang secara teknis masih memungkinkan akan kami
              perbaiki terlebih dahulu. Hasil repair menargetkan pemulihan kualitas hingga{' '}
              <span className="text-on-background font-semibold">70–80% dari kondisi baru</span>{' '}
              dengan biaya yang jauh lebih rendah dibanding penggantian — sehingga anggaran
              maintenance Anda terpakai hanya untuk yang benar-benar diperlukan.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
