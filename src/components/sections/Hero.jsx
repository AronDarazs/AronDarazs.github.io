import React from 'react';
import { usePreferences } from '../../context/PreferencesContext';

export function Hero() {
  const { preferences } = usePreferences();

  return (
    <section className="hero-section" id="hero">
      <div className="hero-bg-ornament" aria-hidden="true">
        <svg viewBox="0 0 600 600" className="ornament-spin">
          <circle cx="300" cy="300" r="280" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" opacity="0.2" />
          <circle cx="300" cy="300" r="210" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <circle cx="300" cy="300" r="140" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" opacity="0.4" />
          <path d="M300 160 L300 440 M160 300 L440 300 M200 200 L400 400 M200 400 L400 200" stroke="currentColor" strokeWidth="0.8" opacity="0.25" />
        </svg>
      </div>

      <div className="container hero-layout">
        <div className="hero-content">
          <div className="hero-pill">
            <span className="pill-dot" />
            <span>Integrál Tanácsadó és Körvezető • Rendszerfejlesztő</span>
          </div>

          <h1 className="hero-title">
            {preferences.tech && !preferences.folklore && (
              <>
                Adatalapú fejlődés.<br />
                <span className="gradient-text">Integrál tudat.</span><br />
                <em>Mérhető változás.</em>
              </>
            )}
            {preferences.folklore && !preferences.tech && (
              <>
                Ősi gyökerek.<br />
                <span className="gradient-text">Integrál tudat.</span><br />
                <em>Élő hagyomány.</em>
              </>
            )}
            {preferences.folklore && preferences.tech && (
              <>
                Ősi bölcsesség.<br />
                <span className="gradient-text">Modern technikák.</span><br />
                <em>Integrál életmód.</em>
              </>
            )}
            {!preferences.folklore && !preferences.tech && (
              <>
                Gyökér az elmének.<br />
                <span className="gradient-text">Tengely a testnek.</span><br />
                <em>Szárny a léleknek.</em>
              </>
            )}
          </h1>

          <p className="hero-subtitle">
            {!preferences.folklore && !preferences.tech && "Személyre szabott integrál tanácsadás, amely a nyugati lélektan korszerű fejlődésmodelljeit és a tiszta kommunikációt ötvözi a keleti éberségi hagyományokkal. Találd meg a saját belső erőforrásaidat és utadat egy elfogadó, megtartó térben."}
            {preferences.folklore && !preferences.tech && "Hogyan válhatnak a magyar néphagyományok, a népmesék jelképei, a balladák érzelmi mélysége és a testi ritmusok a mai ember legmélyebb önismereti és lelki erőforrásává?"}
            {preferences.tech && !preferences.folklore && "Tudatos önismeret a Ken Wilber-féle integrál modell és az okoseszközök (HRV, alváselemzés) segítségével. A rendszerszemléletű gondolkodás és az integrál kísérés találkozása a tartós egyensúlyért."}
            {preferences.folklore && preferences.tech && "A népi hagyományok jelképes mélysége és az okoseszközök objektív élettani visszajelzései együttesen támogatnak a test, az elme és a belső csend egységének megteremtésében."}
          </p>

          <div className="hero-actions">
            <a href="#utkereso" className="btn btn-primary">
              <span>Önismereti Iránytű kitöltése</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="#integral-alapok" className="btn btn-secondary">Ismerd meg a szemléletet</a>
          </div>

          <div className="hero-quote-bar">
            <div className="quote-symbol">„</div>
            <p className="quote-text">
              {!preferences.folklore && !preferences.tech && "„Az integrál szemlélet adja azt a tágas, ítélkezésmentes teret, amelyben a személyiség minden dimenziója, a test, az elme, az árnyék és a szellem a saját tempójában képes fejlődni.”"}
              {preferences.folklore && !preferences.tech && "„A fa sem a leveleivel kapaszkodik a viharban, hanem a láthatatlan gyökereivel.”"}
              {preferences.tech && !preferences.folklore && "„A testi jelzések és az élettani adatok nem helyettesítik a belső munkát, de biztos támpontot adnak a tudatosabb mindennapokhoz.”"}
              {preferences.folklore && preferences.tech && "„A modern technológia a racionális elmét szolgálja, a népi szimbolika a szívet nyitja meg. Együtt a teljes embert szólítják meg.”"}
            </p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card-glass">
            <div className="card-header-badge">
              <span className="badge-dot" />
              <span>Integrál Eszköztár</span>
            </div>
            <h3 className="card-focus-title">Módszertani Pillérek</h3>

            <div className="card-highlights">
              <div className="highlight-item">
                <div className="h-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2v20M2 12h20" />
                  </svg>
                </div>
                <div className="h-text">
                  <strong>Ken Wilber Integrál Modellje</strong>
                  <span>4 kvadráns, tudatállapotok és típustanok (MBTI, Enneagram)</span>
                </div>
              </div>

              <div className="highlight-item">
                <div className="h-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <div className="h-text">
                  <strong>Tiszta Kommunikáció</strong>
                  <span>Játszmamentes, hiteles kapcsolódás és megtartó tér</span>
                </div>
              </div>

              <div className={`highlight-item ${preferences.folklore ? 'item-active' : ''}`}>
                <div className="h-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.2A7 7 0 0 1 11 20z" />
                    <path d="m2 21 8.5-8.5" />
                  </svg>
                </div>
                <div className="h-text">
                  <strong>Hagyományos Műveltség és Archetípusok</strong>
                  <span>A magyar nyelvi keretezés és szimbólumrendszer</span>
                </div>
              </div>

              <div className={`highlight-item ${preferences.tech ? 'item-active' : ''}`}>
                <div className="h-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div className="h-text">
                  <div className="h-title-row">
                    <strong>Szomatikus Figyelem és Életmód</strong>
                    <span className="coming-soon-pill">Hamarosan</span>
                  </div>
                  <span>Előkészületben: okoseszközök és idegrendszeri egyensúly (HRV)</span>
                </div>
              </div>
            </div>

            <div className="card-footer-action">
              <a href="#integral-alapok" className="card-link">
                <span>Részletes módszertan felfedezése</span>
                <span className="arrow">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
