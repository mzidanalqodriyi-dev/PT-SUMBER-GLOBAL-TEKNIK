import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Cog, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../images';

interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  brand: string;
  serviceType: string;
  description: string;
  scope: string[];
}

const projects: ProjectItem[] = [
  {
    id: 'chonburi-thailand',
    title: 'Service High Pressure Compressor',
    location: 'Chonburi, Thailand',
    category: 'Proyek Internasional',
    image: IMAGES.proyekChonburi,
    brand: 'ABC Compressors',
    serviceType: 'Maintenance',
    description:
      'Pemeliharaan dan kalibrasi sistem compressor udara tekanan tinggi di fasilitas manufaktur Chonburi, Thailand. Pekerjaan diawali inspeksi menyeluruh sebelum menentukan komponen mana yang perlu ditangani.',
    scope: [
      'Inspeksi dan evaluasi kondisi aktual seluruh komponen utama',
      'Perawatan piston valve dan penyetelan presisi',
      'Pengujian beban penuh setelah pengerjaan',
      'Serah terima dengan dokumentasi hasil pekerjaan',
    ],
  },
  {
    id: 'suzhou-china',
    title: 'Overhaul High Pressure Compressor',
    location: 'Suzhou, China',
    category: 'Proyek Internasional',
    image: IMAGES.proyekSuzhou,
    brand: 'ABC Compressors',
    serviceType: 'Overhaul',
    description:
      'Overhaul menyeluruh compressor udara bertekanan tinggi di kawasan industri Suzhou, China. Setiap komponen dievaluasi kelayakannya — yang masih baik dipertahankan, yang aus diganti sesuai standar pabrikan.',
    scope: [
      'Pembongkaran, pembersihan, dan inspeksi komponen utama',
      'Penggantian kit seal dan komponen aus sesuai hasil evaluasi',
      'Perawatan sistem pendingin intercooler',
      'Uji beban penuh untuk memastikan kestabilan suplai udara',
    ],
  },
  {
    id: 'mandalay-myanmar',
    title: 'Instalasi & Commissioning Cooling Tower',
    location: 'Mandalay, Myanmar',
    category: 'Proyek Internasional',
    image: IMAGES.proyekMandalay,
    brand: 'Cooling System',
    serviceType: 'Installation & Commissioning',
    description:
      'Pemasangan dan integrasi cooling tower industri di Mandalay, Myanmar — mulai dari instalasi pemipaan hingga uji performa termal, untuk mendukung pendinginan lini produksi pabrik.',
    scope: [
      'Instalasi unit cooling tower sesuai gambar teknis',
      'Pemasangan pompa sirkulasi dan pemipaan presisi',
      'Kalibrasi sistem kontrol termal dan katup otomatis',
      'Uji performa pendinginan sebelum serah terima',
    ],
  },
  {
    id: 'jabodetabek-overhaul',
    title: 'Overhaul Rotary Screw Compressor',
    location: 'Kawasan Industri, Jabodetabek',
    category: 'Proyek Domestik',
    image: IMAGES.proyekJabodetabek,
    brand: 'Multi-brand',
    serviceType: 'Overhaul & Maintenance',
    description:
      'Pengerjaan overhaul dan perawatan berkala compressor rotary screw untuk berbagai klien manufaktur di kawasan industri Jabodetabek — mulai dari penggantian bearing airend hingga rekondisi valve.',
    scope: [
      'Overhaul airend dengan evaluasi kelayakan tiap komponen',
      'Rekondisi valve sebagai alternatif hemat dibanding penggantian',
      'Penyetelan clearance rotor sesuai standar presisi',
      'Uji performa dan serah terima terdokumentasi',
    ],
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-28 bg-background border-t border-line-soft relative overflow-hidden">
      <div className="absolute top-[25%] right-[-10%] w-[480px] h-[480px] glow-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-5">
            <span className="kicker block">Pengalaman Proyek</span>
            <h2 className="font-display text-3xl sm:text-4xl xl:text-[44px] font-extrabold text-on-background tracking-tight leading-tight">
              Dipercaya di dalam dan luar negeri.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-sans text-base text-steel leading-relaxed">
              Tim SGT telah menangani proyek compressor industri di Indonesia hingga
              mancanegara — Thailand, China, dan Myanmar.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {projects.map((project, idx) => (
            <motion.button
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              onClick={() => setSelectedProject(project)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-line-soft hover:border-electric-blue/40 transition-all duration-500 cursor-pointer bg-surface flex flex-col justify-end p-7 text-left"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-50 group-hover:opacity-60"
                style={{ backgroundImage: `url("${project.image}")` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

              <div className="absolute top-6 right-6 w-10 h-10 rounded-lg bg-background/80 backdrop-blur-md border border-line flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ArrowUpRight className="w-4.5 h-4.5 text-on-background" />
              </div>

              <div className="relative z-10 space-y-3">
                <span className="inline-block font-mono text-[10px] font-semibold text-electric-blue tracking-widest uppercase bg-navy/70 border border-line px-2.5 py-1 rounded-md">
                  {project.category}
                </span>
                <h3 className="font-display text-xl font-extrabold text-on-background leading-snug group-hover:text-electric-blue transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="flex items-center gap-1.5 text-[13px] text-steel font-sans">
                  <MapPin className="w-3.5 h-3.5 text-electric-blue shrink-0" />
                  {project.location}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal detail proyek */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative bg-surface border border-line w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              <div className="h-52 shrink-0 relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-background/70 backdrop-blur-md text-steel hover:text-on-background border border-line rounded-lg transition-colors cursor-pointer"
                  aria-label="Tutup"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8 overflow-y-auto space-y-6">
                <div className="space-y-2">
                  <span className="kicker block">{selectedProject.category}</span>
                  <h3 className="font-display text-2xl font-extrabold text-on-background tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-6 gap-y-1.5 pt-1 text-[13px] text-steel font-sans">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-electric-blue" />
                      {selectedProject.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Cog className="w-4 h-4 text-electric-blue" />
                      {selectedProject.brand} — {selectedProject.serviceType}
                    </span>
                  </div>
                </div>

                <p className="font-sans text-sm text-steel-light leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-3">
                  <h4 className="font-display text-sm font-bold text-on-background">
                    Lingkup Pekerjaan
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.scope.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4.5 h-4.5 text-electric-blue shrink-0 mt-0.5" />
                        <span className="font-sans text-sm text-steel-light leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-line-soft flex justify-end">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-6 py-3 bg-transparent hover:bg-on-background/5 border border-line text-steel hover:text-on-background font-display text-sm font-bold rounded-md transition-all cursor-pointer"
                  >
                    Tutup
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
