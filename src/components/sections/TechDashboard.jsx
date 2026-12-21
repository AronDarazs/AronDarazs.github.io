import React from 'react';
import { MindIcon, PulseIcon, SpeechIcon, AqalIcon } from '../common/Icons';

export function TechDashboard() {
  return (
    <section className="section tech-section" id="biofeedback">
      <div className="container">
        <div className="section-head text-center">
          <span className="section-tag">Élettani Visszajelzés és Okoseszközök</span>
          <h2 className="section-title">A Négy Kvadráns és Élettani Mérések</h2>
          <p className="section-lead">
            Az okoseszközök (okosóra, intelligens gyűrű) élettani adatai és az integrál elmélet négy kvadránsa
            együttesen segítenek tisztán látni a mindennapi terhelést és regenerációt. Így kapcsolódik össze
            a belső megélés a kézzelfogható testi valósággal.
          </p>
        </div>

        <div className="tech-dashboard-grid">
          {/* Upper Left - Inner State */}
          <div className="tech-card">
            <div className="tech-card-header">
              <span className="tech-icon"><MindIcon width={20} height={20} /></span>
              <h3>Bal Felső (Én)</h3>
            </div>
            <p className="tech-card-subtitle">Belső Megélés és Gondolatok</p>
            <div className="tech-data-row">
              <span>Napi Érzelmi Tónus</span>
              <div className="tech-bar-container"><div className="tech-bar fill-green" style={{ width: '75%' }}></div></div>
            </div>
            <div className="tech-data-row">
              <span>Figyelem és Mentális Fókusz</span>
              <div className="tech-bar-container"><div className="tech-bar fill-yellow" style={{ width: '60%' }}></div></div>
            </div>
            <p className="tech-card-desc">Belső reflexiók, gondolati minták felismerése és a tudatos önvizsgálat eredményei.</p>
          </div>

          {/* Upper Right - Body/Data */}
          <div className="tech-card">
            <div className="tech-card-header">
              <span className="tech-icon"><PulseIcon width={20} height={20} /></span>
              <h3>Jobb Felső (Test)</h3>
            </div>
            <p className="tech-card-subtitle">Élettani Mérések</p>
            <div className="tech-data-row">
              <span>HRV (Szívritmus-variabilitás)</span>
              <span className="tech-value highlight-gold">68 ms</span>
            </div>
            <div className="tech-data-row">
              <span>Alvásminőség és pihenés</span>
              <span className="tech-value">82%</span>
            </div>
            <p className="tech-card-desc">Az idegrendszer nyugalmi állapota és a szervezet regenerációs képessége okoseszközök adatai alapján.</p>
          </div>

          {/* Lower Left - Relationships */}
          <div className="tech-card">
            <div className="tech-card-header">
              <span className="tech-icon"><SpeechIcon width={20} height={20} /></span>
              <h3>Bal Alsó (Mi)</h3>
            </div>
            <p className="tech-card-subtitle">Kapcsolatok és Kommunikáció</p>
            <div className="tech-data-row">
              <span>Tiszta Kommunikáció</span>
              <div className="tech-bar-container"><div className="tech-bar fill-green" style={{ width: '85%' }}></div></div>
            </div>
            <div className="tech-data-row">
              <span>Társas Feltöltődés</span>
              <div className="tech-bar-container"><div className="tech-bar fill-red" style={{ width: '40%' }}></div></div>
            </div>
            <p className="tech-card-desc">A mindennapi beszélgetések tisztasága, az egyértelmű határok és a valódi odafigyelés megélése.</p>
          </div>

          {/* Lower Right - Environment/System */}
          <div className="tech-card">
            <div className="tech-card-header">
              <span className="tech-icon"><AqalIcon width={20} height={20} /></span>
              <h3>Jobb Alsó (Rendszer)</h3>
            </div>
            <p className="tech-card-subtitle">Környezeti Terhelés</p>
            <div className="tech-data-row">
              <span>Munka / Képernyőidő</span>
              <span className="tech-value">9.5 óra</span>
            </div>
            <div className="tech-data-row">
              <span>Környezeti terhelés</span>
              <span className="tech-value highlight-red">Magas</span>
            </div>
            <p className="tech-card-desc">A munkakörnyezet, a képernyőhasználat és a mindennapi életritmus hatásai.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
