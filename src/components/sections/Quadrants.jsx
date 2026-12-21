import React, { useState } from 'react';
import { quadrantsData } from '../../data/quadrantsData';

export function Quadrants() {
  const [activeQuad, setActiveQuad] = useState('ul');

  return (
    <section className="section quadrants-section" id="kvadransok">
      {/* Minimalist Background Animation (AQAL Coordinate Mandala) */}
      <div className="quadrants-bg-ornament" aria-hidden="true">
        <svg viewBox="0 0 600 600" className="quad-ornament-spin">
          {/* Concentric subtle rings */}
          <circle cx="300" cy="300" r="280" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" opacity="0.4" />
          <circle cx="300" cy="300" r="210" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <circle cx="300" cy="300" r="140" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />
          <circle cx="300" cy="300" r="70" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <circle cx="300" cy="300" r="4" fill="currentColor" opacity="0.7" />

          {/* Coordinate Crosshairs representing the 4 AQAL quadrants */}
          <line x1="30" y1="300" x2="570" y2="300" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" opacity="0.45" />
          <line x1="300" y1="30" x2="300" y2="570" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" opacity="0.45" />

          {/* 4 Quadrant markers / delicate corner rays */}
          {[45, 135, 225, 315].map((angle, i) => (
            <g key={i} transform={`rotate(${angle} 300 300)`}>
              <path
                d="M300 90 C315 160, 315 210, 300 300 C285 210, 285 160, 300 90 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.35"
              />
              <circle cx="300" cy="90" r="3.5" fill="currentColor" opacity="0.6" />
              <circle cx="300" cy="140" r="2.5" fill="currentColor" opacity="0.4" />
            </g>
          ))}
        </svg>
      </div>

      <div className="quadrants-ambient-glow" aria-hidden="true" />

      <div className="container">
        <div className="section-head text-center">
          <span className="section-tag">AQAL Integrál Rendszer</span>
          <h2 className="section-title">A 4 Kvadráns és a Hagyomány</h2>
          <p className="section-lead">
            Ken Wilber modellje megmutatja, hogy a valóság minden pillanatban 4 nézőpontból nyilvánul meg egyszerre: 
            a belső megélések, a testi működés, a közösségi kultúra és a természeti-társadalmi rendszerek szerves egységében.
          </p>
        </div>

        {/* 4 Quadrants Clean Card Grid */}
        <div className="quadrant-interactive-board">
          <div className="quad-grid">
            {Object.values(quadrantsData).map((quad) => {
              const isActive = activeQuad === quad.id;
              return (
                <div
                  key={quad.id}
                  className={`quad-box quad-${quad.id} ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveQuad(quad.id)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setActiveQuad(quad.id);
                    }
                  }}
                >
                  <div className="quad-corner-tag">{quad.cornerTag}</div>
                  <h3 className="quad-box-title">{quad.title}</h3>
                  <p className="quad-box-subtitle">{quad.subtitle}</p>

                  <div className="quad-details">
                    {quad.aspects.map((aspect, idx) => (
                      <div className="q-aspect" key={idx}>
                        <strong>{aspect.label}</strong> {aspect.text}
                      </div>
                    ))}
                  </div>

                  <div className="quad-badge">{quad.badge}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
