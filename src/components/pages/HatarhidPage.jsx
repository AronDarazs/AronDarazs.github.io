import React from 'react';
import { hatarhidData } from '../../data/travelData';
import { EditorialFrame } from '../common/EditorialFrame';

export function HatarhidPage({ onNavigate, onSelectTopic }) {
  const d = hatarhidData;

  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>{d.eyebrow}</span>
          </div>
          <div className="feature-split">
            <div>
              <span className="eyebrow">{d.eyebrow}</span>
              <h1>{d.title}</h1>
              <p className="section-lead">{d.lead}</p>
            </div>
            <div className="feature-split-media">
              <EditorialFrame
                src={d.heroImage}
                alt={d.heroImageAlt}
                slot={d.heroImageSlot}
                caption={d.heroImageCaption}
                ratio="16 / 10"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Alapelvek</span>
            <h2>Mire épül a Határhíd?</h2>
          </div>
          <div className="grid-2">
            {d.values.map((v) => (
              <div className="card" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Találkozási lehetőségek</span>
            <h2>Online és személyes formátumok</h2>
          </div>
          <div className="grid-3">
            {d.formats.map((f) => (
              <article className="card" key={f.title} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="eyebrow" style={{ margin: 0 }}>{f.tag}</span>
                  <span className="status-pill status-pill-terracotta">{f.status}</span>
                </div>
                <h3>{f.title}</h3>
                <p style={{ fontSize: '0.94rem' }}>{f.desc}</p>
              </article>
            ))}
          </div>

          <div className="callout-box" style={{ marginTop: '2.25rem' }}>
            <h4>Külhoni programok és utazás</h4>
            <p>
              A Határhíd nem politikai, nem asszimilációs és nem identitásideológiai kezdeményezés,
              valamint nem minősül kereskedelmi utazásszervezésnek. A közös munka középpontjában
              a kölcsönös kulturális tanulás és az emberi találkozás áll.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Szervezzünk együtt találkozást vagy online kört</h2>
              <p>{d.ctaNote}</p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelectTopic('Határhíd (külhoni közösségi együttműködés)')}
            >
              Kapcsolatfelvétel: Határhíd
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
