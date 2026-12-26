import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  AlertTriangle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { BodyThumb } from "./BodyThumb";
import { ASTEROID_IMAGES } from "../data/bodyImages";
import {
  ASTEROIDS,
  ASTEROID_CATEGORIES,
  ASTEROID_META,
  asteroidLabel,
  type AsteroidCategory,
  type AsteroidData,
} from "../data/asteroids";

const ACCENT = "#00d4ff";
const PAGE_SIZE = 24;

const CATEGORY_COLORS: Record<string, string> = {
  "Dwarf planet": "#4a90d9",
  "Main belt": "#c88b3a",
  NEO: "#ff4444",
  Trojan: "#b07cff",
  Centaur: "#00d4ff",
  TNO: "#8ea1b5",
  Other: "#8899aa",
};

const CATEGORY_LABELS: Record<AsteroidCategory, string> = {
  "Dwarf planet": "Dwarf planet",
  "Main belt": "Main belt asteroid",
  NEO: "Near-Earth asteroid",
  Trojan: "Jupiter Trojan",
  Centaur: "Centaur",
  TNO: "Trans-Neptunian object",
  Other: "Other small body",
};

function fmt(value: number | null, maxDigits = 2): string {
  if (value === null || value === undefined) return "—";
  return value.toLocaleString("en-US", { maximumFractionDigits: maxDigits });
}

function diameterLabel(asteroid: AsteroidData): string {
  return asteroid.diameterKm !== null
    ? `${fmt(asteroid.diameterKm, 2)} km`
    : "Not listed in SBDB";
}

function getAsteroidColor(asteroid: AsteroidData): string {
  if (asteroid.diameterKm !== null) {
    if (asteroid.diameterKm > 500) return "#888899";
    if (asteroid.diameterKm > 100) return "#997766";
    if (asteroid.diameterKm > 10) return "#aa8877";
    if (asteroid.diameterKm > 1) return "#bb9988";
  }
  return CATEGORY_COLORS[asteroid.category] ?? "#ccaa99";
}

function SizeComparisonBar({ asteroids }: { asteroids: AsteroidData[] }) {
  const measured = asteroids.filter(
    (a) => a.diameterKm !== null && a.diameterKm > 0,
  );
  const maxDiameter = Math.max(
    ...measured.map((a) => a.diameterKm as number),
    1,
  );
  const top = measured.slice(0, 8);

  return (
    <div className="mb-8">
      <h3
        className="text-[10px] tracking-[0.2em] uppercase mb-4"
        style={{ fontFamily: '"Space Grotesk", sans-serif', color: "#8899aa" }}
      >
        SIZE COMPARISON · LARGEST IN SNAPSHOT
      </h3>
      <div
        className="rounded-2xl p-5"
        style={{
          background: "rgba(13, 27, 42, 0.5)",
          border: "1px solid rgba(0, 212, 255, 0.08)",
        }}
      >
        <div className="flex items-end gap-4 overflow-x-auto pb-2">
          {top.map((a) => {
            const diameter = a.diameterKm as number;
            const ratio = diameter / maxDiameter;
            const size = Math.max(ratio * 80, 8);
            const aColor = getAsteroidColor(a);
            const label = asteroidLabel(a);
            return (
              <div
                key={a.spkid}
                className="flex flex-col items-center gap-1.5 min-w-[64px]"
              >
                <div
                  className="text-[8px] text-gray-600"
                  style={{ fontFamily: '"JetBrains Mono", monospace' }}
                >
                  {fmt(diameter, 1)} km
                </div>
                <BodyThumb
                  src={ASTEROID_IMAGES[a.imageKey ?? ""]}
                  alt={label}
                  className="rounded-full"
                  style={{ width: size, height: size }}
                  fallbackBackground={aColor}
                  boxShadow={`0 0 ${size / 4}px ${aColor}33`}
                  borderColor={`${aColor}44`}
                />
                <div
                  className="text-[9px] text-gray-500 max-w-[72px] truncate"
                  title={label}
                  style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                >
                  {label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AsteroidSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<(typeof ASTEROID_CATEGORIES)[number]>("All");
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const neoCount = useMemo(
    () => ASTEROIDS.filter((a) => a.category === "NEO").length,
    [],
  );
  const phaCount = useMemo(() => ASTEROIDS.filter((a) => a.pha).length, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const asteroid of ASTEROIDS)
      counts.set(asteroid.category, (counts.get(asteroid.category) ?? 0) + 1);
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return ASTEROIDS.filter((a) => {
      if (activeCategory !== "All" && a.category !== activeCategory)
        return false;
      if (!query) return true;
      const haystack =
        `${a.name} ${a.fullName} ${a.pdes} ${a.classLabel} ${a.classCode}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [searchTerm, activeCategory]);

  const visible = filtered.slice(0, visibleCount);

  const setCategory = (category: (typeof ASTEROID_CATEGORIES)[number]) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
    setExpandedKey(null);
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="mb-6">
          <h2
            className="text-3xl md:text-4xl font-bold tracking-wider mb-2"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              color: "#e8f0f8",
            }}
          >
            ASTEROID <span style={{ color: ACCENT }}>EXPLORER</span>
          </h2>
          <p className="text-sm text-gray-500">
            {ASTEROIDS.length} selected small bodies from{" "}
            {ASTEROID_META.totalCatalogCount.toLocaleString("en-US")} catalogued
            by NASA/JPL SBDB · retrieved {ASTEROID_META.retrievedAt}
          </p>
          <p className="text-[11px] text-gray-600 mt-1">
            Notable objects plus the largest known members of each sampled orbit
            class. Diameter and physical values are listed by SBDB where
            measured.
          </p>
        </div>

        {/* Search */}
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-xl mb-4 max-w-md"
          style={{
            background: "rgba(13, 27, 42, 0.6)",
            border: "1px solid rgba(0, 212, 255, 0.1)",
          }}
        >
          <Search size={14} color="#667788" aria-hidden="true" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search by name, designation, or class..."
            aria-label="Search asteroids by name, designation, or class"
            className="min-w-0 flex-1 bg-transparent outline-none text-sm text-white placeholder-gray-600"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Clear asteroid search"
            >
              <X size={12} color="#667788" />
            </button>
          )}
        </div>

        {/* Category filters */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {ASTEROID_CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? ASTEROIDS.length
                : (categoryCounts.get(category) ?? 0);
            if (count === 0) return null;
            const isActive = activeCategory === category;
            const color =
              category === "All"
                ? "#8899aa"
                : (CATEGORY_COLORS[category] ?? "#8899aa");
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCategory(category)}
                aria-pressed={isActive}
                className="px-3 py-1.5 rounded-lg text-[10px] tracking-wider uppercase transition-all"
                style={{
                  background: isActive
                    ? `${color}12`
                    : "rgba(255,255,255,0.02)",
                  border: `1px solid ${isActive ? `${color}30` : "rgba(255,255,255,0.06)"}`,
                  color: isActive ? color : "#556677",
                  fontFamily: '"Space Grotesk", sans-serif',
                }}
              >
                {category} <span className="opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Near Earth callout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 rounded-2xl p-5"
          style={{
            background: "rgba(255, 68, 68, 0.04)",
            border: "1px solid rgba(255, 68, 68, 0.12)",
          }}
        >
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <AlertTriangle size={14} color="#ff4444" aria-hidden="true" />
            <h3
              className="text-xs font-semibold tracking-wider uppercase"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#ff4444",
              }}
            >
              NEAR-EARTH OBJECTS
            </h3>
            <span
              className="text-[9px] px-2 py-0.5 rounded-full"
              style={{
                background: "rgba(255, 68, 68, 0.15)",
                color: "#ff6666",
              }}
            >
              {neoCount} in snapshot
            </span>
            <span
              className="text-[9px] px-2 py-0.5 rounded-full"
              style={{
                background: "rgba(255, 176, 0, 0.12)",
                color: "#ffb400",
              }}
            >
              {phaCount} potentially hazardous
            </span>
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Near-Earth asteroids are grouped by orbit class: Atira, Aten,
            Apollo, and Amor. A small subset meet SBDB&apos;s potentially
            hazardous asteroid (PHA) criteria based on size and close-approach
            distance.
          </p>
          {activeCategory !== "NEO" && (
            <button
              type="button"
              onClick={() => setCategory("NEO")}
              className="mt-3 text-[10px] tracking-wider uppercase text-[#ff6666] hover:text-[#ff8888] transition-colors"
            >
              Show near-Earth objects →
            </button>
          )}
        </motion.div>

        {/* Size comparison */}
        <SizeComparisonBar asteroids={ASTEROIDS} />

        {/* Result summary */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] tracking-wider uppercase text-gray-600">
            Showing {visible.length} of {filtered.length} matching objects
          </span>
        </div>

        {/* Asteroids grid */}
        {visible.length === 0 ? (
          <div
            className="rounded-2xl p-10 text-center text-sm text-gray-500"
            style={{ border: "1px solid rgba(0,212,255,0.08)" }}
          >
            No asteroids match this search. Try a different name or category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {visible.map((asteroid, i) => {
              const label = asteroidLabel(asteroid);
              const typeColor = CATEGORY_COLORS[asteroid.category] ?? "#888888";
              const isExpanded = expandedKey === asteroid.spkid;
              const sbdbUrl = `https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html#/?sstr=${encodeURIComponent(asteroid.pdes)}`;
              const toggle = () =>
                setExpandedKey(isExpanded ? null : asteroid.spkid);
              return (
                <motion.div
                  key={asteroid.spkid}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i, 8) * 0.03 }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  className="rounded-xl overflow-hidden transition-all cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-cyan-300"
                  style={{
                    background: "rgba(13, 27, 42, 0.5)",
                    border: `1px solid ${isExpanded ? `${typeColor}40` : "rgba(0, 212, 255, 0.08)"}`,
                  }}
                  onClick={toggle}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle();
                    }
                  }}
                >
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <BodyThumb
                        src={ASTEROID_IMAGES[asteroid.imageKey ?? ""]}
                        alt={label}
                        className="w-9 h-9 shrink-0"
                        fallbackBackground={getAsteroidColor(asteroid)}
                        boxShadow={`0 0 6px ${typeColor}22`}
                      />
                      <h3
                        className="text-sm font-semibold truncate"
                        title={label}
                        style={{
                          fontFamily: '"Space Grotesk", sans-serif',
                          color: "#e0e8f0",
                        }}
                      >
                        {label}
                      </h3>
                      {asteroid.neo && (
                        <span
                          className="text-[8px] px-1.5 py-0.5 rounded"
                          style={{
                            background: "rgba(255, 68, 68, 0.15)",
                            color: "#ff6666",
                          }}
                        >
                          NEO
                        </span>
                      )}
                      {asteroid.pha && (
                        <span
                          className="text-[8px] px-1.5 py-0.5 rounded"
                          style={{
                            background: "rgba(255, 176, 0, 0.15)",
                            color: "#ffb400",
                          }}
                        >
                          PHA
                        </span>
                      )}
                    </div>
                    <p
                      className="text-[10px] text-gray-600 mb-3 truncate"
                      title={asteroid.classLabel}
                    >
                      {asteroid.classLabel} · pdes {asteroid.pdes}
                    </p>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Diameter</span>
                        <span
                          className="text-gray-400"
                          style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          {diameterLabel(asteroid)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Semimajor axis</span>
                        <span
                          className="text-gray-400"
                          style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          {asteroid.semimajorAxisAu !== null
                            ? `${fmt(asteroid.semimajorAxisAu, 3)} AU`
                            : "—"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Orbital period</span>
                        <span
                          className="text-gray-400"
                          style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          {asteroid.orbitalPeriodYears !== null
                            ? `${fmt(asteroid.orbitalPeriodYears, 2)} yr`
                            : "—"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Eccentricity</span>
                        <span
                          className="text-gray-400"
                          style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          {asteroid.eccentricity !== null
                            ? fmt(asteroid.eccentricity, 4)
                            : "—"}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span
                        className="text-[9px] px-2 py-1 rounded-full"
                        style={{
                          background: `${typeColor}12`,
                          color: typeColor,
                          border: `1px solid ${typeColor}20`,
                        }}
                      >
                        {CATEGORY_LABELS[asteroid.category]}
                      </span>
                      <span className="text-[9px] text-gray-600 inline-flex items-center gap-0.5">
                        {isExpanded ? "Less" : "Details"}
                        {isExpanded ? (
                          <ChevronUp size={9} />
                        ) : (
                          <ChevronDown size={9} />
                        )}
                      </span>
                    </div>
                    <a
                      href={sbdbUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-3 text-[9px] text-gray-600 hover:text-gray-400 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      JPL SBDB <ExternalLink size={8} />
                    </a>
                  </div>

                  {/* Expanded details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-5 pb-5 pt-3 border-t"
                          style={{ borderColor: `${typeColor}15` }}
                        >
                          {asteroid.note && (
                            <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
                              {asteroid.note}
                            </p>
                          )}
                          <div className="space-y-1.5 text-[10px]">
                            {[
                              {
                                label: "Albedo",
                                value:
                                  asteroid.albedo !== null
                                    ? fmt(asteroid.albedo, 3)
                                    : "Not listed",
                              },
                              {
                                label: "Rotation period",
                                value:
                                  asteroid.rotationPeriodHours !== null
                                    ? `${fmt(asteroid.rotationPeriodHours, 3)} h`
                                    : "Not listed",
                              },
                              {
                                label: "Inclination",
                                value:
                                  asteroid.inclinationDeg !== null
                                    ? `${fmt(asteroid.inclinationDeg, 2)}°`
                                    : "Not listed",
                              },
                              {
                                label: "Perihelion",
                                value:
                                  asteroid.perihelionAu !== null
                                    ? `${fmt(asteroid.perihelionAu, 3)} AU`
                                    : "Not listed",
                              },
                              {
                                label: "MOID to Earth",
                                value:
                                  asteroid.moidAu !== null
                                    ? `${fmt(asteroid.moidAu, 4)} AU`
                                    : "Not listed",
                              },
                              {
                                label: "Spectral type",
                                value: asteroid.spectralType ?? "Not listed",
                              },
                              {
                                label: "Known satellites",
                                value: String(asteroid.satellites),
                              },
                              {
                                label: "Absolute magnitude H",
                                value:
                                  asteroid.absoluteMagnitude !== null
                                    ? fmt(asteroid.absoluteMagnitude, 2)
                                    : "Not listed",
                              },
                            ].map((row) => (
                              <div
                                key={row.label}
                                className="flex justify-between gap-3"
                              >
                                <span className="text-gray-600">
                                  {row.label}
                                </span>
                                <span
                                  className="text-gray-400 text-right"
                                  style={{
                                    fontFamily: '"JetBrains Mono", monospace',
                                  }}
                                >
                                  {row.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Load more */}
        {visible.length < filtered.length && (
          <div className="flex justify-center mt-8">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="px-6 py-2.5 rounded-xl text-xs tracking-wider transition-colors hover:bg-white/[0.05]"
              style={{
                background: "rgba(0, 212, 255, 0.08)",
                border: "1px solid rgba(0, 212, 255, 0.2)",
                color: "#00d4ff",
                fontFamily: '"Space Grotesk", sans-serif',
              }}
            >
              SHOW {Math.min(PAGE_SIZE, filtered.length - visible.length)} MORE
            </button>
          </div>
        )}
      </motion.div>
    </section>
  );
}
