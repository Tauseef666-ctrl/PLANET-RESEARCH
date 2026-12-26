import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import ts from "typescript";

const root = fileURLToPath(new URL("..", import.meta.url));

const readJson = (relativePath) =>
  JSON.parse(readFileSync(path.join(root, relativePath), "utf8"));

// The curated TS datasets have no runtime imports, so they can be transpiled
// and imported directly even on the Node 20 CI runner.
async function loadTsModule(relativePath) {
  const source = readFileSync(path.join(root, relativePath), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: relativePath,
  });
  const encoded = Buffer.from(outputText, "utf8").toString("base64");
  return import(`data:text/javascript;base64,${encoded}`);
}

const satellites = readJson("src/data/satellites.generated.json");

const REQUIRED_FIELDS = [
  "name",
  "noradId",
  "launchDate",
  "operator",
  "agency",
  "orbitType",
  "purpose",
  "group",
];
const ALLOWED_ORBITS = new Set(["LEO", "MEO", "GEO"]);
const ALLOWED_GROUPS = new Set([
  "geo",
  "gps-ops",
  "intelsat",
  "oneweb",
  "starlink",
]);
const EARTH_MOON = 1737.4;

test("satellites snapshot is non-empty and has no duplicate NORAD IDs", () => {
  assert.ok(
    Array.isArray(satellites) && satellites.length > 0,
    "satellites.generated.json must be a non-empty array",
  );
  const seen = new Set();
  for (const sat of satellites) {
    assert.ok(!seen.has(sat.noradId), `duplicate noradId: ${sat.noradId}`);
    seen.add(sat.noradId);
  }
});

test("every satellite entry has required non-empty fields and valid orbit/group", () => {
  for (const sat of satellites) {
    for (const field of REQUIRED_FIELDS) {
      assert.equal(
        typeof sat[field],
        "string",
        `${sat.noradId}: ${field} must be a string`,
      );
      assert.ok(
        sat[field].trim().length > 0,
        `${sat.noradId}: ${field} must not be empty`,
      );
    }
    assert.ok(
      ALLOWED_ORBITS.has(sat.orbitType),
      `${sat.noradId}: invalid orbitType ${sat.orbitType}`,
    );
    assert.ok(
      ALLOWED_GROUPS.has(sat.group),
      `${sat.noradId}: invalid group ${sat.group}`,
    );
    assert.ok(
      Number.isFinite(sat.inclinationDeg),
      `${sat.noradId}: inclinationDeg must be finite`,
    );
    assert.ok(
      Number.isFinite(sat.periodMinutes) && sat.periodMinutes > 0,
      `${sat.noradId}: periodMinutes must be > 0`,
    );
  }
});

test("planet dataset has eight unique planets with valid physical and orbital fields", async () => {
  const { PLANETS, SUN_DATA } = await loadTsModule("src/data/planets.ts");
  assert.equal(PLANETS.length, 8);
  assert.equal(SUN_DATA.id, "sun");
  assert.ok(SUN_DATA.name && SUN_DATA.description);

  const expectedIds = [
    "mercury",
    "venus",
    "earth",
    "mars",
    "jupiter",
    "saturn",
    "uranus",
    "neptune",
  ];
  assert.deepEqual(
    PLANETS.map((planet) => planet.id).sort(),
    [...expectedIds].sort(),
  );

  for (const planet of PLANETS) {
    for (const field of [
      "id",
      "name",
      "type",
      "description",
      "surfaceComposition",
      "dayLength",
      "yearLength",
    ]) {
      assert.equal(
        typeof planet[field],
        "string",
        `${planet.id}: ${field} must be a string`,
      );
      assert.ok(
        planet[field].trim().length > 0,
        `${planet.id}: ${field} must not be empty`,
      );
    }
    for (const field of [
      "diameter",
      "gravity",
      "distanceFromSun",
      "size",
      "orbitRadius",
      "orbitSpeed",
    ]) {
      assert.ok(
        Number.isFinite(planet[field]) && planet[field] > 0,
        `${planet.id}: ${field} must be a positive number`,
      );
    }
    // Venus has a negative rotationSpeed to represent its retrograde spin.
    assert.ok(
      Number.isFinite(planet.rotationSpeed) && planet.rotationSpeed !== 0,
      `${planet.id}: rotationSpeed must be a non-zero number`,
    );
    assert.match(
      planet.color,
      /^#[0-9a-f]{6}$/i,
      `${planet.id}: color must be a hex value`,
    );
    assert.ok(
      Array.isArray(planet.moons),
      `${planet.id}: moons must be an array`,
    );
    assert.ok(
      Array.isArray(planet.funFacts) && planet.funFacts.length > 0,
      `${planet.id}: funFacts must not be empty`,
    );
  }
});

test("moon dataset has twelve unique moons whose parents exist in the planet dataset", async () => {
  const { PLANETS } = await loadTsModule("src/data/planets.ts");
  const { MOONS } = await loadTsModule("src/data/moons.ts");
  const planetNames = new Set(PLANETS.map((planet) => planet.name));

  assert.equal(MOONS.length, 12);
  assert.equal(new Set(MOONS.map((moon) => moon.id)).size, MOONS.length);

  for (const moon of MOONS) {
    for (const field of [
      "id",
      "name",
      "parentPlanet",
      "atmosphere",
      "surfaceInfo",
      "scientificSignificance",
    ]) {
      assert.equal(
        typeof moon[field],
        "string",
        `${moon.id}: ${field} must be a string`,
      );
      assert.ok(
        moon[field].trim().length > 0,
        `${moon.id}: ${field} must not be empty`,
      );
    }
    assert.ok(
      planetNames.has(moon.parentPlanet),
      `${moon.id}: unknown parent planet ${moon.parentPlanet}`,
    );
    assert.ok(
      Number.isFinite(moon.diameter) && moon.diameter > 0,
      `${moon.id}: diameter must be > 0`,
    );
    assert.ok(
      Number.isFinite(moon.gravity) && moon.gravity > 0,
      `${moon.id}: gravity must be > 0`,
    );
    assert.ok(
      Number.isFinite(moon.size) && moon.size > 0,
      `${moon.id}: size must be > 0`,
    );
    assert.match(
      moon.color,
      /^#[0-9a-f]{6}$/i,
      `${moon.id}: color must be a hex value`,
    );
    assert.ok(
      Array.isArray(moon.missions) && moon.missions.length > 0,
      `${moon.id}: missions must not be empty`,
    );
  }
});

test("mission dataset has valid unique entries, statuses, and dates", async () => {
  const { MISSIONS } = await loadTsModule("src/data/missions.ts");
  assert.equal(MISSIONS.length, 22);
  assert.equal(
    new Set(MISSIONS.map((mission) => mission.id)).size,
    MISSIONS.length,
  );

  const statuses = new Set(["completed", "active", "future"]);
  for (const mission of MISSIONS) {
    for (const field of [
      "id",
      "name",
      "agency",
      "target",
      "objective",
      "launchDate",
    ]) {
      assert.equal(
        typeof mission[field],
        "string",
        `${mission.id}: ${field} must be a string`,
      );
      assert.ok(
        mission[field].trim().length > 0,
        `${mission.id}: ${field} must not be empty`,
      );
    }
    assert.ok(
      statuses.has(mission.status),
      `${mission.id}: invalid status ${mission.status}`,
    );
    assert.match(
      mission.launchDate,
      /^\d{4}(-\d{2}){0,2}$/,
      `${mission.id}: invalid launchDate ${mission.launchDate}`,
    );
    assert.ok(
      Array.isArray(mission.discoveries) && mission.discoveries.length > 0,
      `${mission.id}: discoveries must not be empty`,
    );
  }

  for (const status of statuses) {
    assert.ok(
      MISSIONS.some((mission) => mission.status === status),
      `expected at least one ${status} mission`,
    );
  }
});

test("exoplanet snapshot metadata matches its planetary rows", () => {
  const snapshot = readJson("src/data/exoplanets.generated.json");
  const { meta, planets } = snapshot;
  assert.equal(meta.source, "NASA Exoplanet Archive");
  assert.equal(meta.rowCount, planets.length);
  assert.ok(
    planets.length > 1000,
    "exoplanet snapshot should extend well beyond the curated sample",
  );
  assert.match(meta.retrievedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Number.isInteger(meta.rowCount) && meta.rowCount > 0);

  const methodLabels = new Set(Object.values(meta.methodCodes));
  const retrievedYear = Number(meta.retrievedAt.slice(0, 4));
  const numericFields = [
    "pl_orbper",
    "pl_bmasse",
    "pl_rade",
    "pl_eqt",
    "sy_dist",
    "pl_orbsmax",
  ];
  const seenNames = new Set();

  for (const row of planets) {
    for (const field of [
      "pl_name",
      "hostname",
      "disc_method",
      "disc_facility",
    ]) {
      assert.equal(
        typeof row[field],
        "string",
        `${row.pl_name}: ${field} must be a string`,
      );
      assert.ok(
        row[field].trim().length > 0,
        `${row.pl_name}: ${field} must not be empty`,
      );
    }
    assert.ok(!seenNames.has(row.pl_name), `duplicate pl_name: ${row.pl_name}`);
    seenNames.add(row.pl_name);
    assert.ok(
      Number.isInteger(row.disc_year) &&
        row.disc_year >= 1980 &&
        row.disc_year <= retrievedYear,
      `${row.pl_name}: invalid disc_year ${row.disc_year}`,
    );
    assert.ok(
      methodLabels.has(row.disc_method),
      `${row.pl_name}: unknown discovery method ${row.disc_method}`,
    );
    assert.ok(
      Number.isInteger(row.sy_snum) && row.sy_snum >= 1,
      `${row.pl_name}: invalid sy_snum ${row.sy_snum}`,
    );
    for (const field of numericFields) {
      assert.ok(
        row[field] === null || Number.isFinite(row[field]),
        `${row.pl_name}: ${field} must be a finite number or null`,
      );
    }
  }
});

test("asteroid snapshot metadata matches its curated and sampled objects", () => {
  const snapshot = readJson("src/data/asteroids.generated.json");
  const { meta, objects } = snapshot;
  assert.match(meta.source, /JPL Small-Body Database/);
  assert.equal(meta.objectCount, objects.length);
  assert.ok(
    objects.length >= 100,
    "asteroid snapshot should extend well beyond the curated list",
  );
  assert.ok(
    Number.isInteger(meta.totalCatalogCount) &&
      meta.totalCatalogCount > objects.length,
  );
  assert.match(meta.retrievedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(
    Array.isArray(meta.fields) &&
      meta.fields.includes("spkid") &&
      meta.fields.includes("diameter"),
  );

  const allowedCategories = new Set([
    "Dwarf planet",
    "Main belt",
    "NEO",
    "Trojan",
    "Centaur",
    "TNO",
    "Other",
  ]);
  const numericFields = [
    "semimajorAxisAu",
    "eccentricity",
    "perihelionAu",
    "inclinationDeg",
    "orbitalPeriodYears",
    "moidAu",
    "diameterKm",
    "albedo",
    "rotationPeriodHours",
    "gmKm3S2",
    "absoluteMagnitude",
  ];
  const seenSpkid = new Set();
  const seenPdes = new Set();
  const dwarfPdes = [];

  for (const asteroid of objects) {
    for (const field of [
      "spkid",
      "pdes",
      "fullName",
      "name",
      "classCode",
      "classLabel",
      "category",
    ]) {
      assert.equal(
        typeof asteroid[field],
        "string",
        `${asteroid.spkid}: ${field} must be a string`,
      );
      assert.ok(
        asteroid[field].trim().length > 0,
        `${asteroid.spkid}: ${field} must not be empty`,
      );
    }
    assert.ok(
      !seenSpkid.has(asteroid.spkid),
      `duplicate spkid: ${asteroid.spkid}`,
    );
    assert.ok(!seenPdes.has(asteroid.pdes), `duplicate pdes: ${asteroid.pdes}`);
    seenSpkid.add(asteroid.spkid);
    seenPdes.add(asteroid.pdes);
    assert.ok(
      allowedCategories.has(asteroid.category),
      `${asteroid.pdes}: invalid category ${asteroid.category}`,
    );
    assert.equal(typeof asteroid.neo, "boolean");
    assert.equal(typeof asteroid.pha, "boolean");
    assert.equal(typeof asteroid.isDwarfPlanet, "boolean");
    assert.ok(
      asteroid.pha === false || asteroid.neo === true,
      `${asteroid.pdes}: PHA must also be a NEO`,
    );
    assert.equal(
      asteroid.neo,
      asteroid.category === "NEO",
      `${asteroid.pdes}: neo flag disagrees with category`,
    );
    assert.ok(
      Number.isInteger(asteroid.satellites) && asteroid.satellites >= 0,
      `${asteroid.pdes}: invalid satellites`,
    );
    for (const field of numericFields) {
      assert.ok(
        asteroid[field] === null || Number.isFinite(asteroid[field]),
        `${asteroid.pdes}: ${field} must be a finite number or null`,
      );
    }
    assert.ok(
      asteroid.diameterKm === null || asteroid.diameterKm > 0,
      `${asteroid.pdes}: diameterKm must be > 0 when present`,
    );
    if (asteroid.isDwarfPlanet) dwarfPdes.push(asteroid.pdes);
  }

  assert.deepEqual(dwarfPdes.sort(), [
    "1",
    "134340",
    "136108",
    "136199",
    "136472",
  ]);
  assert.equal(
    objects.filter((asteroid) => asteroid.note !== null).length,
    meta.curatedCount,
  );
  assert.ok(
    objects.filter((asteroid) => asteroid.diameterKm !== null).length >= 100,
    "most sampled asteroids should have a measured diameter",
  );
});

test("dataset refresh scripts parse with the Node runtime", () => {
  const scriptsDir = path.join(root, "scripts");
  const scripts = readdirSync(scriptsDir).filter((file) =>
    file.endsWith(".mjs"),
  );
  assert.ok(
    scripts.length >= 3,
    "expected satellite, exoplanet, and asteroid refresh scripts",
  );
  for (const script of scripts) {
    const result = spawnSync(
      process.execPath,
      ["--check", path.join(scriptsDir, script)],
      { encoding: "utf8" },
    );
    assert.equal(
      result.status,
      0,
      `${script} failed syntax check: ${result.stderr}`,
    );
  }
});

// Keep the Earth-Moon size reference honest: the curated Moon entry should
// stay within the measured lunar radius.
test("curated Moon diameter is consistent with the measured lunar radius", async () => {
  const { MOONS } = await loadTsModule("src/data/moons.ts");
  const moon = MOONS.find((entry) => entry.id === "moon");
  assert.ok(moon);
  assert.ok(
    Math.abs(moon.diameter / 2 - EARTH_MOON) < 1,
    "Moon diameter should match 2 × 1737.4 km",
  );
});
