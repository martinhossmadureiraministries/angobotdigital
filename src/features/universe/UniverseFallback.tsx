import type { CSSProperties, PointerEventHandler } from 'react'
import { universeRegions, universeWorlds, type UniverseWorldId } from './universeWorlds'

interface UniverseFallbackProps {
  selectedWorld: UniverseWorldId | null
  cameraTarget: [number, number]
  interactive: boolean
  isPanning: boolean
  onPointerDown: PointerEventHandler<HTMLDivElement>
  onPointerMove: PointerEventHandler<HTMLDivElement>
  onPointerUp: PointerEventHandler<HTMLDivElement>
  onPointerCancel: PointerEventHandler<HTMLDivElement>
}

export default function UniverseFallback({
  selectedWorld,
  cameraTarget,
  interactive,
  isPanning,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}: UniverseFallbackProps) {
  const selectedScale = selectedWorld ? 1.32 : 1
  const translateX = typeof window === 'undefined' ? 0 : -(cameraTarget[0] * window.innerWidth * selectedScale) / 14
  const translateY = typeof window === 'undefined' ? 0 : (cameraTarget[1] * window.innerHeight * selectedScale) / 10
  const mapStyle = {
    transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${selectedScale})`,
  }

  return (
    <div
      className={`universe-fallback${interactive ? ' universe-fallback--interactive' : ''}${isPanning ? ' is-panning' : ''}`}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div className="universe-fallback__nebula universe-fallback__nebula--one" />
      <div className="universe-fallback__nebula universe-fallback__nebula--two" />
      <div className="universe-fallback__map" style={mapStyle}>
        <div className="universe-fallback__starfield" />
        <div className="universe-fallback__orbit universe-fallback__orbit--one" />
        <div className="universe-fallback__orbit universe-fallback__orbit--two" />
        <div className="universe-fallback__planet"><span /><i /></div>
        {universeRegions.map((region, index) => (
          <div
            key={region.id}
            className="universe-fallback__sector"
            style={{
              left: `${50 + (region.center[0] / 14) * 100}%`,
              top: `${50 - (region.center[1] / 10) * 100}%`,
              '--sector-color': region.color,
            } as CSSProperties}
          >
            <span>0{index + 1}</span>
          </div>
        ))}
        {universeWorlds.map((world) => (
          <div
            key={world.id}
            className={`universe-fallback__world${world.id === selectedWorld ? ' is-selected' : ''}`}
            style={{
              left: `${50 + (world.position[0] / 14) * 100}%`,
              top: `${50 - (world.position[1] / 10) * 100}%`,
              '--world-accent': world.accent,
            } as CSSProperties}
          >
            <span>{String(world.number).padStart(2, '0')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
