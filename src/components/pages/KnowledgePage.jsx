import React, { useEffect, useRef, useState } from 'react';
import { knowledgeCategories, knowledgeArticles } from '../../data/knowledgeData';

export function KnowledgePage({ onNavigate, selectedArticleSlug }) {
  const [selectedCategory, setSelectedCategory] = useState('Összes');
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const activeArticle = knowledgeArticles.find((article) => article.slug === selectedArticleSlug) || null;

  const filtered = selectedCategory === 'Összes'
    ? knowledgeArticles
    : knowledgeArticles.filter((article) => article.category === selectedCategory);

  useEffect(() => {
    if (!activeArticle) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    closeButtonRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onNavigate('tudastar');
        return;
      }

      if (event.key === 'Tab') {
        const focusable = modalRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [activeArticle?.slug, onNavigate]);

  return (
    <div className="tk-page tk-knowledge-page">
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
            Írások a magyar kultúra és nyelv szimbolikus rétegeiről, a népmesék képeiről,
            valamint az önismerethez kapcsolódó különböző szemléletekről és tipológiákról.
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
                  <a
                    className="btn btn-secondary btn-sm"
                    href={`/tudastar/${article.slug}/`}
                  >
                    Teljes cikk olvasása →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeArticle && (
        <div className="modal-backdrop" onClick={() => onNavigate('tudastar')}>
          <div
            className="modal-card"
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-article-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close-btn"
              onClick={() => onNavigate('tudastar')}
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

            {activeArticle.editorialNote && (
              <div className="callout-box" style={{ marginBottom: '1.5rem' }}>
                <p>{activeArticle.editorialNote}</p>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
              {activeArticle.content.map((paragraph, index) => (
                <p key={index} style={{ color: 'var(--color-ink)', lineHeight: 1.75 }}>{paragraph}</p>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
              <div className="article-tags" style={{ marginTop: 0, paddingTop: 0 }}>
                {activeArticle.tags.map((tag) => (
                  <span className="tag-chip" key={tag}>#{tag}</span>
                ))}
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('tudastar')}>
                Bezárás
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
