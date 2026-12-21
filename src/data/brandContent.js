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
  imageCaption: '',
  imageAlt:
    'Természetközeli, geometrikus ábra az élményből születő rálátásról'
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
      'Egyenrangú, kéretlen tanácsok nélküli közösségi figyelem',
      'A tematikus estéken történetek, zene, beszélgetés és közös tapasztalás kap helyet.',
      'Külhoni és utazós formátumok a Határhíd és Úton–otthon keretében'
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
    tag: '01 · Én / belső',
    title: 'Belső élmények',
    desc:
      'Gondolatok, érzések, belső kérdések, képek és történetek. Hogyan élem meg belül ugyanazt a helyzetet, amely kívülről egyértelműnek tűnik?'
  },
  {
    id: 'testi',
    tag: '02 · Test / egyéni',
    title: 'Testi tapasztalat',
    desc:
      'Légzés, ritmus, mozgás, fáradtság és jelenlét. Mit jelez a test a terhelésről, a nyugalomról vagy arról, amikor valami nincs a helyén?'
  },
  {
    id: 'kozosseg',
    tag: '03 · Mi / kapcsolatok',
    title: 'Közösség és emberi kapcsolatok',
    desc:
      'Közös történetek, határok, kimondott és kimondatlan elvárások. Hogyan alakulunk egymás figyelmében és visszajelzéseiben?'
  },
  {
    id: 'kornyezet',
    tag: '04 · Rendszer / környezet',
    title: 'Környezet és életrendszerek',
    desc:
      'Munkaritmus, lakókörnyezet, évszakok, digitális szokások és kulturális háttér. Milyen keretek támogatnak vagy merítenek ki a mindennapokban?'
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
