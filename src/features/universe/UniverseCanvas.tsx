import { Canvas } from '@react-three/fiber'
import UniverseScene from './UniverseScene'
import type { UniverseWorldId } from './universeWorlds'

interface UniverseCanvasProps {
  phase: 'entering' | 'explore'
  selectedWorld: UniverseWorldId | null
  cameraTarget: [number, number]
  pointerOffset: { current: [number, number] }
  paused: boolean
  onSelectWorld: (id: UniverseWorldId) => void
  onReady: () => void
  onEntranceComplete: () => void
}

export default function UniverseCanvas({ phase, selectedWorld, cameraTarget, pointerOffset, paused, onSelectWorld, onReady, onEntranceComplete }: UniverseCanvasProps) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop={paused ? 'never' : 'always'}
      dpr={[1, 1.35]}
      camera={{ position: [0, 0, 15], fov: 48, near: 0.1, far: 60 }}
      gl={{ alpha: false, antialias: true, powerPreference: 'low-power', stencil: false, depth: true }}
      onCreated={onReady}
      onPointerMissed={() => undefined}
      fallback={<div className="universe-canvas__unsupported">A preparar a vista simplificada…</div>}
    >
      <UniverseScene
        phase={phase}
        selectedWorld={selectedWorld}
        cameraTarget={cameraTarget}
        pointerOffset={pointerOffset}
        onSelectWorld={onSelectWorld}
        onEntranceComplete={onEntranceComplete}
      />
    </Canvas>
  )
}
