export const podcastData = {
  workingTitle: 'Szóköz',
  isWorkingTitle: true,
  status: 'Hamarosan indul',
  subtitle:
    'Beszélgetések arról, hogyan érthetjük meg jobban a saját reakcióinkat, kapcsolatainkat, döntéseinket és a hazatérés tapasztalatát.',
  description:
    'A Szóköz jelenleg előkészületben van. A tervezett témák és rovatok már körvonalazódnak; megjelenő epizódok egyelőre nincsenek.',
  themes: [
    'Önismeret és mindennapi nézőpontváltás',
    'Kultúra, hagyomány és kortárs élet',
    'Utazás, távolság és visszatérés',
    'Külföldi évek és hazatérés',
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
      title: 'Miért éppen Teljeskép? Élmény, távolság, visszatérés',
      desc: 'Bevezető epizód a műhely gondolati hátteréről, a dániai évekről és arról, hogyan áll össze a kép több nézőpontból.'
    },
    {
      number: '02',
      status: 'Tervezett téma',
      title: 'Mit ad a szünet a rálátásnak?',
      desc: 'Rövid írás vagy beszélgetés terve arról, milyen szerepe lehet a lelassulásnak és a figyelemnek a hétköznapi helyzetek átgondolásában.'
    },
    {
      number: '03',
      status: 'Tervezett vendégbeszélgetés',
      title: 'Külföldi évek és hazatérés',
      desc: 'Kötetlen beszélgetés a külföldi évek élményeiről, a hazatérésről és arról, hogyan találjuk meg a helyünket két otthon között.'
    }
  ]
};

export const socialChannels = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@arondarazs.integral',
    url: 'https://www.instagram.com/arondarazs.integral',
    available: true,
    desc: 'Rövid videók és jegyzetek az önismeretről és a hétköznapi tapasztalatokról.'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@arondarazs.integral',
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
    desc: 'A Szóköz hosszabb beszélgetései és helyszíni videói előkészületben vannak.'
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
    desc: 'Hogyan változik egy helyzet képe, ha a test, a kapcsolatok vagy a környezet felől nézünk rá.'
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
    title: 'Közösség és kapcsolódás',
    desc: 'Történetek arról, hogyan segíthetnek a közös élmények és mások nézőpontjai jobban érteni a saját helyzetünket.'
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
    note: 'Jelenleg koncepció- és igényfelmérési szakaszban van; még nem használható digitális eszköz.'
  },
  {
    id: 'szobokor-tudastar',
    status: 'Koncepció / Prototípus-terv',
    title: 'Magyar nyelv és kulturális tudástár',
    tag: 'Nyelv és kultúra',
    desc:
      'Interaktív szótár- és térképterv, amely a magyar szavak történeti és mindennapi jelentésrétegeit mutatná be.',
    note: 'Korai koncepció. A tartalmi szerkezetet elsőként a weboldal Tudástárában és a tervezett Szóköz-rovatban lehet kipróbálni.'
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
