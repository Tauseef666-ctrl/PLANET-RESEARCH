import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { MISSIONS } from "../data/missions";
import {
  ASTEROID_SNAPSHOT_COUNT,
  EXOPLANET_COUNT,
  FEATURED_MOON_COUNT,
  formatCount,
  KNOWN_MOON_COUNT,
  PLANETARY_REVIEW_DATE,
  SNAPSHOT_RETRIEVED_DATE,
} from "../data/catalogStats";

const INCLUDED = [
  {
    label: "A working orrery",
    detail:
      "The 3D scene uses real orbital periods, so the planets are where they should be.",
  },
  {
    label: "Guides, not just globes",
    detail:
      "Eight planets and twelve moons, each with the numbers and the story behind them.",
  },
  {
    label: `${MISSIONS.length} missions`,
    detail:
      "Past, active, and upcoming spacecraft, with their current status and next milestone.",
  },
  {
    label: "A living catalogue",
    detail: `${formatCount(EXOPLANET_COUNT)} confirmed exoplanets in the NASA snapshot, ${ASTEROID_SNAPSHOT_COUNT} asteroids in the JPL sample, and ${formatCount(KNOWN_MOON_COUNT)} known moons.`,
  },
];

export function AboutSection() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-4 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 62% 44%, rgba(5, 5, 16, 0.93) 0%, rgba(5, 5, 16, 0.74) 48%, rgba(5, 5, 16, 0) 78%)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14"
      >
        <div>
          <h2
            className="text-3xl font-semibold tracking-tight md:text-4xl"
            style={{
              fontFamily: '"Space Grotesk", sans-serif',
              color: "#e8f0f8",
            }}
          >
            About the <span style={{ color: "#00d4ff" }}>project</span>
          </h2>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a9b8c8]">
            Planet Research is an independent field guide to the Solar System.
            It started as a 3D orrery and grew into a place to read about the
            worlds, moons, and missions behind the view.
          </p>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8ea1b5]">
            Everything here is curated by hand and checked against NASA, ESA,
            JAXA, and IAU sources. Counts are snapshots, not a live feed — when
            a number changes, it gets updated deliberately, with the date noted.
          </p>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8ea1b5]">
            No dashboards that pretend to sync. No invented statistics. Just the
            Solar System, as accurately as a small independent project can
            manage.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00d4ff]/10 px-4 py-2.5 text-[12px] font-medium text-[#c9f6ff] ring-1 ring-inset ring-[#00d4ff]/25 transition-colors hover:bg-[#00d4ff]/16 hover:text-white"
            >
              <Github size={14} />
              View the source
            </a>
            <a
              href="https://science.nasa.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[12px] text-[#a9b8c8] ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              NASA Science
              <ExternalLink size={11} className="opacity-60" />
            </a>
          </div>
        </div>

        <div>
          <h3
            className="text-[12px] font-medium text-[#7e91a6]"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          >
            What you will find
          </h3>
          <dl className="mt-4 divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {INCLUDED.map((item) => (
              <div key={item.label} className="py-3.5">
                <dt className="text-[13px] font-medium text-[#dceaf5]">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[11.5px] leading-relaxed text-[#7e91a6]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[10.5px] leading-relaxed text-[#6f8499]">
            Moon counts reflect {FEATURED_MOON_COUNT} featured moons and the{" "}
            {formatCount(KNOWN_MOON_COUNT)} moons confirmed by the IAU and JPL
            as of {PLANETARY_REVIEW_DATE}. Exoplanet and asteroid snapshots
            retrieved {SNAPSHOT_RETRIEVED_DATE}.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
