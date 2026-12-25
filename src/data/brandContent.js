export const heroContent = {
  eyebrow: 'Élményalapú önismereti és közösségi műhely',
  title: 'Teljesebb kép önmagadról.',
  subtitle:
    'Egyéni önismereti beszélgetések döntésekhez, visszatérő kapcsolati nehézségekhez és élethelyzeti váltásokhoz.',
  body:
    'Figyelmesen meghallgatom, mi foglalkoztat. Együtt megnézzük, mi történik benned, hogyan hat rád a környezeted, és milyen irány illik a saját helyzetedhez.',
  primaryCta: { label: 'Egyéni kísérés', route: 'egyeni-utitars' },
  secondaryCta: { label: 'Közös programok', route: 'programok' },
  image: null,
  imageSlot: 'hero',
  imageCaption: '',
  imageAlt:
    'Természetközeli, geometrikus ábra az élményből születő rálátásról'
};

export const helpTopics = [
  {
    title: 'Döntés és változás',
    desc: 'Munka, lakóhely vagy egy új életszakasz előtt állsz. A beszélgetésben szétválasztjuk, mi sürget, mi fontos neked, és milyen lehetőségeid vannak.'
  },
  {
    title: 'Visszatérő kapcsolati helyzetek',
    desc: 'Újra megjelennek a félreértések, konfliktusok vagy kimondatlan elvárások. Ránézünk a saját reakcióidra, szükségleteidre és határaidra.'
  },
  {
    title: 'Túl sok minden egyszerre',
    desc: 'Nehéz rendet tenni a gondolataid, érzéseid és teendőid között. Együtt lassítunk, és megnézzük, mi kér most figyelmet.'
  },
  {
    title: 'Önismeret és személyes minták',
    desc: 'Szeretnéd jobban érteni, hogyan működsz, mi mozgat egy-egy döntésben, és mely régi szokásaidat vinnéd tovább vagy alakítanád át.'
  }
];

export const introStory = {
  eyebrow: 'Röviden rólam',
  title: 'Rendszerek, távolság és visszatérés',
  lead:
    'Integrál tanácsadóként abban kísérlek, hogy jobban értsd a saját működésedet és az élethelyzeteid összefüggéseit. A rendszerszemléletű szoftverfejlesztés, a Dániában töltött évek és az Integrál Akadémia mind alakítják a figyelmemet.',
  paragraphs: [
    'Dániában tanultam rendszerszemléletű szoftverfejlesztést: onnan hozom a tiszta struktúra és az összefüggések iránti figyelmet. A külföldi évek biztonságos, jó időszak voltak, mégis ott vált világossá számomra, mennyire számít a kulturális távolság és a visszatérés tapasztalata.',
    'Hazatérésem után hangszert tanultam, és közösségi kulturális programokra jártam. Ezek az alkalmak közelebb vittek a közös élményhez és ahhoz, ahogyan a kultúra formálja az otthonosság érzését. Ezt a figyelmet viszem az egyéni beszélgetésekbe és a közös programokba.'
  ],
  highlights: [
    { label: 'Háttér', value: 'Szoftverfejlesztés és rendszerszemlélet (Dánia)' },
    { label: 'Tapasztalat', value: 'Hangszeres és közösségi kulturális programok' },
    { label: 'Képzés', value: 'Integrál Akadémia, integrál tanácsadó és körvezető' }
  ],
  ctaLabel: 'A teljes történetem',
  ctaRoute: 'rolam'
};

export const entryPaths = [
  {
    id: 'egyeni',
    eyebrow: 'Személyes tér',
    title: 'Egyéni útitárs',
    desc:
      'Ha egy döntés, visszatérő konfliktus vagy személyes váltás foglalkoztat, együtt nézünk rá arra, mi történik benned és körülötted. A beszélgetések segíthetnek megérteni a saját mintáidat és megtalálni, milyen irány illik hozzád.',
    meta: 'Személyesen Budapesten vagy online · 50 perc',
    points: [
      'Az első beszélgetésen közösen tisztázzuk, mi foglalkoztat, és hogyan lenne érdemes továbbhaladni',
      'Konkrét élethelyzetre fókuszáló 1–3 alkalom vagy hosszabb folyamat',
      'Tiszta kommunikáció, egyéni ritmus és világos keretek'
    ],
    ctaLabel: 'Megnézem az Egyéni útitárs oldalt',
    route: 'egyeni-utitars',
    image: null,
    imageSlot: 'egyeni',
    imageCaption: 'Egyéni beszélgetés és közös figyelem',
    imageAlt:
      'Egymásba kapcsolódó köröket ábrázoló geometrikus illusztráció az egyéni beszélgetéshez'
  },
  {
    id: 'kozos',
    eyebrow: 'Együtt töltött idő',
    title: 'Közös élmények',
    desc:
      'Népkör, tematikus esték és gyakorlati Élményműhelyek: olyan alkalmak, ahol a beszélgetés mellett a történetek, a zene, a mozgás és a közös figyelem teremtenek új nézőpontokat.',
    meta: 'Népkör · Tematikus esték · Élményműhelyek · Elvonulások',
    points: [
      'Figyelmes közeg, ahol mások történetei segíthetnek új szemmel nézni a saját helyzetedre',
      'Tematikus esték zenével, történetekkel és hétköznapi kérdésekről szóló beszélgetéssel',
      'Élményműhelyek, ahol mozgással és közös gyakorlatokkal is közelebb kerülhetsz egy témához'
    ],
    ctaLabel: 'Programok és formátumok',
    route: 'programok',
    image: null,
    imageSlot: 'kozos',
    imageCaption: 'Történetek, zene és közös tapasztalás',
    imageAlt:
      'Öt egyenlő távolságra elhelyezett pontot körbefogó közösségi ábra'
  }
];

export const fourPerspectives = [
  {
    id: 'belso',
    tag: '01 · Belső világ',
    title: 'Belső élmények',
    desc:
      'Észrevenni, milyen érzések, belső mondatok és régi tapasztalatok alakítják azt, ahogyan most megélsz egy helyzetet.'
  },
  {
    id: 'testi',
    tag: '02 · Testi tapasztalat',
    title: 'Testi tapasztalat',
    desc:
      'Figyelni a légzésre, a fáradtságra és a feszültségre. A test jelzései segíthetnek felismerni, mikor van szükséged pihenésre vagy változtatásra.'
  },
  {
    id: 'kozosseg',
    tag: '03 · Kapcsolatok',
    title: 'Közösség és emberi kapcsolatok',
    desc:
      'Megérteni, hogyan hatnak rád a kapcsolataid, hol nehéz megszólalnod, és milyen elvárásokat lenne jó tisztázni.'
  },
  {
    id: 'kornyezet',
    tag: '04 · Mindennapi környezet',
    title: 'Környezet és életritmus',
    desc:
      'Ránézni, hogyan hat rád a munka ritmusa, az otthonod és a napi szokásaid, és min tudsz változtatni a hétköznapjaidban.'
  }
];

export const photoGuidelines = [
  {
    type: 'Profilkép',
    purpose: 'Bizalom, emberi közelség, első benyomás a főoldalon és a Rólam oldalon.',
    doList: [
      'Természetes fény (ablak mellett vagy árnyékos kültéren)',
      'Nyugodt szemkontaktus és nyitott, természetes arckifejezés',
      'Egyszerű, igényes, föld- vagy erdőzöld tónusú ruházat',
      'Váll fölötti portrékivágás, semleges vagy lágy zöldes/meleg háttér'
    ],
    avoidList: [
      'Guru- vagy klasszikus coach-pózok, karba tett kéz',
      'Szertartásos kellékek vagy túlzottan beállított „spirituális” hangulat',
      'Erős vaku, fekete-arany stúdióháttér, túlretusált portré'
    ]
  },
  {
    type: 'Bemutatkozó fotók',
    purpose: 'A személyes munka és a műhelyek valódi, hétköznapi hangulatának megmutatása.',
    doList: [
      'Természetes beszélgetés világos szobában vagy kültéri asztalnál',
      'Séta természetben, könyvek, jegyzetek, hangszerek (furulya, kaval)',
      'Program előkészítése: székek körbe rendezése, tea, jegyzetfüzet',
      'Közös pillanatok megörökítése a résztvevők hozzájárulásával'
    ],
    avoidList: [
      'Steril tárgyalótermi stockfotók vagy laptopra mutogatás',
      'Megjátszott, kamerába mosolygó csoportképek'
    ]
  },
  {
    type: 'Utazós és kulturális fotók',
    purpose: 'Az Úton–otthon és a Határhíd oldalak dokumentarista, élő képi világa.',
    doList: [
      'Helyszínek, tájak, utak, fényviszonyok természetes filmhangulattal',
      'Helyi találkozások, közösségi terek, részletek és tárgyak',
      'Időnként saját jelenlét a tájban, háttal vagy félprofilból',
      'Mindig saját vagy megfelelően licencelt fotók'
    ],
    avoidList: [
      'Képeslapszerű, túlszaturált turistafotók',
      'A képeken kapjanak helyet az emberek mellett a helyek és a történetek is'
    ]
  }
];
