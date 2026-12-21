import React from 'react';
import { digitalLabProjects } from '../../data/mediaData';

export function DigitalLabPage({ onNavigate, onSelectTopic }) {
  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container page-hero-narrow">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Digitális műhely</span>
          </div>
          <span className="eyebrow">Fejlesztési és validációs projektek</span>
          <h1>Digitális műhely</h1>
          <p className="section-lead">
            Szoftverfejlesztői háttérből hozott, korai szakaszban lévő digitális eszközötletek.
            Egyik sem kész alkalmazás vagy aktív előfizetéses szolgáltatás — őszintén,
            kísérleti státuszban mutatjuk be őket.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {digitalLabProjects.map((proj) => (
              <article className="card" key={proj.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                  <span className="eyebrow" style={{ margin: 0 }}>{proj.tag}</span>
                  <span className="status-pill status-pill-teal">{proj.status}</span>
                </div>
                <h3>{proj.title}</h3>
                <p style={{ fontSize: '0.94rem', marginBottom: '1rem' }}>{proj.desc}</p>
                <p style={{ fontSize: '0.84rem', color: 'var(--color-ink-soft)', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px dashed var(--border-subtle)' }}>
                  {proj.note}
                </p>
              </article>
            ))}
          </div>

          <hr className="divider-line" />

          {/* Explicitly illustrative diagram replacing removed fake HRV/sleep dashboard */}
          <div className="card-sand">
            <span className="status-pill" style={{ marginBottom: '0.75rem' }}>
              Illusztratív vázlat · nem valós adat
            </span>
            <h3>Hogyan gondolkodunk a négy nézőpontú naplózásról?</h3>
            <p style={{ maxWidth: '720px' }}>
              A korábbi weboldalon szereplő HRV- és alvásértékeket tartalmazó műszerfalat eltávolítottuk,
              hogy ne keltsen orvosi vagy mérési szolgáltatás benyomást. Az alábbi vázlat kizárólag
              annak a szemléleti elvnek az illusztrációja, hogyan lehetne egy jövőbeli önreflexiós
              eszközben egyben látni a négy életterületet:
            </p>
            <div className="illustrative-grid">
              <div className="illustrative-cell">
                <strong>Belső élmény (Én)</strong>
                <span>Rövid napi jegyzet: mi foglalkoztatott ma leginkább?</span>
              </div>
              <div className="illustrative-cell">
                <strong>Testi tapasztalat</strong>
                <span>Saját érzet: pihentető / feszült / energikus (nem diagnózis).</span>
              </div>
              <div className="illustrative-cell">
                <strong>Kapcsolatok (Mi)</strong>
                <span>Egy mondat a mai fontos beszélgetésekről, határokról.</span>
              </div>
              <div className="illustrative-cell">
                <strong>Környezet és ritmus</strong>
                <span>Hol, mennyi időt, milyen tempóban töltöttem ma?</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelectTopic('Digitális műhely / visszajelzés vagy együttműködés')}
            >
              Ötleted vagy visszajelzésed van? Írj!
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
