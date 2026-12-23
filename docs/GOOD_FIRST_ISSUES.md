# Good First Issues

Small, self-contained tasks that improve the project without requiring deep knowledge of the 3D scene.
Pick one, comment on the matching GitHub issue (or open one), and send a PR. See
[CONTRIBUTING.md](../CONTRIBUTING.md) before you start.

Run `npm run check` (typecheck + lint + build) before opening a pull request.

---

## 1. Refresh the README project-structure tree

**Files:** `README.md`, `src/components/`, `src/three/`, `docs/`

The structure tree in `README.md` still lists files that no longer exist (for example
`ResearchDashboard.tsx`) and omits newer ones such as `DataHub.tsx`, `ResearchSection.tsx`,
`SatellitesPage.tsx`, `SatelliteGlobe.tsx`, and `docs/`.

**Done when:** every path in the tree exists and the main newer files are listed accurately.

---

## 2. Add dataset tests with Node's built-in test runner

**Files:** `package.json`, `scripts/fetch-satellites.mjs`, `src/data/`

The bundled satellite snapshot has validation logic (required fields, unique NORAD IDs,
orbit/group values) but no automated test, and the other curated datasets are untested.
Node 18+ ships `node:test`, so no new test framework is required.

**Done when:**
- `npm test` runs `node --test` against small data-integrity checks
  (unique IDs, valid orbits/groups, no empty required fields).
- The quality gate in `package.json` or CI runs the tests too.

---

## 3. Respect reduced motion across the app

**Files:** `src/store/useStore.ts`, `src/components/`, `src/three/`

The store exposes a `reducedMotion` setting that the Navbar uses, but the loading screen,
hero animations, section reveals, and 3D motion do not consistently check it or
`prefers-reduced-motion`.

**Done when:** reduced-motion users (system preference or the in-app toggle) get static or
minimal transitions in the UI and can stop automatic camera/rotation motion where practical.

---

## 4. Bring `CHANGELOG.md` up to date

**Files:** `CHANGELOG.md`

The changelog stops at the initial release and does not record recent work: the
December 2026 navigation redesign, the rewritten Satellites page with orbit/group filters,
the refreshed data review (22 December 2026), and removal of the satellite auto-update
workflow.

**Done when:** the recent user-visible changes are listed under a clear version heading in
the existing Keep a Changelog style.

---

## 5. Keyboard-focus and label pass on map/quick controls

**Files:** `src/components/QuickNav.tsx`, `src/components/SatellitesPage.tsx`, `src/components/SearchPanel.tsx`

Some compact controls (the left-edge planet quick-nav, satellite filter chips, and icon
buttons) rely on hover or small hit targets and have weak or missing visible focus states.

**Done when:** every interactive control is reachable by keyboard, has a clear accessible
name, and shows a visible `focus-visible` ring against the dark theme.
