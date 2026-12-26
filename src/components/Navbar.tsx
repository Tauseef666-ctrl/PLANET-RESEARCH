import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Volume2,
  VolumeX,
  Settings,
  Menu,
  X,
  Eye,
  EyeOff,
  Monitor,
  Sun,
  Globe2,
  Info,
  Sparkles,
  CircleDot,
  Rocket,
  Satellite,
  Telescope,
  Database,
  Moon,
  ChevronRight,
} from "lucide-react";
import { useStore, ActiveView, GraphicsQuality } from "../store/useStore";
import { sounds } from "../utils/sounds";
import { PlanetLogo } from "./PlanetLogo";
import {
  EXOPLANET_COUNT,
  formatCount,
  PLANETARY_REVIEW_DATE,
  SATELLITE_SNAPSHOT_COUNT,
} from "../data/catalogStats";

type NavItem = {
  id: ActiveView;
  label: string;
  description: string;
  sectionId?: string;
  icon: typeof Sun;
};

const DIRECT_LINKS: NavItem[] = [
  {
    id: "solar-system",
    label: "Solar System",
    description: "The Sun, eight planets, and how they move",
    sectionId: "solar-system",
    icon: Sun,
  },
  {
    id: "missions",
    label: "Missions",
    description: "Past, active, and upcoming spacecraft",
    sectionId: "missions",
    icon: Rocket,
  },
  {
    id: "research",
    label: "Research",
    description: "Recent findings, each linked to its source",
    sectionId: "research",
    icon: Telescope,
  },
  {
    id: "data",
    label: "Data hub",
    description: "Counts, charts, and where the numbers come from",
    sectionId: "data-hub",
    icon: Database,
  },
];

const EXPLORE_ITEMS: NavItem[] = [
  {
    id: "moon",
    label: "Moons",
    description: "Ocean worlds, volcanic moons, and icy outposts",
    sectionId: "moons",
    icon: Moon,
  },
  {
    id: "exoplanet",
    label: "Exoplanets",
    description: `${formatCount(EXOPLANET_COUNT)} known worlds around other stars`,
    sectionId: "exoplanets",
    icon: Sparkles,
  },
  {
    id: "asteroid",
    label: "Asteroids",
    description: "The small bodies that remember the early Solar System",
    sectionId: "asteroids",
    icon: CircleDot,
  },
  {
    id: "satellites",
    label: "Satellites",
    description: `${SATELLITE_SNAPSHOT_COUNT}-object CelesTrak snapshot — separate page`,
    icon: Satellite,
  },
  {
    id: "planet-explorer",
    label: "Planet explorer",
    description: "Compare worlds side by side",
    sectionId: "planet-explorer",
    icon: Globe2,
  },
  {
    id: "about",
    label: "About",
    description: "How this atlas is put together",
    sectionId: "about",
    icon: Info,
  },
];

const SECTION_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Worlds",
    items: [
      DIRECT_LINKS[0],
      EXPLORE_ITEMS[4],
      EXPLORE_ITEMS[0],
      EXPLORE_ITEMS[1],
      EXPLORE_ITEMS[2],
    ],
  },
  {
    label: "Missions & data",
    items: [DIRECT_LINKS[1], DIRECT_LINKS[2], DIRECT_LINKS[3]],
  },
  {
    label: "More",
    items: [EXPLORE_ITEMS[3], EXPLORE_ITEMS[5]],
  },
];

const NAV_ITEMS: NavItem[] = SECTION_GROUPS.flatMap((group) => group.items);

const SECTION_TO_NAV: Record<string, string> = {
  "solar-system": "solar-system",
  moons: "moon",
  exoplanets: "exoplanet",
  asteroids: "asteroid",
  missions: "missions",
  research: "research",
  "data-hub": "data",
  "planet-explorer": "planet-explorer",
  about: "about",
};

const QUALITY_OPTIONS: { value: GraphicsQuality; label: string }[] = [
  { value: "ultra", label: "Ultra" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrolledSection, setScrolledSection] = useState<string>("home");
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const {
    activeView,
    setActiveView,
    soundEnabled,
    toggleSound,
    quality,
    setQuality,
    reducedMotion,
    toggleReducedMotion,
    highContrast,
    toggleHighContrast,
    setSearchOpen,
  } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 200) {
        setScrolledSection("home");
        return;
      }

      for (const id of Object.keys(SECTION_TO_NAV)) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom > 150) {
          setScrolledSection(SECTION_TO_NAV[id]);
          return;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setSettingsOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setSettingsOpen(false);
  };

  const goHome = () => {
    sounds.play("click");
    closeMenus();
    setActiveView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const handleNavClick = (item: NavItem) => {
    sounds.play("click");
    closeMenus();

    if (item.id === "satellites") {
      setActiveView("satellites");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!item.sectionId) return;

    const alreadyHome = activeView === "home";
    setActiveView("home");
    if (alreadyHome) {
      scrollToSection(item.sectionId);
    } else {
      window.setTimeout(() => scrollToSection(item.sectionId as string), 160);
    }
  };

  const isActive = (item: NavItem) => {
    if (activeView === "satellites") return item.id === "satellites";
    return scrolledSection === item.id;
  };

  const handleMobileKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const panel = mobilePanelRef.current;
    if (!panel) return;
    const focusable = panel.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const iconButtonClass =
    "inline-flex h-9 w-9 items-center justify-center rounded-full text-[#8ea1b5] transition-colors hover:bg-white/[0.06] hover:text-[#e8f0f8]";

  return (
    <>
      <motion.nav
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        aria-label="Primary"
      >
        <div
          className="relative z-50 transition-colors duration-300"
          style={{
            background: scrolled
              ? "linear-gradient(180deg, rgba(5, 5, 16, 0.94), rgba(5, 5, 16, 0.72))"
              : "linear-gradient(180deg, rgba(5, 5, 16, 0.72), rgba(5, 5, 16, 0))",
            borderBottom: scrolled
              ? "1px solid rgba(0, 212, 255, 0.08)"
              : "1px solid transparent",
            backdropFilter: scrolled ? "blur(16px)" : "blur(4px)",
            WebkitBackdropFilter: scrolled ? "blur(16px)" : "blur(4px)",
          }}
        >
          <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 md:px-6">
            <button
              onClick={goHome}
              className="group flex min-w-0 items-center gap-2.5 rounded-lg text-left"
              aria-label="Planet Research home"
            >
              <PlanetLogo
                size={36}
                className="shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="min-w-0 leading-none">
                <span
                  className="block truncate text-[12px] font-semibold tracking-[0.16em] sm:text-[13px]"
                  style={{
                    fontFamily: '"Space Grotesk", sans-serif',
                    color: "#eef7fc",
                  }}
                >
                  PLANET <span style={{ color: "#00d4ff" }}>RESEARCH</span>
                </span>
                <span className="mt-1 hidden text-[9px] tracking-[0.2em] text-[#7e91a6] xl:block">
                  A FIELD GUIDE TO SPACE
                </span>
              </span>
            </button>

            <nav
              aria-label="Sections"
              className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  aria-current={isActive(item) ? "page" : undefined}
                  className="shrink-0 whitespace-nowrap rounded-full px-1.5 py-2 text-[11px] font-medium transition-colors hover:bg-white/[0.05] hover:text-white xl:px-3 xl:text-[13px]"
                  style={{ color: isActive(item) ? "#00d4ff" : "#a9b8c8" }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-0.5 sm:gap-1">
              <button
                onClick={() => {
                  sounds.play("click");
                  setSearchOpen(true);
                }}
                className={iconButtonClass}
                aria-label="Search planets, moons, and missions"
                title="Search"
              >
                <Search size={17} strokeWidth={1.8} />
              </button>

              <button
                onClick={() => {
                  sounds.play("click");
                  toggleSound();
                  sounds.setEnabled(!soundEnabled);
                }}
                className={`${iconButtonClass} hidden sm:inline-flex`}
                aria-label={soundEnabled ? "Turn sound off" : "Turn sound on"}
                aria-pressed={soundEnabled}
                title={soundEnabled ? "Turn sound off" : "Turn sound on"}
              >
                {soundEnabled ? (
                  <Volume2 size={17} strokeWidth={1.8} />
                ) : (
                  <VolumeX size={17} strokeWidth={1.8} />
                )}
              </button>

              <button
                onClick={() => {
                  sounds.play("click");
                  setSettingsOpen((open) => !open);
                }}
                className={`${iconButtonClass} hidden md:inline-flex`}
                aria-label="Display settings"
                aria-expanded={settingsOpen}
                title="Display settings"
              >
                <Settings size={17} strokeWidth={1.8} />
              </button>

              <button
                ref={mobileButtonRef}
                onClick={() => {
                  sounds.play("click");
                  setMobileOpen(true);
                  setSettingsOpen(false);
                }}
                className="ml-0.5 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#dceaf5] transition-colors hover:bg-white/[0.06] lg:hidden"
                aria-label="Open site menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                <Menu size={21} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {settingsOpen && (
            <motion.button
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 cursor-default"
              style={{
                background: "rgba(2, 2, 10, 0.35)",
                backdropFilter: "blur(2px)",
              }}
              onClick={() => setSettingsOpen(false)}
              aria-label="Close menu"
              tabIndex={-1}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {settingsOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              className="absolute right-4 top-[60px] z-50 w-72 rounded-2xl p-5 md:right-6"
              style={{
                background:
                  "linear-gradient(160deg, rgba(7, 12, 26, 0.98), rgba(4, 7, 18, 0.98))",
                border: "1px solid rgba(0, 212, 255, 0.16)",
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
              aria-label="Display settings"
            >
              <h2
                className="text-[13px] font-semibold text-[#eef7fc]"
                style={{ fontFamily: '"Space Grotesk", sans-serif' }}
              >
                Display settings
              </h2>
              <p className="mt-1 text-[11px] leading-relaxed text-[#7e91a6]">
                Tune the scene for your screen and comfort.
              </p>

              <div className="mt-4">
                <label className="mb-2 block text-[11px] text-[#a9b8c8]">
                  <Monitor size={11} className="mr-1.5 inline" /> Graphics
                  quality
                </label>
                <div className="flex gap-1">
                  {QUALITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setQuality(opt.value)}
                      aria-pressed={quality === opt.value}
                      className="flex-1 rounded-md py-1.5 text-[10px] transition-colors"
                      style={{
                        background:
                          quality === opt.value
                            ? "rgba(0, 212, 255, 0.14)"
                            : "rgba(255,255,255,0.03)",
                        color: quality === opt.value ? "#00d4ff" : "#7e91a6",
                        border: `1px solid ${quality === opt.value ? "rgba(0, 212, 255, 0.3)" : "transparent"}`,
                        fontFamily: '"Space Grotesk", sans-serif',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={toggleReducedMotion}
                className="mt-3 flex w-full items-center justify-between rounded-lg py-2 text-left text-[12px] text-[#a9b8c8]"
                aria-pressed={reducedMotion}
              >
                <span className="flex items-center gap-2">
                  {reducedMotion ? <EyeOff size={13} /> : <Eye size={13} />}
                  Reduced motion
                </span>
                <span
                  className="text-[10px]"
                  style={{ color: reducedMotion ? "#00d4ff" : "#6f8499" }}
                >
                  {reducedMotion ? "On" : "Off"}
                </span>
              </button>

              <button
                onClick={toggleHighContrast}
                className="flex w-full items-center justify-between rounded-lg py-2 text-left text-[12px] text-[#a9b8c8]"
                aria-pressed={highContrast}
              >
                <span>High contrast</span>
                <span
                  className="text-[10px]"
                  style={{ color: highContrast ? "#00d4ff" : "#6f8499" }}
                >
                  {highContrast ? "On" : "Off"}
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            ref={mobilePanelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[80] lg:hidden"
            style={{ background: "#050510" }}
            onKeyDown={handleMobileKeyDown}
          >
            <motion.div
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="h-full overflow-y-auto"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.06] bg-[#050510]/95 px-5 py-4 backdrop-blur-xl">
                <button
                  onClick={goHome}
                  className="flex items-center gap-2.5"
                  aria-label="Planet Research home"
                >
                  <PlanetLogo size={32} />
                  <span
                    className="text-[12px] font-semibold tracking-[0.16em]"
                    style={{
                      fontFamily: '"Space Grotesk", sans-serif',
                      color: "#eef7fc",
                    }}
                  >
                    PLANET <span style={{ color: "#00d4ff" }}>RESEARCH</span>
                  </span>
                </button>
                <button
                  ref={mobileCloseRef}
                  onClick={() => {
                    sounds.play("click");
                    setMobileOpen(false);
                    mobileButtonRef.current?.focus();
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#a9b8c8] transition-colors hover:bg-white/[0.06] hover:text-white"
                  aria-label="Close site menu"
                >
                  <X size={21} strokeWidth={1.8} />
                </button>
              </div>

              <div className="px-5 pb-12 pt-5">
                <p className="mb-5 px-3 text-[11px] leading-relaxed text-[#8ea1b5]">
                  Every section is on the home page — scroll to explore, or jump
                  to one below.
                </p>
                {SECTION_GROUPS.map((group) => (
                  <div key={group.label} className="mb-6">
                    <p className="mb-2 px-3 text-[10px] font-medium tracking-[0.12em] text-[#6f8499]">
                      {group.label}
                    </p>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item);
                        return (
                          <button
                            key={item.id}
                            onClick={() => handleNavClick(item)}
                            aria-current={active ? "page" : undefined}
                            className="flex min-h-[62px] w-full items-start gap-3 rounded-xl border border-transparent px-3 py-3 text-left transition-colors hover:border-white/[0.05] hover:bg-white/[0.03]"
                          >
                            <span
                              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                              style={{
                                background: active
                                  ? "rgba(0, 212, 255, 0.12)"
                                  : "rgba(255, 255, 255, 0.035)",
                                border: `1px solid ${active ? "rgba(0, 212, 255, 0.28)" : "rgba(255, 255, 255, 0.05)"}`,
                              }}
                            >
                              <Icon
                                size={16}
                                strokeWidth={1.8}
                                color={active ? "#00d4ff" : "#8ea1b5"}
                              />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span
                                className="block text-[14px] font-medium"
                                style={{
                                  color: active ? "#00d4ff" : "#e8f0f8",
                                }}
                              >
                                {item.label}
                              </span>
                              <span className="mt-0.5 block text-[11px] leading-relaxed text-[#8ea1b5]">
                                {item.description}
                              </span>
                            </span>
                            <ChevronRight
                              size={14}
                              className="mt-2 shrink-0 text-[#52687c]"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-5">
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setSearchOpen(true);
                    }}
                    className="flex min-h-[54px] flex-col items-center justify-center gap-1.5 rounded-xl bg-white/[0.03] text-[10px] text-[#a9b8c8] transition-colors hover:bg-white/[0.06]"
                  >
                    <Search size={16} />
                    Search
                  </button>
                  <button
                    onClick={() => {
                      toggleSound();
                      sounds.setEnabled(!soundEnabled);
                    }}
                    className="flex min-h-[54px] flex-col items-center justify-center gap-1.5 rounded-xl bg-white/[0.03] text-[10px] text-[#a9b8c8] transition-colors hover:bg-white/[0.06]"
                    aria-pressed={soundEnabled}
                  >
                    {soundEnabled ? (
                      <Volume2 size={16} />
                    ) : (
                      <VolumeX size={16} />
                    )}
                    Sound {soundEnabled ? "on" : "off"}
                  </button>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setSettingsOpen(true);
                    }}
                    className="flex min-h-[54px] flex-col items-center justify-center gap-1.5 rounded-xl bg-white/[0.03] text-[10px] text-[#a9b8c8] transition-colors hover:bg-white/[0.06]"
                  >
                    <Settings size={16} />
                    Display
                  </button>
                </div>

                <p className="mt-6 px-3 text-[10px] leading-relaxed text-[#6f8499]">
                  An independent atlas of the Solar System. Data reviewed{" "}
                  {PLANETARY_REVIEW_DATE}.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
