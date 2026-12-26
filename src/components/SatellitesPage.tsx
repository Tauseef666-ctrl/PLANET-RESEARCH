import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Search,
  X,
  Satellite as SatelliteIcon,
  Globe,
  Calendar,
  Orbit as OrbitIcon,
  ExternalLink,
} from "lucide-react";
import { SATELLITES, ORBIT_TYPES } from "../data/satellites";
import type { Satellite } from "../data/satelliteOperators";
import { SatelliteGlobe } from "../three/SatelliteGlobe";
import { SATELLITE_REVIEW_DATE } from "../data/catalogStats";

const ACCENT = "#00d4ff";
const CELESTRAK_URL = "https://celestrak.org/NORAD/elements/";

const ORBIT_COLORS: Record<string, string> = {
  LEO: "#00d4ff",
  MEO: "#ffaa44",
  GEO: "#cc88ff",
};

const GROUP_LABELS: Record<string, string> = {
  starlink: "Starlink",
  oneweb: "OneWeb",
  intelsat: "Intelsat",
  geo: "GEO relays",
  "gps-ops": "GPS",
};

const GROUP_ORDER = ["starlink", "oneweb", "intelsat", "geo", "gps-ops"];

function launchYear(date: string): string {
  const match = /^(\d{4})/.exec(date);
  return match ? match[1] : "Unknown";
}

function formatInclination(value?: number): string {
  return value === undefined ? "—" : `${value.toFixed(1)}°`;
}

function formatPeriod(value?: number): string {
  return value === undefined ? "—" : `${Math.round(value)} min`;
}

function SatelliteCard({ satellite }: { satellite: Satellite }) {
  const color = ORBIT_COLORS[satellite.orbitType] || "#8899aa";
  const groupLabel = GROUP_LABELS[satellite.group] || satellite.group;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d4ff]/25">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden
            className="h-2 w-2 flex-shrink-0 rounded-full"
            style={{ background: color, boxShadow: `0 0 6px ${color}55` }}
          />
          <h3
            className="truncate text-[13px] font-medium text-[#e8f0f8]"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            title={satellite.name}
          >
            {satellite.name}
          </h3>
        </div>
        <span
          className="flex-shrink-0 rounded-full px-2 py-0.5 text-[9.5px]"
          style={{
            background: `${color}12`,
            color,
            fontFamily: '"JetBrains Mono", monospace',
          }}
        >
          {satellite.orbitType}
        </span>
      </div>

      <div
        className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-[#7e91a6]"
        style={{ fontFamily: '"JetBrains Mono", monospace' }}
      >
        <span>NORAD {satellite.noradId}</span>
        <span aria-hidden className="h-1 w-1 rounded-full bg-[#3f5b70]" />
        <span>{groupLabel}</span>
      </div>

      <p className="mt-2.5 text-[11.5px] leading-relaxed text-[#8ea1b5]">
        {satellite.purpose}
      </p>

      <dl className="mt-3 space-y-1 border-t border-white/[0.05] pt-3 text-[10.5px]">
        <div className="flex items-start justify-between gap-3">
          <dt className="text-[#6f8499]">Operator</dt>
          <dd className="text-right text-[#c3d0dc]">{satellite.operator}</dd>
        </div>
        <div className="flex items-start justify-between gap-3">
          <dt className="text-[#6f8499]">Agency</dt>
          <dd className="text-right text-[#c3d0dc]">{satellite.agency}</dd>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1.5">
          <div>
            <dt className="text-[#6f8499]">Launch year</dt>
            <dd
              className="mt-0.5 text-[#e8f0f8]"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              {launchYear(satellite.launchDate)}
            </dd>
          </div>
          <div>
            <dt className="text-[#6f8499]">Inclination</dt>
            <dd
              className="mt-0.5 text-[#e8f0f8]"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              {formatInclination(satellite.inclinationDeg)}
            </dd>
          </div>
          <div>
            <dt className="text-[#6f8499]">Period</dt>
            <dd
              className="mt-0.5 text-[#e8f0f8]"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              {formatPeriod(satellite.periodMinutes)}
            </dd>
          </div>
        </div>
      </dl>
    </article>
  );
}

function YearSection({
  year,
  satellites,
}: {
  year: string;
  satellites: Satellite[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >
      <div className="mb-4 flex items-center gap-3">
        <h3
          className="rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/[0.08] px-3 py-1 text-[12px] font-medium text-[#00d4ff]"
          style={{ fontFamily: '"JetBrains Mono", monospace' }}
        >
          {year}
        </h3>
        <div
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 212, 255, 0.2), transparent)",
          }}
        />
        <span
          className="text-[10.5px] text-[#6f8499]"
          style={{ fontFamily: '"JetBrains Mono", monospace' }}
        >
          {satellites.length}{" "}
          {satellites.length === 1 ? "satellite" : "satellites"}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {satellites.map((satellite) => (
          <SatelliteCard key={satellite.noradId} satellite={satellite} />
        ))}
      </div>
    </motion.div>
  );
}

export function SatellitesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeOrbit, setActiveOrbit] =
    useState<(typeof ORBIT_TYPES)[number]>("All");
  const [activeGroup, setActiveGroup] = useState("All");

  const stats = useMemo(() => {
    const byOrbit = { LEO: 0, MEO: 0, GEO: 0 };
    const byGroup: Record<string, number> = {};
    const years: number[] = [];
    SATELLITES.forEach((s) => {
      byOrbit[s.orbitType] += 1;
      byGroup[s.group] = (byGroup[s.group] || 0) + 1;
      const year = Number(launchYear(s.launchDate));
      if (!Number.isNaN(year)) years.push(year);
    });
    return {
      total: SATELLITES.length,
      ...byOrbit,
      byGroup,
      yearMin: years.length ? Math.min(...years) : 0,
      yearMax: years.length ? Math.max(...years) : 0,
    };
  }, []);

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return SATELLITES.filter((s) => {
      const groupLabel = GROUP_LABELS[s.group] || s.group;
      const matchesSearch =
        !query ||
        [s.name, s.noradId, s.operator, s.agency, s.purpose, groupLabel].some(
          (field) => field.toLowerCase().includes(query),
        );
      const matchesOrbit = activeOrbit === "All" || s.orbitType === activeOrbit;
      const matchesGroup = activeGroup === "All" || s.group === activeGroup;
      return matchesSearch && matchesOrbit && matchesGroup;
    });
  }, [searchTerm, activeOrbit, activeGroup]);

  const groupedByYear = useMemo(() => {
    const groups = new Map<string, Satellite[]>();
    filtered.forEach((s) => {
      const year = launchYear(s.launchDate);
      const list = groups.get(year);
      if (list) list.push(s);
      else groups.set(year, [s]);
    });
    return Array.from(groups.entries()).sort(
      ([a], [b]) => Number(b) - Number(a),
    );
  }, [filtered]);

  const hasFilters =
    searchTerm.trim() !== "" || activeOrbit !== "All" || activeGroup !== "All";

  const clearFilters = () => {
    setSearchTerm("");
    setActiveOrbit("All");
    setActiveGroup("All");
  };

  const statCards = [
    {
      label: "Satellites in snapshot",
      value: stats.total,
      color: ACCENT,
      icon: SatelliteIcon,
    },
    {
      label: "Low Earth orbit",
      value: stats.LEO,
      color: ORBIT_COLORS.LEO,
      icon: OrbitIcon,
    },
    {
      label: "Medium Earth orbit",
      value: stats.MEO,
      color: ORBIT_COLORS.MEO,
      icon: OrbitIcon,
    },
    {
      label: "Geostationary orbit",
      value: stats.GEO,
      color: ORBIT_COLORS.GEO,
      icon: Globe,
    },
  ];

  return (
    <div className="relative z-10 min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[#00d4ff]/[0.08]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0, 212, 255, 0.06), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00d4ff]/20 bg-[#00d4ff]/[0.08]">
                    <SatelliteIcon size={16} strokeWidth={1.8} color={ACCENT} />
                  </div>
                  <span className="text-[10.5px] text-[#7e91a6]">
                    CelesTrak snapshot · 5 groups
                  </span>
                </div>
                <h1
                  className="text-3xl font-semibold tracking-tight md:text-4xl"
                  style={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    color: "#e8f0f8",
                  }}
                >
                  Satellites <span style={{ color: ACCENT }}>snapshot</span>
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[#8ea1b5]">
                  {stats.total} objects sampled from five CelesTrak groups (up
                  to 50 per group). This is a snapshot, not a live feed, and not
                  the full orbital catalog.
                </p>
              </div>
              <a
                href={CELESTRAK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] text-[#8ea1b5] ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                CelesTrak source
                <ExternalLink size={12} />
              </a>
            </div>

            <div className="mt-8 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
              {statCards.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className="rounded-xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-4 backdrop-blur-sm"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <Icon size={14} strokeWidth={1.8} color={stat.color} />
                      <span className="text-[10.5px] leading-snug text-[#7e91a6]">
                        {stat.label}
                      </span>
                    </div>
                    <div
                      className="text-lg font-semibold"
                      style={{
                        color: stat.color,
                        fontFamily: '"JetBrains Mono", monospace',
                      }}
                    >
                      {stat.value}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[#6f8499]">
              Snapshot reviewed {SATELLITE_REVIEW_DATE}. Nothing here updates
              automatically.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3D globe */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <h2
              className="text-xl font-semibold tracking-tight md:text-2xl"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#e8f0f8",
              }}
            >
              Orbital <span style={{ color: ACCENT }}>illustration</span>
            </h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#7e91a6]">
              Orbit size and tilt follow each object&apos;s period and
              inclination. Positions are illustrative, not live tracking.
            </p>
          </div>
          <div
            className="flex items-center gap-3 text-[10px]"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            {(["LEO", "MEO", "GEO"] as const).map((t) => (
              <span
                key={t}
                className="flex items-center gap-1.5"
                style={{ color: ORBIT_COLORS[t] }}
              >
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-full"
                  style={{ background: ORBIT_COLORS[t] }}
                />
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] backdrop-blur-sm">
          <div className="h-[46vh] md:h-[52vh]">
            <SatelliteGlobe
              orbitFilter={activeOrbit}
              groupFilter={activeGroup}
            />
          </div>
          <div
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-2.5 text-[10px] text-[#6f8499]"
            style={{
              borderTop: "1px solid rgba(0, 212, 255, 0.06)",
              fontFamily: '"JetBrains Mono", monospace',
            }}
          >
            <span className="flex items-center gap-1.5">
              <Globe size={10} color={ACCENT} /> Drag to rotate
            </span>
            <span className="flex items-center gap-1.5">
              <OrbitIcon size={10} color={ACCENT} /> Scroll to zoom
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={10} color={ACCENT} /> {stats.yearMin}–
              {stats.yearMax}
            </span>
            <span className="flex items-center gap-1.5">
              Showing {filtered.length} of {stats.total}
            </span>
          </div>
        </div>
      </section>

      {/* Search & filters */}
      <section className="mx-auto max-w-7xl px-4 pt-4">
        <div className="rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-4 backdrop-blur-sm md:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="satellite-search" className="sr-only">
                Search satellites
              </label>
              <Search
                size={14}
                color="#667788"
                aria-hidden
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
              />
              <input
                id="satellite-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, NORAD ID, operator, agency, purpose, group"
                className="w-full rounded-xl border border-white/10 bg-white/[0.02] py-2.5 pl-9 pr-9 text-sm text-[#e8f0f8] placeholder-[#52687c] outline-none transition-colors focus:border-[#00d4ff]/40"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded text-[#7e91a6] transition-colors hover:text-[#e8f0f8] focus-visible:outline-cyan-300"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-3">
              <div
                role="group"
                aria-label="Filter by orbit"
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="mr-1 text-[10.5px] text-[#6f8499]">Orbit</span>
                {ORBIT_TYPES.map((f) => {
                  const isActive = activeOrbit === f;
                  const fColor =
                    f === "All" ? "#8899aa" : ORBIT_COLORS[f] || "#8899aa";
                  const count = f === "All" ? stats.total : stats[f];
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setActiveOrbit(f)}
                      aria-pressed={isActive}
                      className="min-h-8 rounded-lg px-3 py-1.5 text-[11px] transition-all focus-visible:outline-cyan-300"
                      style={{
                        background: isActive
                          ? `${fColor}12`
                          : "rgba(255,255,255,0.02)",
                        border: `1px solid ${isActive ? `${fColor}30` : "rgba(255,255,255,0.06)"}`,
                        color: isActive ? fColor : "#7e91a6",
                        fontFamily: '"Space Grotesk", sans-serif',
                      }}
                    >
                      {f}
                      <span
                        className="ml-1.5 text-[9.5px] opacity-70"
                        style={{ fontFamily: '"JetBrains Mono", monospace' }}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Filter by group"
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="mr-1 text-[10.5px] text-[#6f8499]">Group</span>
                {["All", ...GROUP_ORDER].map((g) => {
                  const isActive = activeGroup === g;
                  const label =
                    g === "All" ? "All groups" : GROUP_LABELS[g] || g;
                  const count =
                    g === "All" ? stats.total : stats.byGroup[g] || 0;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setActiveGroup(g)}
                      aria-pressed={isActive}
                      className="min-h-8 rounded-lg px-3 py-1.5 text-[11px] transition-all focus-visible:outline-cyan-300"
                      style={{
                        background: isActive
                          ? "rgba(0, 212, 255, 0.1)"
                          : "rgba(255,255,255,0.02)",
                        border: `1px solid ${isActive ? "rgba(0, 212, 255, 0.3)" : "rgba(255,255,255,0.06)"}`,
                        color: isActive ? ACCENT : "#7e91a6",
                        fontFamily: '"Space Grotesk", sans-serif',
                      }}
                    >
                      {label}
                      <span
                        className="ml-1.5 text-[9.5px] opacity-70"
                        style={{ fontFamily: '"JetBrains Mono", monospace' }}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.05] pt-3 text-[11px] text-[#7e91a6]">
            <span>
              Showing{" "}
              <span
                style={{
                  color: "#e8f0f8",
                  fontFamily: '"JetBrains Mono", monospace',
                }}
              >
                {filtered.length}
              </span>{" "}
              of {stats.total} satellites
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full border border-[#00d4ff]/20 px-3 py-1 text-[10.5px] text-[#8ea1b5] transition-colors hover:bg-[#00d4ff]/10 hover:text-[#00d4ff]"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Launch timeline */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <Calendar size={14} color={ACCENT} />
          <h2
            className="text-xl font-semibold tracking-tight md:text-2xl"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              color: "#e8f0f8",
            }}
          >
            Launch <span style={{ color: ACCENT }}>timeline</span>
          </h2>
          <span
            className="text-[10.5px] text-[#6f8499]"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            {groupedByYear.length}{" "}
            {groupedByYear.length === 1 ? "year" : "years"}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-10 text-center backdrop-blur-sm">
            <p
              className="text-sm text-[#e8f0f8]"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              No satellites match these filters
            </p>
            <p className="mt-1 text-xs text-[#7e91a6]">
              Try a different search or reset the orbit and group filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-full border border-[#00d4ff]/25 bg-[#00d4ff]/10 px-4 py-2 text-xs text-[#00d4ff] transition-colors hover:bg-[#00d4ff]/15"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div>
            {groupedByYear.map(([year, satellites]) => (
              <YearSection key={year} year={year} satellites={satellites} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
