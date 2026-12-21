# Weboldal Áttekintés - Darázs Áron Integrál Tanácsadó és Körvezető

## A Weboldal Célja és Felépítése

Ez a webalkalmazás Darázs Áron személyes bemutatkozó és tanácsadói oldala. A fő célja, hogy egy tiszta, hiteles Integrál Tanácsadói alapra építve, a látogató igényei és érdeklődése alapján mutassa be a szerző szakterületeit: a Ken Wilber-féle integrál szemléletet, a Tiszta Kommunikációt, az Integrál Körvezetést, a magyar népi hagyományok mélylélektani szintézisét (7 magyar vezérgyök, népmesék, évkör), valamint az adatalapú élettani méréseket (HRV, biofeedback).

A weboldal dinamikus és reszponzív: alapértelmezésben a tiszta integrál tanácsadói profil és az összes releváns modul elérhető, az "Önismereti Iránytű" kvíz kitöltésével pedig a látogató egyedi fókuszú kiértékelést kap, amihez a Hero szekció és az ajánlások is intelligensen igazodnak.

## Jelenlegi Verzió Jellemzői

Egy modern, reszponzív React webalkalmazás (SPA), amely az alábbi szekciókat tartalmazza:

### 1. Szekciók és Tartalmak
- **Dinamikus Hero Szekció:** Integrál tanácsadói és körvezetői identitás, személyre szabott idézetekkel és módszertani fókuszpontokkal.
- **Integrál Szemlélet és Módszertan (IntegralBasics):** Interaktív fókusz-választó és bemutató színpad (Showcase) a 3 egymást kiegészítő alappillérről: Ken Wilber AQAL modellje, Tiszta Kommunikáció és Integrál Körvezetés (filozófia, idézetek, gyakorlati hatások és kontextuális CTA-k).
- **Személyes Út (Journey):** Áron szakdolgozatának bevezetőjére épülő, hiteles és személyes első személyű narratíva: a dániai egyetemi évek és rendszerszemléletű szoftverfejlesztés, az ősi mítoszok iránti érdeklődés, a hazatérés hívása, az Óbudai Népzenei Iskola (4 év, erdélyi furulya, moldvai kaval, somogyi hosszúfurulya, sámándob készítés), táncházi élmények és az Integrál Akadémia diplomamunkája.
- **A 4 Kvadráns és a Hagyomány (Quadrants):** Ken Wilber AQAL modelljének letisztult, elegáns 4 kártyás megjelenítése (táncházi leképezéssel mind a 4 kvadránsban), a felesleges központi szövegdoboz nélkül, a háttérben pedig a Hero motívumához illeszkedő, lassan forgó minimalista AQAL koordináta-mandala animációval.
- **Népi Integrál Pillérek (Pillars):** A szakdolgozat 4 gyakorlati modulja: Test (háromtest-tudatosság, parlando/tempo giusto ingázás), Elme (a 7 vezérgyök és nyelvi átkeretezés), Árnyék (3-2-1 árnyékmunka népmesékkel), Szellem (archaikus ima és transzperszonális csend).
- **Élettani Mérések és Test (TechDashboard):** Okoseszközök (HRV, alvás, regeneráció) és az integrál 4 kvadráns összekapcsolása.
- **Önismereti Iránytű (Compass):** 4 kérdéses interaktív fókuszkereső, amely segít kiválasztani a személyre szabott együttműködési formát.
- **Személyes Szolgáltatások (Services):** Két kiemelt forma (Egyéni folyamat heti rendszerességgel vs. 1–3 alkalmas fókuszált orientációs konzultáció), Integrál Körvezetés, Archetípusok és Élettani mérések.
- **A Kísérés Útmutatója és Lépései:** Eredeti, interaktív 4 állomásos konzultációs folyamattérkép (01 Első Találkozás, 02 Módszertanunk, 03 Etika és Határok, 04 Szemléletünk: nem 'javítás', hanem integráció).
- **Galéria és Idővonal Aloldal (`#/galeria`):** A korábbi csoportos folyamatok (megosztókörök, táncházi agyfélteke-szinkron, évköri napforduló elvonulások, életmód táborok) idővonala helyszínekkel, kiemelt élményekkel.
- **Tudástár és Archetípusok Aloldal (`#/tudastar`):** Önismereti esszék és cikkek az archetípusokról (Világfa, Tejút, Tarot Nagy Arkánumai, a 7 magyar vezérgyök bölcselete, Személyiségtípusok: MBTI és Enneagram az integrál szemléletben, Sárkány és Táltos paripa mélylélektana) beépített cikkolvasó modallal és kategóriaszűrőkkel.
- **Podcast és Média Integráció:** Közvetlen elérés a Spotify, Apple Podcasts, YouTube, Instagram (`@arondarazs.integral`), TikTok és Facebook csatornákhoz a fejlécben, kapcsolat szekcióban és a láblécben.
- **Lábléc (Footer):** Újratervezett, letisztult elrendezés a felesleges navigációs oszlop nélkül: bal oldalon népi tulipán emblémával ellátott szakmai névjegy és hitvallás, jobb oldalon kiegyensúlyozott forrásoszlopok (Módszertan, Podcastok, Közösség és Média), alul pedig etikai nyilatkozat és 'Vissza a tetejére' link.
- **Kapcsolat (Contact):** Egyedi kapcsolatfelvételi űrlap, amely szinkronizálva van a kiválasztott szolgáltatással.

### 2. Technológiai Jellemzők
- **Technológiai Stack:** React 18, Vite 5, pnpm, Vanilla CSS3 modern design system tokenekkel.
- **Kliensoldali Navigáció és Hash Routing:** Zökkenőmentes nézetváltás és böngésző előzmények kezelése (`#/galeria`, `#/tudastar`, `#kapcsolat`).
- **Globális Állapotkezelés:** `PreferencesContext` a kvíz és fókuszok követésére.
- **Témaváltó:** Sötét ("Mélység") és világos ("Fény és Homokkő") témák közötti zökkenőmentes váltás.

