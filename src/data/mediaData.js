export const podcastData = {
  workingTitle: 'Szóköz',
  isWorkingTitle: true,
  status: 'Hamarosan indul',
  subtitle:
    'Beszélgetések és hangzó jegyzetek az önismeret, a kultúra, az emberi tapasztalat, az utazás, az identitás, a közösség és a nyelv határán.',
  description:
    'Az első epizódok előkészületben vannak',
  themes: [
    'Önismeret és mindennapi nézőpontváltás',
    'Kultúra, hagyomány és kortárs élet',
    'Utazás, távolság és visszatérés',
    'Többes kötődés és közösségi tapasztalat',
    'Nyelv, gondolkodás és jelentésrétegek'
  ],
  languageSegment: {
    title: 'Nyelvi jegyzetek',
    status: 'Visszatérő rovat (előkészületben)',
    desc:
      'A magyar szavak jelentésrétegeit emberi tapasztalatokon keresztül vizsgáljuk, új kérdéseket keresve a hétköznapi nyelvben.',
  },
  plannedSlots: [
    {
      number: '01',
      status: 'Előkészületben',
      title: 'Miért éppen Teljeskép? — élmény, távolság, visszatérés',
      desc: 'Bevezető epizód a műhely gondolati hátteréről, a dániai évekről és arról, hogyan áll össze a kép több nézőpontból.'
    },
    {
      number: '02',
      status: 'Előkészületben',
      title: 'Mit ad a szünet a rálátásnak?',
      desc: 'Tervezett jegyzet arról, hogyan segít a lelassulás és a figyelem abban, hogy másképp lássuk a helyzeteinket.'
    },
    {
      number: '03',
      status: 'Tervezett vendégbeszélgetés',
      title: 'Úton–otthon és többes kötődés',
      desc: 'Kötetlen beszélgetés a külföldi létről, a hazatérésről és a többes kötődés hétköznapi tapasztalatairól.'
    }
  ]
};

export const socialChannels = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '',
    url: 'https://www.instagram.com/arondarazs.integral',
    available: true,
    desc: 'Rövid videók és jegyzetek az önismeretről és a hétköznapi tapasztalatokról.'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '',
    url: 'https://www.tiktok.com/@arondarazs.integral',
    available: true,
    desc: 'Rövid videók és jegyzetek az önismeretről és a hétköznapi tapasztalatokról.'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: 'Hamarosan',
    url: null,
    available: false,
    desc: 'A Szóköz hosszabb beszélgetései és helyszíni videói — előkészületben.'
  },
  {
    id: 'spotify',
    name: 'Spotify / Apple Podcasts',
    handle: 'Hamarosan',
    url: null,
    available: false,
    desc: 'Audio-epizódok az első megjelenés után válnak elérhetővé.'
  }
];

export const shortVideoPillars = [
  {
    title: 'Hétköznapi önismereti kérdések',
    desc: 'Rövid, emberi, klisémentes felvetések döntésekről, határokról és visszatérő mintákról.'
  },
  {
    title: 'Élmények és nézőpontváltás',
    desc: 'Hogyan változik egy helyzet képe, ha másik szögből — testből, kapcsolatból vagy környezetből — nézünk rá.'
  },
  {
    title: 'Kulturális és nyelvi érdekességek',
    desc: 'Rövid videók a hétköznapi magyar szavak és történetek jelentésrétegeiről.'
  },
  {
    title: 'Utazások és helyszíni tapasztalatok',
    desc: 'Rövid bevágások, tájak, gondolatok az Úton–otthon útjairól.'
  },
  {
    title: 'Közösségi alkalmak és programok',
    desc: 'Betekintés a Népkör, Tematikus esték és Élményműhelyek készülésébe és hangulatába.'
  },
  {
    title: 'Szakmai reflexiók',
    desc: 'Őszinte gondolatok az integrál szemléletről, az egyéni kísérésről és a digitális világról.'
  }
];

export const digitalLabProjects = [
  {
    id: 'reflexio-naplo',
    status: 'Koncepció / Validáció',
    title: 'Önreflexiós napló',
    tag: 'Személyes eszköz',
    desc:
      'Egyszerű, reklámmentes digitális naplóötlet, amely a négy nézőpont (belső élmény, testi állapot, kapcsolatok, környezet) mentén segít rögzíteni és visszanézni a mindennapi tapasztalatokat.',
    note: 'Nem készül orvosi vagy terápiás alkalmazásnak; jelenleg koncepció- és igényfelmérési szakaszban van.'
  },
  {
    id: 'szobokor-tudastar',
    status: 'Koncepció / Prototípus-terv',
    title: 'Magyar nyelv és kulturális tudástár',
    tag: 'Nyelv és kultúra',
    desc:
      'Interaktív szótár- és térképterv, amely a magyar szavak történeti és mindennapi jelentésrétegeit mutatná be.',
    note: 'Első lépésként a weboldal Tudástár és Szóköz-rovataiban teszteljük a tartalmi szerkezetet.'
  },
  {
    id: 'hatarhid-eszkoz',
    status: 'Korai ötlet / Kutatás',
    title: 'Határhíd közösségi kapcsolódási eszköz',
    tag: 'Külhoni közösség',
    desc:
      'Olyan egyszerű digitális felület ötlete, amely megkönnyíti a különböző országokban élő magyar közösségek és kisebb csoportok egymásra találását, programjaihoz való csatlakozását.',
    note: 'Fejlesztés előtt valós közösségi igények és beszélgetések alapján validáljuk.'
  }
];
