# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Curious public and students** — arrive from a link or social post with little prior knowledge; want an engaging, visual way into the Solar System and space science.
- **Astronomy enthusiasts** — know the subject, expect correct facts, and want comparison and deeper detail rather than a toy.
- **Educators and classrooms** — use the site to explain planets, moons, missions, and exoplanets; need clear visuals and trustworthy figures.
- **Researchers and data users** — want browsable catalogs, filtering, CSV export, and reference data with honest provenance.

All four were confirmed as audiences; no single audience was named as primary.

## Product Purpose

A single web destination where the Solar System is explorable in 3D and every world leads into readable reference data — planets, moons, asteroids, exoplanets, satellites, and missions in one place. Success means a visitor explores a world they did not plan to, and leaves trusting the numbers they saw.

## Positioning

One real-time 3D Solar System that doubles as the navigation into curated planetary, lunar, asteroid, exoplanet, satellite, and mission data. It is neither a static catalog with a 3D demo attached nor a 3D toy without reference depth: the cinematic exploration and the teaching/comparison layer are the same product.

## Operating Context

- Static client-side Vite SPA deployed on Vercel; no backend, accounts, or runtime API.
- Datasets and imagery are bundled at build time; celestial textures live same-origin with procedural fallbacks.
- Satellite data is a manual CelesTrak snapshot refreshed with `npm run fetch:satellites`; it is not auto-updated by CI.
- The home route is a single scrolling experience; nav switches active views; global search opens with Ctrl/⌘+K.
- Public demo at `planet-research.vercel.app`; source is open on GitHub under the MIT license.

## Capabilities and Constraints

**Confirmed capabilities**

- 3D Solar System with 8 planets and the Sun, click-to-zoom globes, 12 moons with 3D globes, 22 missions, a 232-object satellite snapshot, a 212-object asteroid snapshot from JPL SBDB, and the full 6,488-row NASA Exoplanet Archive confirmed-planet snapshot.
- Global fuzzy search, planet comparison, sortable/paginated exoplanet table, CSV export, and outbound links to NASA records.
- Graphics-quality profiles, sound toggle, reduced-motion and high-contrast toggles, and keyboard shortcuts.
- Bundled NASA/Wikimedia imagery with graceful fallbacks when a texture is missing or WebGL is unavailable.

**Constraints and known gaps**

- Client-only and static-hosted: no backend, authentication, or live data fetching at runtime.
- The bundled catalogs are reviewed snapshots. Aggregate counts shown in the Data hub (6,488 confirmed exoplanets retrieved 26 December 2026, 456 known moons reviewed 22 December 2026, 1,604,145 asteroids reported by JPL SBDB at snapshot time, 22 tracked missions) are cited from NASA, JPL, and IAU sources. Never fill gaps with invented records, and label every count with its source and review date.
- The exoplanet catalog is a 6,488-row snapshot of NASA Exoplanet Archive `pscomppars`; the asteroid catalog is a 212-object sample from a JPL SBDB catalog of more than 1.6 million objects, not a survey. Both refresh manually via scripts in `scripts/`.
- A visual-regression and smoke test suite runs in CI against the production build.
- Do not fabricate research papers, "sync" status, GitHub integration, testimonials, or user metrics. Only the public repository link is real.
- Performance must hold on mobile and on lower graphics profiles.

**Terminology:** "bodies" and "worlds" for celestial objects; "moons", "exoplanets", "missions", "satellites". "Research" means curated reference data, not an active research program.

## Brand Commitments

- Name: **PLANET-RESEARCH**, live at `planet-research.vercel.app`; author Tauseef Khan.
- Open source under MIT; public GitHub repository is part of the product's evidence.
- Existing copy is factual and science-led — enthusiasm for space, not science fiction. Do not invent discoveries, missions, or measurements.

## Evidence on Hand

- 40 celestial-body photos in `src/assets/body/` and 12 moon textures in `src/assets/moon/`, sourced from NASA/Wikimedia.
- Planet data in `src/data/planets.ts`, moons in `src/data/moons.ts`, missions in `src/data/missions.ts`, exoplanets in `src/data/exoplanets.generated.json` (adapter `src/data/exoplanets.ts`), asteroids in `src/data/asteroids.generated.json` (adapter `src/data/asteroids.ts`), satellites in `src/data/satellites.generated.json`.
- Derivation and source notes are in `README.md` ("Data Sources"), `scripts/fetch-satellites.mjs` (CelesTrak GP), `scripts/fetch-exoplanets.mjs` (NASA Exoplanet Archive TAP), and `scripts/fetch-asteroids.mjs` (JPL SBDB Query API).
- There are no testimonials, press mentions, publication list, usage metrics, or research partnerships on hand. Future work must not imply they exist.

## Product Principles

1. **The 3D world is the front door, not the whole house.** Every visual encounter should lead to readable, correct detail.
2. **Show only what the data supports.** Honest sparse counts beat impressive fabricated totals.
3. **One coherent destination.** Planets, moons, asteroids, exoplanets, satellites, and missions share navigation, terminology, and visual language.
4. **Serve mixed expertise.** A newcomer can explore without jargon; an enthusiast can compare, filter, and export.
5. **Static-first and resilient.** No backend dependency; keep working when textures, fonts, or WebGL degrade.

## Accessibility & Inclusion

No formal accessibility standard has been confirmed. The incumbent implementation already exposes reduced-motion and high-contrast toggles, keyboard shortcuts, and graphics-quality profiles, which future work should preserve. Whether a specific WCAG level is required remains an open decision.
