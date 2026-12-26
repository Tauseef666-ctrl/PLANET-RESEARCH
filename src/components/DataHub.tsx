import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Telescope,
  Moon,
  CircleDot,
  Satellite,
  ExternalLink,
} from "lucide-react";
import { countExoplanetsBy, EXOPLANETS } from "../data/exoplanets";
import {
  ASTEROID_CATALOG_COUNT,
  ASTEROID_SNAPSHOT_COUNT,
  EXOPLANET_COUNT,
  formatCount,
  KNOWN_MOON_COUNT,
  MISSION_COUNT,
  PLANET_COUNT,
  PLANETARY_REVIEW_DATE,
  SATELLITE_REVIEW_DATE,
  SATELLITE_SNAPSHOT_COUNT,
  SNAPSHOT_RETRIEVED_DATE,
} from "../data/catalogStats";

const ACCENT = "#00d4ff";

const HUB_STATS = [
  {
    label: "Planets",
    value: formatCount(PLANET_COUNT),
    icon: Globe,
    color: "#4a90d9",
  },
  {
    label: "Confirmed exoplanets",
    value: formatCount(EXOPLANET_COUNT),
    icon: Telescope,
    color: "#ff6b4a",
  },
  {
    label: "Known moons",
    value: formatCount(KNOWN_MOON_COUNT),
    icon: Moon,
    color: "#b5b5b5",
  },
  {
    label: "Known asteroids",
    value: formatCount(ASTEROID_CATALOG_COUNT),
    icon: CircleDot,
    color: "#c88b3a",
  },
  {
    label: "Missions tracked",
    value: formatCount(MISSION_COUNT),
    icon: Satellite,
    color: "#00ff64",
  },
];

const LATEST_DISCOVERY_YEAR = EXOPLANETS.reduce(
  (max, planet) => Math.max(max, planet.disc_year),
  0,
);
const EXOPLANET_CHART_YEARS = [
  ...new Set([
    1992,
    1995,
    2000,
    2005,
    2010,
    2014,
    2016,
    2018,
    2020,
    2022,
    2024,
    LATEST_DISCOVERY_YEAR,
  ]),
].sort((a, b) => a - b);

// Cumulative totals computed from the bundled NASA Exoplanet Archive snapshot.
const EXOPLANET_TOTALS = EXOPLANET_CHART_YEARS.map((year) => ({
  year,
  count: EXOPLANETS.reduce(
    (total, planet) => total + (planet.disc_year <= year ? 1 : 0),
    0,
  ),
}));

const METHOD_DISPLAY: Record<string, string> = {
  Transit: "Transit",
  "Radial Velocity": "Radial velocity",
  Microlensing: "Microlensing",
  Imaging: "Direct imaging",
};
const METHOD_COLORS = ["#00d4ff", "#5b8def", "#b07cff", "#ffb400", "#6f8499"];

// Top four methods by count, with the remainder folded into "Other methods".
const DISCOVERY_METHODS = (() => {
  const counts = countExoplanetsBy("disc_method");
  const total = EXOPLANETS.length;
  const toEntry = (label: string, count: number, color: string) => ({
    label,
    value: formatCount(count),
    count,
    pct: Number(((count / total) * 100).toFixed(1)),
    color,
  });
  const top = counts
    .slice(0, 4)
    .map((entry, index) =>
      toEntry(
        METHOD_DISPLAY[entry.label] ?? entry.label,
        entry.count,
        METHOD_COLORS[index],
      ),
    );
  const otherCount = counts
    .slice(4)
    .reduce((sum, entry) => sum + entry.count, 0);
  return [...top, toEntry("Other methods", otherCount, METHOD_COLORS[4])];
})();

const RECENT_MILESTONES = [
  {
    name: "GJ 3378b",
    date: "Jun 2026",
    detail: "A super-Earth in the habitable zone, 25 light-years away",
  },
  {
    name: "Kamoʻoalewa",
    date: "Jul 2026",
    detail: "Tianwen-2 arrives at Earth’s quasi-moon",
  },
  {
    name: "Dimorphos",
    date: "Nov 2026",
    detail: "Hera maps the crater left by DART",
  },
  {
    name: "Voyager 1",
    date: "Nov 2026",
    detail: "First spacecraft to reach one light-day",
  },
  {
    name: "BepiColombo",
    date: "Nov 2026",
    detail:
      "Europe and Japan enter Mercury orbit; the two spacecraft separate on 9 December",
  },
];

const DATA_SOURCES = [
  {
    name: "NASA Exoplanet Archive",
    detail: `Confirmed exoplanet snapshot — ${formatCount(EXOPLANET_COUNT)} rows, retrieved ${SNAPSHOT_RETRIEVED_DATE}`,
    url: "https://exoplanetarchive.ipac.caltech.edu/",
    color: "#4a90d9",
  },
  {
    name: "JPL Solar System Dynamics (SBDB)",
    detail: `Asteroid catalog total of ${formatCount(ASTEROID_CATALOG_COUNT)}; ${ASTEROID_SNAPSHOT_COUNT}-object sample retrieved ${SNAPSHOT_RETRIEVED_DATE}`,
    url: "https://ssd.jpl.nasa.gov/",
    color: "#c88b3a",
  },
  {
    name: "CelesTrak",
    detail: `Bundled ${SATELLITE_SNAPSHOT_COUNT}-object satellite snapshot, reviewed ${SATELLITE_REVIEW_DATE}`,
    url: "https://celestrak.org/",
    color: "#00ff64",
  },
  {
    name: "NASA Science",
    detail: "Mission status and planetary fact sheets",
    url: "https://science.nasa.gov/",
    color: "#00d4ff",
  },
  {
    name: "IAU Minor Planet Center",
    detail: "New moon and asteroid confirmations",
    url: "https://minorplanetcenter.net/",
    color: "#b07cff",
  },
];

function AnimatedBar({
  height,
  delay,
  color,
  count,
  showCount,
}: {
  height: number;
  delay: number;
  color: string;
  count: number;
  showCount: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center gap-1">
      <div
        className="text-[8px] text-[#6f8499] transition-all duration-700"
        style={{
          fontFamily: '"JetBrains Mono", monospace',
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(5px)",
          transitionDelay: `${delay + 200}ms`,
        }}
      >
        {showCount ? count : ""}
      </div>
      <div
        className="w-full rounded-t transition-all duration-700"
        style={{
          height: visible ? height : 0,
          background: `linear-gradient(180deg, ${color}, ${color}55)`,
          transitionDelay: `${delay}ms`,
          minHeight: 2,
        }}
      />
    </div>
  );
}

export function DataHub() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              className="text-3xl font-semibold tracking-tight md:text-4xl"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#e8f0f8",
              }}
            >
              Data <span style={{ color: ACCENT }}>hub</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#8ea1b5]">
              The numbers behind the atlas, with the agencies that publish them.
            </p>
          </div>
          <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10.5px] text-[#7e91a6]">
            Refreshed {SNAPSHOT_RETRIEVED_DATE}
          </span>
        </div>

        <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-5">
          {HUB_STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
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

        <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-5 backdrop-blur-sm"
          >
            <h3
              className="text-[13px] font-medium text-[#dceaf5]"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              Known exoplanets, {EXOPLANET_TOTALS[0].year}–
              {LATEST_DISCOVERY_YEAR}
            </h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#7e91a6]">
              Cumulative confirmed planets in the bundled NASA Exoplanet Archive
              snapshot, by discovery year (retrieved {SNAPSHOT_RETRIEVED_DATE}).
            </p>
            <div
              className="mt-5 flex items-end gap-0.5"
              style={{ height: 140 }}
              role="img"
              aria-label={`Cumulative confirmed exoplanets by year: ${EXOPLANET_TOTALS.map((d) => `${d.year}: ${formatCount(d.count)}`).join(", ")}`}
            >
              {EXOPLANET_TOTALS.map((d, i) => {
                const maxCount = Math.max(
                  ...EXOPLANET_TOTALS.map((y) => y.count),
                );
                const height = (d.count / maxCount) * 120;
                return (
                  <AnimatedBar
                    key={d.year}
                    height={height}
                    delay={i * 45}
                    color={
                      d.year >= LATEST_DISCOVERY_YEAR - 2 ? "#ff6b4a" : ACCENT
                    }
                    count={d.count}
                    showCount={
                      i === 0 ||
                      d.year === 2010 ||
                      i === EXOPLANET_TOTALS.length - 1
                    }
                  />
                );
              })}
            </div>
            <div className="mt-2 flex justify-between">
              <span
                className="text-[9px] text-[#6f8499]"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                {EXOPLANET_TOTALS[0].year}
              </span>
              <span
                className="text-[9px] text-[#6f8499]"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                2010
              </span>
              <span
                className="text-[9px] text-[#6f8499]"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                {LATEST_DISCOVERY_YEAR}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-5 backdrop-blur-sm"
          >
            <h3
              className="text-[13px] font-medium text-[#dceaf5]"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              How we find them
            </h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#7e91a6]">
              Share of confirmed exoplanets by discovery method, from the
              bundled NASA Exoplanet Archive snapshot (retrieved{" "}
              {SNAPSHOT_RETRIEVED_DATE}).
            </p>

            <div
              className="mt-5 flex h-3 overflow-hidden rounded-full"
              role="img"
              aria-label={`Discovery method share: ${DISCOVERY_METHODS.map((method) => `${method.label} ${method.pct} percent`).join(", ")}`}
            >
              {DISCOVERY_METHODS.map((method) => (
                <div
                  key={method.label}
                  style={{
                    width: `${(method.count / EXOPLANET_COUNT) * 100}%`,
                    background: method.color,
                  }}
                  title={`${method.label}: ${method.pct}%`}
                />
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              {DISCOVERY_METHODS.map((method) => (
                <div key={method.label} className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 shrink-0 rounded-sm"
                    style={{ background: method.color }}
                  />
                  <span className="text-[11.5px] text-[#b6c4d2]">
                    {method.label}
                  </span>
                  <span
                    className="ml-auto text-[10.5px] text-[#7e91a6]"
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {method.value}
                  </span>
                  <span
                    className="w-11 text-right text-[10.5px] text-[#6f8499]"
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {method.pct}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-5 backdrop-blur-sm"
          >
            <h3
              className="mb-4 text-[13px] font-medium text-[#dceaf5]"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              Recent milestones
            </h3>
            <div className="space-y-1.5">
              {RECENT_MILESTONES.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.025]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: ACCENT }}
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className="text-[12px] font-medium text-[#dceaf5]"
                      style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                    >
                      {item.name}
                    </div>
                    <div className="text-[10.5px] leading-relaxed text-[#7e91a6]">
                      {item.detail}
                    </div>
                  </div>
                  <span
                    className="shrink-0 text-[9.5px] text-[#6f8499]"
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {item.date}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.96] p-5 backdrop-blur-sm"
          >
            <h3
              className="mb-4 text-[13px] font-medium text-[#dceaf5]"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
            >
              Where the numbers come from
            </h3>
            <div className="space-y-1">
              {DATA_SOURCES.map((source, i) => (
                <motion.a
                  key={source.name}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/[0.03]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: source.color }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium text-[#dceaf5]">
                      {source.name}
                    </span>
                    <span className="block text-[10.5px] leading-relaxed text-[#7e91a6]">
                      {source.detail}
                    </span>
                  </span>
                  <ExternalLink
                    size={11}
                    className="mt-1 shrink-0 text-[#52687c] transition-colors group-hover:text-[#00d4ff]"
                  />
                </motion.a>
              ))}
            </div>
            <p className="mt-3 border-t border-white/[0.05] pt-3 text-[10.5px] leading-relaxed text-[#6f8499]">
              Counts are snapshots, not live feeds. Exoplanet and asteroid
              snapshots retrieved {SNAPSHOT_RETRIEVED_DATE}; satellite snapshot
              reviewed {SATELLITE_REVIEW_DATE}; planetary and lunar totals
              reviewed {PLANETARY_REVIEW_DATE}.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
