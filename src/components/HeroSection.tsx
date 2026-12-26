import { motion } from "framer-motion";
import { ChevronDown, Search, ArrowRight } from "lucide-react";
import { useStore } from "../store/useStore";
import { sounds } from "../utils/sounds";
import {
  EXOPLANET_COUNT,
  formatCount,
  KNOWN_MOON_COUNT,
  MISSION_COUNT,
  PLANET_COUNT,
  PLANETARY_REVIEW_DATE,
  SNAPSHOT_RETRIEVED_DATE,
} from "../data/catalogStats";

export function HeroSection() {
  const { setSearchOpen, reducedMotion } = useStore();

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className="pointer-events-none relative z-10 flex min-h-screen flex-col items-start justify-start px-6 pt-28 text-left md:px-10 md:pt-32">
      {/* Nebula gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.5, duration: 3 }}
          className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(0,212,255,0.15), transparent)",
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 2, duration: 3 }}
          className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(138,43,226,0.12), transparent)",
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ delay: 2.5, duration: 3 }}
          className="absolute right-1/3 top-1/2 h-64 w-64 rounded-full blur-[80px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,107,74,0.1), transparent)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate max-w-3xl"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 md:hidden"
          style={{
            background:
              "radial-gradient(ellipse at 35% 45%, rgba(5, 5, 16, 0.94) 0%, rgba(5, 5, 16, 0.78) 42%, rgba(5, 5, 16, 0) 78%)",
          }}
        />
        <h1
          className="text-[clamp(2.8rem,7vw,5.6rem)] font-semibold leading-[0.94] tracking-[-0.035em]"
          style={{
            fontFamily: '"Space Grotesk", sans-serif',
            color: "#eef7fc",
            textShadow:
              "0 0 48px rgba(0, 212, 255, 0.16), 0 0 96px rgba(0, 212, 255, 0.08)",
          }}
        >
          The universe,
          <br />
          <span style={{ color: "#00d4ff" }}>up close.</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 1 }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-[#a9b8c8] md:text-[15px]"
        >
          A field guide to the planets, moons, and missions we have sent to meet
          them — made for people who look up.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#8ea1b5] md:text-[13px]"
        >
          <span className="whitespace-nowrap">
            <strong className="font-semibold text-[#eef7fc]">
              {PLANET_COUNT}
            </strong>{" "}
            planets
          </span>
          <span className="whitespace-nowrap">
            <strong className="font-semibold text-[#eef7fc]">
              {formatCount(KNOWN_MOON_COUNT)}
            </strong>{" "}
            known moons
          </span>
          <span className="whitespace-nowrap">
            <strong className="font-semibold text-[#eef7fc]">
              {formatCount(EXOPLANET_COUNT)}
            </strong>{" "}
            exoplanets
          </span>
          <span className="whitespace-nowrap">
            <strong className="font-semibold text-[#eef7fc]">
              {formatCount(MISSION_COUNT)}
            </strong>{" "}
            missions tracked
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.25, duration: 0.8 }}
          className="mt-2 text-[10.5px] text-[#6f8499]"
        >
          Counts from NASA, JPL, and IAU — exoplanet and asteroid snapshots
          refreshed {SNAPSHOT_RETRIEVED_DATE}; moon total reviewed{" "}
          {PLANETARY_REVIEW_DATE}.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          onClick={() => {
            sounds.play("click");
            setSearchOpen(true);
          }}
          className="group pointer-events-auto mt-8 flex w-full max-w-md items-center gap-3 rounded-xl border border-[#00d4ff]/20 bg-[#0b1626]/60 px-4 py-3 text-left backdrop-blur-md transition-colors hover:border-[#00d4ff]/40 hover:bg-[#0b1626]/80"
        >
          <Search size={16} className="shrink-0 text-[#00d4ff]" />
          <span className="text-[13px] text-[#8ea1b5] transition-colors group-hover:text-[#cfe2ee]">
            Search planets, moons, missions
          </span>
          <kbd className="ml-auto hidden shrink-0 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-[#7e91a6] sm:block">
            Ctrl K
          </kbd>
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="mt-5 flex flex-wrap items-center gap-2.5"
        >
          <button
            onClick={() => {
              sounds.play("click");
              scrollToSection("solar-system");
            }}
            className="pointer-events-auto group flex items-center gap-2 rounded-full bg-[#00d4ff]/10 px-4 py-2.5 text-[12px] font-medium text-[#c9f6ff] ring-1 ring-inset ring-[#00d4ff]/25 transition-colors hover:bg-[#00d4ff]/16 hover:text-white"
          >
            Start with the Solar System
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
          <button
            onClick={() => {
              sounds.play("click");
              scrollToSection("missions");
            }}
            className="pointer-events-auto rounded-full px-4 py-2.5 text-[12px] text-[#a9b8c8] ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/[0.04] hover:text-white"
          >
            See active missions
          </button>
          <span className="text-[11px] text-[#6f8499]">
            Everything is on this page — scroll or use the top bar to jump to
            any section.
          </span>
        </motion.div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        onClick={() => scrollToSection("solar-system")}
        className="pointer-events-auto absolute bottom-7 left-6 flex items-center gap-2 text-[10px] tracking-[0.16em] text-[#6f8499] transition-colors hover:text-[#a9b8c8] md:left-10"
        aria-label="Scroll to the Solar System"
      >
        <span>SCROLL</span>
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={
            reducedMotion ? undefined : { repeat: Infinity, duration: 2 }
          }
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.button>
    </div>
  );
}
