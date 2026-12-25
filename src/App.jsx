import React, { useState, useEffect, useCallback } from 'react';
import { brandConfig } from './config/brand';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/pages/HomePage';
import { IndividualPage } from './components/pages/IndividualPage';
import { ProgramsPage } from './components/pages/ProgramsPage';
import { UtonOtthonPage } from './components/pages/UtonOtthonPage';
import { PodcastPage } from './components/pages/PodcastPage';
import { AboutPage } from './components/pages/AboutPage';
import { ApproachPage } from './components/pages/ApproachPage';
import { KnowledgePage } from './components/pages/KnowledgePage';
import { DigitalLabPage } from './components/pages/DigitalLabPage';
import { EthicsPage } from './components/pages/EthicsPage';
import { ContactPage } from './components/pages/ContactPage';
import { knowledgeArticles } from './data/knowledgeData';

const validRoutes = new Set([
  'home',
  'egyeni-utitars',
  'programok',
  'uton-otthon',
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
  podcast: `${brandConfig.podcastWorkingTitle} Podcast – ${brandConfig.name}`,
  rolam: `Rólam – ${brandConfig.founderName} | ${brandConfig.name}`,
  szemlelet: `Szemlélet és AQAL – ${brandConfig.name}`,
  tudastar: `Tudástár – ${brandConfig.name}`,
  'digitalis-muhely': `Digitális műhely – ${brandConfig.name}`,
  etika: `Szemlélet és keretek – ${brandConfig.name}`,
  kapcsolat: `Kapcsolat – ${brandConfig.name}`
};

const routeDescriptions = {
  home: 'Egyéni önismereti kísérés Budapesten és online. Döntések, visszatérő kapcsolati helyzetek és személyes minták közös átgondolása Darázs Áronnal.',
  'egyeni-utitars': 'Egyéni önismereti kísérés Budapesten és online, 50 perces személyes vagy online beszélgetésekben.',
  programok: 'A Teljeskép közösségi programformátumai és az előzetes érdeklődés lehetőségei.',
  'uton-otthon': 'Utazás, kulturális találkozások és az otthonosság tapasztalata Darázs Áron írásaiban.',
  podcast: 'A Szóköz tervezett témái: önismeret, kapcsolatok, kultúra, nyelv és hétköznapi nézőpontváltás.',
  rolam: 'Darázs Áron bemutatkozása, szakmai háttere és az integrál szemlélethez vezető személyes útja.',
  szemlelet: 'Az integrál szemlélet, az AQAL modell, a Tiszta Kommunikáció és a közösségi körvezetés bemutatása.',
  tudastar: 'Írások a magyar kultúra és nyelv szimbolikus rétegeiről, a népmesék képeiről és az önismereti tipológiákról.',
  'digitalis-muhely': 'A digitális műhely tervezett önreflexiós és kulturális projektjei.',
  etika: 'Tájékoztatás az önismereti kísérés kereteiről, a résztvevők biztonságáról és az adatkezelésről.',
  kapcsolat: 'Kapcsolat Darázs Áron integrál tanácsadóval és körvezetővel.'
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

function getInitialLocation(initialHash) {
  if (initialHash) return parseHashRoute(initialHash);
  if (typeof window === 'undefined') return parseHashRoute('#/');

  if (!window.location.hash) {
    const pathSegments = window.location.pathname.split('/').filter(Boolean);
    if (pathSegments.length === 2 && pathSegments[0] === 'tudastar') {
      const slug = decodeURIComponent(pathSegments[1]);
      if (knowledgeArticles.some((article) => article.slug === slug)) {
        return { route: 'tudastar', params: { cikk: slug } };
      }
    }
  }

  return parseHashRoute(window.location.hash || '#/');
}

function buildHash(route, params) {
  if (route === 'home') return '#/';
  const qs = params && Object.keys(params).length > 0
    ? `?${new URLSearchParams(params).toString()}`
    : '';
  return `#/${route}${qs}`;
}

export function App({ initialHash }) {
  const [locationState, setLocationState] = useState(() => getInitialLocation(initialHash));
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
    const article = currentRoute === 'tudastar'
      ? knowledgeArticles.find((item) => item.slug === params.cikk)
      : null;
    const title = article
      ? `${article.title} – Tudástár | ${brandConfig.name}`
      : routeTitles[currentRoute] || routeTitles.home;
    const description = article?.summary || routeDescriptions[currentRoute] || routeDescriptions.home;

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    const canonicalUrl = article
      ? new URL(`tudastar/${article.slug}/`, brandConfig.siteUrl).href
      : brandConfig.siteUrl;
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
  }, [currentRoute, params.cikk]);

  const navigate = useCallback((route, nextParams = {}) => {
    const targetRoute = validRoutes.has(route) ? route : 'home';
    const pathSegments = window.location.pathname.split('/').filter(Boolean);
    if (pathSegments.length === 2 && pathSegments[0] === 'tudastar') {
      window.history.replaceState(null, '', '/');
    }
    const nextHash = buildHash(targetRoute, nextParams);
    setLocationState({ route: targetRoute, params: nextParams });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTopic = useCallback(() => {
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
          <KnowledgePage onNavigate={navigate} selectedArticleSlug={params.cikk || ''} />
        )}
        {currentRoute === 'digitalis-muhely' && (
          <DigitalLabPage onNavigate={navigate} onSelectTopic={handleSelectTopic} />
        )}
        {currentRoute === 'etika' && (
          <EthicsPage onNavigate={navigate} />
        )}
        {currentRoute === 'kapcsolat' && (
          <ContactPage onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
