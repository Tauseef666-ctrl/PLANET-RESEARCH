import { PLANETS } from '../data/planets'
import { sounds } from '../utils/sounds'
import { useStore } from '../store/useStore'

export function QuickNav() {
  const selectedPlanet = useStore((s) => s.selectedPlanet)
  const setSelectedPlanet = useStore((s) => s.setSelectedPlanet)

  return (
    <nav aria-label="Planet quick navigation" className="fixed bottom-20 left-4 z-40 hidden md:flex flex-col gap-1.5">
      {PLANETS.map((p) => (
        <button
          key={p.id}
          type="button"
          aria-label={p.name}
          aria-pressed={selectedPlanet === p.id}
          onClick={() => { sounds.play('select'); setSelectedPlanet(p.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          className="group relative flex size-6 items-center justify-center rounded-md focus-visible:bg-[#0d1b2a]"
          title={p.name}
        >
          <span
            aria-hidden="true"
            className="size-3 rounded-full motion-safe:transition-transform group-hover:scale-[1.4] group-focus-visible:scale-[1.4]"
            style={{ background: p.color }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-full ml-2 hidden whitespace-nowrap rounded bg-[#0d1b2a] px-2 py-1 text-[10px] tracking-wider text-[#e8f0f8] group-hover:block group-focus-visible:block"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          >
            {p.name}
          </span>
        </button>
      ))}
    </nav>
  )
}
