export const programCategories = [
  { id: 'mind', label: 'Összes' },
  { id: 'nepkor', label: 'Népkör' },
  { id: 'estek', label: 'Tematikus esték' },
  { id: 'elmenymuhelyek', label: 'Élményműhelyek' },
  { id: 'elvonulasok', label: 'Elvonulások' },

];

export const individualService = {
  id: 'egyeni-utitars',
  name: 'Egyéni útitárs',
  eyebrow: 'Személyes önismereti kísérés',
  tagline: 'Egyéni önismereti beszélgetések, ha döntés előtt állsz, visszatérő kapcsolati helyzetek foglalkoztatnak, vagy szeretnéd jobban érteni a saját működésedet.',
  intro:
    'Az Egyéni útitárs személyes beszélgetés, amelyben időt és figyelmet adunk annak, ami most foglalkoztat. Közösen pontosítjuk a kérdésedet, megvizsgáljuk a helyzet különböző oldalait, és keressük, milyen következő lépés illik hozzád. Nem szükséges előre pontosan megfogalmaznod a problémádat: elég, ha van valami, amire szeretnél jobban rálátni.',
  formatSummary: [
    { label: 'Forma', value: 'Személyesen Budapesten vagy online videohívásban' },
    { label: 'Időtartam', value: '50 perc / alkalom' },
    { label: 'Ritmus', value: '1–3 fókuszált alkalom vagy rendszeres (heti/kétheti) folyamat' },
    { label: 'Díjazás', value: 'Az aktuális díjról az időpont véglegesítése előtt tájékoztatlak' }
  ],
  whoFor: [
    'Akik döntés, költözés, hazatérés vagy más élethelyzeti váltás előtt szeretnének tisztábban látni.',
    'Akik szeretnék jobban érteni a kapcsolataikban visszatérő helyzeteket, saját reakcióikat és határaikat.',
    'Akik kíváncsiak arra, hogyan hatnak rájuk a gondolataik, érzéseik, testi tapasztalataik és életkörülményeik.',
    'Akik nyitottak arra, hogy saját szempontjaikat is kíváncsian megvizsgálják.'
  ],
  situations: [
    'Döntés munka, lakóhely vagy egy új életszakasz előtt.',
    'Visszatérő konfliktusok, félreértések és ki nem mondott elvárások a kapcsolatokban.',
    'Olyan időszak, amikor egyszerre sok gondolat, érzés vagy feladat van jelen.',
    'Kérdések arról, mi fontos neked, és milyen irányban szeretnél továbbhaladni.'
  ],
  whatWeDo: [
    'Az első alkalommal meghallgatom, mi foglalkoztat, és együtt pontosítjuk, min szeretnél dolgozni.',
    'A gondolataid, érzéseid, testi tapasztalataid, kapcsolataid és életkörülményeid felől is megvizsgáljuk a helyzetet.',
    'Ha illik a témához, önreflexiós kérdésekkel, történetekkel vagy mesei képekkel is dolgozhatunk.',
    'A beszélgetések ritmusát és az alkalmazott gyakorlatokat ahhoz igazítjuk, amivel érkezel.'
  ],
  frames: [
    'Titoktartás és kölcsönös tisztelet.',
    'Az első találkozás nem jár elköteleződési kényszerrel: közösen döntünk a folytatásról.',
    'Világosan egyeztetett időpontok, lemondási és kapcsolattartási szabályok.',
    'Felnőtt, egyenrangú partnerség. A döntések és a tempó mindig a tiéd.'
  ],
  firstMeetingSteps: [
    {
      step: '01',
      title: 'Rövid üzenet',
      desc: 'Leírod pár mondatban, mi az, ami most foglalkoztat, és személyesen vagy online találkoznál-e szívesebben.'
    },
    {
      step: '02',
      title: 'Időpont és keretek',
      desc: 'Válaszomban egyeztetünk egy alkalmat, és még az időpont véglegesítése előtt tisztázzuk a díjazást és a lemondási feltételeket.'
    },
    {
      step: '03',
      title: 'Első beszélgetés (50 perc)',
      desc: 'Ráhangolódunk a témádra, kipróbálod, hogyan dolgozunk együtt, és a végén szabadon eldöntjük, folytatjuk-e.'
    }
  ]
};

export const programFormats = [
  {
    id: 'nepkor',
    category: 'nepkor',
    categoryLabel: 'Népkör',
    name: 'Népkör',
    tagline: 'Figyelmes közös tér, ahol mások történetei mellett a saját kérdésedre is ránézhetsz.',
    status: 'Hamarosan',
    statusDetail: 'A következő nyitott alkalmak dátuma szervezés alatt áll. Érdeklődést előzetesen jelezhetsz.',
    summary:
      'A Népkörben az együtt töltött idő, az egymásra figyelés és a közös emberi tapasztalat áll a középpontban.',
    whoFor:
      'Azoknak, akik szeretnének kiszakadni a napi rohanásból, meghallgatni másokat, és egy elfogadó közegben megosztani a saját tapasztalataikat.',
    situations:
      'Ha jól jönne egy figyelmes közeg, ahol a saját tempódban beszélhetsz arról, ami most foglalkoztat.',
    whatWeDo:
      'Rövid ráhangolódás után közös témák és figyelmes meghallgatás következik. Egy történet vagy egyszerű ritmusgyakorlat segíthet közelebb kerülni ahhoz, amit nehéz elsőre szavakba önteni.',
    durationFormat: '2–2,5 óra · kis csoport (személyes vagy alkalomszerűen online)',
    frames:
      'A kör résztvevőit közös titoktartásra kérem. Arra törekszünk, hogy mindenki biztonságban oszthassa meg a saját történetét, és mások személyes élményeit ne adjuk tovább. A csoporttagok vállalását azonban nem tudom teljes körűen garantálni.',
    howToApply: 'Előzetes érdeklődés a kapcsolat oldalon „Népkör” témával.'
  },
  {
    id: 'estek',
    category: 'estek',
    categoryLabel: 'Tematikus esték',
    name: 'Tematikus esték',
    tagline: 'Könnyed közös esték zenével, történetekkel és olyan témákkal, amelyek a hétköznapokhoz kapcsolódnak.',
    status: 'Hamarosan',
    statusDetail: 'Tematikus esték tervezés alatt. Írj, ha értesítést kérsz az első időpontról.',
    summary:
      'A tematikus estéken egy-egy téma köré szerveződik a beszélgetés, a zene, egy történet vagy egy egyszerű közös mozgásélmény. Otthonról, úton levésről, csöndről, nyelvről és nézőpontváltásról is szó eshet.',
    whoFor:
      'Bárkinek, aki könnyedebb, nyitottabb formában kapcsolódna az önismereti témákhoz és a közösséghez.',
    situations:
      'Ha a hétköznapok után jól esne megállni, beszélgetni, és egy témára más nézőpontból is ránézni.',
    whatWeDo:
      'Egy rövid történet, zene vagy mozgás indítja az estét, utána közösen beszélgetünk a választott témáról.',
    durationFormat: '1,5–2 óra · este, személyesen (főként Budapest)',
    frames:
      'Nyitott, részvételi alkalom. Annyit osztasz meg, amennyi számodra kényelmes.',
    howToApply: 'Érdeklődési jelzés a kapcsolat oldalon „Tematikus esték” témával.'
  },
  {
    id: 'elmenymuhelyek',
    category: 'elmenymuhelyek',
    categoryLabel: 'Élményműhelyek',
    name: 'Élményműhelyek',
    tagline: 'Gyakorlati alkalmak, ahol a beszélgetés mellett mozgással, érzékeléssel és történetekkel is dolgozunk.',
    status: 'Hamarosan',
    statusDetail: 'Félnapos és egynapos műhelyek előkészületben.',
    summary:
      'Az Élményműhelyeken egy témára gyakorlati feladatokon keresztül nézünk rá. A mozgás, a ritmus és a történet segíthet észrevenni, hogyan jelenik meg ez a kérdés a saját életedben.',
    whoFor:
      'Azoknak, akik egy kérdésre beszélgetés és közvetlen, biztonságos tapasztalás útján is ránéznének.',
    situations:
      'Határok és szükségletek megfogalmazása, lelassulás, kommunikációs helyzetek gyakorlása és új nézőpontok keresése.',
    whatWeDo:
      'A témához illő gyakorlatokkal dolgozunk: testtudattal, légzéssel, kommunikációs helyzetekkel vagy történetekkel. Utána közösen átgondoljuk, mit viszel magaddal a hétköznapokba.',
    durationFormat: '3–6 órás félnapos vagy egynapos alkalom · kis csoport',
    frames:
      'Minden gyakorlat önkéntes; a saját fizikai és érzelmi határaid betartása elsődleges.',
    howToApply: 'Előzetes érdeklődés a kapcsolat oldalon „Élményműhelyek” témával.'
  },
  {
    id: 'elvonulasok',
    category: 'elvonulasok',
    categoryLabel: 'Elvonulások',
    name: 'Elvonulások',
    tagline: 'Több nap, kevesebb sietség és idő arra, hogy átgondold, hol tartasz.',
    status: 'Tervezés alatt',
    statusDetail: 'Jelenleg nincs meghirdetett elvonulás. Érdeklődőknek jelezzük, amint körvonalazódik az első alkalom.',
    summary:
      'A megszokott környezetből kilépve több idő jut arra, hogy átgondold az elmúlt időszakot, rendezd a tapasztalataidat, és megfogalmazd, mire szeretnél figyelni a folytatásban.',
    whoFor:
      'Akik egy hosszabb, összefüggő időszakra keresnek csendes, közösségi és természetközeli megállót.',
    situations:
      'Életszakasz-váltás, év végi vagy tavaszi összegzés, tartós fáradtság utáni lelassulás.',
    whatWeDo:
      'A közös napokban sétának, csendnek, megosztókörnek, zenének, történeteknek és pihenésnek is jut idő.',
    durationFormat: '2–4 nap · tervezés alatt',
    frames:
      'A pontos részvételi, utazási, szállás- és díjazási feltételeket az adott program meghirdetésekor tesszük közzé.',
    howToApply: 'Előzetes érdeklődés a kapcsolat oldalon „Elvonulások” témával.'
  }
];

/**
 * Ténylegesen meghirdetett, nyitott alkalmak listája.
 * Szabály: csak valós, visszaigazolt dátumok és események kerülhetnek ide.
 * Jelenleg üres, ezért az oldal őszintén „Hamarosan / Érdeklődés” állapotot mutat.
 */
export const upcomingPrograms = [];
