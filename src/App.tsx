import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectLightbox } from './components/ProjectLightbox';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { PORTFOLIO_PROJECTS } from './data/studioData';
import type { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactTrigger, setContactTrigger] = useState<
    { key: number; label?: string } | undefined
  >(undefined);

  const handleContactAction = (reference?: string) => {
    setContactTrigger({ key: Date.now(), label: reference });
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-primary-text">
      <Navbar onContactClick={handleContactAction} />

      <main className="flex-1">
        <HeroSection
          onContactClick={handleContactAction}
          onInspectProject={(project) => setSelectedProject(project)}
        />

        <PortfolioSection
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <AboutSection onContactClick={handleContactAction} />

        <ContactSection contactTrigger={contactTrigger} />
      </main>

      <Footer />

      <FloatingWhatsAppButton
        onClick={() => handleContactAction()}
      />

      <ProjectLightbox
        project={selectedProject}
        projects={PORTFOLIO_PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        onRequestContact={(projectTitle) =>
          handleContactAction(`Projeto ${projectTitle}`)
        }
      />
    </div>
  );
}
