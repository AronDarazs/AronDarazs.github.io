import React, { useState } from 'react';
import { integralBasicsData } from '../../data/aboutData';
import { AqalIcon, SpeechIcon, CircleIcon } from '../common/Icons';

export function IntegralBasics({ onNavigate }) {
  const [activePillarId, setActivePillarId] = useState('integral');

  const activePillar = integralBasicsData.find((p) => p.id === activePillarId) || integralBasicsData[0];

  const renderPillarIcon = (id) => {
    switch (id) {
      case 'integral':
        return <AqalIcon width={18} height={18} />;
      case 'communication':
        return <SpeechIcon width={18} height={18} />;
      case 'circle':
        return <CircleIcon width={18} height={18} />;
      default:
        return <AqalIcon width={18} height={18} />;
    }
  };

  const handleCtaClick = (e, target) => {
    e.preventDefault();
    if (target.startsWith('#/')) {
      const view = target.replace('#/', '');
      if (onNavigate) onNavigate(view);
    } else {
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="section integral-basics-section" id="integral-alapok">
      <div className="container">
        <div className="section-head text-center">
          <span className="section-tag">Rólam és Szemléletem</span>
          <h2 className="section-title">Az Integrál Út és Módszertan</h2>
          <p className="section-lead">
            Nem merev szabályok szerint dolgozom: három egymást kiegészítő szemléleti pillér adja azt a tágas teret, 
            amelyben a személyiség minden dimenziója biztonságban bontakozhat ki.
          </p>
        </div>

        {/* Interactive Segmented Selector */}
        <div className="pillar-selector-container">
          <div className="pillar-pills-bar" role="tablist" aria-label="Módszertani pillérek választója">
            {integralBasicsData.map((item) => {
              const isActive = item.id === activePillarId;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={isActive}
                  className={`pillar-pill-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActivePillarId(item.id)}
                >
                  <span className="pill-icon">{renderPillarIcon(item.id)}</span>
                  <span className="pill-title">{item.tabTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feature Showcase Showcase Pane */}
        <div className="pillar-showcase-panel" key={activePillar.id}>
          <div className="showcase-main-col">
            <div className="showcase-header-row">
              <span className="showcase-badge">{activePillar.tag}</span>
            </div>

            <h3 className="showcase-title">{activePillar.title}</h3>
            <p className="showcase-lead">{activePillar.lead}</p>
            <p className="showcase-desc">{activePillar.desc}</p>

            {activePillar.quote && (
              <blockquote className="showcase-quote">
                {activePillar.quote}
              </blockquote>
            )}

            {activePillar.cta && (
              <div className="showcase-cta-row">
                <a
                  href={activePillar.cta.target}
                  className="btn btn-secondary showcase-cta-btn"
                  onClick={(e) => handleCtaClick(e, activePillar.cta.target)}
                >
                  {activePillar.cta.label}
                </a>
              </div>
            )}
          </div>

          <div className="showcase-benefits-col">
            <div className="benefits-header">
              <span className="b-tag">A gyakorlatban</span>
              <h4 className="b-title">Hogyan támogat a közös munka során?</h4>
            </div>

            <div className="benefits-list">
              {activePillar.benefits.map((benefit, bIdx) => (
                <div className="benefit-card" key={bIdx}>
                  <div className="benefit-icon-box">
                    <span className="benefit-bullet">✦</span>
                  </div>
                  <div className="benefit-text">
                    <strong className="benefit-name">{benefit.title}</strong>
                    <p className="benefit-desc">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
