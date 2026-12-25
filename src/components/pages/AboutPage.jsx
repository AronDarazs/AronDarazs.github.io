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
                Integrál tanácsadóként és körvezetőként dolgozom, de a kíváncsiságom sok másfelé is elvisz.
                Szeretek zenélni, közel állnak hozzám a művészetek, és érdekelnek az emberek, a természet és az állatok.
                A mesék és történetek különösen vonzanak: visszatérő szereplőikben és archetípusaikban gyakran
                ismerős emberi tapasztalatokra találok.
              </p>
              <p>
                A mozgás és a sport mindig fontos része volt az életemnek, ezért az utazásban is szeretem az úton levést,
                az új tájakat és a közvetlen tapasztalást. Mindezekben azt keresem, hogyan érthetem meg jobban önmagamat
                és a világot. Számomra a Teljeskép abból áll össze, ahogyan ezek az élmények és jelentések kapcsolatba
                kerülnek egymással.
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
                src="/images/aron-darazs-portrait.jpg"
                alt="Darázs Áron portréja, természetes és közvetlen megjelenésben"
                showHint={false}
                ratio="4 / 5"
                className="personal-portrait-frame"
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
