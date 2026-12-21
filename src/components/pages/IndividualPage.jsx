import React from 'react';
import { individualService } from '../../data/programsData';
import { EditorialFrame } from '../common/EditorialFrame';

export function IndividualPage({ onNavigate, onSelectTopic }) {
  const s = individualService;

  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>{s.name}</span>
          </div>
          <div className="feature-split">
            <div>
              <span className="eyebrow">{s.eyebrow}</span>
              <h1>{s.name}</h1>
              <p className="section-lead" style={{ marginBottom: '1rem' }}>{s.tagline}</p>
              <p>{s.intro}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onSelectTopic('Egyéni útitárs')}
                >
                  Első találkozás egyeztetése
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onNavigate('szemlelet')}
                >
                  Hogyan dolgozom?
                </button>
              </div>
            </div>
            <div className="feature-split-media">
              <EditorialFrame
                slot="egyeni"
                alt="Világos, nyugodt egyéni beszélgetőtér fotójának helye"
                caption="Fotó helye: egyéni beszélgetőtér természetes fényben"
                ratio="4 / 3"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Forma és keretek áttekintés */}
      <section className="section">
        <div className="container">
          <div className="grid-4">
            {s.formatSummary.map((item) => (
              <div className="card-sand" key={item.label}>
                <span className="meta-stat-label">{item.label}</span>
                <p style={{ color: 'var(--color-ink)', fontWeight: 500, fontSize: '0.96rem' }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Első találkozás lépései */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Hogyan indulunk el?</span>
            <h2>Az első találkozás menete</h2>
          </div>
          <div className="grid-3">
            {s.firstMeetingSteps.map((step) => (
              <div className="card" key={step.step}>
                <div className="timeline-step-num">{step.step}</div>
                <h3>{step.title}</h3>
                <p style={{ fontSize: '0.95rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Részletes struktúra */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: '2rem' }}>
            <div className="card">
              <h3>Kinek szól?</h3>
              <ul className="clean-list">
                {s.whoFor.map((item, i) => (
                  <li key={i}><span className="list-dot" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3>Milyen helyzetben lehet releváns?</h3>
              <ul className="clean-list">
                {s.situations.map((item, i) => (
                  <li key={i}><span className="list-dot list-dot-teal" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3>Mit csinálunk a beszélgetéseken?</h3>
              <ul className="clean-list">
                {s.whatWeDo.map((item, i) => (
                  <li key={i}><span className="list-dot list-dot-ochre" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3>Milyen keretek között zajlik?</h3>
              <ul className="clean-list">
                {s.frames.map((item, i) => (
                  <li key={i}><span className="list-dot" aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="callout-box callout-terracotta" style={{ marginTop: '2rem' }}>
            <h4>Mire nem való az Egyéni útitárs?</h4>
            <ul className="clean-list" style={{ marginTop: '0.75rem' }}>
              {s.notFor.map((item, i) => (
                <li key={i}>
                  <span className="list-dot list-dot-terracotta" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1rem', fontSize: '0.88rem' }}>
              Részletes kompetenciahatárok és adatvédelmi tájékoztató:{' '}
              <button
                type="button"
                className="text-link"
                style={{ background: 'none', borderTop: 0, borderLeft: 0, borderRight: 0, padding: 0, fontSize: '0.88rem' }}
                onClick={() => onNavigate('etika')}
              >
                Etika és keretek oldal →
              </button>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Kérdeznél, vagy egyeztetnél egy első alkalmat?</h2>
              <p>Írj röviden arról, mi foglalkoztat most — 1–2 munkanapon belül személyesen válaszolok.</p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelectTopic('Egyéni útitárs')}
            >
              Kapcsolatfelvétel: Egyéni útitárs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
