import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Globe, Telescope, Moon, CircleDot, Satellite, ExternalLink } from 'lucide-react'

const ACCENT = '#00d4ff'

const HUB_STATS = [
  { label: 'Planets', value: '8', icon: Globe, color: '#4a90d9' },
  { label: 'Confirmed exoplanets', value: '6,488', icon: Telescope, color: '#ff6b4a' },
  { label: 'Known moons', value: '456', icon: Moon, color: '#b5b5b5' },
  { label: 'Known asteroids', value: '1.6M', icon: CircleDot, color: '#c88b3a' },
  { label: 'Missions tracked', value: '22', icon: Satellite, color: '#00ff64' },
]

const EXOPLANET_TOTALS = [
  { year: 1995, count: 1 },
  { year: 2000, count: 32 },
  { year: 2005, count: 170 },
  { year: 2010, count: 500 },
  { year: 2014, count: 1800 },
  { year: 2016, count: 3400 },
  { year: 2018, count: 3800 },
  { year: 2020, count: 4300 },
  { year: 2022, count: 5100 },
  { year: 2024, count: 5800 },
  { year: 2026, count: 6488 },
]

const DISCOVERY_METHODS = [
  { label: 'Transit', value: '4,803', pct: 74.0, color: '#00d4ff' },
  { label: 'Radial velocity', value: '1,207', pct: 18.6, color: '#5b8def' },
  { label: 'Microlensing', value: '296', pct: 4.6, color: '#b07cff' },
  { label: 'Direct imaging', value: '99', pct: 1.5, color: '#ffb400' },
  { label: 'Other methods', value: '83', pct: 1.3, color: '#6f8499' },
]

const RECENT_MILESTONES = [
  { name: 'GJ 3378b', date: 'Jun 2026', detail: 'A super-Earth in the habitable zone, 25 light-years away' },
  { name: 'Kamoʻoalewa', date: 'Jul 2026', detail: 'Tianwen-2 arrives at Earth’s quasi-moon' },
  { name: 'Dimorphos', date: 'Nov 2026', detail: 'Hera maps the crater left by DART' },
  { name: 'Voyager 1', date: 'Nov 2026', detail: 'First spacecraft to reach one light-day' },
  { name: 'BepiColombo', date: 'Nov 2026', detail: 'Europe and Japan enter Mercury orbit; the two spacecraft separate on 9 December' },
]

const DATA_SOURCES = [
  {
    name: 'NASA Exoplanet Archive',
    detail: 'Confirmed planets and discovery methods',
    url: 'https://exoplanetarchive.ipac.caltech.edu/',
    color: '#4a90d9',
  },
  {
    name: 'JPL Solar System Dynamics',
    detail: 'Planetary satellite counts and orbits',
    url: 'https://ssd.jpl.nasa.gov/',
    color: '#c88b3a',
  },
  {
    name: 'NASA Science',
    detail: 'Mission status and planetary fact sheets',
    url: 'https://science.nasa.gov/',
    color: '#00d4ff',
  },
  {
    name: 'IAU Minor Planet Center',
    detail: 'New moon and asteroid confirmations',
    url: 'https://minorplanetcenter.net/',
    color: '#b07cff',
  },
]

function AnimatedBar({ height, delay, color, count, showCount }: { height: number; delay: number; color: string; count: number; showCount: boolean }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="flex flex-1 flex-col items-center gap-1">
      <div
        className="text-[8px] text-[#6f8499] transition-all duration-700"
        style={{
          fontFamily: '"JetBrains Mono", monospace',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(5px)',
          transitionDelay: `${delay + 200}ms`,
        }}
      >
        {showCount ? count : ''}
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
  )
}

export function DataHub() {
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              className="text-3xl font-semibold tracking-tight md:text-4xl"
              style={{ fontFamily: '"Space Grotesk", sans-serif', color: '#e8f0f8' }}
            >
              Data <span style={{ color: ACCENT }}>hub</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#8ea1b5]">
              The numbers behind the atlas, with the agencies that publish them.
            </p>
          </div>
          <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-[10.5px] text-[#7e91a6]">
            Reviewed 22 December 2026
          </span>
        </div>

        <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-5">
          {HUB_STATS.map((stat, i) => {
            const Icon = stat.icon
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
                  <span className="text-[10.5px] leading-snug text-[#7e91a6]">{stat.label}</span>
                </div>
                <div
                  className="text-lg font-semibold"
                  style={{ color: stat.color, fontFamily: '"JetBrains Mono", monospace' }}
                >
                  {stat.value}
                </div>
              </motion.div>
            )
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
              Known exoplanets, 1995–2026
            </h3>
            <p className="mt-1 text-[11px] leading-relaxed text-[#7e91a6]">
              Cumulative confirmed planets in the NASA Exoplanet Archive. Early totals are approximate.
            </p>
            <div className="mt-5 flex items-end gap-0.5" style={{ height: 140 }}>
              {EXOPLANET_TOTALS.map((d, i) => {
                const maxCount = Math.max(...EXOPLANET_TOTALS.map((y) => y.count))
                const height = (d.count / maxCount) * 120
                return (
                  <AnimatedBar
                    key={d.year}
                    height={height}
                    delay={i * 45}
                    color={d.year >= 2024 ? '#ff6b4a' : ACCENT}
                    count={d.count}
                    showCount={i === 0 || d.year === 2010 || i === EXOPLANET_TOTALS.length - 1}
                  />
                )
              })}
            </div>
            <div className="mt-2 flex justify-between">
              <span className="text-[9px] text-[#6f8499]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>1995</span>
              <span className="text-[9px] text-[#6f8499]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>2010</span>
              <span className="text-[9px] text-[#6f8499]" style={{ fontFamily: '"JetBrains Mono", monospace' }}>2026</span>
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
              Share of confirmed exoplanets by discovery method, from the NASA Exoplanet Archive.
            </p>

            <div className="mt-5 flex h-3 overflow-hidden rounded-full" role="img" aria-label="Discovery method share: transit 74.0 percent, radial velocity 18.6 percent, microlensing 4.6 percent, direct imaging 1.5 percent, other 1.3 percent">
              {DISCOVERY_METHODS.map((method) => (
                <div
                  key={method.label}
                  style={{ width: `${method.pct}%`, background: method.color }}
                  title={`${method.label}: ${method.pct}%`}
                />
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              {DISCOVERY_METHODS.map((method) => (
                <div key={method.label} className="flex items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-sm" style={{ background: method.color }} />
                  <span className="text-[11.5px] text-[#b6c4d2]">{method.label}</span>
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
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ACCENT }} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px] font-medium text-[#dceaf5]" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                      {item.name}
                    </div>
                    <div className="text-[10.5px] leading-relaxed text-[#7e91a6]">{item.detail}</div>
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
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: source.color }} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium text-[#dceaf5]">{source.name}</span>
                    <span className="block text-[10.5px] leading-relaxed text-[#7e91a6]">{source.detail}</span>
                  </span>
                  <ExternalLink size={11} className="mt-1 shrink-0 text-[#52687c] transition-colors group-hover:text-[#00d4ff]" />
                </motion.a>
              ))}
            </div>
            <p className="mt-3 border-t border-white/[0.05] pt-3 text-[10.5px] leading-relaxed text-[#6f8499]">
              Counts are snapshots, not live feeds. They change as observations are confirmed.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
