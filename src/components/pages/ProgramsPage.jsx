import React, { useState, useEffect } from 'react';
import { programCategories, programFormats, upcomingPrograms } from '../../data/programsData';

export function ProgramsPage({ initialFilter = 'mind', onNavigate, onSelectTopic }) {
  const [activeFilter, setActiveFilter] = useState(initialFilter || 'mind');

  useEffect(() => {
    setActiveFilter(initialFilter || 'mind');
  }, [initialFilter]);

  const filtered = activeFilter === 'mind'
    ? programFormats
    : programFormats.filter((p) => p.category === activeFilter);

  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container page-hero-narrow">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Programok</span>
          </div>
          <span className="eyebrow">Közös élmények</span>
          <h1>Programok és találkozási formátumok</h1>
          <p className="section-lead">
            Népkör, Tematikus esték és gyakorlati Élményműhelyek, Elvonulások és külhoni programok.
            Mindegyik részvételi, emberi léptékű és ideológiamentes találkozásra épül.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {upcomingPrograms.length === 0 && (
            <div className="callout-box" style={{ marginBottom: '2.5rem' }}>
              <span className="status-pill" style={{ marginBottom: '0.5rem' }}>
                <span className="status-dot" aria-hidden="true" />
                Hamarosan
              </span>
              <h4>Jelenleg nincs meghirdetett nyitott időpont</h4>
              <p>
                Nem tüntetünk fel fiktív dátumokat, helyszíneket vagy árakat. Az alábbiakban
                megismerheted a készülő formátumokat, és jelezheted, melyik érdekel — amint
                véglegesedik az első alkalom, értesítünk.
              </p>
            </div>
          )}

          {/* Filter pills */}
          <div className="filter-bar" role="tablist" aria-label="Programformátum szűrő">
            {programCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.id}
                className={`filter-pill ${activeFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {filtered.map((prog) => (
              <article className="program-card" key={prog.id} id={prog.id}>
                <div className="program-card-top">
                  <span className="eyebrow" style={{ margin: 0 }}>{prog.categoryLabel}</span>
                  <span className="status-pill">
                    <span className="status-dot" aria-hidden="true" />
                    {prog.status}
                  </span>
                </div>

                <h2>{prog.name}</h2>
                <p className="section-lead" style={{ marginBottom: '0.75rem' }}>{prog.tagline}</p>
                <p>{prog.summary}</p>

                <div className="program-detail-grid">
                  <div>
                    <div className="detail-block-label">Kinek szól?</div>
                    <p className="detail-block-text">{prog.whoFor}</p>
                  </div>
                  <div>
                    <div className="detail-block-label">Milyen helyzetben releváns?</div>
                    <p className="detail-block-text">{prog.situations}</p>
                  </div>
                  <div>
                    <div className="detail-block-label">Mit csinálunk?</div>
                    <p className="detail-block-text">{prog.whatWeDo}</p>
                  </div>
                  <div>
                    <div className="detail-block-label">Forma és időtartam</div>
                    <p className="detail-block-text">{prog.durationFormat}</p>
                  </div>
                  <div>
                    <div className="detail-block-label">Keretek</div>
                    <p className="detail-block-text">{prog.frames}</p>
                  </div>
                  <div>
                    <div className="detail-block-label">Mire nem való?</div>
                    <p className="detail-block-text">{prog.notFor}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-ink-soft)', margin: 0 }}>
                    {prog.statusDetail}
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onSelectTopic(`${prog.name} (előzetes érdeklődés)`)}
                  >
                    Érdeklődöm: {prog.name}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
