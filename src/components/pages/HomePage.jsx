import React from 'react';
import { brandConfig } from '../../config/brand';
import {
  heroContent,
  introStory,
  entryPaths,
  fourPerspectives
} from '../../data/brandContent';
import { programFormats, upcomingPrograms } from '../../data/programsData';
import { utonOtthonData, hatarhidData } from '../../data/travelData';
import { podcastData } from '../../data/mediaData';
import { EditorialFrame } from '../common/EditorialFrame';

export function HomePage({ onNavigate, onSelectTopic }) {
  const go = (route, params) => {
    onNavigate(route, params);
  };

  return (
    <div className="tk-home">
      {/* 1. HERO */}
      <section className="tk-hero" id="kezdo">
        <div className="container">
          <div className="tk-hero-grid">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>{heroContent.eyebrow}</span>
              </span>
              <h1 className="tk-hero-title">{heroContent.title}</h1>
              <p className="tk-hero-subtitle">{heroContent.subtitle}</p>
              <p className="tk-hero-body">{heroContent.body}</p>

              <div className="tk-hero-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => go(heroContent.primaryCta.route)}
                >
                  {heroContent.primaryCta.label}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => go(heroContent.secondaryCta.route)}
                >
                  {heroContent.secondaryCta.label}
                </button>
              </div>

              <div className="tk-hero-tagline">
                <strong>{brandConfig.tagline}</strong>
                <span>·</span>
                <span>{brandConfig.altTagline}</span>
              </div>
            </div>

            <div>
              <EditorialFrame
                src={heroContent.image}
                alt={heroContent.imageAlt}
                slot={heroContent.imageSlot}
                caption={heroContent.imageCaption}
                ratio="4 / 5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. RÖVID BEMUTATKOZÁS */}
      <section className="section section-alt" id="bemutatkozas">
        <div className="container">
          <div className="intro-split">
            <div>
              <span className="eyebrow">{introStory.eyebrow}</span>
              <h2>{introStory.title}</h2>
              <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
                {introStory.lead}
              </p>
              {introStory.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <div style={{ marginTop: '1.5rem' }}>
                <button
                  type="button"
                  className="text-link"
                  style={{ background: 'none', borderTop: 0, borderLeft: 0, borderRight: 0 }}
                  onClick={() => go(introStory.ctaRoute)}
                >
                  {introStory.ctaLabel} →
                </button>
              </div>
            </div>

            <aside className="intro-meta-card" aria-label="Háttér röviden">
              {introStory.highlights.map((item) => (
                <div className="meta-stat-row" key={item.label}>
                  <span className="meta-stat-label">{item.label}</span>
                  <span className="meta-stat-value">{item.value}</span>
                </div>
              ))}
              <div className="meta-stat-row">
                <span className="meta-stat-label">Szakmai keretek</span>
                <span className="meta-stat-value">
                  Önismereti kísérés és közösségi facilitáció — nem klinikai terápia.
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. KÉT FŐ BELÉPÉSI ÚT */}
      <section className="section" id="utak">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Hol lehet csatlakozni?</span>
            <h2 className="section-title">Két fő belépési út</h2>
            <p className="section-lead">
              Akár kétszemközti beszélgetésre, akár közös, élményalapú találkozásra vágysz,
              egyszerűen kiválaszthatod a most hozzád legközelebbi formát.
            </p>
          </div>

          <div className="grid-2">
            {entryPaths.map((path) => (
              <article className="entry-card" key={path.id}>
                <EditorialFrame
                  src={path.image}
                  alt={path.imageAlt}
                  slot={path.imageSlot}
                  caption={path.imageCaption}
                  ratio="16 / 10"
                />
                <div className="entry-card-body">
                  <span className="eyebrow">{path.eyebrow}</span>
                  <h3>{path.title}</h3>
                  <p className="entry-card-meta">{path.meta}</p>
                  <p style={{ marginBottom: '1.15rem' }}>{path.desc}</p>
                  <ul className="clean-list">
                    {path.points.map((pt, idx) => (
                      <li key={idx}>
                        <span className="list-dot" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="entry-card-footer">
                    <button
                      type="button"
                      className={path.id === 'egyeni' ? 'btn btn-primary' : 'btn btn-secondary'}
                      onClick={() => go(path.route)}
                    >
                      {path.ctaLabel} →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROGRAMAJÁNLÓ */}
      <section className="section section-surface" id="programajanlo">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Programajánló</span>
            <h2 className="section-title">Közelgő alkalmak és formátumok</h2>
            <p className="section-lead">
              Nem hirdetünk fiktív dátumokat vagy kitalált eseményeket. Amint egy új alkalom
              időpontja véglegesedik, itt jelenik meg jelentkezési lehetőséggel.
            </p>
          </div>

          {upcomingPrograms.length === 0 ? (
            <div className="callout-box" style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <span className="status-pill" style={{ marginBottom: '0.5rem' }}>
                    <span className="status-dot" aria-hidden="true" />
                    Hamarosan
                  </span>
                  <h4>Jelenleg nincs meghirdetett dátum</h4>
                  <p>
                    Az első nyitott Népkör, Esték és Élményműhelyek időpontjai szervezés alatt állnak.
                    Ha szeretnél értesítést kapni, jelezd előzetes érdeklődésedet.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onSelectTopic('Népkör / közelgő programok értesítés')}
                >
                  Érdeklődés jelzése
                </button>
              </div>
            </div>
          ) : null}

          <div className="grid-4">
            {programFormats.slice(0, 4).map((prog) => (
              <article className="card card-interactive" key={prog.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '0.85rem' }}>
                  <span className="status-pill">
                    <span className="status-dot" aria-hidden="true" />
                    {prog.status}
                  </span>
                </div>
                <h3>{prog.name}</h3>
                <p style={{ fontSize: '0.93rem', marginBottom: '1.25rem' }}>{prog.tagline}</p>
                <div style={{ marginTop: 'auto' }}>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => go('programok', { tipus: prog.category })}
                  >
                    Részletek →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SZEMLÉLET ÉS TELJESKÉP */}
      <section className="section" id="szemlelet-alap">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Szemlélet és teljeskép</span>
            <h2 className="section-title">Egy helyzet mindig több nézőpontból látható</h2>
            <p className="section-lead">
              A közös munka hátterében az integrál szemlélet áll: nem elég csak a gondolatokat elemezni,
              ha közben figyelmen kívül marad a test, a kapcsolatok vagy a környezet, amiben élünk.
            </p>
          </div>

          <div className="grid-4" style={{ marginBottom: '2rem' }}>
            {fourPerspectives.map((p) => (
              <article className="perspective-card" key={p.id}>
                <span className="perspective-tag">{p.tag}</span>
                <h3 style={{ marginBottom: '0.35rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{p.desc}</p>
                <span className="perspective-root">{p.root}</span>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <button type="button" className="btn btn-secondary" onClick={() => go('szemlelet')}>
              Hogyan dolgozom? — részletes szemlélet és AQAL
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => go('tudastar')}>
              Szóbokrok és Tudástár →
            </button>
          </div>
        </div>
      </section>

      {/* 6. ÚTON–OTTHON */}
      <section className="section section-alt" id="uton-otthon-blokk">
        <div className="container">
          <div className="feature-split">
            <div>
              <span className="eyebrow">{utonOtthonData.eyebrow}</span>
              <h2>{utonOtthonData.title}</h2>
              <p className="section-lead" style={{ marginBottom: '1rem' }}>
                {utonOtthonData.lead}
              </p>
              <p>
                {utonOtthonData.principle.desc}
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => go('uton-otthon')}>
                  Úton–otthon felfedezése →
                </button>
              </div>
            </div>

            <div className="feature-split-media">
              <EditorialFrame
                src={utonOtthonData.heroImage}
                alt={utonOtthonData.heroImageAlt}
                slot={utonOtthonData.heroImageSlot}
                caption={utonOtthonData.heroImageCaption}
                ratio="16 / 10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. HATÁRHÍD */}
      <section className="section" id="hatarhid-blokk">
        <div className="container">
          <div className="feature-split reversed">
            <div>
              <span className="eyebrow">{hatarhidData.eyebrow}</span>
              <h2>{hatarhidData.title}</h2>
              <p className="section-lead" style={{ marginBottom: '1rem' }}>
                {hatarhidData.lead}
              </p>
              <ul className="clean-list" style={{ marginBottom: '1.5rem' }}>
                {hatarhidData.values.slice(0, 3).map((v) => (
                  <li key={v.title}>
                    <span className="list-dot list-dot-terracotta" aria-hidden="true" />
                    <span><strong>{v.title}:</strong> {v.desc}</span>
                  </li>
                ))}
              </ul>
              <button type="button" className="btn btn-secondary" onClick={() => go('hatarhid')}>
                Határhíd programok →
              </button>
            </div>

            <div className="feature-split-media">
              <EditorialFrame
                src={hatarhidData.heroImage}
                alt={hatarhidData.heroImageAlt}
                slot={hatarhidData.heroImageSlot}
                caption={hatarhidData.heroImageCaption}
                ratio="16 / 10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. PODCAST ÉS TARTALMAK */}
      <section className="section section-surface" id="tartalmak">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Podcast és tartalmak</span>
            <h2 className="section-title">Hangok, történetek és szóbokrok</h2>
            <p className="section-lead">
              Készülő podcast, rövid videós reflexiók és szerkesztett írások az önismeret,
              a kultúra, a nyelv és az emberi tapasztalat határterületeiről.
            </p>
          </div>

          <div className="grid-3">
            <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="status-pill" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
                <span className="status-dot" aria-hidden="true" />
                {podcastData.status}
              </span>
              <h3>{podcastData.workingTitle} (podcast)</h3>
              <p style={{ fontSize: '0.93rem', marginBottom: '1.25rem' }}>
                Beszélgetések és Szóbokor-jegyzetek. A „{podcastData.workingTitle}” jelenleg munkacím;
                az első epizódok előkészületben vannak.
              </p>
              <button type="button" className="btn btn-ghost" style={{ marginTop: 'auto', width: 'fit-content' }} onClick={() => go('podcast')}>
                Podcast oldal →
              </button>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="status-pill status-pill-forest" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
                Olvasnivaló
              </span>
              <h3>Tudástár és Szóbokor</h3>
              <p style={{ fontSize: '0.93rem', marginBottom: '1.25rem' }}>
                Magazinszerű írások magyar szógyökökről, mesékről, archetípusokról és
                személyiségtípusokról (MBTI, Enneagram).
              </p>
              <button type="button" className="btn btn-ghost" style={{ marginTop: 'auto', width: 'fit-content' }} onClick={() => go('tudastar')}>
                Cikkek olvasása →
              </button>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="status-pill status-pill-teal" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
                Kísérleti irányok
              </span>
              <h3>Digitális műhely</h3>
              <p style={{ fontSize: '0.93rem', marginBottom: '1.25rem' }}>
                Fejlesztési és validációs szakaszban lévő digitális eszközötletek: önreflexiós napló,
                szóbokor-tudástár és külhoni közösségi tér.
              </p>
              <button type="button" className="btn btn-ghost" style={{ marginTop: 'auto', width: 'fit-content' }} onClick={() => go('digitalis-muhely')}>
                Projektek megtekintése →
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 9. KAPCSOLAT ÉS ELSŐ TALÁLKOZÁS */}
      <section className="section" id="kapcsolat-cta">
        <div className="container">
          <div className="cta-band">
            <div>
              <span className="eyebrow" style={{ color: '#9BD0BC' }}>Kapcsolat és első találkozás</span>
              <h2>Írj pár sort — nézzük meg együtt a következő lépést.</h2>
              <p>
                Nincs elköteleződési kényszer: egy rövid bemutatkozó levél után 1–2 munkanapon belül
                válaszolok, és átláthatóan egyeztetjük a kereteket.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button type="button" className="btn btn-primary" onClick={() => go('kapcsolat')}>
                Kapcsolatfelvétel
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => go('etika')}>
                Etika és keretek
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
