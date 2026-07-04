import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Process from './components/Process';
import WhyChooseUs from './components/WhyChooseUs';
import Stats from './components/Stats';
import Services from './components/Services';
import Partners from './components/Partners';
import Projects from './components/Projects';
import WorkGallery from './components/WorkGallery';
import BeforeAfter from './components/BeforeAfter';
import Industries from './components/Industries';
import CtaSection from './components/CtaSection';
import MapFooter from './components/MapFooter';
import ConsultationModal from './components/ConsultationModal';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [activeSection, setActiveSection] = useState('beranda');

  const handleOpenConsultation = () => {
    setSelectedService('');
    setIsConsultationOpen(true);
  };

  const handleSelectServiceForConsultation = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setIsConsultationOpen(true);
  };

  // Scroll spy: menandai menu navbar sesuai section yang sedang terlihat
  useEffect(() => {
    const sectionIds = ['beranda', 'about', 'layanan', 'partners', 'projects', 'mapfooter'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      if (isAtBottom) {
        setActiveSection('mapfooter');
        return;
      }

      let currentActive = 'beranda';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && scrollPosition >= element.offsetTop) {
          currentActive = id;
        }
      }
      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-background text-on-background relative min-h-screen">
      <Navbar onOpenConsultation={handleOpenConsultation} activeSection={activeSection} />

      <main>
        <Hero onOpenConsultation={handleOpenConsultation} />
        <About />
        <Process />
        <WhyChooseUs />
        <Stats />
        <Services onSelectServiceForConsultation={handleSelectServiceForConsultation} />
        <Partners />
        <Projects />
        <WorkGallery />
        <BeforeAfter />
        <Industries />
        <CtaSection onOpenConsultation={handleOpenConsultation} />
      </main>

      <MapFooter />

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        preselectedService={selectedService}
      />
    </div>
  );
}
