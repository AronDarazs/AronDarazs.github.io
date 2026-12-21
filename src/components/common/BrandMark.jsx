import React from 'react';
import { brandConfig } from '../../config/brand';

/**
 * TELJESKÉP szimbólum: két egymásba kapcsolódó nézőpont-kör,
 * amelyek metszetében születik a közös rálátás (egyéni + közös,
 * belső + külső, elindulás + visszatérés).
 */
export function BrandSymbol({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="15.5" cy="20" r="10.25" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="24.5" cy="20" r="10.25" stroke="currentColor" strokeWidth="1.9" opacity="0.68" />
      <path
        d="M20 10.7C22.4 13.1 23.75 16.4 23.75 20C23.75 23.6 22.4 26.9 20 29.3C17.6 26.9 16.25 23.6 16.25 20C16.25 16.4 17.6 13.1 20 10.7Z"
        fill="var(--color-ochre)"
        fillOpacity="0.88"
      />
      <line x1="20" y1="6.5" x2="20" y2="33.5" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.32" />
    </svg>
  );
}

export function BrandLogo({ showSubtitle = true, size = 32, compact = false }) {
  return (
    <span className={`tk-brand-logo ${compact ? 'tk-brand-compact' : ''}`}>
      <BrandSymbol size={size} className="tk-brand-symbol" />
      <span className="tk-brand-text">
        <span className="tk-brand-wordmark">{brandConfig.name}</span>
        {showSubtitle && (
          <span className="tk-brand-subtitle">{brandConfig.founderName}</span>
        )}
      </span>
    </span>
  );
}
