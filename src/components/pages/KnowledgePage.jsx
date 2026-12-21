import React, { useState, useEffect } from 'react';
import { knowledgeCategories, knowledgeArticles } from '../../data/knowledgeData';

export function KnowledgePage({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('Mind');
  const [activeArticle, setActiveArticle] = useState(null);

  const filtered = selectedCategory === 'Mind'
    ? knowledgeArticles
    : knowledgeArticles.filter((a) => a.category === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    if (activeArticle) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeArticle]);

  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container page-hero-narrow">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Tudástár</span>
          </div>
          <span className="eyebrow">Magazin és háttérírások</span>
          <h1>Tudástár és archetípusok</h1>
          <p className="section-lead">
            Szerkesztett esszék a magyar szógyökökről, népmesék szimbolikájáról, a Világfa és a
            Tejút gondolati képeiről, valamint a személyiségtípusokról (MBTI, Enneagram).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Tudástár kategóriák">
            {knowledgeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filtered.map((article) => (
              <article className="article-card" key={article.id}>
                <div className="article-meta-row">
                  <span className="eyebrow" style={{ margin: 0 }}>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>{article.title}</h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--color-teal)', fontWeight: 500, marginBottom: '0.4rem' }}>
                  {article.subtitle}
                </p>
                <p style={{ fontSize: '0.93rem' }}>{article.summary}</p>
                <div className="article-tags">
                  {article.tags.map((tag) => (
                    <span className="tag-chip" key={tag}>#{tag}</span>
                  ))}
                </div>
                <div style={{ paddingTop: '0.75rem' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setActiveArticle(article)}
                  >
                    Teljes cikk olvasása →
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="callout-box" style={{ marginTop: '2.5rem' }}>
            <h4>Szerkesztőségi megjegyzés</h4>
            <p>
              A Tudástár írásai önismereti és kulturális gondolatébresztők — nem minősülnek
              pszichológiai vagy orvosi szakmai tájékoztatónak.
            </p>
          </div>
        </div>
      </section>

      {activeArticle && (
        <div className="modal-backdrop" onClick={() => setActiveArticle(null)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-article-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setActiveArticle(null)}
              aria-label="Cikk bezárása"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <span className="eyebrow">{activeArticle.category} · {activeArticle.readTime}</span>
            <h2 id="modal-article-title">{activeArticle.title}</h2>
            <p className="section-lead" style={{ marginBottom: '1.5rem' }}>{activeArticle.subtitle}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
              {activeArticle.content.map((p, idx) => (
                <p key={idx} style={{ color: 'var(--color-ink)', lineHeight: 1.75 }}>{p}</p>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
              <div className="article-tags" style={{ marginTop: 0, paddingTop: 0 }}>
                {activeArticle.tags.map((tag) => (
                  <span className="tag-chip" key={tag}>#{tag}</span>
                ))}
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setActiveArticle(null)}>
                Bezárás
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
