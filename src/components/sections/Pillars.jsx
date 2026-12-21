import React, { useState } from 'react';
import { pillarsData } from '../../data/pillarsData';
import { BodyIcon, MindIcon, ShieldIcon, SoulIcon } from '../common/Icons';

export function Pillars() {
  const [activeTabId, setActiveTabId] = useState(1);

  const activePillar = pillarsData.find(p => p.id === activeTabId) || pillarsData[0];

  const renderPracticeIcon = (id) => {
    switch (id) {
      case 1:
        return <BodyIcon width={20} height={20} />;
      case 2:
        return <MindIcon width={20} height={20} />;
      case 3:
        return <ShieldIcon width={20} height={20} />;
      case 4:
        return <SoulIcon width={20} height={20} />;
      default:
        return <BodyIcon width={20} height={20} />;
    }
  };

  return (
    <section className="section pillars-section" id="pillerek">
      <div className="container">
        <div className="section-head text-center">
          <span className="section-tag">Módszertani Rendszer</span>
          <h2 className="section-title">A Népi Integrál Munkamodell Négy Pillére</h2>
          <p className="section-lead">
            A szakdolgozat gyakorlati fejezeteire épülő megközelítés: hogyan válnak népi hagyományaink élő, mindennapi önismereti és életmódbeli erőforrássá az integrál szemlélet tükrében.
          </p>
        </div>

        <div className="pillars-wrapper">
          {/* Tabs */}
          <div className="pillars-nav" role="tablist" aria-label="4 Központi Pillér">
            {pillarsData.map((pillar) => {
              const isActive = pillar.id === activeTabId;
              return (
                <button
                  key={pillar.id}
                  className={`p-tab ${isActive ? 'active' : ''}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`pillar-${pillar.id}`}
                  id={`tab-${pillar.id}`}
                  onClick={() => setActiveTabId(pillar.id)}
                >
                  <span className="tab-index">0{pillar.id}</span>
                  <span className="tab-label">{pillar.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Pane */}
          <div className="pillars-content">
            <div
              className="pillar-pane active"
              id={`pillar-${activePillar.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activePillar.id}`}
            >
              <div className="pane-grid">
                <div className="pane-info">
                  <div className="pane-category">{activePillar.category}</div>
                  <h3 className="pane-title">{activePillar.title}</h3>
                  <p className="pane-lead">{activePillar.lead}</p>

                  <div className="pane-box">
                    <h4>{activePillar.dimensionTitle}</h4>
                    <p>{activePillar.dimensionDesc}</p>
                  </div>

                  <div className="pane-tags">
                    {activePillar.tags.map((tag, idx) => (
                      <span className="ptag" key={idx}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="pane-practice-card">
                  <div className="practice-header">
                    <span className="p-icon">{renderPracticeIcon(activePillar.id)}</span>
                    <h4>Gyakorlati Eszköztár</h4>
                  </div>
                  <ul className="practice-list">
                    {activePillar.practices.map((practice, pIdx) => (
                      <li key={pIdx}>
                        <strong>{practice.title}</strong> {practice.desc}
                      </li>
                    ))}
                  </ul>
                  <div className="practice-quote">
                    {activePillar.quote}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
