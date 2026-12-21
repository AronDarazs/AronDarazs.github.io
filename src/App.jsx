import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { IntegralBasics } from './components/sections/IntegralBasics';
import { Journey } from './components/sections/Journey';
import { Pillars } from './components/sections/Pillars';
import { Quadrants } from './components/sections/Quadrants';
import { TechDashboard } from './components/sections/TechDashboard';
import { Compass } from './components/sections/Compass';
import { Services } from './components/sections/Services';
import { Contact } from './components/sections/Contact';
import { GalleryPage } from './components/pages/GalleryPage';
import { KnowledgePage } from './components/pages/KnowledgePage';

export function App() {
  const [currentView, setCurrentView] = useState(() => {
    const hash = window.location.hash;
    if (hash === '#/galeria' || hash === '#galeria') return 'galeria';
    if (hash === '#/tudastar' || hash === '#tudastar') return 'tudastar';
    return 'home';
  });

  const [selectedService, setSelectedService] = useState('Integrál Tanácsadás és Önismeret');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/galeria' || hash === '#galeria') {
        setCurrentView('galeria');
        window.scrollTo(0, 0);
      } else if (hash === '#/tudastar' || hash === '#tudastar') {
        setCurrentView('tudastar');
        window.scrollTo(0, 0);
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view, targetHash) => {
    setCurrentView(view);
    if (view === 'galeria') {
      window.location.hash = '#/galeria';
      window.scrollTo(0, 0);
    } else if (view === 'tudastar') {
      window.location.hash = '#/tudastar';
      window.scrollTo(0, 0);
    } else {
      window.location.hash = targetHash || '';
      if (targetHash) {
        setTimeout(() => {
          const el = document.querySelector(targetHash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo(0, 0);
      }
    }
  };

  const handleSelectService = (serviceName) => {
    setSelectedService(serviceName);
    navigateTo('home', '#kapcsolat');
  };

  return (
    <div className="app-root">
      <div className="ambient-glow" aria-hidden="true" />
      <Navbar currentView={currentView} onNavigate={navigateTo} />
      <main>
        {currentView === 'home' && (
          <>
            <Hero />
            <IntegralBasics onNavigate={navigateTo} />
            <Journey />
            <Quadrants />
            <TechDashboard />
            <Pillars />
            <Compass onSelectService={handleSelectService} />
            <Services
              selectedService={selectedService}
              onSelectService={handleSelectService}
            />
            <Contact
              selectedService={selectedService}
              onServiceChange={setSelectedService}
            />
          </>
        )}

        {currentView === 'galeria' && (
          <GalleryPage onNavigateHome={() => navigateTo('home')} />
        )}

        {currentView === 'tudastar' && (
          <KnowledgePage onNavigateHome={() => navigateTo('home')} />
        )}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default App;
