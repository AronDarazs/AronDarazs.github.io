import React, { useState, useEffect, useCallback } from 'react';
import { brandConfig } from './config/brand';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/pages/HomePage';
import { IndividualPage } from './components/pages/IndividualPage';
import { ProgramsPage } from './components/pages/ProgramsPage';
import { UtonOtthonPage } from './components/pages/UtonOtthonPage';
import { HatarhidPage } from './components/pages/HatarhidPage';
import { PodcastPage } from './components/pages/PodcastPage';
import { AboutPage } from './components/pages/AboutPage';
import { ApproachPage } from './components/pages/ApproachPage';
import { KnowledgePage } from './components/pages/KnowledgePage';
import { DigitalLabPage } from './components/pages/DigitalLabPage';
import { EthicsPage } from './components/pages/EthicsPage';
import { ContactPage } from './components/pages/ContactPage';

const validRoutes = new Set([
  'home',
  'egyeni-utitars',
  'programok',
  'uton-otthon',
  'hatarhid',
  'podcast',
  'rolam',
  'szemlelet',
  'tudastar',
  'digitalis-muhely',
  'etika',
  'kapcsolat'
]);

const routeTitles = {
  home: `${brandConfig.name} – ${brandConfig.subtitle}`,
  'egyeni-utitars': `Egyéni útitárs – ${brandConfig.name}`,
  programok: `Programok – ${brandConfig.name}`,
  'uton-otthon': `Úton–otthon – ${brandConfig.name}`,
  hatarhid: `Határhíd – ${brandConfig.name}`,
  podcast: `${brandConfig.podcastWorkingTitle} (Podcast) – ${brandConfig.name}`,
  rolam: `Rólam – ${brandConfig.founderName} | ${brandConfig.name}`,
  szemlelet: `Szemlélet és AQAL – ${brandConfig.name}`,
  tudastar: `Tudástár – ${brandConfig.name}`,
  'digitalis-muhely': `Digitális műhely – ${brandConfig.name}`,
  etika: `Etika, keretek és adatvédelem – ${brandConfig.name}`,
  kapcsolat: `Kapcsolat – ${brandConfig.name}`
};

function parseHashRoute(hashString) {
  const raw = (hashString || '').replace(/^#/, '');
  if (!raw || raw === '/' || raw === 'hero' || raw === 'kezdo') {
    return { route: 'home', params: {} };
  }

  // Legacy anchors compatibility
  if (raw === 'kapcsolat') return { route: 'kapcsolat', params: {} };
  if (raw === 'galeria' || raw === '/galeria') return { route: 'programok', params: { tipus: 'mind' } };
  if (raw === 'szolgaltatasok') return { route: 'programok', params: { tipus: 'mind' } };
  if (raw === 'integral-alapok' || raw === 'kvadransok' || raw === 'utkereso') {
    return { route: 'szemlelet', params: {} };
  }

  const normalized = raw.startsWith('/') ? raw.slice(1) : raw;
  const [pathPart, queryPart] = normalized.split('?');
  const cleanRoute = pathPart.replace(/\/+$/, '') || 'home';
  const params = {};
  if (queryPart) {
    const sp = new URLSearchParams(queryPart);
    sp.forEach((v, k) => {
      params[k] = v;
    });
  }

  return {
    route: validRoutes.has(cleanRoute) ? cleanRoute : 'home',
    params
  };
}

function buildHash(route, params) {
  if (route === 'home') return '#/';
  const qs = params && Object.keys(params).length > 0
    ? `?${new URLSearchParams(params).toString()}`
    : '';
  return `#/${route}${qs}`;
}

export function App() {
  const [locationState, setLocationState] = useState(() =>
    parseHashRoute(window.location.hash)
  );
  const [selectedTopic, setSelectedTopic] = useState('Egyéni útitárs');

  const { route: currentRoute, params } = locationState;

  useEffect(() => {
    const onHashChange = () => {
      setLocationState(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = routeTitles[currentRoute] || routeTitles.home;
  }, [currentRoute]);

  const navigate = useCallback((route, nextParams = {}) => {
    const targetRoute = validRoutes.has(route) ? route : 'home';
    const nextHash = buildHash(targetRoute, nextParams);
    setLocationState({ route: targetRoute, params: nextParams });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTopic = useCallback((topic) => {
    if (topic) setSelectedTopic(topic);
    navigate('kapcsolat');
  }, [navigate]);

  return (
    <div className="app-root">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main id="main-content" tabIndex={-1}>
        {currentRoute === 'home' && (
          <HomePage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'egyeni-utitars' && (
          <IndividualPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'programok' && (
          <ProgramsPage
            initialFilter={params.tipus || 'mind'}
            onNavigate={navigate}
            onSelectTopic={handleSelectTopic}
          />
        )}
        {currentRoute === 'uton-otthon' && (
          <UtonOtthonPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'hatarhid' && (
          <HatarhidPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'podcast' && (
          <PodcastPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'rolam' && (
          <AboutPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'szemlelet' && (
          <ApproachPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'tudastar' && (
          <KnowledgePage onNavigate={navigate} />
        )}
        {currentRoute === 'digitalis-muhely' && (
          <DigitalLabPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'etika' && (
          <EthicsPage onNavigate={navigate} />
        )}
        {currentRoute === 'kapcsolat' && (
          <ContactPage selectedTopic={selectedTopic} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
