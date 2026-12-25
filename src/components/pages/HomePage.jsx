import React from 'react';
import { brandConfig } from '../../config/brand';
import {
  heroContent,
  introStory,
  entryPaths,
  helpTopics,
  fourPerspectives
} from '../../data/brandContent';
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

      <section className="section section-alt" id="miben-segithetek">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Miben segíthetek?</span>
            <h2 className="section-title">Hozd azt, ami most foglalkoztat</h2>
            <p className="section-lead">
              Elég, ha van valami, amit szeretnél jobban érteni, vagy amin változtatnál.
            </p>
          </div>
          <div className="grid-4">
            {helpTopics.map((topic) => (
              <article className="card-sand help-topic-card" key={topic.title}>
                <h3>{topic.title}</h3>
                <p>{topic.desc}</p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: '1.5rem' }}>
            <button type="button" className="text-link" onClick={() => go('egyeni-utitars')}>
              Így zajlik az egyéni kísérés →
            </button>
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
                  Önismereti kísérés és közösségi facilitáció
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
                  {path.meta && <p className="entry-card-meta">{path.meta}</p>}
                  <p style={{ marginBottom: '1.15rem' }}>{path.desc}</p>
                  {path.points.length > 0 && (
                    <ul className="clean-list">
                      {path.points.map((pt, idx) => (
                        <li key={idx}>
                          <span className="list-dot" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="entry-card-footer">
                    {path.id === 'egyeni' ? (
                      <button type="button" className="btn btn-primary" onClick={() => go(path.route)}>
                        {path.ctaLabel} →
                      </button>
                    ) : (
                      <span className="status-pill" aria-label="A közösségi alkalmak hamarosan indulnak">Hamarosan</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ideiglenesen rejtve: programajánló.
      <section className="section section-surface" id="programajanlo">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Programajánló</span>
            <h2 className="section-title">Közelgő alkalmak és formátumok</h2>
            <p className="section-lead">
              A meghirdetett alkalmak időpontját, helyszínét és részvételi feltételeit itt találod, amint véglegesítettük őket.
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
                    Az első nyitott Népkör, tematikus esték és Élményműhelyek időpontjai szervezés alatt állnak.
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
      </section> */}

      {/* 5. SZEMLÉLET */}
      <section className="section" id="szemlelet-alap">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Tágabb rálátás</span>
            <h2 className="section-title">Mi segít megérteni, mi zajlik benned?</h2>
            <p className="section-lead">
              Az integrál szemlélet a gondolatok mellett a test, a kapcsolatok és a környezet tapasztalatát is figyelembe veszi.
            </p>
          </div>

          <div className="grid-4" style={{ marginBottom: '2rem' }}>
            {fourPerspectives.map((p) => (
              <article className="perspective-card" key={p.id}>
                <span className="perspective-tag">{p.tag}</span>
                <h3 style={{ marginBottom: '0.35rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{p.desc}</p>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <button type="button" className="btn btn-secondary" onClick={() => go('szemlelet')}>
              Hogyan dolgozom? Részletes szemlélet és AQAL
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => go('tudastar')}>
              Tudástár →
            </button>
          </div>
        </div>
      </section>

      {/* Ideiglenesen rejtve: Úton–otthon főoldali blokk.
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
      </section> */}

      {/* 8. PODCAST ÉS TARTALMAK */}
      <section className="section section-surface" id="tartalmak">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Podcast és tartalmak</span>
            <h2 className="section-title">Hangok, történetek és gondolatok</h2>
            <p className="section-lead">
              Beszélgetések és írások, amelyek segítenek más nézőpontból ránézni a döntéseidre, kapcsolataidra és hétköznapi tapasztalataidra.
            </p>
          </div>

          <div className="grid-3">
            <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="status-pill" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
                <span className="status-dot" aria-hidden="true" />
                {podcastData.status}
              </span>
              <h3>{podcastData.workingTitle} podcast</h3>
              <p style={{ fontSize: '0.93rem', marginBottom: '1.25rem' }}>
                A beszélgetésekben döntésekről, kapcsolatokról, kultúráról és önismeretről lesz szó.
              </p>
              <button type="button" className="btn btn-ghost" style={{ marginTop: 'auto', width: 'fit-content' }} onClick={() => go('podcast')}>
                Podcast oldal →
              </button>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="status-pill status-pill-forest" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
                Olvasnivaló
              </span>
              <h3>Tudástár</h3>
              <p style={{ fontSize: '0.93rem', marginBottom: '1.25rem' }}>
                Közérthető háttéranyagok, amelyek új kérdéseket adhatnak az önismereti munkádhoz.
              </p>
              <button type="button" className="btn btn-ghost" style={{ marginTop: 'auto', width: 'fit-content' }} onClick={() => go('tudastar')}>
                Cikkek olvasása →
              </button>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="status-pill status-pill-teal" style={{ width: 'fit-content', marginBottom: '0.85rem' }}>
                Hamarosan
              </span>
              <h3>Digitális műhely</h3>
              <p style={{ fontSize: '0.93rem', marginBottom: '1.25rem' }}>
                Digitális segédanyagok, feladatok és gyakorlatok készülnek az otthoni gyakorláshoz, többféle formátumban.
              </p>
              {/* <button type="button" className="btn btn-ghost" style={{ marginTop: 'auto', width: 'fit-content' }} onClick={() => go('digitalis-muhely')}>
                Projektek megtekintése →
              </button> */}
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
              <h2>Írj pár sort, és megnézzük együtt, mi lehet a következő lépés.</h2>
              <p>
                Írj pár sort arról, mi foglalkoztat. Általában 1–2 munkanapon belül
                válaszolok, és egyeztetjük a következő lépést.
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
