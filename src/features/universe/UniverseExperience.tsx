import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import UniverseDemoOverlay from './UniverseDemoOverlay'
import UniverseHUD from './UniverseHUD'
import UniverseIntro from './UniverseIntro'
import UniverseMap from './UniverseMap'
import { getUniverseWorld, universeRegions, type UniverseRegionId, type UniverseWorldId } from './universeWorlds'
import './universe.css'

type ExperiencePhase = 'intro' | 'entering' | 'explore'

interface PointerDragState {
  pointerId: number
  startX: number
  startY: number
  lastX: number
  lastY: number
  moved: boolean
}

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value))
}

export default function UniverseExperience() {
  const location = useLocation()
  const navigate = useNavigate()
  const routeDemoWorld = getUniverseWorld(new URLSearchParams(location.search).get('demo'))
  const routeDemoId = routeDemoWorld?.id ?? null
  const [phase, setPhase] = useState<ExperiencePhase>(() => routeDemoWorld ? 'explore' : 'intro')
  const [selectedWorld, setSelectedWorld] = useState<UniverseWorldId | null>(() => routeDemoWorld?.id ?? null)
  const [activeRegionId, setActiveRegionId] = useState<UniverseRegionId>(() => routeDemoWorld?.regionId ?? universeRegions[0].id)
  const [mapTarget, setMapTarget] = useState<[number, number]>(() => (
    routeDemoWorld ? [routeDemoWorld.position[0], routeDemoWorld.position[1]] : [0, 0]
  ))
  const [isPanning, setIsPanning] = useState(false)
  const [demoDisplayedId, setDemoDisplayedId] = useState<UniverseWorldId | null>(() => routeDemoWorld?.id ?? null)
  const [demoLoaded, setDemoLoaded] = useState(false)
  const [syncedRouteDemoId, setSyncedRouteDemoId] = useState<UniverseWorldId | null>(routeDemoId)
  const dragRef = useRef<PointerDragState | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const demoWorld = getUniverseWorld(demoDisplayedId)
  // Enquanto o URL já não tem ?demo mas a pré-visualização ainda está montada,
  // mostramos a animação de fecho (200 ms) antes de a desmontar.
  const demoClosing = Boolean(demoDisplayedId) && !routeDemoId

  // Sincroniza o estado com ?demo=<id> durante a renderização (sem efeitos em cascata).
  if (routeDemoId !== syncedRouteDemoId) {
    setSyncedRouteDemoId(routeDemoId)
    if (routeDemoWorld) {
      setDemoDisplayedId(routeDemoWorld.id)
      setDemoLoaded(false)
      setPhase('explore')
      setSelectedWorld(routeDemoWorld.id)
      setActiveRegionId(routeDemoWorld.regionId)
      setMapTarget([routeDemoWorld.position[0], routeDemoWorld.position[1]])
    }
  }

  useEffect(() => {
    if (routeDemoId || !demoDisplayedId) return

    const timeout = window.setTimeout(() => {
      setDemoDisplayedId(null)
      setDemoLoaded(false)
    }, 200)

    return () => window.clearTimeout(timeout)
  }, [routeDemoId, demoDisplayedId])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (demoDisplayedId) stage.setAttribute('inert', '')
    else stage.removeAttribute('inert')
  }, [demoDisplayedId])

  useEffect(() => {
    if (phase === 'explore') return
    const timeout = window.setTimeout(() => {
      document.querySelector<HTMLButtonElement>('.universe-enter')?.focus({ preventScroll: true })
    }, 0)
    return () => window.clearTimeout(timeout)
  }, [phase])

  useEffect(() => {
    if (!demoDisplayedId && !routeDemoId && returnFocusRef.current) {
      const returnFocus = returnFocusRef.current
      returnFocusRef.current = null
      window.requestAnimationFrame(() => {
        if (returnFocus.isConnected && !returnFocus.closest('[inert]')) {
          returnFocus.focus({ preventScroll: true })
        }
      })
    }
  }, [demoDisplayedId, routeDemoId])

  useEffect(() => {
    if (phase !== 'entering') return
    const timeout = window.setTimeout(() => {
      setPhase((current) => current === 'entering' ? 'explore' : current)
    }, prefersReducedMotion() ? 0 : 360)
    return () => window.clearTimeout(timeout)
  }, [phase])

  useEffect(() => () => {
    document.body.style.cursor = ''
  }, [])

  const enterUniverse = useCallback(() => {
    setSelectedWorld(null)
    setMapTarget([0, 0])
    setPhase(prefersReducedMotion() ? 'explore' : 'entering')
  }, [])

  const handleSelectWorld = useCallback((id: UniverseWorldId) => {
    const world = getUniverseWorld(id)
    if (!world) return
    setSelectedWorld(id)
    setActiveRegionId(world.regionId)
    setMapTarget([world.position[0], world.position[1]])
  }, [])

  const handleSelectRegion = useCallback((id: UniverseRegionId) => {
    const region = universeRegions.find((item) => item.id === id)
    setActiveRegionId(id)
    setSelectedWorld(null)
    setMapTarget(region ? [region.center[0], region.center[1]] : [0, 0])
  }, [])

  const returnToMap = useCallback(() => {
    setSelectedWorld(null)
    setMapTarget([0, 0])
  }, [])

  const openDemo = useCallback((id: UniverseWorldId) => {
    const world = getUniverseWorld(id)
    if (!world) return
    if (document.activeElement instanceof HTMLElement) returnFocusRef.current = document.activeElement
    setDemoLoaded(false)
    navigate(`/universo?demo=${encodeURIComponent(world.id)}`)
  }, [navigate])

  const closeDemo = useCallback(() => {
    if (!demoDisplayedId || demoClosing) return
    navigate('/universo', { replace: true })
  }, [demoClosing, demoDisplayedId, navigate])

  useEffect(() => {
    if (!demoDisplayedId) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDemo()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [closeDemo, demoDisplayedId])

  const mapInteractive = phase === 'explore' && !demoDisplayedId

  const startMapDrag = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (!mapInteractive) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.target instanceof Element && event.target.closest('button, a')) return

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      moved: false,
    }
  }, [mapInteractive])

  const moveMapDrag = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const distanceFromStart = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY)
    if (!drag.moved && distanceFromStart < 7) return

    if (!drag.moved) {
      drag.moved = true
      setIsPanning(true)
      setSelectedWorld(null)
      document.body.style.cursor = 'grabbing'
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Pointer capture is not available in a few embedded Android WebViews.
      }
    }

    const deltaX = event.clientX - drag.lastX
    const deltaY = event.clientY - drag.lastY
    const scale = selectedWorld ? 1.32 : 1
    const unitsPerPixelX = 14 / (Math.max(window.innerWidth, 1) * scale)
    const unitsPerPixelY = 10 / (Math.max(window.innerHeight, 1) * scale)

    setMapTarget(([x, y]) => [
      clamp(x - deltaX * unitsPerPixelX, -7.2, 7.2),
      clamp(y + deltaY * unitsPerPixelY, -5.6, 5.6),
    ])

    drag.lastX = event.clientX
    drag.lastY = event.clientY
  }, [selectedWorld])

  const endMapDrag = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    if (drag.moved) {
      setIsPanning(false)
      document.body.style.cursor = ''
    }
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    } catch {
      // Ignore capture cleanup when a browser cancels the pointer first.
    }
    dragRef.current = null
  }, [])

  useEffect(() => {
    const cancelDrag = () => {
      if (!dragRef.current) return
      dragRef.current = null
      setIsPanning(false)
      document.body.style.cursor = ''
    }
    window.addEventListener('pointerup', cancelDrag)
    window.addEventListener('pointercancel', cancelDrag)
    window.addEventListener('blur', cancelDrag)
    return () => {
      window.removeEventListener('pointerup', cancelDrag)
      window.removeEventListener('pointercancel', cancelDrag)
      window.removeEventListener('blur', cancelDrag)
    }
  }, [])

  const mapPointerHandlers = {
    onPointerDown: startMapDrag,
    onPointerMove: moveMapDrag,
    onPointerUp: endMapDrag,
    onPointerCancel: endMapDrag,
  }

  return (
    <main className={`universe-experience universe-experience--${phase}${isPanning ? ' is-panning' : ''}${demoDisplayedId ? ' universe-experience--demo' : ''}`}>
      <div ref={stageRef} className="universe-stage" aria-hidden={Boolean(demoDisplayedId)}>
        <UniverseMap
          selectedWorld={selectedWorld}
          mapTarget={mapTarget}
          interactive={mapInteractive}
          isPanning={isPanning}
          onSelectWorld={handleSelectWorld}
          {...mapPointerHandlers}
        />

        {phase !== 'explore' && (
          <UniverseIntro entering={phase === 'entering'} onEnter={enterUniverse} />
        )}

        {phase === 'explore' && (
          <UniverseHUD
            activeRegionId={activeRegionId}
            selectedWorld={selectedWorld}
            onSelectRegion={handleSelectRegion}
            onSelectWorld={handleSelectWorld}
            onEnterDemo={openDemo}
            onReturnToMap={returnToMap}
          />
        )}
      </div>

      {demoWorld && (
        <UniverseDemoOverlay
          world={demoWorld}
          loaded={demoLoaded}
          closing={demoClosing}
          onLoad={() => setDemoLoaded(true)}
          onReturn={closeDemo}
        />
      )}
    </main>
  )
}
