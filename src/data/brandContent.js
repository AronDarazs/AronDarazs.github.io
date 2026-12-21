export const heroContent = {
  eyebrow: 'TELJESKÉP · Élményalapú önismereti és közösségi műhely',
  title: 'Élményekből új nézőpontok.',
  subtitle:
    'Egyéni kísérés és közös élményműhelyek az önismeret, a személyes tapasztalat és a közösségi élmények metszetében.',
  body:
    'Másképp ránézni önmagunkra, a helyzeteinkre és a minket körülvevő világra. Egyéni beszélgetéseken, közös programokon, zenén, mozgáson és utazásokon keresztül.',
  primaryCta: { label: 'Egyéni útitárs', route: 'egyeni-utitars' },
  secondaryCta: { label: 'Közelgő programok', route: 'programok' },
  image: null,
  imageSlot: 'hero',
  imageCaption: 'Fotó helye: természetes fényű portré vagy helyszíni kép (public/images/teljeskep/hero.jpg)',
  imageAlt:
    'Természetes fényű szerkesztőségi fotó helye a Teljeskép nyitóképéhez'
};

export const introStory = {
  eyebrow: 'Röviden rólam',
  title: 'Rendszerek, távolság és visszatérés',
  lead:
    'Szoftverfejlesztői háttérrel, több év külföldi tapasztalattal és az Integrál Akadémia képzésével keresem azt a közös nyelvet, amelyben a józan gondolkodás és a megélt élmény egyszerre kap helyet.',
  paragraphs: [
    'Dániában tanultam rendszerszemléletű szoftverfejlesztést: onnan hozom a tiszta struktúra és az összefüggések iránti figyelmet. A külföldi évek biztonságos, jó időszak voltak, mégis ott vált világossá számomra, mennyire számít a kulturális távolság és a visszatérés tapasztalata.',
    'Hazatérés után a táncház, a népzene, a furulya és a közösségi együttlétek mutatták meg, hogyan válhat a személyes önismeret élő, testben is megélt tapasztalattá. Az Integrál Akadémián készült szakdolgozatomban ezt a gondolkodást és a magyar nyelvi-kulturális rétegeket kapcsoltam össze egy gyakorlati keretrendszerré.'
  ],
  highlights: [
    { label: 'Háttér', value: 'Szoftverfejlesztés és rendszerszemlélet (Dánia)' },
    { label: 'Tapasztalat', value: 'Népzene, furulya, kaval és közösségi körök' },
    { label: 'Képzés', value: 'Integrál Akadémia — integrál tanácsadó és körvezető' }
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
      'Nyugodt, bizalmi keretek között zajló egyéni önismereti kísérés. Amikor egy konkrét helyzetet szeretnél tisztábban látni, vagy rendszeres beszélgetésekben néznél rá a saját mintáidra.',
    meta: 'Személyesen Budapesten vagy online · 50 perc',
    points: [
      'Első találkozás összehangolódással, elköteleződési kényszer nélkül',
      'Konkrét élethelyzetre fókuszáló 1–3 alkalom vagy hosszabb folyamat',
      'Tiszta kommunikáció, egyéni ritmus és világos keretek'
    ],
    ctaLabel: 'Megnézem az Egyéni útitárs oldalt',
    route: 'egyeni-utitars',
    image: null,
    imageSlot: 'egyeni',
    imageCaption: 'Fotó helye: beszélgetés természetes környezetben',
    imageAlt:
      'Világos, nyugodt beszélgetőtér fotójának helye'
  },
  {
    id: 'kozos',
    eyebrow: 'Együtt töltött idő',
    title: 'Közös élmények',
    desc:
      'Népkör, kötetlen Esték és gyakorlati Élményműhelyek: olyan alkalmak, ahol a beszélgetés mellett a történetek, a zene, a mozgás és a közös figyelem teremtenek új nézőpontokat.',
    meta: 'Népkör · Esték · Élményműhelyek · Elvonulások',
    points: [
      'Egyenrangú, kéretlen tanácsok nélküli közösségi figyelem',
      'Nem előadás és nem tanfolyam — részvételi, élő tapasztalás',
      'Külhoni és utazós formátumok a Határhíd és Úton–otthon keretében'
    ],
    ctaLabel: 'Programok és formátumok',
    route: 'programok',
    image: null,
    imageSlot: 'kozos',
    imageCaption: 'Fotó helye: hangszerek, jegyzetek vagy közösségi tér',
    imageAlt:
      'Közösségi élmények és műhelyek fotójának helye'
  }
];

export const fourPerspectives = [
  {
    id: 'belso',
    tag: '01 · Én / belső',
    root: 'LÁT · ÉRZ',
    title: 'Belső élmények',
    desc:
      'Gondolatok, érzések, belső kérdések, képek és történetek. Hogyan élem meg belül ugyanazt a helyzetet, amely kívülről egyértelműnek tűnik?'
  },
  {
    id: 'testi',
    tag: '02 · Test / egyéni',
    root: 'ÉL · MÉR',
    title: 'Testi tapasztalat',
    desc:
      'Légzés, ritmus, mozgás, fáradtság és jelenlét. Mit jelez a test a terhelésről, a nyugalomról vagy arról, amikor valami nincs a helyén?'
  },
  {
    id: 'kozosseg',
    tag: '03 · Mi / kapcsolatok',
    root: 'SZER · SZÓ',
    title: 'Közösség és emberi kapcsolatok',
    desc:
      'Közös történetek, határok, kimondott és kimondatlan elvárások. Hogyan alakulunk egymás figyelmében és visszajelzéseiben?'
  },
  {
    id: 'kornyezet',
    tag: '04 · Rendszer / környezet',
    root: 'FÖLD · ŰR',
    title: 'Környezet és életrendszerek',
    desc:
      'Munkaritmus, lakókörnyezet, évszakok, digitális szokások és kulturális háttér. Milyen keretek támogatnak vagy merítenek ki a mindennapokban?'
  }
];

export const wordRoots = [
  {
    root: 'LÁT',
    words: 'lát · átlát · rálátás · belátás · látókör · látásmód',
    meaning: 'A nézőpontváltás és az összefüggések tisztább észrevétele.'
  },
  {
    root: 'ÉP / EGY',
    words: 'ép · épség · épít · egész · egészség · egység · kiegészít',
    meaning: 'A különálló részek összetartozása és egymást kiegészítő rendje.'
  },
  {
    root: 'ÉL',
    words: 'él · élet · életerő · élmény · élő · átél',
    meaning: 'Az elmélet helyett a közvetlenül megélt, jelenlévő tapasztalat.'
  },
  {
    root: 'SZER',
    words: 'szeretet · szertartás · szerkezet · szerves · szerződés · szerep',
    meaning: 'Kapcsolódás, belső és közös rend, világos keretek.'
  },
  {
    root: 'SZÓ',
    words: 'szó · szól · szólás · szóbeli · szótár · szószóló',
    meaning: 'Őszinte kimondás, meghallgatás és jelentést adó nyelv.'
  },
  {
    root: 'MÉR',
    words: 'mér · mérték · mérleg · mérlegel',
    meaning: 'Arányérzék, tájékozódás és józan mérlegelés a döntésekben.'
  },
  {
    root: 'ŐS / MAG / FÖLD',
    words: 'eredet · alap · otthonosság · gyökerek',
    meaning: 'Stabil kiindulópont, ahonnan el lehet indulni és ahová vissza lehet térni.'
  },
  {
    root: 'BŐ / ÁR / VÉR',
    words: 'áramlás · érzéki és érzelmi tapasztalat',
    meaning: 'Mozgás, intenzitás és az élő érzelmi valóság.'
  },
  {
    root: 'RÉV / ÉRZ / SEJT',
    words: 'érzékelés · ráhangolódás · átmenet · megfigyelés',
    meaning: 'Finom észlelés az ismerős és az új közötti átmenetekben.'
  },
  {
    root: 'ŰR / CSEND',
    words: 'figyelem · szünet · elcsendesedés',
    meaning: 'Tér két gondolat, két szó vagy két életszakasz között.'
  },
  {
    root: 'TEL / MIND',
    words: 'teljesség · minden · összefüggő egész',
    meaning: 'A részletek együttes képe, anélkül hogy bármit kizárnánk.'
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
      'Valódi közös pillanatok — kizárólag a résztvevők hozzájárulásával'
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
      'Minden kép rólad szóljon — a helyek és a történetek legalább ilyen fontosak'
    ]
  }
];
