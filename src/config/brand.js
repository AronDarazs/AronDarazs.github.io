/**
 * Központi márkakonfiguráció.
 * A márkanév, a kapcsolati adatok és a közösségi hivatkozások egy helyen kezelhetők.
 */
export const brandConfig = {
  name: 'TELJESKÉP',
  wordmarkLower: 'Teljeskép',
  isWorkingTitle: true,
  subtitle: 'Integrál szemléletű önismereti kísérés és közösségi programok',
  tagline: 'A tapasztalatból rálátás lesz.',
  altTagline: 'Több nézőpont, személyes figyelem.',
  founderName: 'Darázs Áron',
  founderRole: 'Integrál tanácsadó és körvezető',
  location: 'Budapest (személyesen) és online',
  // Publikálás előtt ellenőrizd, hogy ez a cím aktív és rendszeresen figyelt.
  email: 'darazs.aron@integralhagyomany.hu',
  // Telefonszám csak akkor jelenik meg a kapcsolat oldalon, ha a tényleges számot itt megadod.
  phone: '',
  podcastWorkingTitle: 'Szóköz',

  copyrightYear: 2026,
  siteUrl: 'https://arondarazs.github.io/'
};

export const serviceNames = {
  individual: 'Egyéni útitárs',
  group: 'Népkör',
  evenings: 'Tematikus esték',
  workshops: 'Élményműhelyek',
  retreats: 'Elvonulások',
  travel: 'Úton–otthon',
  podcast: 'Szóköz',
  digital: 'Digitális műhely'
};

export const navItems = [
  { id: 'home', label: 'Kezdőlap', hash: '#/' },
  { id: 'egyeni-utitars', label: 'Egyéni útitárs', hash: '#/egyeni-utitars' },
  { id: 'podcast', label: brandConfig.podcastWorkingTitle, hash: '#/podcast' },
  { id: 'tudastar', label: 'Tudástár', hash: '#/tudastar' },
  { id: 'rolam', label: 'Rólam', hash: '#/rolam' }
];
