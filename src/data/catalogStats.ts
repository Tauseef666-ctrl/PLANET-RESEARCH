import { PLANETS } from "./planets";
import { MOONS } from "./moons";
import { MISSIONS } from "./missions";
import { EXOPLANETS } from "./exoplanets";
import { ASTEROIDS, ASTEROID_META } from "./asteroids";
import { SATELLITES } from "./satellites";

// Aggregate counts used in page copy. Derived values follow the bundled
// datasets; the only hand-entered total is the IAU/JPL known-moon count.
export const PLANET_COUNT = PLANETS.length;
export const FEATURED_MOON_COUNT = MOONS.length;
export const KNOWN_MOON_COUNT = 456; // IAU/JPL confirmed moons of Solar System planets, reviewed 22 Dec 2026
export const MISSION_COUNT = MISSIONS.length;
export const EXOPLANET_COUNT = EXOPLANETS.length;
export const ASTEROID_SNAPSHOT_COUNT = ASTEROIDS.length;
export const ASTEROID_CATALOG_COUNT = ASTEROID_META.totalCatalogCount;
export const SATELLITE_SNAPSHOT_COUNT = SATELLITES.length;

// Dates shown next to counts. Keep these in sync with docs/DATA_REVIEW_CHECKLIST.md.
export const PLANETARY_REVIEW_DATE = "22 December 2026";
export const SNAPSHOT_RETRIEVED_DATE = "26 December 2026";
export const SATELLITE_REVIEW_DATE = "22 December 2026";
export const RESEARCH_REVIEW_DATE = "22 December 2026";
export const MISSIONS_REVIEWED = "December 2026";

export const formatCount = (value: number) => value.toLocaleString("en-US");
