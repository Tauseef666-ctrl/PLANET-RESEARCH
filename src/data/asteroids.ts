import rawSnapshot from "./asteroids.generated.json";

export type AsteroidCategory =
  "Dwarf planet" | "Main belt" | "NEO" | "Trojan" | "Centaur" | "TNO" | "Other";

export interface AsteroidData {
  spkid: string;
  pdes: string;
  fullName: string;
  name: string;
  classCode: string;
  classLabel: string;
  category: AsteroidCategory;
  isDwarfPlanet: boolean;
  neo: boolean;
  pha: boolean;
  satellites: number;
  semimajorAxisAu: number | null;
  eccentricity: number | null;
  perihelionAu: number | null;
  inclinationDeg: number | null;
  orbitalPeriodYears: number | null;
  moidAu: number | null;
  diameterKm: number | null;
  albedo: number | null;
  rotationPeriodHours: number | null;
  gmKm3S2: number | null;
  absoluteMagnitude: number | null;
  spectralType: string | null;
  note: string | null;
  imageKey: string | null;
}

export interface AsteroidSnapshotMeta {
  source: string;
  endpoint: string;
  retrievedAt: string;
  totalCatalogCount: number;
  selection: string;
  fields: string[];
  topByClass: Record<string, number>;
  curatedCount: number;
  objectCount: number;
}

interface AsteroidSnapshot {
  meta: AsteroidSnapshotMeta;
  objects: AsteroidData[];
}

const snapshot = rawSnapshot as unknown as AsteroidSnapshot;

export const ASTEROID_META: AsteroidSnapshotMeta = snapshot.meta;
export const ASTEROIDS: AsteroidData[] = snapshot.objects;

export const ASTEROID_CATEGORIES = [
  "All",
  "Main belt",
  "NEO",
  "Trojan",
  "Centaur",
  "TNO",
  "Dwarf planet",
  "Other",
] as const;

export function asteroidLabel(asteroid: AsteroidData): string {
  return asteroid.name || asteroid.fullName || asteroid.pdes;
}
