import React, { useState } from 'react';
import { fourPerspectives, wordRoots } from '../../data/brandContent';
import { integralBasicsData } from '../../data/aboutData';
import { quadrantsData } from '../../data/quadrantsData';
import { Compass } from '../sections/Compass';

export function ApproachPage({ onNavigate, onSelectTopic }) {
  const [activeTabId, setActiveTabId] = useState(integralBasicsData[0].id);
  const activeTab = integralBasicsData.find((t) => t.id === activeTabId) || integralBasicsData[0];

  const quadrantsList = [quadrantsData.ul, quadrantsData.ur, quadrantsData.ll, quadrantsData.lr];

  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container page-hero-narrow">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Szemlélet</span>
          </div>
          <span className="eyebrow">Hogyan dolgozom?</span>
          <h1>Szemlélet, AQAL és a nyelvi háttér</h1>
          <p className="section-lead">
            A főoldalon a tapasztalat és az emberi találkozás áll elöl. Itt mélyebben is
            bepillanthatsz a mögöttes gondolati keretrendszerbe: Ken Wilber integrál modelljébe,
            a Tiszta Kommunikációba, a körvezetés elveibe és a magyar szógyökök rendszerébe.
          </p>
        </div>
      </section>

      {/* 4 Perspectives */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">A négy nézőpont</span>
            <h2>A teljeskép alapja</h2>
          </div>
          <div className="grid-4">
            {fourPerspectives.map((p) => (
              <article className="perspective-card" key={p.id}>
                <span className="perspective-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{p.desc}</p>
                <span className="perspective-root">{p.root}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive methodology tabs */}
      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Három szakmai pillér</span>
            <h2>AQAL, Tiszta Kommunikáció és Körvezetés</h2>
          </div>

          <div className="tabs-row" role="tablist" aria-label="Szemléleti pillérek">
            {integralBasicsData.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTabId === tab.id}
                className={`tab-btn ${activeTabId === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.tabTitle}
              </button>
            ))}
          </div>

          <div className="card" key={activeTab.id}>
            <div className="grid-2" style={{ gap: '2.5rem' }}>
              <div>
                <span className="eyebrow">{activeTab.tag}</span>
                <h3>{activeTab.title}</h3>
                <p className="section-lead" style={{ marginBottom: '1rem' }}>{activeTab.lead}</p>
                <p>{activeTab.desc}</p>
                {activeTab.quote && (
                  <blockquote className="editorial-quote">{activeTab.quote}</blockquote>
                )}
              </div>

              <div>
                <span className="eyebrow">A gyakorlatban</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {activeTab.benefits.map((b) => (
                    <div className="card-sand" key={b.title} style={{ padding: '1.15rem 1.35rem' }}>
                      <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '0.25rem' }}>
                        {b.title}
                      </h4>
                      <p style={{ fontSize: '0.91rem' }}>{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Quadrants mapped cleanly */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Magyar kulturális rétegek</span>
            <h2>A 4 kvadráns együttes képe</h2>
            <p className="section-lead">
              A hagyományos elemek nálunk nem kötelező díszletek, hanem ott jelennek meg
              módszertani és kulturális erőforrásként, ahol valóban kapcsolódnak a témához.
            </p>
          </div>
          <div className="grid-2">
            {quadrantsList.map((q) => (
              <article
                className="card"
                key={q.id}
                style={{ borderTop: `3px solid ${q.accentColor}` }}
              >
                <span className="eyebrow" style={{ color: 'var(--color-ink-soft)' }}>{q.cornerTag}</span>
                <h3>{q.title}</h3>
                <p style={{ fontSize: '0.93rem', marginBottom: '1rem' }}>{q.subtitle}</p>
                <ul className="clean-list">
                  {q.aspects.map((a) => (
                    <li key={a.label}>
                      <span className="list-dot" style={{ background: q.accentColor }} aria-hidden="true" />
                      <span><strong>{a.label}</strong> {a.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Linguistic Roots */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nyelvi háttér · Szóbokrok</span>
            <h2>Magyar szócsaládok a Teljeskép mögött</h2>
            <p className="section-lead">
              A szakdolgozatban kidolgozott szóbokor-logika nem díszítőelem: a programnevek,
              a beszélgetések és a Szóbokor-rovat gondolati kerete.
            </p>
          </div>
          <div className="roots-grid">
            {wordRoots.map((r) => (
              <div className="root-card" key={r.root}>
                <div className="root-label">{r.root}</div>
                <div className="root-words">{r.words}</div>
                <p className="root-meaning">{r.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Compass */}
      <Compass onSelectService={onSelectTopic} />
    </div>
  );
}
