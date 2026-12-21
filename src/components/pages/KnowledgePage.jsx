import React, { useState } from 'react';
import { knowledgeCategories, knowledgeArticles } from '../../data/knowledgeData';
import {
  TreeIcon,
  StarIcon,
  TarotIcon,
  SproutIcon,
  MindIcon,
  ShieldIcon,
  BookIcon,
  CloseIcon
} from '../common/Icons';

export function KnowledgePage({ onNavigateHome }) {
  const [selectedCategory, setSelectedCategory] = useState("Mind");
  const [activeArticle, setActiveArticle] = useState(null);

  const filteredArticles = selectedCategory === "Mind"
    ? knowledgeArticles
    : knowledgeArticles.filter(a => a.category === selectedCategory);

  const renderKnowledgeIcon = (id, isLarge = false) => {
    const size = isLarge ? 28 : 20;
    switch (id) {
      case 'vilagfa':
        return <TreeIcon width={size} height={size} />;
      case 'tejut':
        return <StarIcon width={size} height={size} />;
      case 'tarot':
        return <TarotIcon width={size} height={size} />;
      case 'vezergyokok':
        return <SproutIcon width={size} height={size} />;
      case 'tipustanok':
        return <MindIcon width={size} height={size} />;
      case 'sarkany-es-taltos':
        return <ShieldIcon width={size} height={size} />;
      default:
        return <BookIcon width={size} height={size} />;
    }
  };

  return (
    <div className="subpage-wrapper knowledge-page">
      <div className="container subpage-container">
        {/* Back navigation */}
        <div className="subpage-nav-bar">
          <button
            type="button"
            className="btn btn-secondary btn-sm subpage-back-btn"
            onClick={onNavigateHome}
          >
            ← Vissza a Főoldalra
          </button>
          <span className="subpage-crumb">Főoldal / Tudástár és Archetípusok</span>
        </div>

        {/* Header */}
        <div className="subpage-header text-center">
          <span className="section-tag">Önismereti és Szimbolikus Tudástár</span>
          <h1 className="subpage-title">Archetípusok és Bölcselet</h1>
          <p className="subpage-lead">
            Írások és mélyebb összefüggések a Világfa kozmológiájáról, a Tejút szakrális útjáról, 
            a Tarot lélektanáról, a 7 magyar vezérgyökről és a személyiségtípusokról (MBTI, Enneagram).
          </p>
        </div>

        {/* Category Filters */}
        <div className="knowledge-filter-bar">
          {knowledgeCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`k-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="knowledge-grid">
          {filteredArticles.map((article) => (
            <article className="knowledge-card" key={article.id}>
              <div className="k-card-head">
                <span className="k-icon">{renderKnowledgeIcon(article.id)}</span>
                <span className="k-category">{article.category}</span>
                <span className="k-read-time">{article.readTime}</span>
              </div>

              <div className="k-card-body">
                <h2 className="k-title">{article.title}</h2>
                <p className="k-subtitle">{article.subtitle}</p>
                <p className="k-summary">{article.summary}</p>

                <div className="k-tags-row">
                  {article.tags.map((tag, tIdx) => (
                    <span className="k-tag" key={tIdx}>#{tag}</span>
                  ))}
                </div>
              </div>

              <div className="k-card-footer">
                <button
                  type="button"
                  className="btn btn-sm btn-secondary k-read-btn"
                  onClick={() => setActiveArticle(article)}
                >
                  Elolvasom a teljes cikket &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Full Article Modal */}
        {activeArticle && (
          <div className="article-modal-backdrop" onClick={() => setActiveArticle(null)}>
            <div
              className="article-modal-card"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActiveArticle(null)}
                aria-label="Bezárás"
              >
                <CloseIcon width={16} height={16} />
              </button>

              <div className="modal-header">
                <div className="modal-meta-row">
                  <span className="k-icon-large">{renderKnowledgeIcon(activeArticle.id, true)}</span>
                  <div>
                    <span className="k-category">{activeArticle.category}</span>
                    <span className="k-read-time"> • {activeArticle.readTime}</span>
                  </div>
                </div>
                <h2 id="modal-title" className="modal-title">{activeArticle.title}</h2>
                <p className="modal-subtitle">{activeArticle.subtitle}</p>
              </div>

              <div className="modal-body-content">
                {activeArticle.content.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              <div className="modal-footer">
                <div className="k-tags-row">
                  {activeArticle.tags.map((tag, tIdx) => (
                    <span className="k-tag" key={tIdx}>#{tag}</span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setActiveArticle(null)}
                >
                  Bezárás
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
