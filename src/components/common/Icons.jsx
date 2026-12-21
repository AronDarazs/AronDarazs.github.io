import React from 'react';

const defaultProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

// 1. Compass / Orientáció
export function CompassIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

// 2. Circle / Megosztókörök / Közösség
export function CircleIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="5" strokeDasharray="3 3" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

// 3. Sprout / Természet / Hagyományos Műveltség / Világfa
export function SproutIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 22V10" />
      <path d="M12 10C12 5.5 8.5 3 4 3C4 8.5 7.5 11 12 11" />
      <path d="M12 14C12 10.5 15 8 19 8C19 12.5 16 15 12 15" />
    </svg>
  );
}

// 4. Pulse / HRV / Biofeedback
export function PulseIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}

// 5. AQAL / 4 Kvadráns / Rendszerszemlélet
export function AqalIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="2" x2="12" y2="22" strokeDasharray="2 2" />
      <line x1="2" y1="12" x2="22" y2="12" strokeDasharray="2 2" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// 6. Speech / Tiszta Kommunikáció
export function SpeechIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="8" y1="9" x2="16" y2="9" />
      <line x1="8" y1="13" x2="13" y2="13" />
    </svg>
  );
}

// 7. Helyszín / Budapest Pin
export function LocationIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// 8. Képesítés / Akadémia
export function GraduationIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
    </svg>
  );
}

// 9. Email
export function EmailIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

// 10. Instagram
export function InstagramIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

// 11. Podcast / Mikrofon
export function PodcastIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

// 12. Spotify
export function SpotifyIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 15c2.5-.5 5.5-.3 8 .5" />
      <path d="M7 12c3-.7 6.5-.5 9.5.5" />
      <path d="M6 9c3.5-.9 8-.7 11.5.5" />
    </svg>
  );
}

// 13. YouTube
export function YoutubeIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
    </svg>
  );
}

// 14. TikTok / Zene
export function MusicIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

export function TikTokIcon(props) {
  return (
    <svg {...defaultProps} {...props} viewBox="0 0 24 24">
      <path d="M19.6 8.2a7.3 7.3 0 0 1-4.3-1.4v7.1a5.5 5.5 0 1 1-4.8-5.4v3.2a2.3 2.3 0 1 0 1.6 2.2V2.5h3.2c.2 2.2 1.8 3.9 4.3 4.2v1.5Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

// 15. Facebook / Közösség
export function UsersIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

// 16. Book / Tudástár
export function BookIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

// 17. Calendar / Idővonal
export function CalendarIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

// 18. Mind / Kogníció
export function MindIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04z" />
    </svg>
  );
}

// 19. Body / Test / Mozgás
export function BodyIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="12" cy="5" r="2.5" />
      <path d="M12 7.5v8" />
      <path d="M8 11l4-2 4 2" />
      <path d="M9 21l3-5.5 3 5.5" />
    </svg>
  );
}

// 20. Shadow / Mélylélektan / Pajzs
export function ShieldIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 2v20" strokeDasharray="3 3" />
    </svg>
  );
}

// 21. Soul / Szellem / Fény
export function SoulIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
    </svg>
  );
}

// 22. Tree / Világfa / Gyökerek
export function TreeIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 22v-8" />
      <path d="M12 14c-3.5 0-7-2.5-7-7a7 7 0 0 1 14 0c0 4.5-3.5 7-7 7z" />
      <path d="M9 22c0-3 3-4 3-4s3 1 3 4" strokeDasharray="2 2" />
      <path d="M12 7v7" />
      <path d="M12 10l3-2" />
      <path d="M12 12l-3-2" />
    </svg>
  );
}

// 23. Star / Tejút / Csillagösvény
export function StarIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

// 24. Flame / Tűz / Karácsony / Archaikus fohász
export function FlameIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M8.5 14.5A4.5 4.5 0 0 0 16 11c0-4-4.5-6.5-4-9-2.5 2-5 5.5-5 8.5 0 1.5.6 2.8 1.5 4z" />
      <path d="M12 21a3 3 0 0 0 3-3c0-1.5-1-2.5-2-3-1 1-1.5 2-1 3.5" />
    </svg>
  );
}

// 25. Tarot / Archetípus Kártya
export function TarotIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <circle cx="12" cy="12" r="4" strokeDasharray="2 2" />
      <polygon points="12 9 14.5 12 12 15 9.5 12" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

// 26. Check / Pipa
export function CheckIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// 27. Close / Bezárás
export function CloseIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
