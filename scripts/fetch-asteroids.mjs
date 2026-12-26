import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const API_BASE = "https://ssd-api.jpl.nasa.gov/sbdb_query.api";
const REQUEST_TIMEOUT_MS = 90000;
const MAX_ATTEMPTS = 3;

const FIELDS = [
  "spkid",
  "full_name",
  "name",
  "pdes",
  "neo",
  "pha",
  "sats",
  "class",
  "e",
  "a",
  "q",
  "i",
  "per_y",
  "moid",
  "diameter",
  "albedo",
  "rot_per",
  "GM",
  "H",
  "spec_T",
  "spec_B",
].join(",");

// Notable objects worth guaranteeing in the snapshot even if they are not among
// the largest members of their orbit class. Keys are SBDB permanent designations.
const CURATED = [
  "1",
  "2",
  "3",
  "4",
  "10",
  "16",
  "21",
  "243",
  "253",
  "433",
  "588",
  "624",
  "951",
  "1221",
  "1862",
  "2062",
  "2867",
  "4179",
  "5535",
  "9969",
  "10199",
  "25143",
  "101955",
  "162173",
  "65803",
  "99942",
  "134340",
  "136108",
  "136199",
  "136472",
  "20000",
  "50000",
  "90482",
  "120347",
  "174567",
  "225088",
];

const TOP_BY_CLASS = [
  ["MBA", 30],
  ["IMB", 15],
  ["OMB", 15],
  ["MCA", 10],
  ["TJN", 20],
  ["CEN", 20],
  ["TNO", 30],
  ["AMO", 12],
  ["APO", 12],
  ["ATE", 12],
  ["IEO", 12],
];

const CLASS_LABELS = {
  AST: "Unclassified asteroid",
  IEO: "Atira (NEO)",
  ATE: "Aten (NEO)",
  APO: "Apollo (NEO)",
  AMO: "Amor (NEO)",
  MCA: "Mars-crossing asteroid",
  IMB: "Inner main-belt asteroid",
  MBA: "Main-belt asteroid",
  OMB: "Outer main-belt asteroid",
  TJN: "Jupiter Trojan",
  CEN: "Centaur",
  TNO: "Trans-Neptunian object",
  PAA: "Parabolic asteroid",
  HYA: "Hyperbolic asteroid",
};

const CATEGORY_BY_CLASS = {
  IEO: "NEO",
  ATE: "NEO",
  APO: "NEO",
  AMO: "NEO",
  MBA: "Main belt",
  IMB: "Main belt",
  OMB: "Main belt",
  TJN: "Trojan",
  CEN: "Centaur",
  TNO: "TNO",
};

const DWARF_PLANETS = new Set(["1", "134340", "136199", "136108", "136472"]);

const NOTES = {
  1: "Largest object in the main asteroid belt and the only dwarf planet there. NASA's Dawn mission orbited it from 2015 to 2018.",
  2: "Third-largest asteroid in the main belt, with a highly inclined orbit and a primitive, carbon-rich surface.",
  3: "One of the largest S-type asteroids; discovered in 1804, it was the third asteroid recognized.",
  4: "Second-most-massive main-belt asteroid and a differentiated protoplanet. NASA's Dawn mission orbited it from 2011 to 2012.",
  10: "Largest carbonaceous (C-type) asteroid and fourth-largest in the main belt; its nearly spherical shape has prompted dwarf-planet discussion.",
  16: "Metal-rich M-type main-belt asteroid. NASA's Psyche spacecraft launched in 2023 to study it.",
  21: "Large main-belt asteroid visited by ESA's Rosetta spacecraft during its 2010 flyby.",
  243: "Main-belt asteroid photographed by Galileo in 1993; the flyby revealed its moon Dactyl, the first known asteroid moon.",
  253: "Carbonaceous main-belt asteroid imaged by NEAR Shoemaker during its 1997 flyby.",
  433: "Near-Earth asteroid orbited by NEAR Shoemaker in 2000 and touched down on in 2001 — the first spacecraft to orbit and land on an asteroid.",
  588: "First-discovered Jupiter Trojan, found in 1906.",
  624: "Largest Jupiter Trojan and a known binary system.",
  951: "First asteroid photographed up close, during Galileo's 1991 flyby.",
  1221: "Prototype of the Amor class of near-Earth asteroids, which approach Earth from outside its orbit but do not cross it.",
  1862: "Prototype of the Apollo class of near-Earth asteroids, which cross Earth's orbit and have larger semimajor axes than Earth's.",
  2062: "Prototype of the Aten class of near-Earth asteroids, which have semimajor axes inside Earth's orbit.",
  2867: "Small E-type main-belt asteroid flown past by ESA's Rosetta spacecraft in 2008.",
  4179: "Elongated near-Earth asteroid visited by China's Chang'e 2 spacecraft during its 2012 flyby.",
  5535: "Small main-belt asteroid visited by NASA's Stardust spacecraft during its 2002 flyby.",
  9969: "Small main-belt asteroid imaged by NASA's Deep Space 1 during its 1999 flyby.",
  10199:
    "Largest known Centaur and the first minor planet found to have a ring system (2014).",
  25143:
    "Near-Earth asteroid visited by JAXA's Hayabusa, which returned the first samples from an asteroid in 2010.",
  101955:
    "Carbon-rich near-Earth asteroid and target of NASA's OSIRIS-REx sample-return mission, which returned samples in 2023.",
  162173:
    "Carbon-rich near-Earth asteroid sampled by JAXA's Hayabusa2, which returned samples in 2020.",
  65803:
    "Binary near-Earth asteroid whose moon Dimorphos was struck by NASA's DART spacecraft in 2022 in the first planetary-defense impact test.",
  99942:
    "Near-Earth asteroid discovered in 2004; it will make a close approach to Earth on 13 April 2029.",
  134340:
    "Dwarf planet in the Kuiper Belt, visited by NASA's New Horizons during its 2015 flyby.",
  136108:
    "Rapidly rotating, elongated Kuiper Belt dwarf planet with two moons and a ring.",
  136199:
    "Massive trans-Neptunian dwarf planet whose discovery prompted the IAU's 2006 dwarf-planet classification.",
  136472: "Kuiper Belt dwarf planet with at least one known moon, MK 2.",
  20000:
    "Large trans-Neptunian object with a rapid rotation and an elongated shape.",
  50000:
    "Large trans-Neptunian object with a known moon, Weywot, and a ring discovered in 2023.",
  90482: "Trans-Neptunian object and plutino with a large moon, Vanth.",
  120347: "Trans-Neptunian binary with a moon, Actaea.",
  174567: "Trans-Neptunian binary with a moon, Ilmarë.",
  225088: "Large trans-Neptunian object with one known moon, Xiangliu.",
};

const IMAGE_KEYS = {
  1: "Ceres",
  2: "Pallas",
  4: "Vesta",
  10: "Hygiea",
  16: "Psyche",
  21: "Lutetia",
  243: "Ida",
  253: "Mathilde",
  433: "Eros",
  2062: "Aten",
  2867: "Steins",
  25143: "Itokawa",
  101955: "Bennu",
  162173: "Ryugu",
  134340: "Pluto",
  136108: "Haumea",
  136199: "Eris",
  136472: "Makemake",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const toNumberOrNull = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

async function fetchJson(url) {
  let lastError;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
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
      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        throw new Error(
          `SBDB request failed (${res.status}) for ${url}: ${detail.slice(0, 200)}`,
        );
      }
      return await res.json();
    } catch (err) {
      lastError = err;
      if (attempt < MAX_ATTEMPTS) {
        console.warn(`Attempt ${attempt} failed: ${err.message}. Retrying...`);
        await sleep(1500 * attempt);
      }
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

function buildUrl(params) {
  return `${API_BASE}?${new URLSearchParams(params).toString()}`;
}

function dataRows(data) {
  const fields = data.fields ?? FIELDS.split(",");
  return (data.data ?? []).map((row) =>
    Array.isArray(row)
      ? Object.fromEntries(fields.map((field, index) => [field, row[index]]))
      : row,
  );
}

function normalizeRow(row) {
  const pdes = String(row.pdes ?? "").trim();
  if (!pdes)
    throw new Error(`SBDB row is missing pdes: ${JSON.stringify(row)}`);
  const fullName = String(row.full_name ?? "")
    .trim()
    .replace(/\s+/g, " ");
  const name = (row.name ? String(row.name).trim() : "") || fullName || pdes;
  const classCode = String(row.class ?? "").trim();
  const category = DWARF_PLANETS.has(pdes)
    ? "Dwarf planet"
    : (CATEGORY_BY_CLASS[classCode] ?? "Other");
  return {
    spkid: String(row.spkid),
    pdes,
    fullName,
    name,
    classCode,
    classLabel: CLASS_LABELS[classCode] ?? classCode,
    category,
    isDwarfPlanet: DWARF_PLANETS.has(pdes),
    neo: row.neo === "Y",
    pha: row.pha === "Y",
    satellites: toNumberOrNull(row.sats) ?? 0,
    semimajorAxisAu: toNumberOrNull(row.a),
    eccentricity: toNumberOrNull(row.e),
    perihelionAu: toNumberOrNull(row.q),
    inclinationDeg: toNumberOrNull(row.i),
    orbitalPeriodYears: toNumberOrNull(row.per_y),
    moidAu: toNumberOrNull(row.moid),
    diameterKm: toNumberOrNull(row.diameter),
    albedo: toNumberOrNull(row.albedo),
    rotationPeriodHours: toNumberOrNull(row.rot_per),
    gmKm3S2: toNumberOrNull(row.GM),
    absoluteMagnitude: toNumberOrNull(row.H),
    spectralType: row.spec_T
      ? String(row.spec_T).trim()
      : row.spec_B
        ? String(row.spec_B).trim()
        : null,
    note: NOTES[pdes] ?? null,
    imageKey: IMAGE_KEYS[pdes] ?? null,
  };
}

async function main() {
  const records = new Map();

  // Bulk sample: largest known objects in each orbit class.
  for (const [classCode, limit] of TOP_BY_CLASS) {
    const url = buildUrl({
      fields: FIELDS,
      "sb-kind": "a",
      "sb-class": classCode,
      sort: "-diameter",
      limit: String(limit),
    });
    const data = await fetchJson(url);
    const rows = dataRows(data);
    for (const row of rows) {
      const record = normalizeRow(row);
      records.set(record.spkid, record);
    }
    console.log(
      `${classCode}: fetched ${rows.length} (class total ${data.count ?? "unknown"})`,
    );
    await sleep(350);
  }

  // Curated notable objects (chunked to stay below the sb-cdata length limit).
  for (let i = 0; i < CURATED.length; i += 40) {
    const chunk = CURATED.slice(i, i + 40);
    const cdata = JSON.stringify({
      OR: chunk.map((pdes) => `pdes|EQ|${pdes}`),
    });
    const url = buildUrl({ fields: FIELDS, "sb-kind": "a", "sb-cdata": cdata });
    const data = await fetchJson(url);
    const rows = dataRows(data);
    for (const row of rows) {
      const record = normalizeRow(row);
      records.set(record.spkid, record);
    }
    console.log(`Curated chunk ${i / 40 + 1}: fetched ${rows.length}`);
    await sleep(350);
  }

  const missingCurated = CURATED.filter(
    (pdes) => ![...records.values()].some((record) => record.pdes === pdes),
  );
  if (missingCurated.length > 0) {
    throw new Error(
      `Curated objects missing from SBDB response: ${missingCurated.join(", ")}`,
    );
  }

  const totalRes = await fetchJson(buildUrl({ "sb-kind": "a" }));
  const totalCatalogCount = Number(totalRes.count);

  const objects = [...records.values()].sort((a, b) => {
    if (a.diameterKm === null && b.diameterKm === null)
      return a.name.localeCompare(b.name);
    if (a.diameterKm === null) return 1;
    if (b.diameterKm === null) return -1;
    return b.diameterKm - a.diameterKm || a.name.localeCompare(b.name);
  });

  const snapshot = {
    meta: {
      source: "NASA/JPL Small-Body Database (SBDB) Query API",
      endpoint: API_BASE,
      retrievedAt: new Date().toISOString().slice(0, 10),
      totalCatalogCount,
      selection:
        "Curated notable objects plus the largest objects in each sampled orbit class",
      fields: FIELDS.split(","),
      topByClass: Object.fromEntries(TOP_BY_CLASS),
      curatedCount: CURATED.length,
      objectCount: objects.length,
    },
    objects,
  };

  const outPath = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "..",
    "src",
    "data",
    "asteroids.generated.json",
  );
  await writeFile(outPath, JSON.stringify(snapshot) + "\n", "utf8");
  console.log(`SBDB asteroid catalog total: ${totalCatalogCount}`);
  console.log(`Wrote ${objects.length} selected asteroids to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
