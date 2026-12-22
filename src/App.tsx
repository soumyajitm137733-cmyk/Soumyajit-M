import { useRef, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutBand } from './components/AboutBand';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { SERVICES, type ProjectItem } from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0F1E2E]">
      <Header onRequestQuote={() => scrollToContact()} />

      <main className="flex-1">
        <Hero onRequestQuote={() => scrollToContact()} />
        <AboutBand />
        <ServicesSection onSelectService={(service) => scrollToContact(service)} />
        <ProjectsSection onOpenProject={(project) => setActiveProject(project)} />
        <ProcessSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={(projectType) => scrollToContact(projectType)}
      />
    </div>
  );
}
