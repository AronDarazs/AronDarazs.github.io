export const heroContent = {
  eyebrow: 'INTEGRÁL SZEMLÉLETŰ ÖNISMERETI KÍSÉRÉS',
  title: 'Teljesebb kép önmagadról.',
  subtitle:
    'Egyéni önismereti beszélgetések, ha döntés előtt állsz, visszatérő kapcsolati helyzetek foglalkoztatnak, vagy szeretnéd jobban érteni a saját működésedet.',
  body:
    'Figyelmes, személyes beszélgetésekben együtt vizsgáljuk meg, mi történik benned és körülötted. A gondolataid, érzéseid, testi tapasztalataid, kapcsolataid és élethelyzeted felől is megközelítjük azt, ami most foglalkoztat. Nem kész válaszokat vagy recepteket keresünk: abban kísérlek, hogy tisztábban lásd a helyzetedet, és megtaláld a számodra megfelelő következő lépést.',
  primaryCta: { label: 'Első beszélgetés egyeztetése', route: 'egyeni-utitars' },
  secondaryCta: { label: 'Hogyan dolgozom?', route: 'szemlelet' },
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
  title: 'Rendszerek, kultúra és emberi tapasztalat',
  lead:
    'Integrál tanácsadóként abban kísérlek, hogy több nézőpontból is megérthesd azt, ami most foglalkoztat. A rendszerszemléletű gondolkodás, a külföldön töltött évek, a magyar kultúrához és közösségekhez való közeledésem, valamint az Integrál Akadémián szerzett tanulmányaim egyaránt formálták a szemléletemet.',
  paragraphs: [
    'Dániában rendszerszemléletű szoftverfejlesztést tanultam. Ez az időszak megerősítette bennem az összefüggések és a különböző nézőpontok iránti érdeklődést. A külföldön töltött évek a kulturális távolság és a hazatérés kérdéseit is közelebb hozták hozzám.',
    'Hazatérésem után fokozatosan közelebb kerültem a magyar kultúrához, a közösségi élményekhez, a zenéhez és a tánchoz. Ezek a tapasztalatok tovább gazdagították azt, ahogyan az emberi kapcsolatokra, az otthonosságra és az önismeretre tekintek.'
  ],
  highlights: [
    { label: 'Háttér', value: 'Rendszerszemléletű szoftverfejlesztési tanulmányok Dániában' },
    { label: 'Érdeklődés', value: 'Magyar kultúra, közösség, zene és mozgás' },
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
      'Ha egy döntés, visszatérő kapcsolati helyzet vagy élethelyzeti változás foglalkoztat, személyes beszélgetésekben együtt tisztázzuk, mi történik, mi fontos neked, és milyen irányban szeretnél továbbindulni.',
    meta: 'Személyesen Budapesten vagy online · 50 perc',
    points: [
      'Az első beszélgetésen közösen tisztázzuk, mi foglalkoztat, és hogyan lenne érdemes továbbhaladni',
      'Egy konkrét kérdésre fókuszáló 1–3 alkalom vagy hosszabb folyamat',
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
    eyebrow: 'Közösségben',
    title: 'Közös élmények',
    desc:
      'Közösségben mások történetei és nézőpontjai segíthetnek rálátni a saját helyzetedre. A közös figyelem megtartó közeget adhat, és új szempontokat hozhat az önismereti munkába.',
    meta: '',
    points: [],
    ctaLabel: 'Hamarosan',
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
