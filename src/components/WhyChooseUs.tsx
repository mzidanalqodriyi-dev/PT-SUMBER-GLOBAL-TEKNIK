import { motion } from 'motion/react';
import { Puzzle, RefreshCw, PiggyBank, ClipboardCheck, SlidersHorizontal, Zap } from 'lucide-react';

export default function WhyChooseUs() {
  const advantages = [
    {
      title: 'Smart Maintenance',
      desc: 'Kami tidak mengganti seluruh spare part — hanya komponen yang memang diperlukan berdasarkan hasil inspeksi.',
      icon: Puzzle,
    },
    {
      title: 'Repair Before Replace',
      desc: 'Valve dan komponen yang secara teknis masih layak akan direpair terlebih dahulu, dengan biaya jauh lebih rendah dari penggantian baru.',
      icon: RefreshCw,
    },
    {
      title: 'Efisiensi Biaya',
      desc: 'Pendekatan kami terbukti menekan biaya maintenance tanpa mengorbankan keandalan mesin dan keselamatan operasional.',
      icon: PiggyBank,
    },
    {
      title: 'Keputusan Berbasis Inspeksi',
      desc: 'Semua rekomendasi lahir dari inspeksi dan analisis kondisi aktual — bukan dari target penjualan spare part.',
      icon: ClipboardCheck,
    },
    {
      title: 'Fleksibel',
      desc: 'Harga, garansi, dan pendekatan kerja dapat disesuaikan dengan kebutuhan serta kondisi operasional pabrik Anda.',
      icon: SlidersHorizontal,
    },
    {
      title: 'Respon Cepat',
      desc: 'Emergency service dan on-site inspection siap membantu ketika compressor Anda bermasalah — kapan pun dibutuhkan.',
      icon: Zap,
    },
  ];

  return (
    <section id="keunggulan" className="py-28 bg-background relative overflow-hidden border-t border-line-soft">
      <div className="absolute bottom-[10%] left-[-8%] w-[450px] h-[450px] glow-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className="kicker block">Mengapa SGT</span>
            <h2 className="font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-on-background tracking-tight leading-tight">
              Solusi terbaik bukan yang paling mahal — melainkan yang paling tepat.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-base text-steel leading-relaxed">
              Kami menolak praktik &ldquo;bongkar-ganti semua&rdquo; tanpa diagnosis.
              Inilah yang membedakan SGT dari penyedia jasa compressor pada umumnya.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="bg-surface border border-line-soft hover:border-electric-blue/40 rounded-xl p-8 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-navy/60 border border-line flex items-center justify-center text-electric-blue mb-6 group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="font-display text-lg font-bold text-on-background mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-steel leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
