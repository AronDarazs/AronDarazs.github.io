/**
 * Központi márkakonfiguráció.
 * A TELJESKÉP jelenleg munkacím — a domain és védjegy ellenőrzése után
 * a márkanév, alcím, kapcsolati adatok és közösségi hivatkozások egyetlen
 * helyről módosíthatók.
 */
export const brandConfig = {
  name: 'TELJESKÉP',
  wordmarkLower: 'Teljeskép',
  isWorkingTitle: true,
  subtitle: 'Élményalapú önismereti és közösségi műhely',
  tagline: 'A tapasztalatból rálátás lesz.',
  altTagline: 'Élményekből új nézőpontok. Egyénileg és közösen.',
  founderName: 'Darázs Áron',
  founderRole: 'Integrál tanácsadó és körvezető · szoftverfejlesztő',
  location: 'Budapest (személyesen) és online',
  // Megjegyzés: véglegesítés előtt ellenőrizd a valós kapcsolati e-mail-címet
  email: 'darazs.aron@integralhagyomany.hu',
  podcastWorkingTitle: 'Szóköz',
  podcastSegmentTitle: 'Szóbokor',
  copyrightYear: 2026,
  siteUrl: 'https://arondarazs.github.io/'
};

export const serviceNames = {
  individual: 'Egyéni útitárs',
  group: 'Népkör',
  evenings: 'Esték',
  workshops: 'Élményműhelyek',
  retreats: 'Elvonulások',
  travel: 'Úton–otthon',
  diaspora: 'Határhíd',
  podcast: 'Szóköz',
  digital: 'Digitális műhely'
};

export const navItems = [
  { id: 'home', label: 'Kezdőlap', hash: '#/' },
  { id: 'egyeni-utitars', label: 'Egyéni útitárs', hash: '#/egyeni-utitars' },
  {
    id: 'programok',
    label: 'Programok',
    hash: '#/programok',
    children: [
      { id: 'programok', label: 'Népkör', filter: 'nepkor', hash: '#/programok?tipus=nepkor' },
      { id: 'programok', label: 'Esték', filter: 'estek', hash: '#/programok?tipus=estek' },
      { id: 'programok', label: 'Élményműhelyek', filter: 'elmenymuhelyek', hash: '#/programok?tipus=elmenymuhelyek' },
      { id: 'programok', label: 'Elvonulások', filter: 'elvonulasok', hash: '#/programok?tipus=elvonulasok' }
    ]
  },
  { id: 'uton-otthon', label: 'Úton–otthon', hash: '#/uton-otthon' },
  { id: 'hatarhid', label: 'Határhíd', hash: '#/hatarhid' },
  { id: 'podcast', label: brandConfig.podcastWorkingTitle, hash: '#/podcast' },
  { id: 'rolam', label: 'Rólam', hash: '#/rolam' }
];
