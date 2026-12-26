# Data Review Checklist

The app ships static snapshots; nothing updates at runtime. Use this checklist whenever a
bundled dataset or its counts are refreshed, and record the review date in the places listed
below. Never fill gaps with guessed records — leave a field `null` or omit the object instead.

## When a refresh is due

- A new NASA Exoplanet Archive `pscomppars` release or a large change in confirmed-planet count.
- A CelesTrak group changes notably, or six months have passed since the satellite review date.
- A JPL SBDB snapshot is needed for new notable asteroids, dwarf planets, or orbit classes.
- Any copy in the app quotes a count that no longer matches the bundled data.

## 1. Exoplanets

Source: [NASA Exoplanet Archive](https://exoplanetarchive.ipac.caltech.edu/) —
`pscomppars` (Confirmed Planets) table via the TAP service.

```bash
npm run fetch:exoplanets
```

- [ ] Command exits 0 and rewrites `src/data/exoplanets.generated.json`.
- [ ] `meta.retrievedAt` is today's date (UTC) and `meta.rowCount === planets.length`.
- [ ] Spot-check a newly added planet against a NASA Exoplanet Archive record.
- [ ] `npm test` passes (schema, duplicate names, method labels, year range).
- [ ] The Data hub chart and method breakdown derived from `EXOPLANETS` still render sensibly.

## 2. Asteroids

Source: [JPL Small-Body Database Query API](https://ssd-api.jpl.nasa.gov/doc/sbdb_query.html).

```bash
npm run fetch:asteroids
```

- [ ] Command exits 0 and rewrites `src/data/asteroids.generated.json`.
- [ ] `meta.retrievedAt` is today's date and `meta.objectCount === objects.length`.
- [ ] `meta.totalCatalogCount` is the API's reported total for the query — label it as the
      catalog total, not the snapshot size.
- [ ] Curated notes and `imageKey` values still point to the intended object (compare `pdes`,
      not just display names).
- [ ] `npm test` passes (unique `spkid`/`pdes`, categories, NEO/PHA consistency, dwarf planets).

## 3. Satellites

Source: [CelesTrak](https://celestrak.org/NORAD/elements/) GP element sets for the five
groups in `scripts/fetch-satellites.mjs` (`geo`, `gps-ops`, `intelsat`, `oneweb`, `starlink`).

```bash
npm run fetch:satellites
```

- [ ] Command exits 0 and rewrites `src/data/satellites.generated.json`.
- [ ] `npm test` passes (required fields, orbit types, group names, unique NORAD IDs).
- [ ] Update the review date shown on the Satellites page and in `README.md`.
- [ ] Note in the PR that this is a manual snapshot, not live tracking.

## 4. Counts and dates to sync

Search the repo for the old review date and known counts before opening a PR:

- [ ] `src/data/catalogStats.ts` — derived counts/date constants used across sections.
- [ ] `src/components/DataHub.tsx` — reviewed date; counts derived from bundled data where possible.
- [ ] `src/components/SatellitesPage.tsx` — snapshot review date and object count.
- [ ] `src/components/HeroSection.tsx`, `AboutSection.tsx`, `Navbar.tsx` — any quoted counts.
- [ ] `PRODUCT.md` — current catalog sizes and known-gaps wording.
- [ ] `README.md` — Data Sources review date, catalog descriptions, and scripts table.
- [ ] `CHANGELOG.md` — add an `[Unreleased]` entry describing the data refresh.
- [ ] `docs/GOOD_FIRST_ISSUES.md` and the roadmap issue — only if scope changed.

## Review rules

1. Every count states its source and review date. **Do not** add a count without both.
2. Snapshot counts must come from the generated metadata or a cited agency page; never type a
   number from memory.
3. Keep generated JSON deterministic (sorted or stable API order) so diffs stay reviewable.
4. Do not drop records silently during a refresh. If the upstream source removes an object,
   mention it in the PR.
5. A refresh PR must pass `npm run check` (tests, typecheck, lint, build) and the CI audit job.
