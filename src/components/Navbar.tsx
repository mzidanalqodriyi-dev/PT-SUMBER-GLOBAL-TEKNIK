import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPANY } from '../config';

interface NavbarProps {
  onOpenConsultation: () => void;
  activeSection: string;
}

type Theme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'sgt-theme';

/* Logo mark: huruf G minimalis terinspirasi rotor compressor */
function LogoMark() {
  return (
    <svg viewBox="0 0 40 40" className="w-10 h-10" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" className="text-line" strokeWidth="1.5" />
      <path
        d="M27.5 12.5 A11 11 0 1 0 31 20 L22 20"
        fill="none"
        stroke="#0b6bfb"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* Tombol pengalih tema terang/gelap */
function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const isDark = theme === 'dark';
  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      title={isDark ? 'Mode terang' : 'Mode gelap'}
      className="p-2.5 rounded-md border border-line bg-surface/60 text-steel hover:text-electric-blue hover:border-electric-blue/40 transition-colors duration-300 cursor-pointer"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="block"
      >
        {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
      </motion.span>
    </button>
  );
}

export default function Navbar({ onOpenConsultation, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light')
      ? 'light'
      : 'dark'
  );

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('light', next === 'light');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // penyimpanan tidak tersedia — abaikan, tema tetap berubah untuk sesi ini
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Merek', href: '#partners' },
    { name: 'Proyek', href: '#projects' },
    { name: 'Kontak', href: '#mapfooter' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-background/90 backdrop-blur-xl py-3 border-line-soft shadow-lg shadow-black/20'
          : 'bg-transparent py-5 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand */}
        <a href="#beranda" onClick={(e) => handleLinkClick(e, '#beranda')} className="flex items-center gap-3 group">
          <LogoMark />
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-tight text-on-background leading-none">
              {COMPANY.shortName}
              <span className="text-electric-blue">.</span>
            </span>
            <span className="font-mono text-[9px] text-steel tracking-[0.22em] uppercase mt-1">
              Sumber Global Teknik
            </span>
          </div>
        </a>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`font-sans text-[13.5px] font-semibold transition-colors duration-300 ${
                      isActive ? 'text-electric-blue' : 'text-steel-light hover:text-on-background'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 bg-electric-blue hover:bg-electric-dim text-white font-display text-[13px] font-bold rounded-md transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-lg shadow-electric-blue/20"
            >
              Konsultasi Gratis
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            onClick={onOpenConsultation}
            className="px-3.5 py-2 bg-electric-blue/10 hover:bg-electric-blue/20 text-electric-blue font-display text-xs font-bold rounded-md transition-all border border-electric-blue/25 cursor-pointer"
          >
            Konsultasi
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-steel-light hover:text-on-background cursor-pointer"
            aria-label="Buka menu navigasi"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Drawer mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background border-b border-line-soft w-full overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="block font-sans text-[15px] font-semibold text-steel-light hover:text-electric-blue py-1 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <hr className="border-line-soft" />
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3.5 bg-electric-blue text-white font-display text-sm font-bold rounded-md flex items-center justify-center gap-2"
              >
                Jadwalkan Konsultasi Gratis
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
