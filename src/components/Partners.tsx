import { motion } from 'motion/react';
import { Gauge, Wind, Cog, Factory } from 'lucide-react';

export default function Partners() {
  const brands = [
    { name: 'ABC Compressors', origin: 'Spanyol' },
    { name: 'Atlas Copco', origin: 'Swedia' },
    { name: 'Kaeser', origin: 'Jerman' },
    { name: 'CompAir / Comair', origin: 'Inggris' },
    { name: 'Chicago Pneumatic', origin: 'Amerika Serikat' },
    { name: 'LG Compressor', origin: 'Korea Selatan' },
    { name: 'BOGE', origin: 'Jerman' },
    { name: 'Sullair', origin: 'Amerika Serikat' },
    { name: 'Hitachi', origin: 'Jepang' },
    { name: 'Kobelco', origin: 'Jepang' },
    { name: 'SIAD', origin: 'Italia' },
    { name: 'Ingersoll Rand', origin: 'Amerika Serikat' },
  ];

  const compressorTypes = [
    { name: 'High Pressure Compressor', icon: Gauge },
    { name: 'Low Pressure Compressor', icon: Wind },
    { name: 'Rotary Screw Compressor', icon: Cog },
    { name: 'Industrial Compressor', icon: Factory },
  ];

  return (
    <section id="partners" className="py-28 bg-surface/40 border-t border-line-soft relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-5">
          <span className="kicker block">Merek yang Kami Tangani</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-on-background tracking-tight leading-tight">
            Berpengalaman lintas merek compressor kelas dunia.
          </h2>
          <p className="font-sans text-base text-steel leading-relaxed">
            Engineer kami menangani perawatan, perbaikan, dan overhaul untuk berbagai
            merek compressor industri — dengan spare part original maupun aftermarket
            berkualitas tinggi.
          </p>
        </div>

        {/* Grid merek */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-background border border-line-soft hover:border-electric-blue/40 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2 min-h-[110px] transition-colors duration-300"
            >
              <span className="font-display text-[15px] font-extrabold text-on-background leading-tight">
                {brand.name}
              </span>
              <span className="font-sans text-xs text-steel">{brand.origin}</span>
            </motion.div>
          ))}
        </div>

        <p className="text-center font-sans text-sm text-steel">
          …dan berbagai merek compressor industri lainnya.
        </p>

        {/* Jenis compressor */}
        <div className="border-t border-line-soft pt-12 space-y-8">
          <h3 className="font-display text-xl font-bold text-on-background text-center">
            Jenis Compressor yang Kami Tangani
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {compressorTypes.map((type, i) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 bg-background border border-line-soft rounded-xl px-5 py-4"
                >
                  <div className="w-9 h-9 rounded-lg bg-navy/60 border border-line flex items-center justify-center text-electric-blue shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="font-sans text-[13px] font-semibold text-steel-light leading-snug">
                    {type.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
