import rawSnapshot from "./exoplanets.generated.json";

export interface ExoplanetData {
  pl_name: string;
  hostname: string;
  disc_year: number;
  disc_method: string;
  disc_facility: string;
  pl_orbper: number | null;
  pl_bmasse: number | null;
  pl_rade: number | null;
  pl_eqt: number | null;
  sy_dist: number | null;
  sy_snum: number;
  pl_orbsmax: number | null;
}

export interface ExoplanetSnapshotMeta {
  source: string;
  dataset: string;
  endpoint: string;
  query: string;
  retrievedAt: string;
  rowCount: number;
  methodCodes: Record<string, string>;
}

interface ExoplanetSnapshot {
  meta: ExoplanetSnapshotMeta;
  planets: ExoplanetData[];
}

const snapshot = rawSnapshot as unknown as ExoplanetSnapshot;

export const EXOPLANET_META: ExoplanetSnapshotMeta = snapshot.meta;
export const EXOPLANETS: ExoplanetData[] = snapshot.planets;

function valuesByFrequency(values: string[]): string[] {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([value]) => value);
}

export const EXOPLANET_METHODS: string[] = valuesByFrequency(
  EXOPLANETS.map((e) => e.disc_method),
);

export const EXOPLANET_FACILITIES: string[] = valuesByFrequency(
  EXOPLANETS.map((e) => e.disc_facility),
);

export const EXOPLANET_YEARS: number[] = [
  ...new Set(EXOPLANETS.map((e) => e.disc_year)),
].sort((a, b) => b - a);

export const EXOPLANET_HOSTS: string[] = valuesByFrequency(
  EXOPLANETS.map((e) => e.hostname),
);

export function countExoplanetsBy<K extends keyof ExoplanetData>(
  key: K,
): { label: string; count: number; share: number }[] {
  const total = EXOPLANETS.length || 1;
  const counts = new Map<string, number>();
  for (const planet of EXOPLANETS) {
    const value = String(planet[key]);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([label, count]) => ({ label, count, share: count / total }));
}
