import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ALL_SECTION_LINKS, type SectionId } from './data/portfolioData';
import { resolveActiveSection } from './utils/portfolio';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const updateActiveOnScroll = () => {
      const offsets = ALL_SECTION_LINKS.map((item) => {
        const element = document.getElementById(item.id);
        return {
          id: item.id,
          top: element ? element.offsetTop : 0,
        };
      });
      setActiveSection(resolveActiveSection(window.scrollY, offsets));
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveOnScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main id="main-content">
        <HeroSection onNavigate={setActiveSection} />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer onNavigate={setActiveSection} />
    </div>
  );
}
