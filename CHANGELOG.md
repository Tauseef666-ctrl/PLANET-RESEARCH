# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Dataset integrity tests using Node's built-in test runner, wired into the quality gate and CI (#3)
- Reduced-motion support across the UI and 3D scene, initialized from the system preference (#4)
- Full NASA Exoplanet Archive `pscomppars` snapshot (6,488 confirmed planets, retrieved 26 December 2026), search, year/method/facility filters, sorting, pagination, and CSV export
- JPL Small-Body Database asteroid snapshot (212 objects sampled from 1,604,145 catalog objects, retrieved 26 December 2026) with category filters, NEO/PHA callout, measured-diameter comparisons, and SBDB links
- Reproducible `fetch:exoplanets` and `fetch:asteroids` scripts plus `docs/DATA_REVIEW_CHECKLIST.md`
- Playwright visual regression and UI smoke tests wired into CI
- Centralized catalog counts and review dates in `src/data/catalogStats.ts` (including IAU/JPL moon count and source dates)

### Changed

- Refreshed README project structure, quickstart, roadmap, and contributor assets (#2)
- Upgraded Vite to 6.4.6, `@vitejs/plugin-react` to 4.7, ESLint 9.39, and `typescript-eslint` 8.77; raised the Node.js floor to 20.17
- Derived Data hub chart, discovery-method breakdown, and page counts from bundled snapshot data instead of hardcoded values
- Synced the reduced-motion state with OS preference changes unless the visitor saved an explicit setting

### Fixed

- Made the planet quick navigation, satellite filters, and search controls easier to identify and use with a keyboard (#6)
- Restored the CI dependency-audit job with `npm audit --audit-level=high` and cleared all reported advisories
- Guarded remaining 3D animations, camera lerps, and controls when reduced motion is enabled
- Wrapped React Three Fiber canvases in an error boundary so a failed WebGL context degrades gracefully instead of crashing the app
- Updated the README project tree for the generated catalog snapshots, refresh scripts, and Playwright test suite

## [1.0.0] - 2026-12-23

### Added

- Interactive 3D Solar System (Sun, 8 planets, orbits, rotation, axial tilt)
- Cinematic camera transitions and click-to-zoom interactions
- **Explore Moons** — dedicated 3D views for 12 natural satellites
- Exoplanet database with filtering, sorting, pagination, and CSV export
- Asteroid explorer with orbital and physical data
- Mission Control (past, active, and future missions)
- Research dashboard with animated counters and visualizations
- Satellites page with a 232-object CelesTrak snapshot, orbit/group filters, search, detail cards, and a 3D orbital illustration
- Side-by-side section navigation in the top bar
- Global fuzzy search with keyboard navigation (`Ctrl/⌘ + K`)
- Graphics quality profiles (Ultra / High / Medium / Low)
- Sound effects with toggle control

### Fixed

- Permanent Earth cloud layer (removed fragile async texture swaps)
- Earth rendering as a blank white globe after switching planets
  (removed 4K night/normal/specular aux-texture stack that could glitch on switch)
- Missing moons for Mars (Phobos, Deimos) and Uranus (Titania, Oberon)
- Planet/moon explorer framing (no longer clips globe poles on default zoom)
- Sun corona scale so it does not obscure Mercury
- Removed oversized Jupiter/Neptune feature meshes (Great Red Spot, dark spot)

### Changed

- Refreshed research and mission data for December 2026, including the 9 December 2026 BepiColombo MPO/Mio separation and reviewed aggregate counts with cited sources
- Replaced the top navigation dropdown with all section links side by side
- Procedural texture generator now backs every body with deterministic fallbacks
- Planet/moon explorer camera defaults zoomed out; on-screen zoom controls wired
- Project tooling: ESLint flat config, CI workflow, contribution docs

### Removed

- Scheduled satellite auto-update workflow and its `ci/satellite-data-refresh` branch; the snapshot is now refreshed manually with `npm run fetch:satellites`

[1.0.0]: https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/releases/tag/v1.0.0
