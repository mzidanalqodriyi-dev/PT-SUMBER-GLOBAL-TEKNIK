import { motion } from 'motion/react';
import { ClipboardCheck, Wrench, Globe2, Clock, Calendar, ArrowRight } from 'lucide-react';
import { IMAGES } from '../images';

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const highlights = [
    {
      title: 'Survey & Konsultasi Gratis',
      desc: 'Untuk area Jabodetabek*',
      icon: ClipboardCheck,
    },
    {
      title: 'Engineer Sejak 2007',
      desc: 'Berpengalaman di merek compressor kelas dunia',
      icon: Wrench,
    },
    {
      title: 'Jangkauan Luas',
      desc: 'Seluruh Indonesia hingga Asia',
      icon: Globe2,
    },
    {
      title: 'Emergency Service',
      desc: 'Respon cepat saat mesin Anda berhenti',
      icon: Clock,
    },
  ];

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex flex-col justify-between pt-36 pb-0 overflow-hidden bg-background"
    >
      {/* Latar: kisi teknis halus + cahaya ambien navy */}
      <div className="absolute inset-0 tech-grid pointer-events-none" />
      <div className="absolute top-[15%] left-[5%] w-[560px] h-[560px] glow-blue pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[420px] h-[420px] glow-navy pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 flex-grow flex items-center pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Kolom teks */}
          <div className="lg:col-span-6 space-y-8">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="kicker inline-block"
            >
              Industrial Compressor Engineering Partner
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight leading-[1.08] text-on-background"
            >
              Keputusan engineering berdasarkan kondisi mesin,{' '}
              <span className="text-electric-blue">bukan penjualan spare part.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-steel leading-relaxed max-w-xl"
            >
              PT Sumber Global Teknik membantu industri merawat, memperbaiki, dan
              mengoptimalkan compressor melalui inspeksi dan analisis teknis yang jujur.
              Komponen yang masih layak kami pertahankan, yang masih bisa diperbaiki kami
              perbaiki — penggantian hanya kami rekomendasikan bila benar-benar diperlukan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={onOpenConsultation}
                className="px-7 py-4 bg-electric-blue hover:bg-electric-dim text-white font-display text-sm font-bold rounded-md transition-all duration-300 shadow-lg shadow-electric-blue/25 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Calendar className="w-4.5 h-4.5" />
                Jadwalkan Survey Gratis
              </button>

              <button
                onClick={() => scrollTo('layanan')}
                className="px-7 py-4 bg-transparent hover:bg-on-background/5 border border-line hover:border-steel text-steel-light hover:text-on-background font-display text-sm font-bold rounded-md transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                Lihat Layanan Kami
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xs font-sans text-steel/70"
            >
              *Survey dan konsultasi awal gratis untuk area Jabodetabek sesuai kebijakan
              perusahaan. Area lain: biaya transportasi menyesuaikan lokasi.
            </motion.p>
          </div>

          {/* Kolom gambar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden border border-line shadow-xl shadow-black/25">
              <img
                src={IMAGES.hero}
                alt="Engineer SGT sedang menangani compressor industri"
                className="w-full h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />

              {/* Kartu filosofi di atas gambar */}
              <div className="absolute bottom-6 left-6 right-6 bg-background/85 backdrop-blur-md border border-line rounded-xl p-5">
                <p className="font-display text-sm font-bold text-on-background leading-snug">
                  &ldquo;Jika masih bisa direpair, kami repair. Jika memang harus diganti,
                  baru kami ganti.&rdquo;
                </p>
                <p className="font-mono text-[10px] text-steel mt-2 uppercase tracking-widest">
                  Filosofi kerja SGT
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bilah keunggulan */}
      <div className="w-full border-t border-line-soft bg-surface/60 backdrop-blur-md relative z-10 py-7">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.08 }}
                  className="flex items-start gap-3.5"
                >
                  <div className="p-2.5 bg-navy/60 border border-line rounded-lg text-electric-blue shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-[13px] font-bold text-on-background leading-tight">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs text-steel leading-snug mt-1">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
