import { Calendar, MessageCircle, ClipboardCheck, Clock } from 'lucide-react';
import { whatsappLink } from '../config';

interface CtaSectionProps {
  onOpenConsultation: () => void;
}

export default function CtaSection({ onOpenConsultation }: CtaSectionProps) {
  return (
    <section id="consultation" className="py-24 bg-background border-t border-line-soft relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] glow-blue pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="bg-navy/40 border border-electric-blue/25 rounded-3xl p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Info */}
          <div className="lg:col-span-7 space-y-6">
            <span className="kicker block">Konsultasi & Survey Gratis</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-on-background tracking-tight leading-tight">
              Konsultasikan kondisi compressor Anda — tanpa biaya, tanpa kewajiban.
            </h2>
            <p className="font-sans text-base text-steel-light leading-relaxed max-w-xl">
              Ceritakan masalah atau kebutuhan compressor Anda. Engineer kami akan
              membantu menganalisis kondisinya dan memberikan rekomendasi yang jujur —
              termasuk bila ternyata mesin Anda tidak memerlukan penggantian apa pun.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-line-soft">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-background/60 border border-line rounded-lg text-electric-blue shrink-0">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-on-background">
                    Survey Gratis Jabodetabek
                  </h4>
                  <p className="font-sans text-[13px] text-steel leading-snug mt-1">
                    Engineer datang langsung memeriksa mesin Anda.*
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-background/60 border border-line rounded-lg text-electric-blue shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-on-background">
                    Respon Cepat
                  </h4>
                  <p className="font-sans text-[13px] text-steel leading-snug mt-1">
                    Emergency service untuk kondisi breakdown.
                  </p>
                </div>
              </div>
            </div>

            <p className="font-sans text-xs text-steel/70">
              *Sesuai kebijakan perusahaan. Area di luar Jabodetabek: biaya transportasi
              menyesuaikan lokasi.
            </p>
          </div>

          {/* Tombol aksi */}
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={onOpenConsultation}
              className="w-full py-4.5 bg-electric-blue hover:bg-electric-dim text-white font-display text-sm font-bold rounded-xl transition-all duration-300 shadow-lg shadow-electric-blue/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2.5"
            >
              <Calendar className="w-5 h-5" />
              Jadwalkan Survey Gratis
            </button>
            <a
              href={whatsappLink(
                'Halo tim SGT, saya ingin berkonsultasi mengenai compressor di perusahaan kami.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4.5 bg-background/60 hover:bg-background border border-line hover:border-steel text-steel-light hover:text-on-background font-display text-sm font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2.5"
            >
              <MessageCircle className="w-5 h-5 text-emerald-400" />
              Chat via WhatsApp
            </a>
            <p className="text-center font-sans text-xs text-steel">
              Rata-rata kami merespons dalam hitungan jam pada hari kerja.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
