import { motion } from 'motion/react';
import { COMPANY } from '../config';

export default function Stats() {
  const experienceYears = new Date().getFullYear() - COMPANY.engineerSince;

  const stats = [
    {
      value: `${experienceYears}+`,
      label: 'Tahun Pengalaman Engineer',
      sub: 'Menekuni compressor industri sejak 2007',
    },
    {
      value: '6+',
      label: 'Merek Compressor Ditangani',
      sub: 'Atlas Copco, Kaeser, BOGE, SIAD, ABC, Ingersoll Rand',
    },
    {
      value: '4',
      label: 'Negara Pengalaman Proyek',
      sub: 'Indonesia, Thailand, China, dan Myanmar',
    },
    {
      value: '24/7',
      label: 'Emergency Service',
      sub: 'Respon cepat saat mesin Anda berhenti',
    },
  ];

  return (
    <section className="py-20 bg-surface/40 border-t border-line-soft relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-background border border-line-soft rounded-xl p-8 space-y-3"
            >
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-electric-blue tracking-tight">
                {stat.value}
              </p>
              <p className="font-display text-[15px] font-bold text-on-background leading-snug">
                {stat.label}
              </p>
              <p className="font-sans text-[13px] text-steel leading-relaxed">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
