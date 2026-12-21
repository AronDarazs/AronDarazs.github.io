import React, { useState } from 'react';
import { LocationIcon, GraduationIcon, EmailIcon, InstagramIcon, PodcastIcon, SproutIcon } from '../common/Icons';

export function Contact({ selectedService, onServiceChange }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: selectedService || 'Integrál Tanácsadás és Önismeret',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // Sync if selectedService prop changes
  React.useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'service' && onServiceChange) {
      onServiceChange(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section contact-section" id="kapcsolat">
      <div className="container">
        <div className="contact-card-wrapper">
          <div className="contact-grid">
            <div className="contact-info-side">
              <span className="section-tag">Kapcsolat és Párbeszéd</span>
              <h2 className="section-title">Lépjünk Kapcsolatba</h2>
              <p className="contact-lead">
                Akár egyéni tanácsadás iránt érdeklődsz, akár a csoportos körvezetés vagy az élettani mérésekkel támogatott életmód lehetőségei szólítottak meg, nyitott figyelemmel várom a megkeresésedet.
              </p>

              <div className="contact-meta">
                <div className="meta-row">
                  <span className="m-icon"><LocationIcon width={18} height={18} /></span>
                  <div>
                    <strong>Helyszín</strong>
                    <span>Budapest (személyesen) és Online konzultációk</span>
                  </div>
                </div>
                <div className="meta-row">
                  <span className="m-icon"><GraduationIcon width={18} height={18} /></span>
                  <div>
                    <strong>Képesítés</strong>
                    <span>Integrál Akadémia: Integrál Tanácsadó és Körvezető</span>
                  </div>
                </div>
                <div className="meta-row">
                  <span className="m-icon"><EmailIcon width={18} height={18} /></span>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:darazs.aron@integralhagyomany.hu">darazs.aron@integralhagyomany.hu</a>
                  </div>
                </div>
                <div className="meta-row">
                  <span className="m-icon"><InstagramIcon width={18} height={18} /></span>
                  <div>
                    <strong>Instagram</strong>
                    <a href="https://www.instagram.com/arondarazs.integral" target="_blank" rel="noopener noreferrer">@arondarazs.integral</a>
                  </div>
                </div>
                <div className="meta-row">
                  <span className="m-icon"><PodcastIcon width={18} height={18} /></span>
                  <div>
                    <strong>Podcast és Média</strong>
                    <span>Spotify, Apple Podcasts és YouTube</span>
                  </div>
                </div>
              </div>

              <div className="contact-manifesto">
                <p>
                  „A valódi integráció ott kezdődik, ahol a szív melegsége, a test bölcsessége és az értelem tisztasága találkozik.”
                </p>
              </div>
            </div>

            <div className="contact-form-side">
              {!submitted ? (
                <form className="bespoke-form" id="mainContactForm" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="cName">Teljes Neved *</label>
                    <input
                      type="text"
                      id="cName"
                      name="name"
                      required
                      placeholder="pl. Kovács Katalin"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="cEmail">Email Címed *</label>
                    <input
                      type="email"
                      id="cEmail"
                      name="email"
                      required
                      placeholder="pl. katalin@pelda.hu"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="cService">Érdeklődés Fókusza</label>
                    <select
                      id="cService"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="Integrál Tanácsadás és Önismeret">Integrál Tanácsadás és Önismeret (Egyéni kísérés)</option>
                      <option value="Integrál Körvezetés">Integrál Körvezetés (Csoportos megosztókör)</option>
                      <option value="Archetípusok és Hagyományos Műveltség">Archetípusok és Hagyományos Műveltség</option>
                      <option value="Biofeedback és HRV Adatelemzés">Biofeedback és HRV Adatelemzés (Hamarosan, előzetes érdeklődés)</option>
                      <option value="Egyéb Kérdés / Kapcsolat">Egyéb kérdés / Kapcsolatfelvétel</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="cMessage">Üzenet vagy aktuális élethelyzet leírása</label>
                    <textarea
                      id="cMessage"
                      name="message"
                      rows="4"
                      placeholder="Írd le röviden, mi az a belső kérdés vagy téma, amivel most foglalkozol..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    <span>Üzenet Küldése</span>
                    <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </form>
              ) : (
                <div className="form-success-message active" id="formSuccessMessage">
                  <div className="s-icon-large">
                    <SproutIcon width={44} height={44} />
                  </div>
                  <h3>Köszönöm a megkeresésedet!</h3>
                  <p>Üzenetedet megkaptam. Hamarosan, legkésőbb 1-2 munkanapon belül személyesen válaszolok.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
