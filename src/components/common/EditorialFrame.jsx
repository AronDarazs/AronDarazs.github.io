import React from 'react';

/**
 * Szerkesztőségi képkeret a TELJESKÉP arculatban.
 * Amikor a valódi fotó elérhető (src megadva), natív reszponzív képként jelenik meg.
 * Amíg nincs feltöltve saját fotó, visszafogott, nem-ezoterikus, organikus-geometrikus
 * kompozíciót jelenít meg diszkrét fotóslot-felirattal — törött képikon és stockfotó nélkül.
 */
export function EditorialFrame({
  src,
  alt,
  slot = 'hero',
  caption,
  ratio = '4 / 3',
  className = '',
  showHint = true
}) {
  if (src) {
    return (
      <figure className={`tk-media-frame ${className}`}>
        <div className="tk-media-ratio" style={{ aspectRatio: ratio }}>
          <img src={src} alt={alt} loading="lazy" />
        </div>
        {caption && <figcaption className="tk-media-caption">{caption}</figcaption>}
      </figure>
    );
  }

  return (
    <figure className={`tk-media-frame tk-media-placeholder tk-slot-${slot} ${className}`}>
      <div className="tk-media-ratio" style={{ aspectRatio: ratio }} role="img" aria-label={alt}>
        <EditorialComposition slot={slot} />
      </div>
      {showHint && caption && <figcaption className="tk-media-caption">{caption}</figcaption>}
    </figure>
  );
}

function EditorialComposition({ slot }) {
  const centerX = 320;
  const centerY = 240;
  const radius = 108;
  const points = Array.from({ length: 5 }, (_, i) => {
    const angle = (-90 + i * 72) * Math.PI / 180;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  });

  switch (slot) {
    case 'hero':
      return (
        <svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" className="tk-comp-svg" aria-hidden="true">
          <rect width="600" height="720" fill="#E8E1D2" />
          <path d="M-20 470 Q 150 380 320 440 T 620 400 L620 740 L-20 740 Z" fill="#2E5948" fillOpacity="0.16" />
          <path d="M-20 555 Q 190 480 380 545 T 620 500 L620 740 L-20 740 Z" fill="#2E5948" fillOpacity="0.28" />
          <path d="M-20 635 Q 160 580 360 630 T 620 595 L620 740 L-20 740 Z" fill="#2E5948" fillOpacity="0.88" />
          <circle cx="300" cy="280" r="150" fill="none" stroke="#2E5948" strokeWidth="1.2" strokeOpacity="0.28" />
          <circle cx="300" cy="280" r="108" fill="#F4F1E8" fillOpacity="0.58" />
          <circle cx="240" cy="280" r="78" fill="none" stroke="#2A7771" strokeWidth="1.4" strokeOpacity="0.45" />
          <circle cx="360" cy="280" r="78" fill="none" stroke="#B86F52" strokeWidth="1.4" strokeOpacity="0.45" />
          <path d="M300 230.15A78 78 0 0 1 300 329.85A78 78 0 0 1 300 230.15Z" fill="#C69643" fillOpacity="0.65" />
          <line x1="300" y1="88" x2="300" y2="540" stroke="#26352F" strokeWidth="0.9" strokeOpacity="0.16" />
          <circle cx="458" cy="148" r="24" fill="#C69643" fillOpacity="0.34" />
        </svg>
      );

    case 'egyeni':
      return (
        <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" className="tk-comp-svg" aria-hidden="true">
          <rect width="640" height="480" fill="#E8E1D2" />
          <circle cx="256" cy="240" r="128" fill="#2E5948" fillOpacity="0.16" />
          <circle cx="384" cy="240" r="128" fill="#2A7771" fillOpacity="0.18" />
          <path d="M320 129.149A128 128 0 0 1 320 350.851A128 128 0 0 1 320 129.149Z" fill="#F4F1E8" fillOpacity="0.62" />
          <circle cx="256" cy="240" r="76" fill="none" stroke="#2E5948" strokeWidth="1.4" strokeOpacity="0.4" />
          <circle cx="384" cy="240" r="76" fill="none" stroke="#2A7771" strokeWidth="1.4" strokeOpacity="0.45" />
          <circle cx="320" cy="240" r="6" fill="#C69643" />
          <line x1="90" y1="390" x2="550" y2="390" stroke="#66503F" strokeWidth="1" strokeOpacity="0.22" />
        </svg>
      );

    case 'kozos':
      return (
        <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" className="tk-comp-svg" aria-hidden="true">
          <rect width="640" height="480" fill="#EAE4D7" />
          <circle cx="320" cy="240" r="158" fill="none" stroke="#2E5948" strokeWidth="1.3" strokeOpacity="0.24" />
          <circle cx="320" cy="240" r="108" fill="none" stroke="#B86F52" strokeWidth="1.3" strokeOpacity="0.32" strokeDasharray="5 7" />
          {points.map((point, index) => {
            const fills = ['#2E5948', '#2A7771', '#B86F52', '#C69643', '#8FBDB4'];
            const opacities = [0.72, 0.68, 0.64, 0.72, 0.82];
            return (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r="20"
                fill={fills[index]}
                fillOpacity={opacities[index]}
              />
            );
          })}
          <circle cx="320" cy="240" r="40" fill="#F4F1E8" fillOpacity="0.72" stroke="#66503F" strokeWidth="1" strokeOpacity="0.2" />
        </svg>
      );

    case 'uton':
      return (
        <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="tk-comp-svg" aria-hidden="true">
          <rect width="960" height="540" fill="#E8E1D2" />
          <circle cx="710" cy="160" r="64" fill="#C69643" fillOpacity="0.38" />
          <path d="M0 320 Q 220 220 480 290 T 960 250 L960 540 L0 540 Z" fill="#8FBDB4" fillOpacity="0.32" />
          <path d="M0 375 Q 280 280 540 355 T 960 320 L960 540 L0 540 Z" fill="#2E5948" fillOpacity="0.25" />
          <path d="M0 435 Q 250 385 480 430 T 960 405 L960 540 L0 540 Z" fill="#2E5948" fillOpacity="0.78" />
          <path d="M495 540 C485 465 445 430 485 375 C525 320 620 315 655 255" fill="none" stroke="#F4F1E8" strokeWidth="14" strokeLinecap="round" strokeOpacity="0.55" />
          <path d="M495 540 C485 465 445 430 485 375 C525 320 620 315 655 255" fill="none" stroke="#C69643" strokeWidth="1.8" strokeDasharray="6 8" strokeOpacity="0.7" />
        </svg>
      );

    case 'hatarhid':
      return (
        <svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" className="tk-comp-svg" aria-hidden="true">
          <rect width="960" height="540" fill="#E8E1D2" />
          <path d="M120 360 Q 480 120 840 360" fill="none" stroke="#2E5948" strokeWidth="2.2" strokeOpacity="0.45" />
          <path d="M160 390 Q 480 175 800 390" fill="none" stroke="#2A7771" strokeWidth="1.6" strokeOpacity="0.42" strokeDasharray="6 8" />
          <path d="M220 420 Q 480 230 740 420" fill="none" stroke="#B86F52" strokeWidth="1.6" strokeOpacity="0.45" />
          <circle cx="240" cy="340" r="96" fill="#2E5948" fillOpacity="0.14" />
          <circle cx="720" cy="340" r="96" fill="#B86F52" fillOpacity="0.14" />
          <circle cx="480" cy="246" r="14" fill="#C69643" fillOpacity="0.9" />
          <line x1="80" y1="420" x2="880" y2="420" stroke="#66503F" strokeWidth="1.2" strokeOpacity="0.24" />
          <circle cx="240" cy="420" r="7" fill="#2E5948" />
          <circle cx="720" cy="420" r="7" fill="#B86F52" />
        </svg>
      );

    case 'portrait':
    default:
      return (
        <svg viewBox="0 0 480 560" preserveAspectRatio="xMidYMid slice" className="tk-comp-svg" aria-hidden="true">
          <rect width="480" height="560" fill="#E8E1D2" />
          <circle cx="240" cy="220" r="120" fill="#2E5948" fillOpacity="0.12" />
          <circle cx="240" cy="205" r="56" fill="#2E5948" fillOpacity="0.26" />
          <path d="M116 475 C116 365 172 315 240 315 C308 315 364 365 364 475" fill="#2E5948" fillOpacity="0.22" />
          <circle cx="240" cy="280" r="185" fill="none" stroke="#66503F" strokeWidth="0.9" strokeOpacity="0.16" />
        </svg>
      );
  }
}
