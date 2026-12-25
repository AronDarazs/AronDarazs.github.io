import React from 'react';
import { brandConfig } from '../../config/brand';
import { journeyData } from '../../data/journeyData';
import { EditorialFrame } from '../common/EditorialFrame';

export function AboutPage({ onNavigate, onSelectTopic }) {
  return (
    <div className="tk-page tk-about-page">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Rólam</span>
          </div>
          <div className="feature-split">
            <div>
              <span className="eyebrow">Rólam</span>
              <h1>{brandConfig.founderName}</h1>
              <p className="section-lead" style={{ marginBottom: '1rem' }}>
                Mindig is vonzottak a különböző világok: a technológia és a mítoszok, a zene, a történetek, az emberek.
                Sokáig egyszerűen csak követtem, ami kíváncsivá tett. Később vettem észre, hogy ezek az érdeklődések
                gyakran ugyanazokhoz a kérdésekhez vezetnek: hogyan kapcsolódunk egymáshoz, mi formál bennünket,
                és mitől lesz otthonos egy hely vagy egy közösség.
              </p>
              <p>
                Gimnázium után Dániába mentem, ahol rendszerszemléletű szoftverfejlesztést tanultam. Hazatérésem után
                a táncházak és a népzene nyitottak számomra új világot: hangszereket tanultam, táborokba jártam,
                és sokat adott a közös zenélés élménye. Később az Integrál Akadémián találtam olyan szemléletre,
                amelyben ezek a tapasztalatok egymás mellé kerülhettek. Ma integrál tanácsadóként és közösségi
                körvezetőként dolgozom.
              </p><div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-primary" onClick={() => onSelectTopic('Egyéni útitárs')}>
                  Kapcsolatfelvétel
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => onNavigate('szemlelet')}>
                  Szemlélet és AQAL
                </button>
              </div>
            </div>

            <div className="feature-split-media" style={{ maxWidth: '380px', marginLeft: 'auto', width: '100%' }}>
              <EditorialFrame
                slot="portrait"
                alt="Visszafogott, geometrikus portréhelykitöltő, amíg valódi portré nem kerül az oldalra"
                showHint={false}
                ratio="4 / 5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Personal Journey */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Személyes út</span>
            <h2>Honnan érkeznek a szempontok?</h2>
          </div>

          <div className="timeline-stack">
            {journeyData.map((step) => (
              <article className="timeline-card" key={step.step}>
                <div>
                  <div className="timeline-step-num">{step.step}</div>
                  <div className="timeline-badge">{step.badge}</div>
                </div>
                <div>
                  <h3>{step.title}</h3>
                  {step.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {step.points && (
                    <ul className="clean-list" style={{ marginTop: '1rem' }}>
                      {step.points.map((pt, i) => (
                        <li key={i}>
                          <span className="list-dot" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {step.quote && (
                    <blockquote className="editorial-quote">{step.quote}</blockquote>
                  )}
                  {step.thesisHighlight && (
                    <div className="callout-box" style={{ marginTop: '1.25rem' }}>
                      <h4>Szakdolgozat</h4>
                      <p>{step.thesisHighlight}</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
