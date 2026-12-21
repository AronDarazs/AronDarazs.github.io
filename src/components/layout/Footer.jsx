import React from 'react';
import {
  AqalIcon,
  SpeechIcon,
  CircleIcon,
  MindIcon,
  TreeIcon,
  SpotifyIcon,
  PodcastIcon,
  YoutubeIcon,
  BookIcon,
  InstagramIcon,
  MusicIcon,
  UsersIcon,
  SproutIcon
} from '../common/Icons';

export function Footer({ onNavigate }) {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubpageClick = (e, view) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view);
    }
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home', '#kapcsolat');
    } else {
      const el = document.querySelector('#kapcsolat');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer" id="site-footer">
      <div className="container footer-content-wrapper">
        {/* Brand & Manifesto Column */}
        <div className="footer-brand-col">
          <div className="footer-brand-header">
            <span className="footer-tulip-symbol">
              <svg viewBox="0 0 40 40" className="folk-tulip-icon" aria-hidden="true">
                <path d="M20 5 C23 15, 33 16, 33 25 C33 32, 27 36, 20 36 C13 36, 7 32, 7 25 C7 16, 17 15, 20 5 Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M20 12 C20 22, 28 24, 28 29 C28 33, 24 35, 20 35 C16 35, 12 33, 12 29 C12 24, 20 22, 20 12 Z" fill="currentColor" opacity="0.25" />
                <path d="M20 5 L20 36" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                <circle cx="20" cy="5" r="2.5" fill="currentColor" />
              </svg>
            </span>
            <div className="footer-brand-title">
              <strong className="brand-name">Darázs Áron</strong>
              <span className="brand-creds">Integrál Tanácsadó • Integrál Körvezető • Rendszerfejlesztő</span>
            </div>
          </div>

          <p className="footer-bio-lead">
            „Az emberi fejlődés nem a gyökerek elhagyása, hanem a teljes fa megélése: 
            szilárd testi leföldelődés, tiszta emberi kapcsolódás és nyitottság a belső csendre.”
          </p>

          <div className="footer-cta-box">
            <a href="#kapcsolat" className="btn btn-secondary btn-sm footer-contact-btn" onClick={handleContactClick}>
              Kapcsolatfelvétel és Időpontfoglalás →
            </a>
          </div>
        </div>

        {/* Resource Columns: Módszertan, Podcastok, Közösség és Média */}
        <div className="footer-columns-group">
          {/* Módszertan */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Módszertan</h4>
            <ul className="footer-links-list">
              <li>
                <a href="#/tudastar" onClick={(e) => handleSubpageClick(e, 'tudastar')} className="footer-social-link">
                  <AqalIcon width={16} height={16} />
                  <span>Ken Wilber AQAL Modell</span>
                </a>
              </li>
              <li>
                <a href="#/tudastar" onClick={(e) => handleSubpageClick(e, 'tudastar')} className="footer-social-link">
                  <SpeechIcon width={16} height={16} />
                  <span>Tiszta Kommunikáció</span>
                </a>
              </li>
              <li>
                <a href="#/galeria" onClick={(e) => handleSubpageClick(e, 'galeria')} className="footer-social-link">
                  <CircleIcon width={16} height={16} />
                  <span>Integrál Körvezetés</span>
                </a>
              </li>
              <li>
                <a href="#/tudastar" onClick={(e) => handleSubpageClick(e, 'tudastar')} className="footer-social-link">
                  <MindIcon width={16} height={16} />
                  <span>Típustanok (MBTI és Enneagram)</span>
                </a>
              </li>
              <li>
                <a href="#/tudastar" onClick={(e) => handleSubpageClick(e, 'tudastar')} className="footer-social-link">
                  <SproutIcon width={16} height={16} />
                  <span>A 7 Magyar Vezérgyök</span>
                </a>
              </li>
              <li>
                <a href="#/tudastar" onClick={(e) => handleSubpageClick(e, 'tudastar')} className="footer-social-link">
                  <TreeIcon width={16} height={16} />
                  <span>Világfa, Tejút és Tarot</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Podcastok */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Podcastok</h4>
            <ul className="footer-links-list">
              <li>
                <a href="https://open.spotify.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <SpotifyIcon width={16} height={16} />
                  <span>Spotify Podcast</span>
                </a>
              </li>
              <li>
                <a href="https://podcasts.apple.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <PodcastIcon width={16} height={16} />
                  <span>Apple Podcasts</span>
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <YoutubeIcon width={16} height={16} />
                  <span>YouTube Beszélgetések</span>
                </a>
              </li>
              <li>
                <a href="#/tudastar" onClick={(e) => handleSubpageClick(e, 'tudastar')} className="footer-social-link">
                  <BookIcon width={16} height={16} />
                  <span>Önismereti Tudástár</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Közösség és Média */}
          <div className="footer-nav-col">
            <h4 className="footer-col-title">Közösség és Média</h4>
            <ul className="footer-links-list">
              <li>
                <a href="https://www.instagram.com/arondarazs.integral" target="_blank" rel="noopener noreferrer" className="footer-social-link highlight-social">
                  <InstagramIcon width={16} height={16} />
                  <span>Instagram: @arondarazs.integral</span>
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@arondarazs.integral" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <MusicIcon width={16} height={16} />
                  <span>TikTok: @arondarazs.integral</span>
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                  <UsersIcon width={16} height={16} />
                  <span>Facebook Közösség</span>
                </a>
              </li>
              <li>
                <a href="#/galeria" onClick={(e) => handleSubpageClick(e, 'galeria')} className="footer-social-link">
                  <SproutIcon width={16} height={16} />
                  <span>Csoportos Események</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container bottom-row-layout">
          <p className="footer-copy">
            © 2026 Darázs Áron. Minden jog fenntartva.
          </p>
          <p className="footer-disclaimer">
            Az integrál tanácsadás önismereti és életvezetési kísérés, nem minősül egészségügyi vagy pszichoterápiás ellátásnak.
          </p>
          <a href="#hero" className="footer-back-to-top" onClick={handleScrollToTop} title="Ugrás az oldal tetejére">
            ↑ Vissza a tetejére
          </a>
        </div>
      </div>
    </footer>
  );
}
