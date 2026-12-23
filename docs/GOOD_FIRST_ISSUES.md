# Good First Issues

The first wave of starter tasks (December 2026) has been completed. They are kept below as
reference for the kind of small, self-contained changes that fit this project.

For current work, see the pinned roadmap issue
([#7](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/issues/7)) and issues labelled
[`good first issue`](https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/labels/good%20first%20issue).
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

- Add dataset integrity tests for the planet, moon, and exoplanet datasets, following the
  pattern in `tests/datasets.test.mjs`.
- Add a short data-review checklist under `docs/` for the manual CelesTrak refresh.
- Extend reduced-motion coverage to any remaining animations added in future components.
