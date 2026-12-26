import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { PlanetLogo } from "./PlanetLogo";
import { useStore } from "../store/useStore";
import { PLANETARY_REVIEW_DATE } from "../data/catalogStats";

const EXPLORE_LINKS: { label: string; sectionId: string }[] = [
  { label: "Solar System", sectionId: "solar-system" },
  { label: "Moons", sectionId: "moons" },
  { label: "Exoplanets", sectionId: "exoplanets" },
  { label: "Asteroids", sectionId: "asteroids" },
];

const SCIENCE_LINKS: { label: string; sectionId: string }[] = [
  { label: "Missions", sectionId: "missions" },
  { label: "Research", sectionId: "research" },
  { label: "Data hub", sectionId: "data-hub" },
  { label: "Planet explorer", sectionId: "planet-explorer" },
  { label: "About the project", sectionId: "about" },
];

const SOURCES = [
  { label: "NASA Science", href: "https://science.nasa.gov/" },
  {
    label: "NASA Exoplanet Archive",
    href: "https://exoplanetarchive.ipac.caltech.edu/",
  },
  { label: "JPL Solar System Dynamics", href: "https://ssd.jpl.nasa.gov/" },
  { label: "IAU Minor Planet Center", href: "https://minorplanetcenter.net/" },
];

export function Footer() {
  const reducedMotion = useStore((state) => state.reducedMotion);
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative z-10 mt-20 px-6 py-12"
      style={{
        borderTop: "1px solid rgba(0, 212, 255, 0.08)",
        background: "rgba(5, 5, 16, 0.55)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.25fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <PlanetLogo size={30} />
              <span
                className="text-[12px] font-semibold tracking-[0.15em]"
                style={{
                  fontFamily: '"Space Grotesk", sans-serif',
                  color: "#dceaf5",
                }}
              >
                PLANET <span style={{ color: "#00d4ff" }}>RESEARCH</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-[#8ea1b5]">
              An independent field guide to the Solar System, its moons, and the
              spacecraft we have sent to meet them.
            </p>
            <p className="mt-3 max-w-xs text-[11px] leading-relaxed text-[#6f8499]">
              Built with React, Three.js, and a lot of reading. No invented
              numbers.
            </p>
          </div>

          <div>
            <h2
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em]"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#7e91a6",
              }}
            >
              Explore
            </h2>
            <ul className="space-y-2">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.sectionId);
                    }}
                    className="text-[12px] text-[#8ea1b5] transition-colors hover:text-[#dceaf5]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em]"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#7e91a6",
              }}
            >
              Science
            </h2>
            <ul className="space-y-2">
              {SCIENCE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.sectionId);
                    }}
                    className="text-[12px] text-[#8ea1b5] transition-colors hover:text-[#dceaf5]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em]"
              style={{
                fontFamily: '"Space Grotesk", sans-serif',
                color: "#7e91a6",
              }}
            >
              Sources
            </h2>
            <ul className="space-y-2">
              {SOURCES.map((source) => (
                <li key={source.label}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] text-[#8ea1b5] transition-colors hover:text-[#dceaf5]"
                  >
                    {source.label}
                    <ExternalLink size={9} className="opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col items-start justify-between gap-4 border-t pt-6 md:flex-row md:items-center"
          style={{ borderColor: "rgba(0, 212, 255, 0.06)" }}
        >
          <div className="space-y-1">
            <p className="text-[11px] text-[#8ea1b5]">
              © 2026 Planet Research. An independent project by Tauseef Khan.
            </p>
            <p className="text-[10.5px] text-[#6f8499]">
              Moon counts change as new satellites are confirmed. Figures
              reviewed {PLANETARY_REVIEW_DATE}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <a
              href="https://github.com/Tauseef666-ctrl/PLANET-RESEARCH/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#8ea1b5] transition-colors hover:text-[#dceaf5]"
            >
              <Github size={12} />
              Source on GitHub
            </a>
            <a
              href="https://science.nasa.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#8ea1b5] transition-colors hover:text-[#dceaf5]"
            >
              NASA Science
              <ExternalLink size={9} className="opacity-50" />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
