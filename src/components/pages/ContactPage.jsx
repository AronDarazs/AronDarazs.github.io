import React from 'react';
import { brandConfig } from '../../config/brand';

export function ContactPage({ onNavigate }) {
  const phone = brandConfig.phone?.trim();

  return (
    <div className="tk-page">
      <section className="page-hero">
        <div className="container page-hero-narrow">
          <div className="breadcrumb">
            <button type="button" onClick={() => onNavigate('home')}>Kezdőlap</button>
            <span>/</span>
            <span>Kapcsolat</span>
          </div>
          <span className="eyebrow">Kapcsolat és első találkozás</span>
          <h1>Kapcsolat</h1>
          <p className="section-lead">
            Egyéni önismereti kísérés vagy közösségi programok kapcsán {phone ? 'e-mailben és telefonon is elérsz.' : 'e-mailben kereshetsz.'}
            Általában 1–2 munkanapon belül válaszolok.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container-narrow">
          <div className="card">
            <h2>Elérhetőségek</h2>
            <div className="contact-meta-list">
              <div className="contact-meta-row">
                <span className="contact-meta-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <div>
                  <strong>E-mail</strong>
                  <a href={`mailto:${brandConfig.email}`}>{brandConfig.email}</a>
                </div>
              </div>

              {phone && (
                <div className="contact-meta-row">
                  <span className="contact-meta-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.94a16 16 0 0 0 6 6l1.31-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <div>
                    <strong>Telefon</strong>
                    <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
