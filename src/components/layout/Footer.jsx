import React from 'react';
import { brandConfig } from '../../config/brand';
import { BrandLogo } from '../common/BrandMark';

export function Footer({ onNavigate }) {
  const go = (e, route, params) => {
    e.preventDefault();
    onNavigate(route, params);
  };

  return (
    <footer className="site-footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#/" onClick={(e) => go(e, 'home')} aria-label={`${brandConfig.name} – Kezdőlap`}>
              <BrandLogo size={34} showSubtitle />
            </a>
            <p className="footer-tagline">„{brandConfig.tagline}”</p>
            <p className="footer-desc">
              {brandConfig.subtitle}. Egyéni kísérés, közösségi élmények, kulturális találkozások és
              nyitott gondolkodás — {brandConfig.founderName}.
            </p>
          </div>

          <div>
            <h4 className="footer-col-title">Kísérés és programok</h4>
            <ul className="footer-links">
              <li><a href="#/egyeni-utitars" className="footer-link" onClick={(e) => go(e, 'egyeni-utitars')}>Egyéni útitárs</a></li>
              <li><a href="#/programok?tipus=nepkor" className="footer-link" onClick={(e) => go(e, 'programok', { tipus: 'nepkor' })}>Népkör</a></li>
              <li><a href="#/programok?tipus=estek" className="footer-link" onClick={(e) => go(e, 'programok', { tipus: 'estek' })}>Esték</a></li>
              <li><a href="#/programok?tipus=elmenymuhelyek" className="footer-link" onClick={(e) => go(e, 'programok', { tipus: 'elmenymuhelyek' })}>Élményműhelyek</a></li>
              <li><a href="#/uton-otthon" className="footer-link" onClick={(e) => go(e, 'uton-otthon')}>Úton–otthon</a></li>
              <li><a href="#/hatarhid" className="footer-link" onClick={(e) => go(e, 'hatarhid')}>Határhíd</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Felfedezés</h4>
            <ul className="footer-links">
              <li><a href="#/szemlelet" className="footer-link" onClick={(e) => go(e, 'szemlelet')}>Szemlélet és AQAL</a></li>
              <li><a href="#/tudastar" className="footer-link" onClick={(e) => go(e, 'tudastar')}>Tudástár és Szóbokor</a></li>
              <li><a href="#/podcast" className="footer-link" onClick={(e) => go(e, 'podcast')}>{brandConfig.podcastWorkingTitle} (podcast · hamarosan)</a></li>
              <li><a href="#/digitalis-muhely" className="footer-link" onClick={(e) => go(e, 'digitalis-muhely')}>Digitális műhely</a></li>
              <li><a href="#/rolam" className="footer-link" onClick={(e) => go(e, 'rolam')}>Rólam</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Kapcsolat és keretek</h4>
            <ul className="footer-links">
              <li><a href="#/kapcsolat" className="footer-link" onClick={(e) => go(e, 'kapcsolat')}>Kapcsolatfelvétel</a></li>
              <li><a href="#/etika" className="footer-link" onClick={(e) => go(e, 'etika')}>Etika, határok és adatvédelem</a></li>
              <li>
                <a href="https://www.instagram.com/arondarazs.integral" target="_blank" rel="noopener noreferrer" className="footer-link">
                  Instagram: @arondarazs.integral
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@arondarazs.integral" target="_blank" rel="noopener noreferrer" className="footer-link">
                  TikTok: @arondarazs.integral
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {brandConfig.copyrightYear} {brandConfig.name} · {brandConfig.founderName}. (Munkacím)
          </span>
          <span className="footer-disclaimer">
            Az önismereti kísérés és a közösségi programok nem minősülnek egészségügyi, orvosi vagy pszichoterápiás ellátásnak.
          </span>
          <button
            type="button"
            className="footer-link"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            ↑ Vissza a tetejére
          </button>
        </div>
      </div>
    </footer>
  );
}
