import React from 'react';
import { ethicsSections } from '../../data/ethicsData';

export function EthicsPage({ onNavigate }) {
  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container page-hero-narrow">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Etika és keretek</span>
          </div>
          <span className="eyebrow">Szakmai hitelesség és biztonság</span>
          <h1>Etika, kompetenciahatárok és adatvédelem</h1>
          <p className="section-lead">
            A bizalom alapja, hogy világosan látható: mi tartozik az önismereti kísérés és a
            közösségi facilitáció körébe, és hol kezdődik a klinikai vagy orvosi ellátás.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container-narrow">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {ethicsSections.map((sec) => (
              <article className="card" key={sec.id}>
                <h2>{sec.title}</h2>
                <p className="section-lead" style={{ marginBottom: '1rem', fontSize: '1.02rem' }}>
                  {sec.lead}
                </p>
                <ul className="clean-list">
                  {sec.points.map((pt, i) => (
                    <li key={i}>
                      <span className="list-dot" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate('kapcsolat')}>
              Kérdésem van a keretekkel kapcsolatban
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onNavigate('home')}>
              Vissza a kezdőlapra
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
