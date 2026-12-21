export const programCategories = [
  { id: 'mind', label: 'Mind' },
  { id: 'nepkor', label: 'Népkör' },
  { id: 'estek', label: 'Esték' },
  { id: 'elmenymuhelyek', label: 'Élményműhelyek' },
  { id: 'elvonulasok', label: 'Elvonulások' },
  { id: 'kulhoni', label: 'Külhoni programok' }
];

export const individualService = {
  id: 'egyeni-utitars',
  name: 'Egyéni útitárs',
  eyebrow: 'Személyes önismereti kísérés',
  tagline: 'Amikor jó lenne valakivel együtt, ítélkezés nélkül ránézni arra, amiben éppen benne vagy.',
  intro:
    'Az Egyéni útitárs személyre szabott, egyéni önismereti beszélgetés-sorozat vagy rövidebb, fókuszált tájékozódás. Nem kész válaszokat adok, hanem olyan nyugodt és következetes teret tartok, amelyben a saját tapasztalataidból rajzolódik ki új nézőpont.',
  formatSummary: [
    { label: 'Forma', value: 'Személyesen Budapesten vagy online videohívásban' },
    { label: 'Időtartam', value: '50 perc / alkalom' },
    { label: 'Ritmus', value: '1–3 fókuszált alkalom vagy rendszeres (heti/kétheti) folyamat' },
    { label: 'Díjazás', value: 'Egyeztetés során — nem szerepelnek itt rögzített díjak, első találkozás előtt átláthatóan tisztázzuk' }
  ],
  whoFor: [
    'Akik egy fontos döntés, váltás vagy visszatérő élethelyzeti kérdés közepén állnak.',
    'Akik szeretnének tisztábban látni a kapcsolataikban, határaikban és kommunikációjukban.',
    'Akiket érdekel az önismeret úgy, hogy a gondolatok mellett a test jelzéseire és a környezetükre is figyelnek.',
    'Akik nyitottak a személyes felelősségvállalásra, és nem kész recepteket keresnek.'
  ],
  situations: [
    'Döntési bizonytalanság munka, lakhely, külföldről hazatérés vagy életvitel terén.',
    'Ismétlődő félreértések, konfliktusok és kimondatlan elvárások kapcsolatokban.',
    'Belső fáradtság, szétszórtság vagy annak érzése, hogy „túl sok mindent egyszerre cipelek”.',
    'Önazonosság-keresés több kultúra, szerep vagy élethelyzet között.'
  ],
  whatWeDo: [
    'Első alkalommal nyugodtan meghallgatom a helyzetedet, és közösen megnézzük, miről szól most valójában a kérdésed.',
    'A beszélgetésben a tiszta kommunikáció és az integrál négy nézőpont (belső élmény, testi tapasztalat, kapcsolatok, környezet) segít szétszálazni a bonyolult helyzeteket.',
    'Ha számodra is releváns és kérjük, bevonhatunk egyszerű önreflexiós, nyelvi (szóbokor-alapú) vagy történet-/mesealapú nézőpontváltó gyakorlatokat.',
    'Sohasem erőltetek egyetlen módszert: mindig ahhoz nyúlunk, ami az adott beszélgetésben valóban segít.'
  ],
  frames: [
    'Titoktartás és kölcsönös tisztelet.',
    'Az első találkozás nem jár elköteleződési kényszerrel: közösen döntünk a folytatásról.',
    'Világosan egyeztetett időpontok, lemondási és kapcsolattartási szabályok.',
    'Felnőtt, egyenrangú partnerség — a döntések és a tempó mindig a tied marad.'
  ],
  notFor: [
    'Nem pszichoterápia, nem orvosi, pszichiátriai vagy klinikai diagnosztikai ellátás.',
    'Nem alkalmas akut krízishelyzet, súlyos depresszió, pszichózis, aktív szerfüggőség vagy önveszélyeztetés kezelésére.',
    'Nem vállalati executive coaching és nem gyors „10 lépéses sikerprogram”.',
    'Ha olyan támogatásra van szükséged, amely túlmutat az önismereti kísérés keretein, nyíltan jelzem és segítek a megfelelő szakmai irány megtalálásában.'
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
      desc: '1–2 munkanapon belül válaszolok, és egyeztetünk egy alkalmat, a díjazási és lemondási kereteket átláthatóan tisztázva.'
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
    tagline: 'Közös élményalapú körök egyenrangú figyelemmel és megtartó jelenléttel.',
    status: 'Hamarosan',
    statusDetail: 'A következő nyitott alkalmak dátuma szervezés alatt áll. Érdeklődést előzetesen jelezhetsz.',
    summary:
      'A Népkör elnevezés nem kizárólag néprajzi vagy hagyományőrző jelentést hordoz: az együtt töltött idő, az egymásra való valódi figyelés és a közös emberi tapasztalat áll a középpontjában.',
    whoFor:
      'Mindazoknak, akik szeretnének kilépni a mindennapi rohanásból és a képernyők elől, és élő, biztonságos közösségi térben gondolkodni, hallgatni és kapcsolódni.',
    situations:
      'Ha hiányzik egy olyan közeg, ahol nem kell szerepet játszani, nincs kéretlen tanácsadás, mégis őszintén jelen lehet lenni.',
    whatWeDo:
      'Kötött, mégis természetes keretek közötti megosztókör, rövid ráhangolódás, közös témák és figyelmes meghallgatás. Alkalomtól függően helyet kaphat egy-egy történet, egyszerű ritmus vagy közös reflexió.',
    durationFormat: '2–2,5 óra · kis csoport (személyes vagy alkalomszerűen online)',
    frames:
      'Titoktartás („ami itt hangzik el, itt marad”), én-közlések, kéretlen tanácsadás mellőzése, kölcsönös tisztelet.',
    notFor:
      'Nem csoportterápia, nem folklór-bemutató és nem vitakör. Súlyos akut krízis esetén egyéni klinikai segítség javasolt.',
    howToApply: 'Előzetes érdeklődés a kapcsolat oldalon „Népkör” témával.'
  },
  {
    id: 'estek',
    category: 'estek',
    categoryLabel: 'Esték',
    name: 'Esték',
    tagline: 'Tematikus, kötetlenebb, élményközpontú találkozások beszélgetéssel, zenével, történetekkel.',
    status: 'Hamarosan',
    statusDetail: 'Tematikus esték tervezés alatt. Írj, ha értesítést kérsz az első időpontról.',
    summary:
      'Nem előadás és nem tanfolyam: olyan emberi léptékű esték, ahol egy-egy téma (például otthon és úton lét, csend, nyelv és szóbokrok, nézőpontváltás) köré szerveződik a beszélgetés, a zene, egy történet vagy egy egyszerű közös mozgásélmény.',
    whoFor:
      'Bárkinek, aki könnyedebb, nyitottabb formában ismerkedne meg a Teljeskép szemléletével és közösségével.',
    situations:
      'Amikor egy hosszú munkanap után valami feltöltőre, elgondolkodtatóra és emberire vágysz, anélkül hogy azonnal mély elköteleződést kellene vállalnod.',
    whatWeDo:
      'Rövid indító gondolat vagy történet, esetleg élő hangszeres pillanat (pl. furulya) vagy rövid mozgásos bemelegítés, majd kötetlen, vezetett közös beszélgetés.',
    durationFormat: '1,5–2 óra · este, személyesen (főként Budapest)',
    frames:
      'Részvételi, nyitott hangnem — annyit osztasz meg, amennyi számodra kényelmes.',
    notFor:
      'Nem akadémiai előadás, nem koncertjegy-értékesítés és nem vállalati networking-esemény.',
    howToApply: 'Érdeklődési jelzés a kapcsolat oldalon „Esték” témával.'
  },
  {
    id: 'elmenymuhelyek',
    category: 'elmenymuhelyek',
    categoryLabel: 'Élményműhelyek',
    name: 'Élményműhelyek',
    tagline: 'Gyakorlati, részvételi, testet és érzékelést is bevonó önismereti programok.',
    status: 'Hamarosan',
    statusDetail: 'Félnapos és egynapos műhelyek előkészületben.',
    summary:
      'A puszta elmélet ritkán hoz változást. Az Élményműhelyeken olyan gyakorlatokkal dolgozunk, amelyek bevonják a testérzetet, a mozgást, a ritmust, a történeteket vagy a nyelvi reflexiót — mindig az adott téma igénye szerint.',
    whoFor:
      'Azoknak, akik nem csak beszélni szeretnének egy kérdésről, hanem közvetlen, biztonságos gyakorlati tapasztalaton keresztül is ránéznének.',
    situations:
      'Határok gyakorlása, jelenlét és lelassulás, kommunikációs helyzetek kipróbálása, kreatív nézőpontváltás.',
    whatWeDo:
      'A téma függvényében választható modulok: testtudat és légzés/ritmus, tiszta kommunikációs helyzetgyakorlatok, mese- vagy szóbokor-alapú reflexió, közös feldolgozás.',
    durationFormat: '3–6 órás félnapos vagy egynapos alkalom · kis csoport',
    frames:
      'Minden gyakorlat önkéntes; a saját fizikai és érzelmi határaid betartása elsődleges.',
    notFor:
      'Nem teljesítmény-orientált workshop, nem terápia és nem gyógyító ígéretet tevő tréning.',
    howToApply: 'Előzetes érdeklődés a kapcsolat oldalon „Élményműhelyek” témával.'
  },
  {
    id: 'elvonulasok',
    category: 'elvonulasok',
    categoryLabel: 'Elvonulások',
    name: 'Elvonulások',
    tagline: 'Többnapos lelassulás, közös ritmus és természetközeli reflexió.',
    status: 'Tervezés alatt',
    statusDetail: 'Jelenleg nincs meghirdetett elvonulás. Érdeklődőknek jelezzük, amint körvonalazódik az első alkalom.',
    summary:
      'Az évszakok ritmusához igazodó, emberi léptékű többnapos programok, ahol a mindennapi környezettől való távolság segít új nézőpontból ránézni az elmúlt időszakra és a következő lépésekre.',
    whoFor:
      'Akik egy hosszabb, összefüggő időszakra keresnek csendes, közösségi és természetközeli megállót.',
    situations:
      'Életszakasz-váltás, év végi vagy tavaszi összegzés, tartós fáradtság utáni lelassulás.',
    whatWeDo:
      'Közös napi ritmus, séták, csendes időszakok, megosztókör, zene, történetek és pihenés — zsúfolt programlista nélkül.',
    durationFormat: '2–4 nap · tervezés alatt',
    frames:
      'Fontos jogi és gyakorlati keret: az elvonulási programok nem minősülnek kereskedelmi utazásszervezésnek.',
    notFor:
      'Nem pszichiátriai vagy klinikai rehabilitáció, és nem wellness-üdülés.',
    howToApply: 'Előzetes érdeklődés a kapcsolat oldalon „Elvonulások” témával.'
  },
  {
    id: 'hatarhid-kulhoni',
    category: 'kulhoni',
    categoryLabel: 'Külhoni programok',
    name: 'Határhíd találkozások',
    tagline: 'Kölcsönös kapcsolódási és közösségi élményprogramok külhoni magyar közösségekkel.',
    status: 'Előkészítés alatt',
    statusDetail: 'Online és személyes találkozási formátumok kialakítás alatt.',
    summary:
      'Nyitott találkozási tér a többes kötődés, a közös nyelv, a távolság és az otthonosság tapasztalatainak megosztására — kölcsönös kíváncsisággal, ideológia és elvárások nélkül.',
    whoFor:
      'Külhoni magyar közösségeknek, külföldön élő magyaroknak és azoknak, akik számára fontos a határon átívelő emberi kapcsolódás.',
    situations:
      'Amikor több kultúra között élve jó lenne megosztani a tapasztalatokat és közös, élő találkozásokban részt venni.',
    whatWeDo:
      'Online körök, vendégprogramok, közös beszélgetések, történetek, zenei és nyelvi műhelyek (pl. Szóbokor-esték).',
    durationFormat: 'Online (90–120 perc) vagy helyszíni meghívásos alkalom',
    frames:
      'Nem politikai, nem asszimilációs és nem identitásideológiai program — kizárólag kölcsönös emberi találkozás.',
    notFor:
      'Nem hagyományőrző kampány, nem politikai rendezvény és nem kereskedelmi utazásszervezés.',
    howToApply: 'Részletek a Határhíd oldalon vagy közvetlen megkeresés a kapcsolat űrlapon.'
  }
];

/**
 * Ténylegesen meghirdetett, nyitott alkalmak listája.
 * Szabály: csak valós, visszaigazolt dátumok és események kerülhetnek ide.
 * Jelenleg üres, ezért az oldal őszintén „Hamarosan / Érdeklődés” állapotot mutat.
 */
export const upcomingPrograms = [];
