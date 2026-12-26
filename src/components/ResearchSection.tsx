import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Satellite,
  CircleDot,
  Globe2,
  Rocket,
  Globe,
  Moon,
} from "lucide-react";
import { RESEARCH_REVIEW_DATE } from "../data/catalogStats";

const ACCENT = "#00d4ff";

type ResearchCard = {
  title: string;
  date: string;
  source: string;
  category: string;
  description: string;
  link: string;
  icon: typeof Satellite;
  featured?: boolean;
};

const RESEARCH_CARDS: ResearchCard[] = [
  {
    title: "Europa Clipper swings past Earth on its way to Jupiter",
    date: "3 December 2026",
    source: "NASA",
    category: "Jupiter system",
    description:
      "The spacecraft passed 3,228 km above Earth, using the flyby to calibrate its instruments before arriving at Europa in 2030.",
    link: "https://science.nasa.gov/blogs/europa-clipper/2026/12/03/nasas-europa-clipper-successfully-completes-earth-gravity-assist/",
    icon: Satellite,
    featured: true,
  },
  {
    title: "Hera finds the crater DART left behind",
    date: "25 November 2026",
    source: "ESA",
    category: "Planetary defence",
    description:
      "Dimorphos is flattened on one side, tumbling, and surrounded by hundreds of boulders — the first close look at a deflected asteroid.",
    link: "https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact",
    icon: CircleDot,
  },
  {
    title: "A super-Earth 25 light-years away",
    date: "30 June 2026",
    source: "UC Irvine",
    category: "Exoplanets",
    description:
      "GJ 3378b is about twice Earth’s size and sits in its star’s habitable zone, close enough for future atmosphere studies.",
    link: "https://news.uci.edu/2026/06/30/uc-irvine-astronomers-discover-a-new-earth-like-exoplanet/",
    icon: Globe2,
  },
  {
    title: "Voyager 1 reaches one light-day",
    date: "18 November 2026",
    source: "NASA / JPL",
    category: "Interstellar space",
    description:
      "The first human-made object to be a full day of light travel from Earth: 25.9 billion kilometres out, and still transmitting.",
    link: "https://science.nasa.gov/mission/voyager/where-are-voyager-1-and-voyager-2-now/",
    icon: Rocket,
  },
  {
    title: "BepiColombo splits into two Mercury orbiters",
    date: "9 December 2026",
    source: "ESA / JAXA",
    category: "Mercury",
    description:
      "The Mercury Planetary Orbiter and Mio separated 8,847 km above Mercury after arriving in orbit on 21 November. Science begins in April 2027.",
    link: "https://www.esa.int/articles/about-us/directorates/science/bepicolombo/arrival-bepicolombo-becomes-first-two-spacecraft-mission-at-mercury",
    icon: Globe,
  },
  {
    title: "Neptune’s moons are debris from an older system",
    date: "29 July 2026",
    source: "Caltech / JWST",
    category: "Ice giants",
    description:
      "Webb spectra of Larissa, Galatea and Proteus suggest Neptune’s original moons were shattered when Triton was captured, and today’s moons re-formed from the wreckage.",
    link: "https://www.caltech.edu/about/news/neptunes-inner-moons-may-be-shattered-remains-of-ancient-icy-worlds",
    icon: Moon,
  },
];

export function ResearchSection() {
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
              Recent <span style={{ color: ACCENT }}>research</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#8ea1b5]">
              What changed this year, in plain language. Every entry links to
              the agency or team that published it.
            </p>
          </div>
          <a
            href="https://science.nasa.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] text-[#8ea1b5] ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/[0.04] hover:text-white"
          >
            NASA science
            <ArrowUpRight size={12} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.title}
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#00d4ff]/10 bg-[#0b1626]/[0.97] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d4ff]/25 hover:bg-[#0e1b2e]/[0.99] md:p-6"
              >
                {card.featured && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-14 -top-16 h-52 w-52"
                  >
                    <div className="absolute inset-0 rounded-full border border-[#00d4ff]/10" />
                    <div className="absolute inset-8 rounded-full border border-[#00d4ff]/10" />
                    <div className="absolute inset-16 rounded-full border border-[#00d4ff]/15" />
                  </div>
                )}

                <div className="mb-4 flex items-center gap-2 text-[11px] text-[#7e91a6]">
                  <Icon
                    size={13}
                    strokeWidth={1.8}
                    className="text-[#00d4ff]/80"
                  />
                  <span>{card.category}</span>
                  <span
                    aria-hidden
                    className="h-1 w-1 rounded-full bg-[#3f5b70]"
                  />
                  <span>{card.source}</span>
                </div>

                <h3
                  className={`max-w-[30ch] font-medium leading-snug text-[#e8f0f8] transition-colors group-hover:text-white ${
                    card.featured
                      ? "text-xl md:text-2xl"
                      : "text-[15px] md:text-base"
                  }`}
                  style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                >
                  {card.title}
                </h3>

                <p
                  className={`mt-2.5 max-w-[52ch] text-[12px] leading-relaxed text-[#8ea1b5] ${card.featured ? "md:text-[13px]" : ""}`}
                >
                  {card.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-5 text-[10.5px] text-[#6f8499]">
                  <span>{card.date}</span>
                  <span className="flex items-center gap-1.5 text-[#a9b8c8] transition-colors group-hover:text-[#00d4ff]">
                    Read the story
                    <ArrowUpRight
                      size={12}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-[#6f8499]">
          Hand-picked from primary sources and reviewed on{" "}
          {RESEARCH_REVIEW_DATE}. Nothing on this page updates automatically.
        </p>
      </motion.div>
    </section>
  );
}
