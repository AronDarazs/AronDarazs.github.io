import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { usePreferences } from '../../context/PreferencesContext';

export function Navbar({ currentView, onNavigate }) {
  const { isDark, toggleTheme } = useTheme();
  const { preferences } = usePreferences();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const handleNavClick = (e, view, targetHash) => {
    e.preventDefault();
    closeMobile();
    if (onNavigate) {
      onNavigate(view, targetHash);
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`} id="header">
      <div className="nav-container">
        <a
          href="#hero"
          className="brand-logo"
          aria-label="Darázs Áron Főoldal"
          onClick={(e) => handleNavClick(e, 'home', '#hero')}
        >
          <span className="logo-symbol">
            <svg viewBox="0 0 40 40" className="folk-tulip-icon" aria-hidden="true">
              <path d="M20 5 C23 15, 33 16, 33 25 C33 32, 27 36, 20 36 C13 36, 7 32, 7 25 C7 16, 17 15, 20 5 Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M20 12 C20 22, 28 24, 28 29 C28 33, 24 35, 20 35 C16 35, 12 33, 12 29 C12 24, 20 22, 20 12 Z" fill="currentColor" opacity="0.25" />
              <path d="M20 5 L20 36" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="20" cy="5" r="2.5" fill="currentColor" />
            </svg>
          </span>
          <span className="logo-text">
            <strong className="name">Darázs Áron</strong>
            <span className="tagline">Integrál Tanácsadó</span>
          </span>
        </a>

        <nav className={`main-nav ${mobileOpen ? 'open' : ''}`} id="mainNav" aria-label="Fő navigáció">
          <ul className="nav-list">
            <li>
              <a
                href="#integral-alapok"
                className={`nav-link ${currentView === 'home' ? '' : ''}`}
                onClick={(e) => handleNavClick(e, 'home', '#integral-alapok')}
              >
                Szemlélet
              </a>
            </li>
            <li>
              <a
                href="#kvadransok"
                className="nav-link"
                onClick={(e) => handleNavClick(e, 'home', '#kvadransok')}
              >
                4 Kvadráns
              </a>
            </li>
            <li>
              <a
                href="#biofeedback"
                className="nav-link"
                onClick={(e) => handleNavClick(e, 'home', '#biofeedback')}
              >
                Élettani Mérések
              </a>
            </li>
            <li>
              <a
                href="#szolgaltatasok"
                className="nav-link"
                onClick={(e) => handleNavClick(e, 'home', '#szolgaltatasok')}
              >
                Szolgáltatások
              </a>
            </li>
            <li>
              <a
                href="#/tudastar"
                className={`nav-link nav-highlight ${currentView === 'tudastar' ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, 'tudastar')}
              >
                Tudástár
              </a>
            </li>
            <li>
              <a
                href="#/galeria"
                className={`nav-link nav-highlight ${currentView === 'galeria' ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, 'galeria')}
              >
                Galéria
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          {/* Instagram link */}
          <a
            href="https://www.instagram.com/arondarazs.integral"
            target="_blank"
            rel="noopener noreferrer"
            className="theme-btn nav-social-btn"
            title="Instagram: @arondarazs.integral"
            aria-label="Instagram profil megnyitása"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* Theme Toggle */}
          <button
            id="themeToggle"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label="Téma váltása"
            title={isDark ? "Váltás világos témára" : "Váltás sötét témára"}
          >
            {isDark ? (
              <svg className="moon-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg className="sun-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          <a
            href="#kapcsolat"
            className="btn btn-nav-cta"
            onClick={(e) => handleNavClick(e, 'home', '#kapcsolat')}
          >
            Kapcsolódás
          </a>

          <button
            className="mobile-toggle"
            id="mobileToggle"
            aria-label="Menü megnyitása"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(prev => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
