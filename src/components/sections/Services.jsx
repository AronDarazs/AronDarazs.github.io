import React, { useState } from 'react';
import { servicesData, consultationProcessSteps } from '../../data/servicesData';
import { usePreferences } from '../../context/PreferencesContext';
import { CompassIcon, CircleIcon, SproutIcon, PulseIcon } from '../common/Icons';

export function Services({ onSelectService, selectedService }) {
  const { preferences } = usePreferences();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activeStep = consultationProcessSteps[activeStepIndex] || consultationProcessSteps[0];

  const renderServiceIcon = (id) => {
    switch (id) {
      case 'individual':
        return <CompassIcon width={24} height={24} />;
      case 'circle':
        return <CircleIcon width={24} height={24} />;
      case 'folklore':
        return <SproutIcon width={24} height={24} />;
      case 'tech':
        return <PulseIcon width={24} height={24} />;
      default:
        return <CompassIcon width={24} height={24} />;
    }
  };

  const handleApplyClick = (e) => {
    e.preventDefault();
    const contactEl = document.querySelector('#kapcsolat');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section services-section" id="szolgaltatasok">
      <div className="container">
        <div className="section-head text-center">
          <span className="section-tag">Együttműködés</span>
          <h2 className="section-title">Személyes Szolgáltatások</h2>
          <p className="section-lead">
            Az önismereti kísérés nálam nem előre gyártott sémák követése, hanem személyre szabott, biztonságos és megtartó folyamat.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="services-grid">
          {servicesData.map((service) => {
            const isSelected = selectedService === service.name;
            const isComingSoon = service.isComingSoon;

            return (
              <div
                key={service.id}
                className={`service-card ${service.featured ? 'featured' : ''} ${isSelected ? 'selected' : ''} ${isComingSoon ? 'coming-soon' : ''}`}
              >
                {service.featured && service.featuredBadge && !isSelected && (
                  <div className="featured-badge">{service.featuredBadge}</div>
                )}
                {isComingSoon && (
                  <div className="coming-soon-badge">Hamarosan</div>
                )}
                {isSelected && (
                  <div className="selected-badge">✓ Kiválasztva</div>
                )}

                <div className="service-icon-box">
                  <span className="s-icon">{renderServiceIcon(service.id)}</span>
                </div>

                <div className="service-body">
                  <span className="service-type">{service.type}</span>
                  <h3 className="service-name">{service.name}</h3>
                  <p className="service-desc">{service.desc}</p>

                  <ul className="service-features">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx}>
                        <span className="bullet">✦</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-footer">
                    <button
                      type="button"
                      disabled={isComingSoon}
                      className={`btn ${service.featured ? 'btn-primary' : 'btn-secondary'} btn-block`}
                      onClick={() => !isComingSoon && onSelectService && onSelectService(service.name)}
                      title={isComingSoon ? 'Ez a szolgáltatás jelenleg előkészület alatt áll.' : ''}
                    >
                      {isComingSoon
                        ? 'Hamarosan elérhető'
                        : (isSelected ? 'Kiválasztva az űrlapon ✓' : service.buttonText)}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Blueprint Block (Original consultation roadmap UX) */}
        <div className="services-guidelines">
          <div className="guidelines-head text-center">
            <span className="section-tag">A Kísérés Útmutatója</span>
            <h3 className="guidelines-title">Együttműködésünk Lépései és Irányelvei</h3>
            <p className="guidelines-lead">
              Átlátható keretek, kölcsönös bizalom és tiszta határok: így épül fel az integrál folyamat az első beszélgetéstől a tartós belső rendeződésig.
            </p>
          </div>

          {/* Step Selector Pills */}
          <div className="process-nav-bar" role="tablist" aria-label="Folyamat lépéseinek választója">
            {consultationProcessSteps.map((stepItem, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={stepItem.step}
                  role="tab"
                  aria-selected={isActive}
                  className={`process-nav-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveStepIndex(idx)}
                >
                  <span className="p-num">{stepItem.step}</span>
                  <span className="p-tag">{stepItem.tag}</span>
                </button>
              );
            })}
          </div>

          {/* Active Blueprint Stage Card */}
          <div className="process-stage-card" key={activeStep.step}>
            <div className="stage-header-row">
              <div className="stage-meta">
                <span className="stage-step-badge">{activeStep.step}. Állomás</span>
                <span className="stage-tag-badge">{activeStep.tag}</span>
              </div>
              <h4 className="stage-title">{activeStep.title}</h4>
              <p className="stage-lead">{activeStep.lead}</p>
            </div>

            <div className="stage-content-grid">
              <div className="stage-desc-col">
                <p className="stage-desc-text">{activeStep.desc}</p>
                {activeStep.quote && (
                  <blockquote className="stage-quote">
                    {activeStep.quote}
                  </blockquote>
                )}
              </div>

              <div className="stage-points-col">
                <h5 className="points-col-title">Főbb támpontok ebben a szakaszban:</h5>
                <div className="stage-points-list">
                  {activeStep.points.map((pt, pIdx) => (
                    <div className="stage-point-row" key={pIdx}>
                      <span className="point-bullet">✦</span>
                      <div className="point-text">
                        <strong className="point-label">{pt.label}</strong>
                        <span className="point-detail">{pt.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage Footer Controls */}
            <div className="stage-footer-bar">
              <div className="stage-nav-controls">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex(prev => Math.max(0, prev - 1))}
                >
                  ← Előző lépés
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={activeStepIndex === consultationProcessSteps.length - 1}
                  onClick={() => setActiveStepIndex(prev => Math.min(consultationProcessSteps.length - 1, prev + 1))}
                >
                  Következő lépés →
                </button>
              </div>

              <a href="#kapcsolat" className="stage-cta-link" onClick={handleApplyClick}>
                Időpontot egyeztetek az első ülésre →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
