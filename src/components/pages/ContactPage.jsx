import React, { useState, useEffect } from 'react';
import { brandConfig } from '../../config/brand';

const topicOptions = [
  'Egyéni útitárs',
  'Népkör (előzetes érdeklődés)',
  'Esték (előzetes érdeklődés)',
  'Élményműhelyek (előzetes érdeklődés)',
  'Elvonulások (előzetes érdeklődés)',
  'Határhíd (külhoni közösségi együttműködés)',
  'Úton–otthon / helyszíni találkozás',
  'Podcast / vendég- vagy témaajánló',
  'Digitális műhely / visszajelzés vagy együttműködés',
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
    const subject = `[${brandConfig.name}] ${form.topic} — ${form.name || 'Érdeklődő'}`;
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
      setCopied('A másolás nem sikerült — jelöld ki manuálisan.');
    }
  };

  const currentOptions = topicOptions.includes(form.topic)
    ? topicOptions
    : [form.topic, ...topicOptions];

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
            Akár az Egyéni útitárs, akár egy közösségi program, a Határhíd, egy vendégbeszélgetés
            vagy a Digitális műhely kapcsán keresel, 1–2 munkanapon belül válaszolok.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2>Elérhetőségek és keretek</h2>
              <p>
                A statikus GitHub Pages oldal nem tárol űrlapadatokat külső szerveren.
                Az űrlap kitöltése után a saját levelezőprogramod nyílik meg az előre kitöltött
                levéllel — vagy egy kattintással kimásolhatod az e-mail-címet.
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
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </span>
                  <div>
                    <strong>Közösségi profilok</strong>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      <a href="https://www.instagram.com/arondarazs.integral" target="_blank" rel="noopener noreferrer">
                        Instagram: @arondarazs.integral
                      </a>
                      <a href="https://www.tiktok.com/@arondarazs.integral" target="_blank" rel="noopener noreferrer">
                        TikTok: @arondarazs.integral
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="callout-box callout-terracotta">
                <h4>Sürgős krízishelyzet esetén</h4>
                <p>
                  A Teljeskép nem krízisellátó és nem egészségügyi szolgáltatás. Sürgős lelki
                  krízis esetén Magyarországon a <strong>116-123</strong> (Lelki Elsősegély Szolgálat)
                  díjmentesen, éjjel-nappal hívható, életveszély esetén a <strong>112</strong>.
                </p>
              </div>
            </div>

            <div className="form-card">
              <h3 style={{ marginBottom: '0.35rem' }}>Üzenet előkészítése</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Nem kell mindent részletesen megírnod: elég pár sor arról, mivel kapcsolatban keresel.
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
                  <div className="form-hint">
                    Kérlek, ne küldj bizalmas egészségügyi vagy diagnosztikai adatokat e-mailben.
                  </div>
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

              <p style={{ marginTop: '1.25rem', fontSize: '0.82rem', color: 'var(--color-ink-soft)' }}>
                Elküldés előtt érdemes átfutni az{' '}
                <button
                  type="button"
                  className="text-link"
                  style={{ background: 'none', borderTop: 0, borderLeft: 0, borderRight: 0, padding: 0, fontSize: '0.82rem' }}
                  onClick={() => onNavigate('etika')}
                >
                  Etika és adatvédelem
                </button>{' '}
                oldalt.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
