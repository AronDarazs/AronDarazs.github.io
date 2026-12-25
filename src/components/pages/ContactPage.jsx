import React, { useState, useEffect } from 'react';
import { brandConfig } from '../../config/brand';
import { socialChannels } from '../../data/mediaData';
import { InstagramIcon, TikTokIcon } from '../common/Icons';

const socialIcons = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon
};

const topicOptions = [
  'Egyéni útitárs',
  'Közösségi alkalmak / előzetes érdeklődés',
  'Egyéb kérdés'
];

export function ContactPage({ selectedTopic = 'Egyéni útitárs', onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: selectedTopic || 'Egyéni útitárs',
    message: ''
  });
  const [copied, setCopied] = useState('');
  const [openedMail, setOpenedMail] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setForm((prev) => ({ ...prev, topic: selectedTopic }));
    }
  }, [selectedTopic]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailText = () => {
    const subject = `[${brandConfig.name}] ${form.topic}, ${form.name || 'Érdeklődő'}`;
    const body = [
      `Név: ${form.name || '-'}`,
      `Válasz e-mail: ${form.email || '-'}`,
      `Téma: ${form.topic}`,
      '',
      form.message || '(Nincs külön üzenet megadva.)'
    ].join('\n');
    return { subject, body };
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const { subject, body } = buildMailText();
    const href = `mailto:${brandConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpenedMail(true);
    window.location.href = href;
  };

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(''), 2500);
    } catch {
      setCopied('A másolás nem sikerült, jelöld ki kézzel.');
    }
  };

  const currentOptions = topicOptions.includes(form.topic)
    ? topicOptions
    : [form.topic, ...topicOptions];

  const activeSocialChannels = socialChannels.filter(
    (channel) => channel.available && channel.url && socialIcons[channel.id]
  );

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
          <h1>Írj pár sort</h1>
          <p className="section-lead">
            Egyéni kísérés vagy közösségi alkalom kapcsán is írhatsz. Amint lehet, válaszolok.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2>Elérhetőségek és keretek</h2>
              <p>
                Az űrlap kitöltése után a saját levelezőprogramod nyílik meg az előre kitöltött
                levéllel. Az e-mail-címet egy kattintással is kimásolhatod.
              </p>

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
                    <div style={{ marginTop: '0.35rem' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleCopy(brandConfig.email, 'E-mail-cím kimásolva.')}
                      >
                        Cím másolása
                      </button>
                    </div>
                  </div>
                </div>

                {brandConfig.phone && (
                  <div className="contact-meta-row">
                    <span className="contact-meta-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.05 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <strong>Telefon</strong>
                      <a href={`tel:${brandConfig.phone.replace(/[^\\d+]/g, '')}`}>{brandConfig.phone}</a>
                    </div>
                  </div>
                )}

                <div className="contact-meta-row">
                  <span className="contact-meta-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <strong>Helyszín</strong>
                    <span>{brandConfig.location}</span>
                  </div>
                </div>

                <div className="contact-meta-row">
                  <span className="contact-meta-icon" aria-hidden="true">
                    <InstagramIcon width={18} height={18} />
                  </span>
                  <div>
                    <strong>Közösségi profilok</strong>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.35rem' }}>
                      {activeSocialChannels.map((channel) => {
                        const Icon = socialIcons[channel.id];
                        return (
                          <a
                            key={channel.id}
                            href={channel.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${channel.name} profil megnyitása új lapon`}
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                          >
                            <Icon width={18} height={18} />
                            <span>{channel.name}</span>
                            <span>{channel.handle}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-card">
              <h3 style={{ marginBottom: '0.35rem' }}>Üzenet előkészítése</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Elég pár sort írnod arról, mivel kapcsolatban keresel.
                Az oldal nem küldi el automatikusan az üzenetet. A levelezőprogramodban még a Küldésre kell kattintanod.
              </p>

              <form onSubmit={handleMailtoSubmit}>
                <div className="form-group">
                  <label htmlFor="tk-name">Neved *</label>
                  <input
                    id="tk-name"
                    name="name"
                    type="text"
                    required
                    placeholder="pl. Kovács Eszter"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="tk-email">E-mail-címed *</label>
                  <input
                    id="tk-email"
                    name="email"
                    type="email"
                    required
                    placeholder="pl. eszter@pelda.hu"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="tk-topic">Téma</label>
                  <select
                    id="tk-topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                  >
                    {currentOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="tk-message">Rövid üzenet *</label>
                  <textarea
                    id="tk-message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Pár mondatban: mi foglalkoztat most, vagy melyik program érdekel..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-actions-row">
                  <button type="submit" className="btn btn-primary">
                    Megnyitás levelezőben
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      const { subject, body } = buildMailText();
                      handleCopy(`Tárgy: ${subject}\n\n${body}`, 'Az üzenet szövege kimásolva.');
                    }}
                  >
                    Üzenet másolása
                  </button>
                </div>

                {openedMail && (
                  <div className="callout-box" style={{ marginTop: '1.25rem' }}>
                    <h4>Levelezőprogram megnyitása elindítva</h4>
                    <p>
                      Ha nem nyílt meg automatikusan a leveleződ, másold ki az üzenetet a fenti
                      gombbal, és küldd el ide: <strong>{brandConfig.email}</strong>.
                    </p>
                  </div>
                )}

                {copied && (
                  <p role="status" style={{ marginTop: '0.85rem', fontSize: '0.88rem', color: 'var(--color-forest)', fontWeight: 600 }}>
                    {copied}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
