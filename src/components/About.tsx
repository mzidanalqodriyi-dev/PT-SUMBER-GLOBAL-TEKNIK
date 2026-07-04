import { motion } from 'motion/react';
import { Cog, ShieldCheck, TrendingDown, Activity, Handshake } from 'lucide-react';

export default function About() {
  const dnaPillars = [
    {
      title: 'Engineering',
      desc: 'Setiap keputusan didasarkan pada analisis teknis, bukan asumsi.',
      icon: Cog,
    },
    {
      title: 'Integrity',
      desc: 'Rekomendasi diberikan jujur sesuai kondisi aktual mesin.',
      icon: ShieldCheck,
    },
    {
      title: 'Efficiency',
      desc: 'Biaya maintenance dioptimalkan tanpa mengorbankan kualitas.',
      icon: TrendingDown,
    },
    {
      title: 'Reliability',
      desc: 'Compressor dan proses produksi Anda tetap berjalan.',
      icon: Activity,
    },
    {
      title: 'Partnership',
      desc: 'Kami hadir sebagai mitra engineering jangka panjang.',
      icon: Handshake,
    },
  ];

  return (
    <section id="about" className="py-28 bg-background relative overflow-hidden border-t border-line-soft">
      <div className="absolute top-[20%] right-[-10%] w-[480px] h-[480px] glow-navy pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-20">
        {/* Cerita perusahaan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="kicker block">Tentang Kami</span>
            <h2 className="font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-on-background tracking-tight leading-tight">
              Berawal dari lapangan, dibangun di atas integritas.
            </h2>
            <div className="w-14 h-[3px] bg-electric-blue rounded-full" />
          </div>

          <div className="lg:col-span-7 space-y-6 font-sans text-steel leading-relaxed text-[15px] sm:text-base">
            <p>
              PT Sumber Global Teknik (SGT) didirikan pada tahun 2018 oleh dua engineer
              berpengalaman, <span className="text-on-background font-semibold">M. Didin Badarrudin</span> dan{' '}
              <span className="text-on-background font-semibold">Andri Irwansyah</span>, yang telah menekuni dunia
              compressor industri sejak 2007 di perusahaan-perusahaan besar seperti Atlas
              Copco, BOGE Compressor, dan ABC Compressors.
            </p>
            <p>
              Selama bertahun-tahun bekerja di lapangan, keduanya melihat pola yang sama
              berulang: setiap kali overhaul, customer hampir selalu disarankan mengganti
              seluruh spare part — padahal tidak semua komponen rusak. Akibatnya, biaya
              maintenance membengkak jauh melebihi kebutuhan sebenarnya.
            </p>
            <p>
              SGT lahir untuk mengubah praktik itu, dengan satu filosofi sederhana:{' '}
              <span className="text-on-background font-semibold">
                engineering harus berdasarkan kondisi mesin, bukan berdasarkan banyaknya
                spare part yang dijual.
              </span>{' '}
              Dengan inspeksi yang benar dan analisis kondisi aktual, biaya maintenance
              dapat ditekan jauh lebih rendah tanpa mengorbankan keandalan.
            </p>
          </div>
        </div>

        {/* Lima pilar DNA perusahaan */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-line-soft pb-6">
            <h3 className="font-display text-2xl font-bold text-on-background tracking-tight">
              Lima Pilar Kerja Kami
            </h3>
            <p className="font-sans text-sm text-steel max-w-md">
              Nilai yang dipegang setiap engineer SGT dalam menangani compressor Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {dnaPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="bg-surface border border-line-soft hover:border-electric-blue/40 rounded-xl p-6 transition-colors duration-300 group"
                >
                  <div className="w-11 h-11 rounded-lg bg-navy/60 border border-line flex items-center justify-center text-electric-blue mb-5 group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-base font-bold text-on-background mb-2">
                    {pillar.title}
                  </h4>
                  <p className="font-sans text-[13px] text-steel leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Visi */}
        <div className="bg-surface border border-line-soft rounded-2xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 glow-blue pointer-events-none" />
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="kicker block">Visi Kami</span>
            <p className="font-display text-xl sm:text-2xl font-semibold text-steel-light leading-relaxed">
              Menjadi perusahaan engineering compressor industri terpercaya di Indonesia
              dan Asia — dikenal karena{' '}
              <span className="text-on-background">integritas</span>,{' '}
              <span className="text-on-background">kompetensi teknis</span>, dan{' '}
              <span className="text-on-background">solusi maintenance yang efisien</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
