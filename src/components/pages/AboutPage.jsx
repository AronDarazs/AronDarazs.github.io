import React from 'react';
import { brandConfig } from '../../config/brand';
import { journeyData } from '../../data/journeyData';
import { photoGuidelines } from '../../data/brandContent';
import { EditorialFrame } from '../common/EditorialFrame';

export function AboutPage({ onNavigate, onSelectTopic }) {
  return (
    <div className="tk-page">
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
                {brandConfig.founderRole}. A {brandConfig.name} alapítója — ahol a rendszerszemlélet,
                a külföldi tapasztalat, a közösségi kultúra és az önismereti kísérés találkozik.
              </p>
              <p>
                Nem guru-szerepből és nem elvont elméleti magaslatról dolgozom: érdekel, hogyan
                válik egy megélt élményből, egy beszélgetésből vagy egy közös délutánból olyan
                tiszta nézőpont, amivel a hétköznapokban is lehet mit kezdeni.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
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
                alt="Darázs Áron természetes fényű portréfotójának helye"
                caption="Profilkép helye (természetes fényű portré)"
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

      {/* Photo Direction Guide */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Vizuális arculati irányelv</span>
            <h2>Három fotótípus a valódi jelenléthez</h2>
            <p className="section-lead">
              A Teljeskép elsődleges vizuális hordozója nem egy logó vagy illusztráció, hanem
              valódi portrék és saját környezetből származó fotók. Addig visszafogott helykitöltő
              kompozíciók állnak a képek helyén.
            </p>
          </div>

          <div className="grid-3">
            {photoGuidelines.map((guide) => (
              <article className="card" key={guide.type}>
                <h3>{guide.type}</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{guide.purpose}</p>
                <div className="detail-block-label">Ajánlott</div>
                <ul className="clean-list" style={{ marginBottom: '1rem' }}>
                  {guide.doList.map((item, i) => (
                    <li key={i} style={{ fontSize: '0.88rem' }}>
                      <span className="list-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="detail-block-label" style={{ color: 'var(--color-terracotta)' }}>Kerülendő</div>
                <ul className="clean-list">
                  {guide.avoidList.map((item, i) => (
                    <li key={i} style={{ fontSize: '0.88rem' }}>
                      <span className="list-dot list-dot-terracotta" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
