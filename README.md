# Darázs Áron – Személyes Weboldal (React + Vite + pnpm)
> **Integrál Szemlélet és Magyar Népi Hagyományok**  
> *„Ősi gyökerek. Integrál tudat. Élő hagyomány.”*

Ez a projekt **Darázs Áron** személyes bemutatkozó és önismereti facilitációs React webalkalmazása, amely Ken Wilber integrálszemléletének (AQAL rendszer) és a magyar népi hagyományoknak (népmesék, bodywork, népdalok, ősök tisztelete) szerves szintézisére épül a szerző diplomamunkája (*„Magyar népi hagyományok integrál rendszerben”*, Integrál Akadémia) alapján.

---

## 🛠️ Technológiai Stack és Minták

- **React 18**: Deklaratív, moduláris komponens-architektúra.
- **Vite 5**: Villámgyors fejlesztői szerver (HMR) és optimalizált rollup produkciós build.
- **pnpm**: Hatékony, gyors és lemezterület-kímélő csomagkezelő.
- **Custom React Hooks és Context**:
  - `ThemeContext` és `useTheme`: Sötét (*Mélység*) és világos (*Fény*) téma kezelése `localStorage` perzisztenciával.
  - Szolgáltatás-kiválasztó és állapot-szinkronizáló logika a szekciók és a kapcsolati űrlap között.
- **Adat-vezérelt felépítés (`src/data/`)**:
  - `journeyData.js`: Személyes fejlődéstörténet (Dánia -> Táncház -> Integrál Akadémia)
  - `pillarsData.js`: Az 5 terápiás pillér mélylélektani és gyakorlati anyagai
  - `quadrantsData.js`: Ken Wilber 4 kvadránsa és a magyar néphagyományok
  - `quizData.js`: 3 lépéses Önismereti Iránytű kvíz és döntési algoritmus
  - `servicesData.js`: Egyéni és csoportos önismereti szolgáltatások
- **CSS3 Design System (`src/styles/index.css`)**:
  - Organikus-modern színpaletta, glassmorphism, responsive `clamp()` tipográfia, finom animációk.

---

## 📂 Mappaszerkezet

```
Projects/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── Journey.jsx
│   │       ├── Pillars.jsx
│   │       ├── Quadrants.jsx
│   │       ├── Compass.jsx
│   │       ├── Services.jsx
│   │       └── Contact.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── data/
│   │   ├── journeyData.js
│   │   ├── pillarsData.js
│   │   ├── quadrantsData.js
│   │   ├── quizData.js
│   │   └── servicesData.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── vite.config.js
└── README.md
```

---

## 🚀 Fejlesztés és Futtatás

```bash
# Függőségek telepítése
pnpm install

# Helyi fejlesztői szerver indítása (Hot Module Replacement)
pnpm dev

# Produkciós build készítése
pnpm build

# Elkészült build előnézete
pnpm preview
```

---

## 📄 Licenc

© 2026 Darázs Áron. Minden jog fenntartva.
