import React, { useState, useRef, useEffect } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { IMAGES } from '../images';

export default function BeforeAfter() {
  const [sliderRatio, setSliderRatio] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const percentage = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderRatio(percentage);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current && e.buttons !== 1) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    if (e.touches.length > 0) handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const stopDragging = () => {
      isDragging.current = false;
    };
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('touchend', stopDragging);
    return () => {
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchend', stopDragging);
    };
  }, []);

  const points = [
    {
      title: 'Pembersihan kerak dan karat',
      desc: 'Penumpukan oksidasi dihilangkan hingga permukaan logam kembali bersih, tanpa mengikis komponen presisi.',
    },
    {
      title: 'Penyetelan clearance rotor',
      desc: 'Jarak antar-rotor disetel ulang sesuai standar presisi untuk mencegah gesekan yang merusak.',
    },
    {
      title: 'Suhu dan getaran kembali normal',
      desc: 'Setelah overhaul, mesin diuji hingga suhu dan getaran berada dalam batas operasional yang aman.',
    },
  ];

  return (
    <section id="before-after" className="py-28 bg-background border-t border-line-soft relative overflow-hidden">
      <div className="absolute top-[20%] left-[-10%] w-[480px] h-[480px] glow-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Kolom teks */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <span className="kicker block">Hasil Overhaul</span>
              <h2 className="font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-on-background tracking-tight leading-tight">
                Dari kondisi kritis, kembali optimal.
              </h2>
              <p className="font-sans text-base text-steel leading-relaxed">
                Geser garis pada gambar untuk membandingkan kondisi komponen compressor
                sebelum dan sesudah proses overhaul oleh tim SGT.
              </p>
            </div>

            <ul className="space-y-5 border-y border-line-soft py-7">
              {points.map((point) => (
                <li key={point.title} className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                  <div>
                    <span className="font-display text-[15px] font-bold text-on-background block">
                      {point.title}
                    </span>
                    <p className="font-sans text-[13px] text-steel leading-relaxed mt-1">
                      {point.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 text-[13px] text-steel font-sans">
              <MoveHorizontal className="w-4.5 h-4.5 text-electric-blue shrink-0" />
              Geser tombol di tengah gambar untuk membandingkan.
            </div>
          </div>

          {/* Slider sebelum/sesudah */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onMouseMove={onMouseMove}
              onTouchMove={onTouchMove}
              onMouseDown={(e) => {
                e.preventDefault();
                isDragging.current = true;
                handleMove(e.clientX);
              }}
              onTouchStart={() => {
                isDragging.current = true;
              }}
              className="relative w-full h-[340px] sm:h-[440px] lg:h-[480px] overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-black/25 select-none cursor-ew-resize"
            >
              {/* Sebelum */}
              <div className="absolute inset-0">
                <img
                  src={IMAGES.sebelumOverhaul}
                  alt="Komponen compressor sebelum overhaul — berkarat dan kotor"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
                <span className="absolute top-5 left-5 z-20 px-3 py-1.5 bg-background/80 backdrop-blur-md border border-line font-mono text-[11px] font-semibold text-steel-light uppercase tracking-widest rounded-md">
                  Sebelum overhaul
                </span>
              </div>

              {/* Sesudah (terpotong sesuai slider) */}
              <div
                className="absolute inset-0 z-10 overflow-hidden"
                style={{ clipPath: `inset(0px 0px 0px ${sliderRatio}%)` }}
              >
                <img
                  src={IMAGES.sesudahOverhaul}
                  alt="Komponen compressor sesudah overhaul — bersih dan presisi"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
                <span className="absolute top-5 right-5 z-20 px-3 py-1.5 bg-electric-blue/90 backdrop-blur-md font-mono text-[11px] font-semibold text-white uppercase tracking-widest rounded-md">
                  Sesudah overhaul
                </span>
              </div>

              {/* Garis pembatas yang bisa digeser */}
              <div
                className="absolute top-0 bottom-0 z-30 w-[3px] bg-white/90 shadow-[0_0_20px_rgba(11,107,251,0.7)]"
                style={{ left: `${sliderRatio}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white text-slate-900 shadow-2xl flex items-center justify-center cursor-ew-resize hover:scale-110 active:scale-95 transition-transform duration-150">
                  <ChevronLeft className="w-4 h-4 -mr-0.5" />
                  <ChevronRight className="w-4 h-4 -ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
