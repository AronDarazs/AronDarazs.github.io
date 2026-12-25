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
      <circle cx="15.25" cy="20" r="9.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="24.75" cy="20" r="9.5" stroke="currentColor" strokeWidth="1.7" opacity="0.68" />
      <path
        d="M20 11.772A9.5 9.5 0 0 1 20 28.228A9.5 9.5 0 0 1 20 11.772Z"
        fill="var(--color-ochre)"
        fillOpacity="0.88"
      />
      <line x1="20" y1="6.5" x2="20" y2="33.5" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.32" />
    </svg>
  );
}

export function BrandLogo({ showSubtitle = true, size = 32, compact = false }) {
  return (
    <span
      className={`tk-brand-logo ${compact ? 'tk-brand-compact' : ''}`}
      role="img"
      aria-label={showSubtitle ? `${brandConfig.name}, ${brandConfig.founderName}` : brandConfig.name}
    >
      <BrandSymbol size={size} className="tk-brand-symbol" />
      <span className="tk-brand-text" aria-hidden="true">
        <span className="tk-brand-wordmark">{brandConfig.name}</span>
        {showSubtitle && (
          <span className="tk-brand-subtitle">{brandConfig.founderName}</span>
        )}
      </span>
    </span>
  );
}
