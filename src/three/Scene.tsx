import { Suspense } from 'react'
import { SafeCanvas } from '../components/SafeCanvas'
import { OrbitControls, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { Stars } from './Stars'
import { SolarSystem } from './SolarSystem'
import { ConstellationMode } from './Constellations'
import { ShootingStars } from './ShootingStars'
import { useStore } from '../store/useStore'

export function Scene() {
  const quality = useStore((s) => s.quality)
  const reducedMotion = useStore((s) => s.reducedMotion)

  return (
    <SafeCanvas
      camera={{ position: [0, 25, 55], fov: 50, near: 0.1, far: 1000 }}
      gl={{
        antialias: quality !== 'low',
        alpha: false,
        powerPreference: 'high-performance',
      }}
      dpr={quality === 'ultra' ? 2 : quality === 'high' ? 1.5 : quality === 'medium' ? 1 : 0.75}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#050510']} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.6} />

      <fog attach="fog" args={['#050510', 120, 400]} />

      <Suspense fallback={null}>
        <Stars count={quality === 'low' ? 2000 : quality === 'medium' ? 4000 : 8000} quality={quality} />
        <SolarSystem />
        <ConstellationMode />
        {!reducedMotion && <ShootingStars />}
      </Suspense>

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={10}
        maxDistance={150}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI * 0.85}
        minPolarAngle={Math.PI * 0.15}
      />

      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </SafeCanvas>
  )
}
