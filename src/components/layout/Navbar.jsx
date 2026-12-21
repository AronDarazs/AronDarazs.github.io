import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { brandConfig, navItems } from '../../config/brand';
import { BrandLogo } from '../common/BrandMark';

export function Navbar({ currentRoute, onNavigate }) {
  const { isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLink = (e, route, params) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(route, params);
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`} id="header">
      <a href="#main-content" className="skip-link">
        Ugrás a fő tartalomhoz
      </a>

      <div className="nav-container">
        <a
          href="#/"
          className="brand-link"
          aria-label={`${brandConfig.name} – Kezdőlap`}
          onClick={(e) => handleLink(e, 'home')}
        >
          <BrandLogo size={32} showSubtitle />
        </a>

        <nav className="main-nav" aria-label="Fő navigáció">
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = currentRoute === item.id;
              if (item.children) {
                return (
                  <li className="nav-item" key={item.id} ref={dropdownRef}>
                    <button
                      type="button"
                      className={`nav-dropdown-btn ${isActive ? 'active' : ''}`}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="menu"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    {dropdownOpen && (
                      <ul className="nav-dropdown-menu" role="menu">
                        <li role="none">
                          <a
                            href="#/programok"
                            role="menuitem"
                            className="nav-dropdown-link"
                            onClick={(e) => handleLink(e, 'programok', { tipus: 'mind' })}
                          >
                            Minden programformátum
                          </a>
                        </li>
                        <li className="nav-dropdown-divider" role="separator" />
                        {item.children.map((child) => (
                          <li key={child.label} role="none">
                            <a
                              href={child.hash}
                              role="menuitem"
                              className="nav-dropdown-link"
                              onClick={(e) => handleLink(e, child.id, { tipus: child.filter })}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li className="nav-item" key={item.id}>
                  <a
                    href={item.hash}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLink(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Váltás világos módra' : 'Váltás sötét módra'}
            title={isDark ? 'Világos megjelenés' : 'Sötét megjelenés'}
          >
            {isDark ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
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
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <a
            href="#/kapcsolat"
            className="btn btn-primary btn-sm btn-nav-cta"
            onClick={(e) => handleLink(e, 'kapcsolat')}
          >
            Kapcsolat
          </a>

          <button
            type="button"
            className={`mobile-toggle ${mobileOpen ? 'open' : ''}`}
            aria-label={mobileOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-nav-backdrop" onClick={() => setMobileOpen(false)}>
          <nav
            id="mobile-menu"
            className="mobile-nav-panel"
            aria-label="Mobil navigáció"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="mobile-nav-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.hash}
                    className={`mobile-nav-link ${currentRoute === item.id ? 'active' : ''}`}
                    onClick={(e) => handleLink(e, item.id)}
                  >
                    {item.label}
                  </a>
                  {item.children && (
                    <ul className="mobile-sublist">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.hash}
                            className="mobile-sublink"
                            onClick={(e) => handleLink(e, child.id, { tipus: child.filter })}
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="#/szemlelet"
                  className={`mobile-nav-link ${currentRoute === 'szemlelet' ? 'active' : ''}`}
                  onClick={(e) => handleLink(e, 'szemlelet')}
                >
                  Szemlélet és AQAL
                </a>
              </li>
              <li>
                <a
                  href="#/tudastar"
                  className={`mobile-nav-link ${currentRoute === 'tudastar' ? 'active' : ''}`}
                  onClick={(e) => handleLink(e, 'tudastar')}
                >
                  Tudástár
                </a>
              </li>
              <li>
                <a
                  href="#/digitalis-muhely"
                  className={`mobile-nav-link ${currentRoute === 'digitalis-muhely' ? 'active' : ''}`}
                  onClick={(e) => handleLink(e, 'digitalis-muhely')}
                >
                  Digitális műhely
                </a>
              </li>
              <li>
                <a
                  href="#/etika"
                  className={`mobile-nav-link ${currentRoute === 'etika' ? 'active' : ''}`}
                  onClick={(e) => handleLink(e, 'etika')}
                >
                  Etika és keretek
                </a>
              </li>
            </ul>

            <a
              href="#/kapcsolat"
              className="btn btn-primary btn-block"
              onClick={(e) => handleLink(e, 'kapcsolat')}
            >
              Kapcsolatfelvétel
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
