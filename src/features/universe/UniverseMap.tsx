import { useEffect, useRef, useSyncExternalStore } from 'react'
import type { CSSProperties, PointerEventHandler } from 'react'
import { universeRegions, universeWorlds, type UniverseWorldId } from './universeWorlds'

interface UniverseMapProps {
  selectedWorld: UniverseWorldId | null
  mapTarget: [number, number]
  interactive: boolean
  isPanning: boolean
  onSelectWorld: (id: UniverseWorldId) => void
  onPointerDown: PointerEventHandler<HTMLDivElement>
  onPointerMove: PointerEventHandler<HTMLDivElement>
  onPointerUp: PointerEventHandler<HTMLDivElement>
  onPointerCancel: PointerEventHandler<HTMLDivElement>
}

function subscribeToViewport(callback: () => void) {
  window.addEventListener('resize', callback)
  window.addEventListener('orientationchange', callback)
  return () => {
    window.removeEventListener('resize', callback)
    window.removeEventListener('orientationchange', callback)
  }
}

const getViewportSnapshot = () => `${window.innerWidth}x${window.innerHeight}`
const getServerViewportSnapshot = () => '1440x900'

export default function UniverseMap({
  selectedWorld,
  mapTarget,
  interactive,
  isPanning,
  onSelectWorld,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}: UniverseMapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const selectedScale = selectedWorld ? 1.32 : 1
  const viewport = useSyncExternalStore(subscribeToViewport, getViewportSnapshot, getServerViewportSnapshot)
  const [viewportWidth, viewportHeight] = viewport.split('x').map(Number)
  const translateX = -(mapTarget[0] * viewportWidth * selectedScale) / 14
  const translateY = (mapTarget[1] * viewportHeight * selectedScale) / 10
  const mapStyle = {
    transform: `translate(${translateX}px, ${translateY}px) scale(${selectedScale})`,
  }

  useEffect(() => {
    const element = mapRef.current
    if (!element) return
    if (interactive) element.removeAttribute('inert')
    else element.setAttribute('inert', '')
  }, [interactive])

  return (
    <div
      ref={mapRef}
      className={`universe-map${interactive ? ' universe-map--interactive' : ''}${isPanning ? ' is-panning' : ''}`}
      role="group"
      aria-label="Mapa interactivo dos modelos por sector"
      aria-hidden={!interactive}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div className="universe-map__nebula universe-map__nebula--one" aria-hidden="true" />
      <div className="universe-map__nebula universe-map__nebula--two" aria-hidden="true" />
      <div className="universe-map__map" style={mapStyle}>
        <div className="universe-map__decor" aria-hidden="true">
          <div className="universe-map__starfield" />
          <div className="universe-map__orbit universe-map__orbit--one" />
          <div className="universe-map__orbit universe-map__orbit--two" />
          <div className="universe-map__planet"><span /><i /></div>
          {universeRegions.map((region, index) => (
            <div
              key={region.id}
              className="universe-map__sector"
              style={{
                left: `${50 + (region.center[0] / 14) * 100}%`,
                top: `${50 - (region.center[1] / 10) * 100}%`,
                '--sector-color': region.color,
              } as CSSProperties}
            >
              <span>0{index + 1}</span>
            </div>
          ))}
        </div>
        {universeWorlds.map((world) => (
          <button
            key={world.id}
            className={`universe-map__world${world.id === selectedWorld ? ' is-selected' : ''}`}
            style={{
              left: `${50 + (world.position[0] / 14) * 100}%`,
              top: `${50 - (world.position[1] / 10) * 100}%`,
              '--world-accent': world.accent,
            } as CSSProperties}
            type="button"
            aria-label={`Seleccionar ${world.name}, ${world.category}`}
            aria-pressed={world.id === selectedWorld}
            tabIndex={interactive ? 0 : -1}
            onClick={(event) => {
              event.stopPropagation()
              onSelectWorld(world.id)
            }}
          >
            <span className="universe-map__world-number">{String(world.number).padStart(2, '0')}</span>
            <span className="universe-map__world-label" aria-hidden="true">{world.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
