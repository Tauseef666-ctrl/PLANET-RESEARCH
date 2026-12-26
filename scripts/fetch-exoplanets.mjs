import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENDPOINT = "https://exoplanetarchive.ipac.caltech.edu/TAP/sync";
const QUERY =
  "select pl_name,hostname,disc_year,disc_method,disc_facility,pl_orbper,pl_bmasse,pl_rade,pl_eqt,sy_dist,sy_snum,pl_orbsmax from pscomppars order by pl_name";

const METHOD_LABELS = {
  tran: "Transit",
  rv: "Radial Velocity",
  micro: "Microlensing",
  ima: "Imaging",
  ttv: "Transit Timing Variations",
  etv: "Eclipse Timing Variations",
  obm: "Orbital Brightness Modulation",
  pul: "Pulsar Timing",
  ptv: "Pulsation Timing Variations",
  ast: "Astrometry",
  dkin: "Disk Kinematics",
};

const NUMERIC_FIELDS = [
  "pl_orbper",
  "pl_bmasse",
  "pl_rade",
  "pl_eqt",
  "sy_dist",
  "pl_orbsmax",
];
const REQUEST_TIMEOUT_MS = 120000;

const isFiniteNumberOrNull = (value) =>
  value === null || (typeof value === "number" && Number.isFinite(value));

async function fetchExoplanets() {
  const url = `${ENDPOINT}?query=${encodeURIComponent(QUERY)}&format=json`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "planet-research/1.0 (+https://planet-research.vercel.app)",
      },
      signal: controller.signal,
    });
    if (!res.ok)
      throw new Error(
        `NASA Exoplanet Archive TAP request failed (${res.status})`,
      );
    const rows = await res.json();
    if (!Array.isArray(rows))
      throw new Error("Expected an array of rows from the TAP service");
    return { rows, url };
  } finally {
    clearTimeout(timer);
  }
}

function normalizeRow(row) {
  if (typeof row.pl_name !== "string" || !row.pl_name.trim())
    throw new Error("Row is missing pl_name");
  if (typeof row.hostname !== "string" || !row.hostname.trim())
    throw new Error(`${row.pl_name}: missing hostname`);
  if (
    !Number.isInteger(row.disc_year) ||
    row.disc_year < 1980 ||
    row.disc_year > 2100
  ) {
    throw new Error(`${row.pl_name}: invalid disc_year ${row.disc_year}`);
  }
  const method = METHOD_LABELS[row.disc_method];
  if (!method)
    throw new Error(
      `${row.pl_name}: unknown discovery method code "${row.disc_method}"`,
    );
  if (typeof row.disc_facility !== "string" || !row.disc_facility.trim()) {
    throw new Error(`${row.pl_name}: missing disc_facility`);
  }
  if (!Number.isInteger(row.sy_snum) || row.sy_snum < 1) {
    throw new Error(`${row.pl_name}: invalid sy_snum ${row.sy_snum}`);
  }
  for (const field of NUMERIC_FIELDS) {
    if (!isFiniteNumberOrNull(row[field]))
      throw new Error(`${row.pl_name}: invalid ${field}`);
  }

  return {
    pl_name: row.pl_name.trim(),
    hostname: row.hostname.trim(),
    disc_year: row.disc_year,
    disc_method: method,
    disc_facility: row.disc_facility.trim(),
    pl_orbper: row.pl_orbper,
    pl_bmasse: row.pl_bmasse,
    pl_rade: row.pl_rade,
    pl_eqt: row.pl_eqt,
    sy_dist: row.sy_dist,
    sy_snum: row.sy_snum,
    pl_orbsmax: row.pl_orbsmax,
  };
}

async function main() {
  const { rows, url } = await fetchExoplanets();
  const planets = rows
    .map(normalizeRow)
    .sort((a, b) => a.pl_name.localeCompare(b.pl_name));
  const names = new Set(planets.map((planet) => planet.pl_name));
  if (names.size !== planets.length)
    throw new Error(
      "Duplicate planet names returned by NASA Exoplanet Archive",
    );

  const snapshot = {
    meta: {
      source: "NASA Exoplanet Archive",
      dataset: "pscomppars (Confirmed Planets)",
      endpoint: ENDPOINT,
      query: QUERY,
      retrievedAt: new Date().toISOString().slice(0, 10),
      rowCount: planets.length,
      methodCodes: METHOD_LABELS,
    },
    planets,
  };

  const outPath = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "..",
    "src",
    "data",
    "exoplanets.generated.json",
  );
  await writeFile(outPath, JSON.stringify(snapshot) + "\n", "utf8");
  console.log(`Fetched ${rows.length} rows from ${url}`);
  console.log(`Wrote ${planets.length} confirmed planets to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
