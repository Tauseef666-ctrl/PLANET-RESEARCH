import { useId } from 'react'

interface PlanetLogoProps {
  size?: number
  className?: string
  title?: string
}

/**
 * The project mark: a small ringed world with a single moon.
 * Drawn rather than typeset so it stays crisp from favicon size to footer size.
 */
export function PlanetLogo({ size = 36, className = '', title }: PlanetLogoProps) {
  const uid = useId().replace(/:/g, '')
  const planetId = `planet-${uid}`
  const shadeId = `shade-${uid}`
  const ringId = `ring-${uid}`
  const glowId = `glow-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.32" />
          <stop offset="62%" stopColor="#00a8d6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={planetId} cx="34%" cy="27%" r="78%">
          <stop offset="0%" stopColor="#e2fcff" />
          <stop offset="24%" stopColor="#82ecff" />
          <stop offset="52%" stopColor="#20b9df" />
          <stop offset="78%" stopColor="#087396" />
          <stop offset="100%" stopColor="#043446" />
        </radialGradient>
        <radialGradient id={shadeId} cx="72%" cy="78%" r="70%">
          <stop offset="0%" stopColor="#021019" stopOpacity="0.72" />
          <stop offset="62%" stopColor="#021019" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#021019" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ringId} x1="6" y1="33" x2="58" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0a5d78" />
          <stop offset="24%" stopColor="#7fe9ff" />
          <stop offset="50%" stopColor="#2ed7f7" />
          <stop offset="76%" stopColor="#b9f6ff" />
          <stop offset="100%" stopColor="#0a5d78" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="33" r="30" fill={`url(#${glowId})`} />

      {/* Back half of the ring, passing behind the world */}
      <g transform="rotate(-16 32 33)">
        <path
          d="M 6 33 Q 32 18 58 33"
          stroke={`url(#${ringId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.5"
        />
      </g>

      <circle cx="32" cy="33" r="14.5" fill={`url(#${planetId})`} />
      <circle cx="32" cy="33" r="14.5" fill={`url(#${shadeId})`} />
      <ellipse
        cx="26"
        cy="26.5"
        rx="6.2"
        ry="3.4"
        transform="rotate(-32 26 26.5)"
        fill="#e9fdff"
        opacity="0.22"
      />

      {/* Front half of the ring, crossing in front of the world */}
      <g transform="rotate(-16 32 33)">
        <path
          d="M 6 33 Q 32 48 58 33"
          stroke={`url(#${ringId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 8.5 34.4 Q 32 45.5 55.5 34.4"
          stroke="#d9fbff"
          strokeWidth="0.55"
          strokeLinecap="round"
          opacity="0.45"
        />
      </g>

      {/* A single companion moon */}
      <circle cx="52.5" cy="14.5" r="2.1" fill="#c9f8ff" />
      <circle cx="52.5" cy="14.5" r="4.2" stroke="#00d4ff" strokeWidth="0.7" opacity="0.28" />
    </svg>
  )
}
