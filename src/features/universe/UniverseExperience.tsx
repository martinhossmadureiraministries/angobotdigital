import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ErrorInfo, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import UniverseDemoOverlay from './UniverseDemoOverlay'
import UniverseFallback from './UniverseFallback'
import UniverseHUD from './UniverseHUD'
import UniverseIntro from './UniverseIntro'
import { getUniverseWorld, universeRegions, type UniverseRegionId, type UniverseWorldId } from './universeWorlds'
import './universe.css'

export type GraphicsMode = '3d' | 'lite'
type ExperiencePhase = 'intro' | 'entering' | 'explore'

const UniverseCanvas = lazy(() => import('./UniverseCanvas'))

interface CanvasBoundaryProps {
  children: ReactNode
  onError: () => void
}

interface PointerDragState {
  pointerId: number
  startX: number
  startY: number
  lastX: number
  lastY: number
  moved: boolean
}

class CanvasBoundary extends Component<CanvasBoundaryProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function supportsWebGL2(failIfMajorPerformanceCaveat = false) {
  if (typeof document === 'undefined') return false

  try {
    const probe = document.createElement('canvas')
    const context = probe.getContext('webgl2', { failIfMajorPerformanceCaveat })
    const supported = Boolean(context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return supported
  } catch {
    return false
  }
}

function detectGraphicsMode(): GraphicsMode {
  if (typeof window === 'undefined' || typeof document === 'undefined') return 'lite'

  if (prefersReducedMotion()) return 'lite'

  const navigatorWithHints = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean }
  }
  const lowMemory = navigatorWithHints.deviceMemory !== undefined && navigatorWithHints.deviceMemory <= 2
  // Core counts are often privacy-clamped, so don't disable 3D on capable devices based on that hint.
  if (lowMemory || navigatorWithHints.connection?.saveData) return 'lite'

  return supportsWebGL2(true) ? '3d' : 'lite'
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
  const [graphicsMode, setGraphicsMode] = useState<GraphicsMode>('lite')
  const [canTry3d, setCanTry3d] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => typeof document === 'undefined' || document.visibilityState === 'visible')
  const [canvasRequested, setCanvasRequested] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)
  const [selectedWorld, setSelectedWorld] = useState<UniverseWorldId | null>(() => routeDemoWorld?.id ?? null)
  const [activeRegionId, setActiveRegionId] = useState<UniverseRegionId>(() => routeDemoWorld?.regionId ?? universeRegions[0].id)
  const [cameraTarget, setCameraTarget] = useState<[number, number]>(() => (
    routeDemoWorld ? [routeDemoWorld.position[0], routeDemoWorld.position[1]] : [0, 0]
  ))
  const [isPanning, setIsPanning] = useState(false)
  const [demoDisplayedId, setDemoDisplayedId] = useState<UniverseWorldId | null>(() => routeDemoWorld?.id ?? null)
  const [demoLoaded, setDemoLoaded] = useState(false)
  const [demoClosing, setDemoClosing] = useState(false)
  const dragRef = useRef<PointerDragState | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const pointerOffsetRef = useRef<[number, number]>([0, 0])
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const demoWorld = getUniverseWorld(demoDisplayedId)

  useEffect(() => {
    const updatePageVisibility = () => setPageVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', updatePageVisibility)
    return () => document.removeEventListener('visibilitychange', updatePageVisibility)
  }, [])

  useEffect(() => {
    const motionPreference = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null
    const syncMotionPreference = () => {
      const reducedMotion = Boolean(motionPreference?.matches)
      setCanTry3d(!reducedMotion && supportsWebGL2())
      if (reducedMotion) {
        setGraphicsMode('lite')
        setCanvasRequested(false)
        setPhase((current) => current === 'intro' ? 'intro' : 'explore')
      }
    }

    setCanTry3d(!Boolean(motionPreference?.matches) && supportsWebGL2())
    setGraphicsMode(detectGraphicsMode())
    if (!motionPreference) return

    if (typeof motionPreference.addEventListener === 'function') {
      motionPreference.addEventListener('change', syncMotionPreference)
      return () => motionPreference.removeEventListener('change', syncMotionPreference)
    }

    // Legacy Safari versions expose addListener instead of EventTarget listeners.
    motionPreference.addListener(syncMotionPreference)
    return () => motionPreference.removeListener(syncMotionPreference)
  }, [])

  useEffect(() => {
    if (!routeDemoWorld) return
    setDemoDisplayedId(routeDemoWorld.id)
    setDemoLoaded(false)
    setDemoClosing(false)
    setPhase('explore')
    setSelectedWorld(routeDemoWorld.id)
    setActiveRegionId(routeDemoWorld.regionId)
    setCameraTarget([routeDemoWorld.position[0], routeDemoWorld.position[1]])
  }, [routeDemoId])

  useEffect(() => {
    if (routeDemoId || !demoDisplayedId) return

    setDemoClosing(true)
    const timeout = window.setTimeout(() => {
      setDemoDisplayedId(null)
      setDemoClosing(false)
      setDemoLoaded(false)
    }, 460)

    return () => window.clearTimeout(timeout)
  }, [routeDemoId, demoDisplayedId])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (demoDisplayedId) stage.setAttribute('inert', '')
    else stage.removeAttribute('inert')
  }, [demoDisplayedId])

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

    if (graphicsMode === 'lite') {
      const timeout = window.setTimeout(() => {
        setPhase((current) => current === 'entering' ? 'explore' : current)
      }, 460)
      return () => window.clearTimeout(timeout)
    }

    const timeout = window.setTimeout(() => {
      setGraphicsMode('lite')
      setCanvasRequested(false)
      setPhase((current) => current === 'entering' ? 'explore' : current)
    }, canvasReady ? 6500 : 12000)

    return () => window.clearTimeout(timeout)
  }, [phase, canvasReady, graphicsMode])

  useEffect(() => {
    if (phase === 'explore' && graphicsMode === '3d' && !canvasRequested && !demoDisplayedId) {
      setCanvasRequested(true)
    }
  }, [phase, graphicsMode, canvasRequested, demoDisplayedId])

  const enterUniverse = useCallback(() => {
    const mode = detectGraphicsMode()
    setGraphicsMode(mode)
    setCanvasReady(false)
    setSelectedWorld(null)
    setCameraTarget([0, 0])
    if (mode === '3d') {
      setCanvasRequested(true)
      setPhase('entering')
    } else {
      setCanvasRequested(false)
      setPhase(prefersReducedMotion() ? 'explore' : 'entering')
    }
  }, [])

  const handleSelectWorld = useCallback((id: UniverseWorldId) => {
    const world = getUniverseWorld(id)
    if (!world) return
    setSelectedWorld(id)
    setActiveRegionId(world.regionId)
    setCameraTarget([world.position[0], world.position[1]])
  }, [])

  const handleSelectRegion = useCallback((id: UniverseRegionId) => {
    const region = universeRegions.find((item) => item.id === id)
    setActiveRegionId(id)
    setSelectedWorld(null)
    setCameraTarget(region ? [region.center[0], region.center[1]] : [0, 0])
  }, [])

  const returnToMap = useCallback(() => {
    setSelectedWorld(null)
    setCameraTarget([0, 0])
  }, [])

  const openDemo = useCallback((id: UniverseWorldId) => {
    const world = getUniverseWorld(id)
    if (!world) return
    if (document.activeElement instanceof HTMLElement) returnFocusRef.current = document.activeElement
    setDemoLoaded(false)
    setDemoClosing(false)
    navigate(`/universo?demo=${encodeURIComponent(world.id)}`)
  }, [navigate])

  const closeDemo = useCallback(() => {
    if (!demoDisplayedId || demoClosing) return
    setDemoClosing(true)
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

  const startMapDrag = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (event.target instanceof Element && event.target.closest('button, a')) return

    pointerOffsetRef.current = [0, 0]
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      moved: false,
    }
  }, [])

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
    const viewDistance = selectedWorld ? 8.6 : 15
    const unitsPerPixel = (2 * viewDistance * Math.tan((48 * Math.PI / 180) / 2)) / Math.max(window.innerHeight, 1)

    setCameraTarget(([x, y]) => [
      clamp(x - deltaX * unitsPerPixel, -7.2, 7.2),
      clamp(y + deltaY * unitsPerPixel, -5.6, 5.6),
    ])

    drag.lastX = event.clientX
    drag.lastY = event.clientY
  }, [selectedWorld])

  const endMapDrag = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    if (drag.moved) {
      setIsPanning(false)
      document.body.style.cursor = 'auto'
    }
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    } catch {
      // Ignore capture cleanup when a browser cancels the pointer first.
    }
    dragRef.current = null
  }, [])

  const moveCameraWithMouse = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.buttons !== 0) return
    if (phase !== 'explore' || graphicsMode !== '3d' || demoDisplayedId) {
      pointerOffsetRef.current = [0, 0]
      return
    }
    if (event.target instanceof Element && event.target.closest('.universe-hud, .universe-intro')) {
      pointerOffsetRef.current = [0, 0]
      return
    }

    const bounds = stageRef.current?.getBoundingClientRect()
    if (!bounds || bounds.width === 0 || bounds.height === 0) return
    const normalizedX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const normalizedY = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
    pointerOffsetRef.current = [
      clamp(normalizedX * 0.42, -0.42, 0.42),
      clamp(-normalizedY * 0.28, -0.28, 0.28),
    ]
  }, [demoDisplayedId, graphicsMode, phase])

  const resetMouseCamera = useCallback(() => {
    pointerOffsetRef.current = [0, 0]
  }, [])

  const handleCanvasReady = useCallback(() => setCanvasReady(true), [])
  const finishEntrance = useCallback(() => {
    setPhase((current) => current === 'entering' ? 'explore' : current)
  }, [])
  const switchToLightMode = useCallback(() => {
    setGraphicsMode('lite')
    setCanvasRequested(false)
    setPhase('explore')
  }, [])
  const try3dMode = useCallback(() => {
    if (!canTry3d) return
    setCanvasReady(false)
    setCanvasRequested(true)
    setGraphicsMode('3d')
    setPhase('entering')
  }, [canTry3d])
  const handleCanvasError = useCallback(() => {
    setGraphicsMode('lite')
    setCanvasRequested(false)
    setPhase('explore')
  }, [])

  const mapPointerHandlers = {
    onPointerDown: startMapDrag,
    onPointerMove: moveMapDrag,
    onPointerUp: endMapDrag,
    onPointerCancel: endMapDrag,
  }

  return (
    <main className={`universe-experience universe-experience--${phase} universe-experience--${graphicsMode}${isPanning ? ' is-panning' : ''}${demoDisplayedId ? ' universe-experience--demo' : ''}`}>
      <div
        ref={stageRef}
        className="universe-stage"
        aria-hidden={Boolean(demoDisplayedId)}
        onPointerMove={moveCameraWithMouse}
        onPointerLeave={resetMouseCamera}
      >
        <UniverseFallback
          selectedWorld={selectedWorld}
          cameraTarget={cameraTarget}
          interactive={phase === 'explore' && graphicsMode === 'lite'}
          isPanning={isPanning}
          {...mapPointerHandlers}
        />

        {canvasRequested && graphicsMode === '3d' && (
          <div
            className={`universe-canvas-wrap universe-canvas-wrap--${phase}${isPanning ? ' is-panning' : ''}`}
            onPointerDown={startMapDrag}
            onPointerMove={moveMapDrag}
            onPointerUp={endMapDrag}
            onPointerCancel={endMapDrag}
          >
            <CanvasBoundary onError={handleCanvasError}>
              <Suspense fallback={null}>
                <UniverseCanvas
                  phase={phase === 'entering' ? 'entering' : 'explore'}
                  selectedWorld={selectedWorld}
                  cameraTarget={cameraTarget}
                  pointerOffset={pointerOffsetRef}
                  paused={Boolean(demoDisplayedId) || !pageVisible}
                  onSelectWorld={handleSelectWorld}
                  onReady={handleCanvasReady}
                  onEntranceComplete={finishEntrance}
                />
              </Suspense>
            </CanvasBoundary>
          </div>
        )}

        {phase !== 'explore' && (
          <UniverseIntro
            entering={phase === 'entering'}
            graphicsMode={graphicsMode}
            onEnter={enterUniverse}
          />
        )}

        {phase === 'entering' && (
          <p className="universe-loading-status" role="status" aria-live="polite">
            {canvasReady ? 'A atravessar o portal…' : 'A preparar o universo…'}
          </p>
        )}

        {phase === 'explore' && (
          <UniverseHUD
            activeRegionId={activeRegionId}
            selectedWorld={selectedWorld}
            graphicsMode={graphicsMode}
            canTry3d={canTry3d}
            onSelectRegion={handleSelectRegion}
            onSelectWorld={handleSelectWorld}
            onEnterDemo={openDemo}
            onReturnToMap={returnToMap}
            onUseLightMode={switchToLightMode}
            onTry3d={try3dMode}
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
