import { useEffect, useRef } from 'react'
import {
  ACESFilmicToneMapping,
  AmbientLight,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PointLight,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  TorusGeometry,
  TorusKnotGeometry,
  Vector2,
  WebGLRenderer,
  type WebGLRenderTarget,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

function releaseScene(scene: Scene) {
  scene.traverse((object) => {
    if (!(object instanceof Mesh)) return
    object.geometry.dispose()
    const materials = Array.isArray(object.material) ? object.material : [object.material]
    materials.forEach((material) => material.dispose())
  })
}

export default function ImmersiveSculptureCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = canvas?.parentElement
    if (!canvas || !stage) return

    let renderer: WebGLRenderer | undefined
    let scene: Scene | undefined
    let environmentScene: RoomEnvironment | undefined
    let environmentGenerator: PMREMGenerator | undefined
    let environmentTarget: WebGLRenderTarget | undefined
    let resizeObserver: ResizeObserver | undefined
    let animationFrame = 0
    let animationStartedAt = 0
    let disposed = false

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = new Vector2()
    const pointerTarget = new Vector2()

    try {
      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 600 ? 1.25 : 1.6))
      renderer.outputColorSpace = SRGBColorSpace
      renderer.toneMapping = ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.18
      renderer.setClearColor(0x000000, 0)

      scene = new Scene()
      scene.background = null
      const camera = new PerspectiveCamera(36, 1, 0.1, 100)
      camera.position.set(0, 0, 6.6)

      environmentGenerator = new PMREMGenerator(renderer)
      environmentScene = new RoomEnvironment()
      environmentTarget = environmentGenerator.fromScene(environmentScene)
      scene.environment = environmentTarget.texture

      scene.add(new AmbientLight(0xd9e7f0, 0.62))
      const keyLight = new DirectionalLight(0xfff8ef, 3.2)
      keyLight.position.set(3.5, 4.2, 4.5)
      scene.add(keyLight)
      const coolRim = new DirectionalLight(0x86caff, 4.5)
      coolRim.position.set(-4.5, 1.8, -2.5)
      scene.add(coolRim)
      const warmReflection = new PointLight(0xf2a98a, 16, 9, 2)
      warmReflection.position.set(2.5, -2.8, 3)
      scene.add(warmReflection)
      const blueReflection = new PointLight(0x72b8ff, 12, 10, 2)
      blueReflection.position.set(-3, -1.8, 2.5)
      scene.add(blueReflection)

      const sculpture = new Group()
      scene.add(sculpture)

      const knotGeometry = new TorusKnotGeometry(1.38, 0.31, 240, 28, 2, 3)
      const glassMaterial = new MeshPhysicalMaterial({
        color: new Color('#d9efff'),
        metalness: 0.08,
        roughness: 0.1,
        transmission: 0.92,
        thickness: 1.7,
        ior: 1.42,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        iridescence: 0.92,
        iridescenceIOR: 1.31,
        iridescenceThicknessRange: [110, 720],
        envMapIntensity: 1.55,
        side: DoubleSide,
      })
      const glassKnot = new Mesh(knotGeometry, glassMaterial)
      glassKnot.rotation.set(0.24, -0.2, 0.14)
      sculpture.add(glassKnot)

      const facetGeometry = new IcosahedronGeometry(0.66, 1)
      const facetMaterial = new MeshPhysicalMaterial({
        color: new Color('#9bc8e8'),
        metalness: 0.18,
        roughness: 0.16,
        transmission: 0.68,
        thickness: 1.05,
        ior: 1.36,
        iridescence: 0.78,
        iridescenceThicknessRange: [180, 650],
        envMapIntensity: 1.2,
        side: DoubleSide,
      })
      const innerCrystal = new Mesh(facetGeometry, facetMaterial)
      innerCrystal.scale.set(0.92, 1.22, 0.78)
      innerCrystal.rotation.set(-0.16, 0.38, 0.21)
      sculpture.add(innerCrystal)

      const wireGeometry = new TorusKnotGeometry(1.38, 0.315, 180, 10, 2, 3)
      const wireMaterial = new MeshBasicMaterial({
        color: new Color('#e8f7ff'),
        transparent: true,
        opacity: 0.14,
        wireframe: true,
        side: DoubleSide,
      })
      const wireKnot = new Mesh(wireGeometry, wireMaterial)
      wireKnot.rotation.copy(glassKnot.rotation)
      sculpture.add(wireKnot)

      const orbitalGeometry = new TorusGeometry(1.92, 0.008, 5, 192)
      const orbitalMaterial = new MeshBasicMaterial({
        color: new Color('#b9d9ec'),
        transparent: true,
        opacity: 0.37,
      })
      const orbitalRing = new Mesh(orbitalGeometry, orbitalMaterial)
      orbitalRing.rotation.set(1.17, 0.15, -0.28)
      sculpture.add(orbitalRing)

      const resize = () => {
        if (!renderer) return
        const bounds = stage.getBoundingClientRect()
        const width = Math.max(1, bounds.width)
        const height = Math.max(1, bounds.height)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 600 ? 1.25 : 1.6))
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.position.z = width < 540 ? 6.9 : 6.6
        camera.updateProjectionMatrix()
        if (motionPreference.matches) renderer.render(scene!, camera)
      }

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch' || motionPreference.matches) return
        const bounds = canvas.getBoundingClientRect()
        pointerTarget.set(
          ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
          ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
        )
      }
      const onPointerLeave = () => pointerTarget.set(0, 0)

      const renderFrame = (timestamp: number) => {
        if (disposed || !renderer || !scene) return
        animationFrame = window.requestAnimationFrame(renderFrame)
        const elapsed = (timestamp - animationStartedAt) * 0.001
        pointer.lerp(pointerTarget, 0.055)
        sculpture.rotation.y = 0.2 + Math.sin(elapsed * 0.22) * 0.08 + pointer.x * 0.25
        sculpture.rotation.x = -0.12 + Math.sin(elapsed * 0.18) * 0.055 + pointer.y * 0.16
        sculpture.rotation.z = Math.sin(elapsed * 0.16) * 0.035
        innerCrystal.rotation.y = -0.38 + elapsed * 0.1 - pointer.x * 0.08
        innerCrystal.rotation.x = 0.16 + Math.sin(elapsed * 0.24) * 0.07
        renderer.render(scene, camera)
      }

      const startAnimation = () => {
        if (disposed || document.hidden || motionPreference.matches || animationFrame) return
        animationStartedAt = performance.now()
        animationFrame = window.requestAnimationFrame(renderFrame)
      }
      const stopAnimation = () => {
        if (!animationFrame) return
        window.cancelAnimationFrame(animationFrame)
        animationFrame = 0
      }
      const onMotionPreferenceChange = () => {
        if (motionPreference.matches) {
          stopAnimation()
          renderer?.render(scene!, camera)
        } else {
          startAnimation()
        }
      }
      const onVisibilityChange = () => {
        if (document.hidden) stopAnimation()
        else startAnimation()
      }
      const onContextLost = (event: Event) => {
        event.preventDefault()
        stopAnimation()
        stage.classList.remove('glass-sculpture-stage--webgl-ready')
      }

      canvas.addEventListener('pointermove', onPointerMove, { passive: true })
      canvas.addEventListener('pointerleave', onPointerLeave, { passive: true })
      canvas.addEventListener('webglcontextlost', onContextLost, { passive: false })
      document.addEventListener('visibilitychange', onVisibilityChange)
      motionPreference.addEventListener('change', onMotionPreferenceChange)
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(stage)
      } else {
        window.addEventListener('resize', resize)
      }

      resize()
      if (motionPreference.matches) renderer.render(scene, camera)
      else startAnimation()
      stage.classList.add('glass-sculpture-stage--webgl-ready')

      return () => {
        disposed = true
        stopAnimation()
        resizeObserver?.disconnect()
        window.removeEventListener('resize', resize)
        document.removeEventListener('visibilitychange', onVisibilityChange)
        motionPreference.removeEventListener('change', onMotionPreferenceChange)
        canvas.removeEventListener('pointermove', onPointerMove)
        canvas.removeEventListener('pointerleave', onPointerLeave)
        canvas.removeEventListener('webglcontextlost', onContextLost)
        stage.classList.remove('glass-sculpture-stage--webgl-ready')
        if (scene) releaseScene(scene)
        if (environmentScene) releaseScene(environmentScene)
        environmentTarget?.dispose()
        environmentGenerator?.dispose()
        renderer?.dispose()
      }
    } catch {
      stage.classList.remove('glass-sculpture-stage--webgl-ready')
      renderer?.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="glass-sculpture-canvas" aria-hidden="true" />
}
