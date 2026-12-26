# Good First Issues

The first wave of starter tasks (December 2026) has been completed. They are kept below as
reference for the kind of small, self-contained changes that fit this project.

For current work, browse open issues labelled
[`good first issue`](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/labels/good%20first%20issue);
the v1.x roadmap ([#7](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/7)) is closed.
Read [CONTRIBUTING.md](../CONTRIBUTING.md) before opening a pull request, and run
`npm run check` (tests + typecheck + lint + build) before pushing.

---

## Completed starter tasks

1. **Refresh the README project-structure tree** — completed in PR #10.
2. **Add dataset tests with Node's built-in test runner** — completed in PR #8 and wired into
   the quality gate and CI.
3. **Respect reduced motion across the app** — completed in PR #11.
4. **Bring `CHANGELOG.md` up to date** — completed in the December 2026 polish pass.
5. **Keyboard-focus and label pass on map/quick controls** — completed in PR #9.

---

## Good candidates for the next wave

The previous next-wave candidates are now completed:

- Dataset integrity tests for planets, moons, missions, exoplanets, asteroids, and
  satellites live in `tests/datasets.test.mjs`.
- The manual refresh workflow is documented in `docs/DATA_REVIEW_CHECKLIST.md`.
- Reduced-motion coverage now includes the remaining 3D scenes, camera moves, and
  system-preference changes while the app is open.

Fresh starter tasks (open issues):

- [#13](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/13) — Add CSV export to the
  asteroid explorer, matching the exoplanet export behavior.
- [#14](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/14) — Add a live-region
  result-count announcement to the exoplanet and asteroid filters so screen-reader users hear
  how many objects match.
- [#15](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/15) — Add keyboard navigation
  and snapshot smoke coverage for the global search panel.
- [#16](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/16) — Add a compact
  “last refreshed” provenance link near the exoplanet and asteroid tables that points to the
  relevant source and checklist.
