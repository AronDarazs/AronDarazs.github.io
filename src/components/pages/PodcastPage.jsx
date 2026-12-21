import React from 'react';
import { podcastData, socialChannels, shortVideoPillars } from '../../data/mediaData';

export function PodcastPage({ onNavigate, onSelectTopic }) {
  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container page-hero-narrow">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Podcast ({podcastData.workingTitle})</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center', marginBottom: '0.85rem' }}>
            <span className="eyebrow" style={{ margin: 0 }}>Podcast · munkacím</span>
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {podcastData.status}
            </span>
          </div>
          <h1>{podcastData.workingTitle}</h1>
          <p className="section-lead">{podcastData.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="podcast-frame">
              <span className="eyebrow">Státusz</span>
              <h3>Első évad előkészületben</h3>
              <p>{podcastData.description}</p>

              {/* Honest disabled preview player bar */}
              <div className="player-mock-bar" aria-label="Lejátszó hamarosan elérhető">
                <button
                  type="button"
                  className="player-play-disabled"
                  disabled
                  aria-label="Még nincs megjelent epizód"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--color-ink)' }}>
                    Első epizód hamarosan
                  </div>
                  <div className="player-track" aria-hidden="true" />
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-ink-soft)' }}>--:--</span>
              </div>
            </div>

            <div className="card-sand">
              <span className="eyebrow">Témakörök</span>
              <h3>Miről szólnak a beszélgetések?</h3>
              <ul className="clean-list">
                {podcastData.themes.map((t) => (
                  <li key={t}>
                    <span className="list-dot" aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <hr className="divider-line" />

          {/* Planned slots clearly labeled as upcoming */}
          <div className="section-head">
            <span className="eyebrow">Tervezett adásmenet</span>
            <h2>Előkészületben lévő epizódok</h2>
            <p className="section-lead">
              Ezek a témák tervezés alatt állnak — még nem jelentek meg.
            </p>
          </div>
          <div className="grid-3">
            {podcastData.plannedSlots.map((slot) => (
              <article className="card" key={slot.number}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-ochre)' }}>
                    {slot.number}
                  </span>
                  <span className="status-pill">{slot.status}</span>
                </div>
                <h3 style={{ fontSize: '1.18rem' }}>{slot.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{slot.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Szóbokor rovat */}
      <section className="section section-alt">
        <div className="container">
          <div className="feature-split">
            <div>
              <span className="eyebrow">{podcastData.szobokorSegment.status}</span>
              <h2>{podcastData.szobokorSegment.title}</h2>
              <p className="section-lead">{podcastData.szobokorSegment.desc}</p>
              <div style={{ marginTop: '1.25rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigate('szemlelet')}
                >
                  Az összes szógyök megtekintése →
                </button>
              </div>
            </div>
            <div className="grid-2" style={{ gap: '0.85rem' }}>
              {podcastData.szobokorSegment.sampleRoots.map((r) => (
                <div className="root-card" key={r.root}>
                  <div className="root-label">{r.root}</div>
                  <div className="root-words">{r.words}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social & Short Videos */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Rövid videók és csatornák</span>
            <h2>Instagram, TikTok és készülő platformok</h2>
          </div>

          <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
            {socialChannels.map((ch) => (
              <div className="card" key={ch.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{ch.name}</h3>
                  {!ch.available && <span className="status-pill">Hamarosan</span>}
                </div>
                <p style={{ fontSize: '0.88rem', marginBottom: '1rem' }}>{ch.desc}</p>
                {ch.available ? (
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                    style={{ marginTop: 'auto', width: 'fit-content' }}
                  >
                    {ch.handle} ↗
                  </a>
                ) : (
                  <span style={{ fontSize: '0.84rem', color: 'var(--color-ink-soft)', marginTop: 'auto' }}>
                    {ch.handle}
                  </span>
                )}
              </div>
            ))}
          </div>

          <h3 style={{ marginBottom: '1rem' }}>Tartalmi pillérek</h3>
          <div className="grid-3">
            {shortVideoPillars.map((p) => (
              <div className="card-sand" key={p.title}>
                <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '0.35rem' }}>
                  {p.title}
                </h4>
                <p style={{ fontSize: '0.9rem' }}>{p.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelectTopic('Podcast / vendég- vagy témaajánló')}
            >
              Témát vagy vendéget ajánlanál? Írj!
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
