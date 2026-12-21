export const quizQuestions = [
  {
    id: 1,
    counter: "1 / 4. Kérdés",
    question: "Milyen belső kihívással van most leginkább dolgod az életedben?",
    options: [
      {
        pillar: 1,
        icon: "pulse",
        title: "Testi feszültség és Idegrendszeri kimerültség:",
        desc: "Túl sokat vagyok fejben, folyamatos a belső nyomás, és nehezen tudok leföldelődni vagy megnyugodni."
      },
      {
        pillar: 2,
        icon: "mind",
        title: "Mentális elakadás és Céltalanság:",
        desc: "Nem látom át tisztán a helyzetemet, korlátozó gondolatok és döntési bizonytalanságok között őrlődöm."
      },
      {
        pillar: 3,
        icon: "shield",
        title: "Elfojtott érzelmek és Ismétlődő konfliktusok:",
        desc: "Olyan belső feszültségekkel vagy kapcsolati mintákkal küzdök, amelyek újra és újra megnehezítik az életemet."
      },
      {
        pillar: 4,
        icon: "star",
        title: "Belső üresség és Gyökértelenség:",
        desc: "Hiányzik a mélyebb életértelem, a kapcsolódás az igazi önmagamhoz és a világ megtartó rendjéhez."
      }
    ]
  },
  {
    id: 2,
    counter: "2 / 4. Kérdés",
    question: "Milyen típusú élmény vagy cselekvés tölt fel most a legkönnyebben?",
    options: [
      {
        pillar: 1,
        icon: "body",
        title: "Fizikai mozgás és testi ritmus:",
        desc: "Amikor megizzadok, sétálok a természetben, táncolok, és újra érzem a lábaim alatt a földet."
      },
      {
        pillar: 2,
        icon: "speech",
        title: "Értő beszélgetés és felismerések:",
        desc: "Amikor egy tiszta, ítélkezésmentes párbeszédben a dolgok a helyükre kerülnek és új megvilágítást kapnak."
      },
      {
        pillar: 3,
        icon: "music",
        title: "Mély érzelmi átélés és történetek:",
        desc: "Amikor egy zene, mese vagy művészi élmény segít felszabadítani a bent rekedt érzéseket."
      },
      {
        pillar: 4,
        icon: "flame",
        title: "Csendes elvonulás és szemlélődés:",
        desc: "A megállás, a belső csend és a hétköznapokon túli, tágasabb jelenlét megtapasztalása."
      }
    ]
  },
  {
    id: 3,
    counter: "3 / 4. Kérdés",
    question: "Mit szeretnél leginkább elérni a közös munka során?",
    options: [
      {
        pillar: 1,
        icon: "body",
        title: "Stabilitást és testi-lelki egyensúlyt:",
        desc: "Megtanulni szabályozni a stressz-szintemet, jobb alvást és teherbíróbb mindennapi jelenlétet elérni."
      },
      {
        pillar: 2,
        icon: "compass",
        title: "Tiszta rálátást és új perspektívát:",
        desc: "Rendszerbe helyezni a céljaimat, átkeretezni a nehézségeket és megtalálni a valós megoldási lépéseket."
      },
      {
        pillar: 3,
        icon: "shield",
        title: "Belső békét és érzelmi felszabadulást:",
        desc: "Szembenézni a rejtett félelmekkel, feloldani a múltbeli blokkokat és megbékélni a nehéz érzésekkel."
      },
      {
        pillar: 4,
        icon: "tree",
        title: "Mélyebb gyökereket és transzcendens kapcsolódást:",
        desc: "Összhangba kerülni a saját életfeladatommal, a természettel és az emberi lét mélyebb összefüggéseivel."
      }
    ]
  },
  {
    id: 4,
    counter: "4 / 4. Kérdés",
    question: "Milyen megközelítés vagy szemléletmód áll hozzád a legközelebb?",
    options: [
      {
        approachId: "tech",
        preference: { tech: true, folklore: false },
        icon: "pulse",
        title: "Adatalapú és mérhető megközelítés:",
        desc: "A beszélgetések mellett nyitott vagyok az okoseszközök (HRV, alváselemzés, biofeedback) objektív adataira is."
      },
      {
        approachId: "folklore",
        preference: { tech: false, folklore: true },
        icon: "sprout",
        title: "Ősi hagyományok és archetípusok:",
        desc: "Megszólít a népmesék szimbolikája, a magyar nyelv ősi logikája és a kulturális gyökerek gyógyító ereje."
      },
      {
        approachId: "synthesis",
        preference: { tech: true, folklore: true },
        icon: "compass",
        title: "Hagyomány és korszerűség ötvözése:",
        desc: "Szeretném, ha a mindennapi élettani adatok mérése és a népi hagyományok mélyebb bölcsessége egymást erősítve lenne jelen a folyamatban."
      },
      {
        approachId: "classic",
        preference: { tech: false, folklore: false },
        icon: "speech",
        title: "Klasszikus integrál kísérés:",
        desc: "A tiszta integrál térképére és a Tiszta Kommunikációra épülő, sallangmentes egyéni folyamatot keresem."
      }
    ]
  }
];

export const pillarResults = {
  1: {
    focusName: "Test és Idegrendszeri Egyensúly (Testi Pillér)",
    coreInsight: "A válaszaid alapján a jelenlegi legfontosabb feladatod a testi leföldelődés és a vegetatív idegrendszer megnyugtatása. A túlzott szellemi terhelés és a mindennapi rohanás gyakran elszakít bennünket a testünk valós jelzéseitől, ami krónikus feszültséghez és kimerültséghez vezet.",
    practices: [
      "Idegrendszeri önszabályozás: mély, nyugodt légzés és testtudati gyakorlatok a nap indításakor.",
      "A test jelzéseinek tudatosítása: a feszültségek korai észlelése, mielőtt azok fejfájásban vagy kimerültségben jelennének meg.",
      "Rendszeres földelés: természetközeli mozgás, séta és a mindennapi ritmusok (alvás, étkezés) stabilizálása."
    ]
  },
  2: {
    focusName: "Elme és Tiszta Rálátás (Mentális Pillér)",
    coreInsight: "A válaszaid alapján a legfőbb belső igényed most a tisztánlátás és a helyzetek átfogó megértése. Gyakran nem maguk a körülmények akasztanak meg bennünket, hanem azok a rögzült gondolati minták és előfeltevések, amelyeken keresztül a helyzetünket szemléljük.",
    practices: [
      "Gondolatok átkeretezése: a korlátozó belső mondatok és feltételezések tudatos feltárása és újragondolása.",
      "Tiszta Kommunikáció az önreflexióban: belső játszmák helyett nyílt, felelősségteljes helyzetértékelés.",
      "A 4 kvadránsos integrál térkép: a helyzetek tisztázása az egyéni élmények, a testi hatások, a kapcsolatok és a környezet szintjén."
    ]
  },
  3: {
    focusName: "Árnyék és Érzelmi Rendezés (Mélylélektani Pillér)",
    coreInsight: "A válaszaid alapján a belső folyamataid középpontjában most az érzelmi feszültségek feloldása és a nehezen vállalt érzések elfogadása áll. Az integrál szemléletben az 'árnyék' nem ellenség: a háttérbe szorított energiák megértése a legnagyobb megújulási forrásunk.",
    practices: [
      "A 3-2-1 árnyékmunka: a külvilágra vetített feszültségek visszavezetése és belső megértése.",
      "Megtartó jelenlét a nehéz érzésekkel: a harag, a félelem vagy a gyász elfojtásmentes, biztonságos megélése.",
      "Kapcsolati határok tisztázása: tiszta, határozott és ítélkezésmentes megfogalmazás a mindennapokban."
    ]
  },
  4: {
    focusName: "Szellem és Életértelmezés (Szellemi Pillér)",
    coreInsight: "A válaszaid arra utalnak, hogy a hétköznapi feladatokon túl mélyebb életértelemre, belső békére és szellemi megalapozottságra vágysz. Az integrál szemlélet a transzcendens tapasztalatokat nem elszállásként, hanem a kiteljesedő személyiség természetes részeként kezeli.",
    practices: [
      "Csendes figyelem: a mindennapi megállás, a tanú-tudatosság (belső megfigyelő) rendszeres megélése.",
      "Gyökerek és tágabb rend: a személyes életút beágyazása a tágabb emberi és természeti összefüggésekbe.",
      "Hiteles jelenlét: a belső felismerések átültetése a mindennapi kapcsolatokba és tetteinkbe."
    ]
  }
};

export const approachRecommendations = {
  tech: {
    badge: "Élettani Mérések Fókusza",
    name: "Biofeedback és HRV Adatelemzés",
    serviceName: "Biofeedback és HRV Adatelemzés",
    desc: "A te utadban a beszélgetéseket hatékonyan támogatja az okoseszközök (szívritmus-variabilitás / HRV, alvásritmus) objektív visszajelzése. Ez segít tisztán látni, hogyan reagál a tested és az idegrendszered a mindennapi terhelésre és a belső munkára.",
    actionText: "Jelentkezem élettani mérésre és tanácsadásra"
  },
  folklore: {
    badge: "Hagyomány és Jelképek Fókusza",
    name: "Archetípusok és Hagyományos Műveltség",
    serviceName: "Archetípusok és Hagyományos Műveltség",
    desc: "A te utadban az ésszerű beszélgetések mellett kitüntetett szerepet kap az ősi jelképrendszer: a magyar népmesék beavatási útjai, nyelvünk kifejezőereje és a természeti ritmusok, amelyek mély lelki kapaszkodót adnak.",
    actionText: "Jelentkezem archetipikus kísérésre"
  },
  synthesis: {
    badge: "Hagyomány és Korszerűség",
    name: "Integrál Tanácsadás és Önismeret",
    serviceName: "Integrál Tanácsadás és Önismeret",
    desc: "Számodra az átfogó kép a legvonzóbb: ahol a népi hagyományok lélekemelő szimbolikája és a modern okoseszközök élettani mérései egyetlen integrált keretben segítik a belső fejlődést.",
    actionText: "Jelentkezem integrál tanácsadásra"
  },
  classic: {
    badge: "Integrál Kísérés",
    name: "Integrál Tanácsadás és Önismeret",
    serviceName: "Integrál Tanácsadás és Önismeret",
    desc: "Számodra a klasszikus integrál szemléletű kísérés és a Tiszta Kommunikáció nyújtja a legtisztább közeget. Biztonságos, személyre szabott egyéni folyamat, felesleges sallangok nélkül.",
    actionText: "Jelentkezem egyéni tanácsadásra"
  }
};

