import React from 'react';
import { galleryTimelineEvents } from '../../data/galleryData';
import {
  LocationIcon,
  CircleIcon,
  MusicIcon,
  FlameIcon,
  ShieldIcon,
  StarIcon,
  CalendarIcon
} from '../common/Icons';

export function GalleryPage({ onNavigateHome }) {
  const renderGalleryEventIcon = (id) => {
    switch (id) {
      case 'kor-2026-tavasz':
        return <CircleIcon width={18} height={18} />;
      case 'tanchaz-2026-tel':
        return <MusicIcon width={18} height={18} />;
      case 'napfordulo-2025-tel':
        return <FlameIcon width={18} height={18} />;
      case 'oszi-archetípus-2025':
        return <ShieldIcon width={18} height={18} />;
      case 'nyari-tabor-2025':
        return <StarIcon width={18} height={18} />;
      default:
        return <CalendarIcon width={18} height={18} />;
    }
  };

  return (
    <div className="subpage-wrapper gallery-page">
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
          <span className="subpage-crumb">Főoldal / Galéria és Alkalmak</span>
        </div>

        {/* Header */}
        <div className="subpage-header text-center">
          <span className="section-tag">Közösségi Terek és Események</span>
          <h1 className="subpage-title">Alkalmak Idővonala</h1>
          <p className="subpage-lead">
            Betekintés a korábbi integrál megosztókörök, táncházi agyfélteke-szinkron műhelyek, 
            évköri elvonulások és szimbolikus csoportos folyamatok élményeibe.
          </p>
        </div>

        {/* Timeline */}
        <div className="gallery-timeline">
          {galleryTimelineEvents.map((item, index) => (
            <div className="gallery-event-card" key={item.id}>
              <div className="event-meta-sidebar">
                <span className="event-date-pill">{item.date}</span>
                <span className="event-season">{item.season}</span>
                <span className="event-loc">
                  <LocationIcon width={13} height={13} />
                  <span>{item.location}</span>
                </span>
              </div>

              <div className="event-content-main">
                <div className="event-badge-row">
                  <span className="event-icon-badge">{renderGalleryEventIcon(item.id)}</span>
                  <span className="event-category">{item.category}</span>
                </div>

                <h2 className="event-title">{item.title}</h2>
                <p className="event-desc">{item.desc}</p>

                <div className="event-highlights-box">
                  <h4>Kiemelt tapasztalások:</h4>
                  <ul>
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx}>
                        <span className="h-dot">✦</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="subpage-footer-cta text-center">
          <h3>Szeretnél részt venni a következő körben?</h3>
          <p>Csatlakozz a legközelebbi integrál körvezetéshez vagy műhelyhez.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onNavigateHome();
              setTimeout(() => {
                const el = document.getElementById('kapcsolat');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
          >
            Jelentkezés csoporthoz
          </button>
        </div>
      </div>
    </div>
  );
}
