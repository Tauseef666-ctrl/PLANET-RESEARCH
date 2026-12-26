<div align="center">

# 🌍 PLANET-RESEARCH

**An interactive 3D atlas of the Solar System — planets, moons, exoplanets, NASA missions, and satellites.**

Built with React, Three.js, and TypeScript. No backend, no accounts, and no runtime API keys —
everything runs in the browser from a static build.

[![Live Demo](https://img.shields.io/badge/Live_Demo-00d4ff?style=for-the-badge&logo=vercel&logoColor=black)](https://planet-research.vercel.app/)
[![Run Locally](https://img.shields.io/badge/Run_Locally-111827?style=for-the-badge&logo=gnubash&logoColor=white)](#quickstart)
[![Report a Bug](https://img.shields.io/badge/Report_a_Bug-dc2626?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/new/choose)

![PLANET-RESEARCH home page — 3D solar system hero](docs/assets/demo.png)

[![Vercel Deployment](https://img.shields.io/badge/deployment-Vercel-000000?logo=vercel&logoColor=white)](https://planet-research.vercel.app/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)](https://reactjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r170-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![Build](https://img.shields.io/badge/build-passing-brightgreen)](#-getting-started)
[![License](https://img.shields.io/badge/license-MIT-4caf50)](#-license)

</div>

---

## 🎯 Who it's for

- **Curious sky-watchers** who want to zoom around the Solar System instead of scrolling a fact sheet.
- **Students and teachers** who need reviewed counts and a clear source trail for planets, moons, and exoplanets.
- **Space enthusiasts** who want to browse NASA/ESA mission milestones and a bundled satellite snapshot in one place.
- **Frontend developers** learning React Three Fiber, Three.js, and data visualization from a real, MIT-licensed app.

If this helped you explore, teach, or learn something new, consider
[**giving the repo a star ⭐**](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH) — it helps other people find it.

---

## ✨ Features

### 🪐 3D Solar System

- Realistic Sun with animated glow and corona effects
- 8 planets with authentic orbital mechanics, axial tilt, and rotation
- Saturn's layered rings, Earth's atmosphere, and per-planet surface details
- Cinematic camera transitions, click-to-zoom, and drag-to-orbit interaction
- **Explore Moons** — dive into 3D views of 12 natural satellites from any planet

### 🔭 Exoplanet Database

- Full NASA Exoplanet Archive confirmed-planet snapshot — 6,488 rows, retrieved 26 December 2026
- Search and filter by discovery year, method, host star, and facility
- Sortable, paginated data table
- CSV export and direct links to NASA Exoplanet Archive records

### ☄️ Asteroid Explorer

- 212-object NASA/JPL Small-Body Database snapshot across dwarf planets, main-belt asteroids, NEOs, Trojans, Centaurs, and TNOs
- Searchable catalog with measured physical and orbital data, plus source links to JPL SBDB
- Category filters, NEO/PHA callout, and size comparison from measured diameters
- Objects without a listed diameter are labeled "Not listed in SBDB" rather than estimated

### 🌙 Moon Explorer

- 12 major moons across the Solar System with scientific data
- Surface properties, gravity, atmosphere, and mission history

### 🛰️ Satellite Snapshot

- 232-object sample from five CelesTrak groups: Starlink, OneWeb, Intelsat, GEO relays, and GPS
- Full detail cards with NORAD ID, orbit, operator, agency, purpose, launch year, inclination, and period
- Orbit and group filters, search, 3D orbital illustration, and launch-year timeline
- Manually refreshed snapshot — not a live feed or the full orbital catalog

### 🚀 Mission Control

- Past, active, and future space missions
- Detailed objectives, payloads, and discovery timelines

### 📊 Research Dashboard

- Reviewed counts for exoplanets, moons, missions, and asteroids
- Discovery-method breakdown, yearly milestones, and cited data sources

### 🔍 Interactive Search

- Fuzzy search across every celestial object (`Ctrl/⌘ + K`)
- Keyboard-navigable, categorized results with instant filtering

### 🎨 Graphics Quality

Four profiles (Ultra / High / Medium / Low) that tune texture resolution,
geometry tessellation, particles, and device pixel ratio.

---

## 🛠 Tech Stack

| Layer      | Technology                                                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Framework  | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)                                                  |
| Build Tool | [Vite 6](https://vitejs.dev/)                                                                                                   |
| 3D Engine  | [Three.js](https://threejs.org/) · [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) · [Drei](https://drei.pmnd.rs/) |
| Animation  | [Framer Motion](https://www.framer.com/motion/) · [GSAP](https://gsap.com/)                                                     |
| Styling    | [Tailwind CSS](https://tailwindcss.com/)                                                                                        |
| State      | [Zustand](https://zustand-demo.pmnd.rs/)                                                                                        |
| Charts     | [Recharts](https://recharts.org/)                                                                                               |
| Search     | [Fuse.js](https://www.fusejs.io/)                                                                                               |
| Deployment | [Vercel](https://vercel.com/)                                                                                                   |

---

## 🚀 Getting Started

<a id="quickstart"></a>

### ⚡ 60-second quickstart

```bash
git clone https://github.com/Tauseef666-ctrl/PLANET-RESEARCH.git
cd PLANET-RESEARCH
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) — that's it. Requires Node.js ≥ 20.17.

### Prerequisites

- **Node.js ≥ 20.17** (LTS recommended, see `.nvmrc`) — manage versions with [nvm](https://github.com/nvm-sh/nvm)
- **npm** or your package manager of choice

### Installation

```bash
git clone https://github.com/Tauseef666-ctrl/PLANET-RESEARCH.git
cd PLANET-RESEARCH
npm install
```

### Development

Start the Vite dev server with HMR:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production Build

```bash
npm run build      # type-check + bundle to dist/
npm run preview    # serve the production build locally
```

### Available Scripts

| Script                     | Description                                                                    |
| -------------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`              | Start the development server                                                   |
| `npm run build`            | Type-check (`tsc -b`) and bundle (`vite build`)                                |
| `npm run preview`          | Preview the production build                                                   |
| `npm run lint`             | Run ESLint on the codebase                                                     |
| `npm run lint:fix`         | Run ESLint with autofix                                                        |
| `npm test`                 | Run dataset integrity tests (`node --test`)                                    |
| `npm run typecheck`        | Type-check without emitting                                                    |
| `npm run check`            | Full quality gate: test + typecheck + lint + build                             |
| `npm run fetch:satellites` | Refresh the bundled CelesTrak satellite snapshot (manual, network required)    |
| `npm run fetch:exoplanets` | Refresh the bundled NASA Exoplanet Archive snapshot (manual, network required) |
| `npm run fetch:asteroids`  | Refresh the bundled JPL SBDB asteroid snapshot (manual, network required)      |
| `npm run test:visual`      | Run Playwright visual and smoke tests against the production build             |
| `npm run clean`            | Remove the `dist/` output directory                                            |

---

## 📁 Project Structure

```
PLANET-RESEARCH/
├── .github/                    # GitHub templates & workflows
│   ├── ISSUE_TEMPLATE/         # Issue templates
│   ├── workflows/              # CI workflows
│   └── PULL_REQUEST_TEMPLATE.md # PR template
├── docs/                       # Project documentation & assets
│   ├── assets/                 # Demo and social preview images
│   ├── DATA_REVIEW_CHECKLIST.md # Refresh and review workflow for bundled data
│   └── GOOD_FIRST_ISSUES.md    # Beginner contribution guide
├── public/                     # Static assets
│   └── favicon.svg             # Site favicon
├── scripts/                    # Utility scripts
│   ├── fetch-asteroids.mjs     # JPL SBDB asteroid snapshot fetch
│   ├── fetch-exoplanets.mjs    # NASA Exoplanet Archive snapshot fetch
│   └── fetch-satellites.mjs    # Satellite data fetching script
├── tests/                      # Node built-in test runner & Playwright tests
│   ├── datasets.test.mjs       # Dataset integrity tests
│   └── visual/                 # Playwright visual regression & UI smoke suite
│       ├── app.spec.ts         # Screenshot regression tests
│       ├── smoke.spec.ts       # Interactive UI smoke tests
│       └── app.spec.ts-snapshots/ # Committed desktop/mobile baselines
├── src/
│   ├── assets/                 # Bundled same-origin images & textures
│   │   ├── body/               # Planet/moon/asteroid photos (40 files)
│   │   └── moon/               # Compressed moon globe textures (12 files)
│   ├── components/             # UI components
│   │   ├── AboutSection.tsx    # About section
│   │   ├── AsteroidSection.tsx # Asteroid explorer
│   │   ├── BackToTop.tsx       # Back-to-top button
│   │   ├── BodyThumb.tsx       # Celestial body thumbnails
│   │   ├── DataHub.tsx         # Data hub
│   │   ├── ExoplanetGlobe.tsx  # Exoplanet globe
│   │   ├── ExoplanetSection.tsx # Exoplanet database
│   │   ├── Footer.tsx          # Footer
│   │   ├── HeroSection.tsx     # Landing hero
│   │   ├── KeyboardShortcuts.tsx # Keyboard shortcuts
│   │   ├── LoadingScreen.tsx   # Boot sequence animation
│   │   ├── MissionsSection.tsx # Mission control
│   │   ├── MoonSection.tsx     # Moon explorer
│   │   ├── Navbar.tsx          # Navigation & settings
│   │   ├── PlanetCompare.tsx   # Planet comparison view
│   │   ├── PlanetExplorer.tsx  # Planet explorer
│   │   ├── PlanetLogo.tsx      # Planet logo
│   │   ├── PlanetPanel.tsx     # Planet detail sidebar
│   │   ├── QuickNav.tsx        # Quick navigation
│   │   ├── ResearchSection.tsx # Research section
│   │   ├── SafeCanvas.tsx      # WebGL error-boundary wrapper
│   │   ├── SatellitesPage.tsx  # Satellites page
│   │   ├── SearchPanel.tsx     # Global fuzzy search modal
│   │   ├── SectionReveal.tsx   # Section reveal effects
│   │   ├── ShimmerFallback.tsx # Shimmer loading fallback
│   │   ├── SoundToggle.tsx     # UI sound toggle
│   │   └── SpaceMap.tsx        # Interstellar map
│   ├── three/                  # 3D components (React Three Fiber)
│   │   ├── Constellations.tsx  # Constellation rendering
│   │   ├── Moon.tsx            # Moon mesh
│   │   ├── Planet.tsx          # Orbiting planet
│   │   ├── PlanetGlobe.tsx     # 3D planet/moon explorer view
│   │   ├── PlanetTextures.ts   # Texture loading & procedural fallbacks
│   │   ├── SatelliteGlobe.tsx  # 3D satellite globe
│   │   ├── Scene.tsx           # Main Canvas scene
│   │   ├── ShootingStars.tsx   # Shooting star effects
│   │   ├── SolarSystem.tsx     # Solar system layout
│   │   ├── Stars.tsx           # Star field
│   │   └── Sun.tsx             # Sun (photosphere + corona)
│   ├── data/                   # Datasets, snapshots & bundled texture modules
│   │   ├── asteroids.generated.json # Generated JPL SBDB asteroid snapshot
│   │   ├── asteroids.ts        # Asteroid adapter and metadata
│   │   ├── bodyAssets.ts       # Bundled celestial-body image map
│   │   ├── bodyImages.ts       # Planet/moon/asteroid photo references
│   │   ├── catalogStats.ts     # Derived counts and review dates
│   │   ├── exoplanets.generated.json # Generated NASA Exoplanet Archive snapshot
│   │   ├── exoplanets.ts       # Exoplanet adapter, metadata & helpers
│   │   ├── missions.ts         # Mission data
│   │   ├── moons.ts            # Moon data
│   │   ├── moonTextureData.ts  # Moon textures (base64)
│   │   ├── planets.ts          # Planet data
│   │   ├── planetTextures.ts   # Planet texture config & fallbacks
│   │   ├── satelliteOperators.ts # Satellite operator data
│   │   ├── satellites.generated.json # Generated satellite data
│   │   ├── satellites.ts       # Satellite data
│   │   └── sunTexture.ts       # Sun photosphere (base64)
│   ├── store/
│   │   └── useStore.ts         # Zustand global state
│   ├── utils/
│   │   └── sounds.ts           # UI sound utilities
│   ├── App.tsx                 # Main application shell
│   ├── index.css               # Global styles
│   ├── main.tsx                # Entry point
│   └── vite-env.d.ts           # Vite type declarations
├── .editorconfig               # Editor configuration
├── .gitignore                  # Git ignore rules
├── .nvmrc                      # Node.js version
├── CHANGELOG.md                # Version history
├── CODE_OF_CONDUCT.md          # Community guidelines
├── CONTRIBUTING.md             # Contribution guidelines
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML entry point
├── LICENSE                     # Project license
├── package.json                # Project dependencies & scripts
├── package-lock.json           # Dependency lockfile
├── playwright.config.ts        # Playwright visual/smoke test configuration
├── PRODUCT.md                  # Product documentation
├── postcss.config.js           # PostCSS configuration
├── README.md                   # Project documentation
├── SECURITY.md                 # Security policy
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── vercel.json                 # Vercel deployment config
└── vite.config.ts              # Vite configuration

```

---

## 🧭 Keyboard Shortcuts

| Action                | Key              |
| --------------------- | ---------------- |
| Open global search    | `Ctrl/⌘ + K`     |
| Close / navigate back | `Esc`            |
| Switch planet/moon    | `←` / `→` arrows |
| Zoom in / out         | Scroll wheel     |

---

## 📜 Deployment

### Vercel (recommended)

1. Push this repository to GitHub
2. Import it at [vercel.com/new](https://vercel.com/new)
3. Framework preset: **Vite** (auto-detected; `vercel.json` is included)

Every push to `main` triggers an automatic production deployment.

### Manual / static hosting

```bash
npm run build
# host the dist/ folder anywhere
```

### Social preview

`docs/assets/social-preview.png` is a 1280×640 banner derived from the app logo and shared
design tokens. Upload it manually under **GitHub → Settings → Social preview** — GitHub's
API does not provide a way to set it programmatically.

---

## 🗺 Roadmap

- [x] 3D solar system, moon explorer, exoplanet and asteroid catalogs, mission control, and research dashboard
- [x] Satellite snapshot page with orbit/group filters and full detail cards (manual CelesTrak snapshot)
- [x] Reviewed aggregate counts with sources and review dates in the Data hub
- [x] Expand the interactive exoplanet and asteroid catalogs beyond curated samples (6,488-row NASA snapshot and 212-object JPL SBDB sample, reproducible via fetch scripts)
- [x] Add automated dataset tests and visual regression checks to CI
- [x] Address the open dependency-audit advisories reported by CI
- [x] Grow community contributions — see [Good First Issues](./docs/GOOD_FIRST_ISSUES.md)

---

## 🤝 Contributing

Contributions are what make the open-source community amazing. Please read our
[**Contributing Guide**](./CONTRIBUTING.md) before submitting a pull request,
and review the [**Code of Conduct**](./CODE_OF_CONDUCT.md).

- Want a feature? → [Open a feature request](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/new?assignees=&labels=enhancement&template=feature_request.yml)
- Found a bug? → [Open a bug report](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/new?assignees=&labels=bug&template=bug_report.yml)

---

## 🔒 Security

Found a vulnerability? Please report it privately — see [**SECURITY.md**](./SECURITY.md).

---

## 📚 Data Sources

- **NASA** — Planetary fact sheets and mission data (reviewed 22 December 2026)
- **NASA Exoplanet Archive** — Confirmed exoplanet `pscomppars` snapshot (6,488 rows, retrieved 26 December 2026; refresh with `npm run fetch:exoplanets`)
- **JPL Small-Body Database** — Asteroid catalog total of 1,604,145 objects; bundled 212-object sample (retrieved 26 December 2026; refresh with `npm run fetch:asteroids`)
- **CelesTrak** — Satellite orbital elements for the bundled 232-object snapshot (manually refreshed with `npm run fetch:satellites`; reviewed 22 December 2026)
- **IAU and JPL** — Confirmed moon count (456, reviewed 22 December 2026)
- **Wikimedia Commons / NASA imagery** — Celestial-body photos, bundled locally (same-origin) with procedural fallbacks

See [`docs/DATA_REVIEW_CHECKLIST.md`](./docs/DATA_REVIEW_CHECKLIST.md) before refreshing any snapshot.

---

## 📝 License

Distributed under the **MIT License**. See [**LICENSE**](./LICENSE) for more information.

---

## 🙏 Acknowledgments

- [NASA](https://www.nasa.gov/) for planetary, exoplanet, and mission data
- [Three.js](https://threejs.org/) for real-time 3D rendering
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) for React bindings to Three.js
- [Vercel](https://vercel.com/) for hosting and continuous deployment
- [Shields.io](https://shields.io/) for badges

<sub>Built with ❤️ for space enthusiasts and researchers.</sub>
