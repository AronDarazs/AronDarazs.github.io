export const servicesData = [
  {
    id: "individual",
    visibility: "all",
    icon: "compass",
    type: "Egyéni Kísérés (Folyamat és Orientáció)",
    name: "Integrál Tanácsadás és Önismeret",
    desc: "Személyre szabott, elmélyült kísérés heti rendszeres ülésekkel a tartós belső rendeződésért, vagy 1–3 alkalmas fókuszált konzultáció egy konkrét élethelyzeti elakadásban.",
    features: [
      "Heti 50 perces ülések a gondolati, érzelmi és testi minták átdolgozására",
      "Személyiségtípusok (MBTI, Enneagram) figyelembe vétele a személyre szabott haladásért",
      "Célzott orientáció: döntési helyzetek és belső elakadások tisztázása",
      "Tiszta Kommunikáció és biztonságos, megtartó tanácsadói tér"
    ],
    buttonText: "Konzultáció igénylése →",
    featured: true,
    featuredBadge: "Kiemelt Folyamat"
  },
  {
    id: "circle",
    visibility: "all",
    icon: "circle",
    type: "Közösségi Tér és Facilitáció",
    name: "Integrál Megosztókörök és Csoportok",
    desc: "Biztonságos, megtartó közeg, ahol kéretlen tanácsok és ítélkezés nélkül, egyenrangú figyelemmel osztjuk meg a belső megéléseinket.",
    features: [
      "Egyenrangú, ítélkezésmentes tér és tiszta meghallgatás",
      "Csoportos önismereti gyakorlatok és kapcsolati tükrök",
      "Évköri elvonulások és tematikus műhelyek"
    ],
    buttonText: "Részletek és jelentkezés →",
    featured: false
  },
  {
    id: "folklore",
    visibility: "all",
    icon: "sprout",
    type: "Szimbolikus Mélylélektan",
    name: "Népmesék, Archetípusok és a 7 Vezérgyök",
    desc: "Szakdolgozati kutatásomon alapuló módszertan: a magyar népmesék próbatételei, a nyelv gyökrendszere és az archetípusok (Világfa, Tejút, Tarot) mint belső beavatási térképek.",
    features: [
      "Népmesei 3-2-1 árnyékmunka és a belső sárkányok megszelídítése",
      "A 7 magyar vezérgyök bölcselete a kognitív átkeretezésben",
      "Archetípusos szimbólumok az elakadások feloldására"
    ],
    buttonText: "Részletek és jelentkezés →",
    featured: false
  },
  {
    id: "tech",
    visibility: "all",
    icon: "pulse",
    type: "Élettani adatok és Életmód",
    name: "Biofeedback és HRV Adatelemzés",
    desc: "Rendszerfejlesztői tapasztalatomra és az integrál négy kvadráns szemléletére építve fejlesztés alatt álló szolgáltatás: okoseszközök (HRV, alvás) adatainak elemzése a mindennapi terhelés és regeneráció megértéséhez.",
    features: [
      "A vegetatív idegrendszer és a szívritmus-variabilitás (HRV) követése",
      "Alvásminőség, pihenési fázisok és a regenerációs kapacitás tudatosítása",
      "Mérhető szokások és kiegyensúlyozott napi életritmus kialakítása"
    ],
    buttonText: "Hamarosan elérhető",
    isComingSoon: true,
    badgeText: "Hamarosan",
    featured: false
  }
];

export const consultationProcessSteps = [
  {
    step: "01",
    tag: "Első Találkozás",
    title: "Összehangolódás és Tájékozódás",
    lead: "Az első 50 perces ülés a megismerkedésről, a biztonságos ráhangolódásról és a hozott téma feltérképezéséről szól.",
    desc: "Meghallgatom a történetedet, feltárjuk az aktuális belső dilemmáidat vagy elakadásaidat. Nincs elköteleződési kényszer: az ülés végén mindketten őszintén megvizsgáljuk, megvan-e a kölcsönös szimpátia és bizalom, és én vagyok-e a legmegfelelőbb kísérő a folyamatodhoz. Ha igen, tisztázzuk a kereteket és a ritmust; ha más jellegű támogatásra van szükséged, segítő útmutatással látlak el.",
    points: [
      {
        icon: "ear",
        label: "Biztonságos meghallgatás",
        text: "Ítélkezésmentes, diszkrét tér, ahol elvárások nélkül oszthatod meg a helyzetedet."
      },
      {
        icon: "compass",
        label: "Fókuszpont meghatározása",
        text: "Közösen megfogalmazzuk azt a belső kérdést, amellyel dolgozni szeretnél."
      },
      {
        icon: "handshake",
        label: "Kölcsönös döntés a keretekről",
        text: "Rendszeres heti folyamat vagy 1–3 alkalmas fókuszált orientáció megbeszélése."
      }
    ],
    quote: "„Az első ülés nem elköteleződés, hanem a tiszta rálátás és az összehangolódás tere.”"
  },
  {
    step: "02",
    tag: "Módszertanunk",
    title: "Személyre Szabott Eszköztár",
    lead: "A kísérés nem egyetlen merev sablonra épül, hanem az elme, a test, az érzelmek és a szimbólumok integrált találkozására.",
    desc: "A folyamatban az adott helyzethez és a te személyiségedhez igazítjuk az eszközöket: a Tiszta Kommunikáció segít a mindennapi kapcsolatok és konfliktusok rendezésében; a személyiségtípustanok (MBTI, Enneagram) rávilágítanak a kognitív és motivációs szűrőidre; míg az elmélyült fázisokban a magyar népmesék, a 7 vezérgyök vagy az élettani jelzések (HRV, légzés) támogatják a mélyebb rendeződést.",
    points: [
      {
        icon: "speech",
        label: "Tiszta Kommunikáció",
        text: "Játszmáktól mentes kapcsolódás, szükségletek tiszta megfogalmazása és határok védelme."
      },
      {
        icon: "personality",
        label: "Típustanok (MBTI, Enneagram)",
        text: "Belső motivációs központok és kognitív mintázatok feltárása ítélkezés nélkül."
      },
      {
        icon: "sprout",
        label: "Népmesék és 7 Vezérgyök",
        text: "Archetípusos belső beavatási utak és anyanyelvünk erejével történő kognitív átkeretezés."
      }
    ],
    quote: "„Mindig ahhoz az eszközhöz nyúlunk, ami a te egyedi természetedet és aktuális lépésedet szolgálja.”"
  },
  {
    step: "03",
    tag: "Etika és Keretek",
    title: "Felelősségvállalás és Szakmai Határok",
    lead: "A megtartó tanácsadói folyamat alapja a kölcsönös felelősségvállalás és a kompetenciahatárok tisztasága.",
    desc: "Olyan felnőttekkel dolgozom, akik készek aktív felelősséget vállalni a saját életükért, döntéseikért és belső felnövésükért. Integrál tanácsadóként és körvezetőként nem végzek klinikai pszichoterápiát vagy orvosi/pszichiátriai ellátást. Súlyos klinikai kórképek (pl. mély depresszió, pszichózis, bipoláris zavar vagy aktív szerfüggőség) esetén a klienst kompetens orvosi vagy klinikai szakemberhez irányítom.",
    points: [
      {
        icon: "balance",
        label: "Egyenrangú felnőtt partnerség",
        text: "Nem adok kész recepteket: kísérlek a saját belső erőforrásaid és válaszaid megtalálásában."
      },
      {
        icon: "lock",
        label: "Titoktartás és biztonság",
        text: "Minden elhangzott gondolat és megosztás szigorúan a tanácsadói szobában marad."
      },
      {
        icon: "shield",
        label: "Tiszta szakmai határok",
        text: "Nem diagnosztizálunk: önismereti és életvezetési kísérést végzünk egészséges keretek között."
      }
    ],
    quote: "„A tiszta határok nem korlátot jelentenek, hanem a valódi biztonság és méltóság garanciáját.”"
  },
  {
    step: "04",
    tag: "Szemléletünk",
    title: "Nem „Javítás”, hanem Integráció",
    lead: "Az önismeret nem hibák kijavítása, hanem a bennünk lévő részek megbékélése és felnőtt kibontakoztatása.",
    desc: "A modern ember ritkán beteg a szó szoros értelmében, viszont gyakran elszigetelődött a testi valóságától, megrekedt a megszokott szerepeiben, vagy hiányzik a kapcsolata a mélyebb gyökereivel. A kísérés során nem hibás alkatrészt keresünk. A cél a belső autonómia, az érzelmi érettség elmélyítése, a lehasított részek integrálása és a szabadabb, örömtelibb mindennapi jelenlét.",
    points: [
      {
        icon: "tree",
        label: "A teljes ember megélése",
        text: "A gyökerek (test, múlt) és a korona (szellem, jövő) együttes táplálása a mindennapokban."
      },
      {
        icon: "soul",
        label: "Árnyékintegráció",
        text: "A nehéz érzések nem ellenségek, hanem átalakítható belső életerő-források."
      },
      {
        icon: "sparkle",
        label: "Autonómia és belső béke",
        text: "Képessé válni a saját életünkért való felelős, örömteli és békés helytállásra."
      }
    ],
    quote: "„A cél nem a tökéletesség, hanem a teljesség: önmagunk minden részének elfogadása és szabad megélése.”"
  }
];

// Alias for backward compatibility
export const consultationGuidelines = consultationProcessSteps;
