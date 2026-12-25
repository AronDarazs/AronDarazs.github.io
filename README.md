# TELJESKÉP – Darázs Áron weboldala

Személyes bemutatkozó oldal az integrál szemléletű önismereti kísérésről, a közösségi programokról, a szemléleti háttérről és a kapcsolódó írásokról.

A weboldal jelenlegi fő szolgáltatása az **Egyéni útitárs**: személyes önismereti beszélgetések Budapesten és online. A közösségi programformátumok és a Szóköz podcast jelenleg előkészületben vannak; meghirdetett időpont vagy megjelent epizód csak a tényleges indulás után kerül az oldalra.

## Technológia

- React 18
- Vite 5
- pnpm
- Vanilla CSS, saját reszponzív design rendszer
- Hash-alapú kliensoldali navigáció

## Felépítés

- src/components/pages/: az egyes oldalnézetek
- src/components/layout/: navigáció és lábléc
- src/components/sections/: újrahasználható oldalszekciók és korábbi komponensek
- src/data/: a weboldal szövegei és tartalmi adatai
- src/config/brand.js: központi márka- és kapcsolati konfiguráció
- src/styles/index.css: globális stílusok és komponensosztályok
- scripts/prerender.mjs: a kezdőlap és a Tudástár-cikkek statikus előrenderelése

A fontosabb tartalmi fájlok:
- brandContent.js: kezdőlap, belépési utak és négy nézőpont
- programsData.js: Egyéni útitárs és a közösségi programformátumok
- journeyData.js: személyes bemutatkozás és szakmai út
- aboutData.js, quadrantsData.js: integrál szemlélet és módszertani tartalmak
- knowledgeData.js: Tudástár-cikkek és kategóriák
- ethicsData.js: szakmai keretek, résztvevői biztonság és adatvédelem
- mediaData.js: podcast- és digitális műhelytervek, közösségi csatornák

## Fejlesztés

```bash
pnpm install
pnpm dev
```

## Build és előnézet

```bash
pnpm build
pnpm preview
```

A GitHub Actions munkafolyamat a main branchre történő push után készíti el és telepíti a GitHub Pages buildet. A külön feature branch önmagában nem változtatja meg az éles weboldalt.

## Tudástár-hivatkozások

A cikkek közvetlenül megosztható, saját statikus útvonalat kapnak:

`/tudastar/<cikk-slug>/`

A build minden cikkhez külön HTML-fájlt készít, egyedi címmel, leírással és canonical URL-lel. A cikk továbbra is a meglévő modalos olvasóban jelenik meg.

## Licenc

© 2026 Darázs Áron. Minden jog fenntartva.
