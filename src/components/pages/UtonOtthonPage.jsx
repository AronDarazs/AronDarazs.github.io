import React from 'react';
import { utonOtthonData } from '../../data/travelData';
import { EditorialFrame } from '../common/EditorialFrame';

export function UtonOtthonPage({ onNavigate, onSelectTopic }) {
  const d = utonOtthonData;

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
        <div className="container container-narrow">
          <span className="eyebrow">{d.principle.eyebrow}</span>
          <h2>{d.principle.title}</h2>
          <p className="section-lead">{d.principle.desc}</p>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="grid-2">
            {d.pillars.map((item) => (
              <div className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Tervezett történetek és naplók</span>
            <h2>Helyek és jegyzetek</h2>
            <p className="section-lead">
              A készülő írások és fotós sorozatok itt jelennek meg, amint elkészülnek.
            </p>
          </div>
          <div className="grid-3">
            {d.noteEntries.map((entry) => (
              <article className="card" key={entry.title}>
                <span className="status-pill" style={{ marginBottom: '0.85rem' }}>
                  <span className="status-dot" aria-hidden="true" />
                  {entry.status}
                </span>
                <h3>{entry.title}</h3>
                <p style={{ fontSize: '0.93rem' }}>{entry.desc}</p>
              </article>
            ))}
          </div>

          <div className="callout-box callout-terracotta" style={{ marginTop: '2.5rem' }}>
            <h4>Fontos keretek</h4>
            <ul className="clean-list" style={{ marginTop: '0.65rem' }}>
              {d.disclaimers.map((text, idx) => (
                <li key={idx}>
                  <span className="list-dot list-dot-terracotta" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>Kapcsolódó közös utazási vagy helyszíni ötleted van?</h2>
              <p>Szívesen beszélgetek helyszíni programokról, kulturális találkozásokról vagy tartalmi együttműködésről.</p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelectTopic('Úton–otthon / helyszíni találkozás')}
            >
              Írj nekem
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
