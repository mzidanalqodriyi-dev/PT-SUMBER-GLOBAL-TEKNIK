import { MapPin, Phone, Mail, MessageCircle, Linkedin, Globe, ExternalLink } from 'lucide-react';
import { COMPANY, whatsappLink } from '../config';

export default function MapFooter() {
  const quickLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Merek yang Ditangani', href: '#partners' },
    { name: 'Pengalaman Proyek', href: '#projects' },
  ];

  const serviceAreas = [
    {
      area: 'Jabodetabek',
      note: 'Survey & konsultasi gratis sesuai kebijakan perusahaan',
    },
    {
      area: 'Seluruh Indonesia',
      note: 'Biaya transportasi menyesuaikan lokasi',
    },
    {
      area: 'Asia',
      note: 'Berpengalaman menangani proyek di Thailand, China, dan Myanmar',
    },
  ];

  return (
    <footer id="mapfooter" className="bg-background border-t border-line-soft text-steel relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Kolom 1: Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg border border-electric-blue/40 bg-navy/60 flex items-center justify-center text-electric-blue font-display font-extrabold text-sm">
              SGT
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base font-extrabold tracking-tight text-on-background leading-tight">
                {COMPANY.name}
              </span>
              <span className="font-mono text-[9px] text-steel tracking-[0.2em] uppercase mt-0.5">
                {COMPANY.tagline}
              </span>
            </div>
          </div>
          <p className="text-sm font-sans leading-relaxed">
            Mitra engineering compressor industri sejak {COMPANY.founded}, didukung
            engineer yang berpengalaman di bidangnya sejak {COMPANY.engineerSince}.
            Rekomendasi kami selalu berdasarkan kondisi aktual mesin Anda.
          </p>
          <div className="flex gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn SGT"
              className="p-2.5 bg-surface hover:bg-surface-raised text-steel hover:text-on-background rounded-lg transition-all border border-line-soft"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kanal video SGT"
              className="p-2.5 bg-surface hover:bg-surface-raised text-steel hover:text-on-background rounded-lg transition-all border border-line-soft"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Kolom 2: Navigasi */}
        <div>
          <h4 className="font-display text-sm font-bold text-on-background mb-6">Navigasi</h4>
          <ul className="space-y-3.5 text-sm font-sans">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-steel hover:text-electric-blue transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3: Kontak */}
        <div className="space-y-6">
          <h4 className="font-display text-sm font-bold text-on-background">Hubungi Kami</h4>
          <ul className="space-y-4 text-sm font-sans">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
              <span className="leading-relaxed">{COMPANY.address}</span>
            </li>
            {COMPANY.contacts.map((contact) => (
              <li key={contact.name} className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                <span>
                  <span className="block text-xs text-steel/80">{contact.name}</span>
                  <a href={contact.phoneHref} className="hover:text-on-background transition-colors">
                    {contact.phoneDisplay}
                  </a>
                </span>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-electric-blue shrink-0" />
              <a
                href={`mailto:${COMPANY.email}`}
                className="hover:text-on-background transition-colors"
              >
                {COMPANY.email}
              </a>
            </li>
          </ul>

          <div className="flex flex-col gap-3">
            <a
              href={whatsappLink('Halo tim SGT, saya ingin bertanya mengenai layanan compressor.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-display text-[13px] font-bold rounded-lg transition-colors w-fit"
            >
              <MessageCircle className="w-4 h-4" />
              Chat WhatsApp
            </a>
            <a
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[13px] text-steel hover:text-electric-blue transition-colors w-fit"
            >
              <ExternalLink className="w-4 h-4" />
              Buka lokasi di Google Maps
            </a>
          </div>
        </div>

        {/* Kolom 4: Area layanan */}
        <div className="space-y-6">
          <h4 className="font-display text-sm font-bold text-on-background">Area Layanan</h4>
          <ul className="space-y-4">
            {serviceAreas.map((item) => (
              <li
                key={item.area}
                className="bg-surface border border-line-soft rounded-xl p-4 space-y-1"
              >
                <span className="font-display text-sm font-bold text-on-background block">
                  {item.area}
                </span>
                <span className="font-sans text-xs text-steel leading-relaxed block">
                  {item.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-7 border-t border-line-soft flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
        <p className="font-sans text-xs text-steel">
          © {new Date().getFullYear()} {COMPANY.name}. Seluruh hak cipta dilindungi.
        </p>
        <p className="font-mono text-[10px] text-steel/60 tracking-widest uppercase">
          Engineering · Integrity · Efficiency · Reliability · Partnership
        </p>
      </div>
    </footer>
  );
}
