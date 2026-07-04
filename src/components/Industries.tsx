import { motion } from 'motion/react';
import {
  Zap,
  Flame,
  Mountain,
  Factory,
  UtensilsCrossed,
  FlaskConical,
  Trees,
  Anvil,
} from 'lucide-react';

export default function Industries() {
  const industries = [
    { name: 'Pembangkit Listrik', icon: Zap },
    { name: 'Oil & Gas', icon: Flame },
    { name: 'Pertambangan', icon: Mountain },
    { name: 'Manufaktur', icon: Factory },
    { name: 'Food & Beverage', icon: UtensilsCrossed },
    { name: 'Kimia', icon: FlaskConical },
    { name: 'Kelapa Sawit', icon: Trees },
    { name: 'Baja', icon: Anvil },
  ];

  return (
    <section id="industri" className="py-28 bg-surface/40 border-t border-line-soft relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <span className="kicker block">Industri yang Kami Layani</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-on-background tracking-tight leading-tight">
            Compressor adalah jantung produksi — di industri mana pun.
          </h2>
          <p className="font-sans text-base text-steel leading-relaxed">
            SGT melayani kebutuhan engineering compressor untuk berbagai sektor industri,
            dari pabrik manufaktur hingga fasilitas energi.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-background border border-line-soft hover:border-electric-blue/40 rounded-xl p-6 flex items-center gap-4 transition-colors duration-300 group"
              >
                <div className="w-11 h-11 rounded-lg bg-navy/60 border border-line flex items-center justify-center text-electric-blue shrink-0 group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-display text-[15px] font-bold text-on-background leading-snug">
                  {industry.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center font-sans text-sm text-steel max-w-2xl mx-auto">
          Kami terbiasa bekerja sama dengan engineering manager, maintenance manager,
          plant manager, hingga tim procurement — menyesuaikan proses kerja dengan
          standar masing-masing perusahaan.
        </p>
      </div>
    </section>
  );
}
