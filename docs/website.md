# Weboldal – működési és tartalmi áttekintő

## Cél és hangnem

A TELJESKÉP Darázs Áron személyes weboldala. Középpontjában az integrál szemléletű önismereti kísérés és az emberi tapasztalat több nézőpontból való megértése áll.

A szövegek legyenek közérthetők, visszafogottak és konkrétak. A módszertani vagy kulturális értelmezéseket ne állítsák be tudományosan igazolt tényként, ha azok személyes szimbolikus olvasatok. Ne ígérjenek terápiás, diagnosztikai vagy élettani eredményt.

## Fő oldalak

- **Kezdőlap:** rövid szolgáltatásbemutatás, tipikus élethelyzetek, személyes bemutatkozó rész, két belépési út, négy tájékozódási nézőpont és a tartalmi felületek.
- **Egyéni útitárs:** egyéni önismereti kísérés, 50 perces alkalmak Budapesten vagy online. Lehetséges az 1–3 alkalmas fókuszált munka vagy hosszabb folyamat. A díjazást az időpont véglegesítése előtt kell egyeztetni.
- **Programok:** közösségi formátumok. A programlista csak valós, visszaigazolt eseményeket jeleníthet meg; jelenleg nincs meghirdetett időpont.
- **Úton–otthon:** kulturális találkozásokhoz, utazáshoz és az otthonosság tapasztalatához kapcsolódó tartalmi oldal.
- **Szóköz:** előkészületben lévő podcast- és beszélgetésötlet. A tervezett témákat meg kell különböztetni a már megjelent epizódoktól.
- **Rólam:** személyes és szakmai háttér. A magyar kultúrához, közösséghez, zenéhez és tánchoz való kapcsolódás összefoglalóan jelenik meg; nem szükséges részletes hangszer- vagy eseménylista.
- **Szemlélet:** az integrál szemlélet, az AQAL modell, a Tiszta Kommunikáció és a közösségi körvezetés bemutatása.
- **Tudástár:** saját írások a kultúra, nyelv, népmesei szimbólumok és önismereti tipológiák témáiról. Kötelező szerzősor nincs. Az egyéni szimbolikus értelmezéseket külön kell választani a történeti, nyelvészeti vagy pszichológiai tényállításoktól.
- **Digitális műhely:** korai koncepciók és prototípusötletek; ezeket nem szabad kész szolgáltatásként bemutatni.
- **Etika és keretek:** egyszerű tájékoztatás az önismereti kísérés természetéről (nem terápia), a közös munka kereteiről, a résztvevők biztonságáról és az adatkezelésről.
- **Kapcsolat:** közvetlen e-mail-elérhetőség, valamint telefonszám, amint az bekerül a központi konfigurációba. Nincs beágyazott kapcsolatfelvételi űrlap.

## Szemléleti tartalmak – szerkesztési alapelvek

1. A négy nézőpont: belső élmények; testi tapasztalat és megfigyelhető viselkedés; kapcsolatok és közös jelentések; környezet és rendszerek.
2. A Világfa, a Tejút, a Tarot és a népmesék képei bemutathatók személyes vagy kulturális szimbolikus olvasatként.
3. A vezérgyökök a szerző saját szimbolikus értelmezési rendszerét jelentik; nem szabad őket történeti nyelvészeti etimológiaként bemutatni.
4. Az MBTI és az Enneagram önreflexiós támpontként jelenhet meg, nem diagnosztikai eszközként vagy megváltoztathatatlan személyiségleírásként.
5. Forrás nélküli néprajzi, történeti, nyelvészeti vagy pszichológiai tényállításokat pontosítani kell, vagy forrással kell alátámasztani.

## Műszaki felépítés

- React 18 + Vite 5 + pnpm.
- A navigáció a src/App.jsx fájlban kezelt hash-alapú SPA routingra épül.
- A kezdőlapot a scripts/prerender.mjs statikusan előrendereli; az aloldalak kliensoldalon renderelődnek.
- A Tudástár cikkei a #/tudastar?cikk=<slug> útvonalon nyithatók meg. Az alkalmazás a kiválasztott cikkhez igazítja az oldalcímet és a meta leírást.
- A központi kapcsolati és márkaadatok a src/config/brand.js fájlban találhatók. Telefonszámot csak ellenőrzött, tényleges elérhetőségként szabad megadni.
- A GitHub Pages telepítési workflow a main branchre pusholáskor indul.
