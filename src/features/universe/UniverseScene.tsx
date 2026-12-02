import { useFrame, useThree } from '@react-three/fiber'
import type { ThreeEvent } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { getUniverseWorld, universeRegions, universeWorlds, type UniverseWorld, type UniverseWorldId, type UniverseWorldShape } from './universeWorlds'

interface UniverseSceneProps {
  phase: 'entering' | 'explore'
  selectedWorld: UniverseWorldId | null
  cameraTarget: [number, number]
  pointerOffset: { current: [number, number] }
  onSelectWorld: (id: UniverseWorldId) => void
  onEntranceComplete: () => void
}

const MAX_STAR_COUNT = 900

function StarField() {
  const points = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const viewportArea = typeof window === 'undefined' ? 320 * 700 : window.innerWidth * window.innerHeight
    const count = Math.min(MAX_STAR_COUNT, Math.max(320, Math.round(viewportArea / 1600)))
    const positions = new Float32Array(count * 3)
    let seed = 61423
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let index = 0; index < count; index += 1) {
      positions[index * 3] = (random() - 0.5) * 42
      positions[index * 3 + 1] = (random() - 0.5) * 27
      positions[index * 3 + 2] = -4 - random() * 26
    }

    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    buffer.computeBoundingSphere()
    return buffer
  }, [])

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y -= delta * 0.002
  })

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <pointsMaterial size={0.032} color="#c4e3ff" transparent opacity={0.76} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function UniverseCore() {
  const core = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (core.current) core.current.rotation.z += delta * 0.018
  })

  return (
    <group ref={core} position={[0, 0, -1.5]}>
      <mesh>
        <sphereGeometry args={[0.34, 24, 18]} />
        <meshStandardMaterial color="#0b2b52" emissive="#168BFF" emissiveIntensity={0.45} roughness={0.55} metalness={0.24} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.62, 0.012, 5, 64]} />
        <meshBasicMaterial color="#168BFF" transparent opacity={0.58} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.45, 0.2, 0.75]}>
        <torusGeometry args={[0.78, 0.007, 4, 64]} />
        <meshBasicMaterial color="#83caff" transparent opacity={0.24} toneMapped={false} />
      </mesh>
    </group>
  )
}

function PortalHalo() {
  const halo = useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (!halo.current) return
    halo.current.rotation.z += delta * 0.012
    const pulse = 1 + Math.sin(clock.elapsedTime * 0.55) * 0.008
    halo.current.scale.set(pulse, pulse, 1)
  })

  return (
    <group ref={halo} position={[0, 0, -0.78]}>
      <mesh>
        <torusGeometry args={[1.26, 0.022, 4, 96]} />
        <meshBasicMaterial color="#2b9dff" transparent opacity={0.36} toneMapped={false} />
      </mesh>
      <mesh rotation={[0, 0, 0.62]}>
        <torusGeometry args={[1.43, 0.007, 4, 88]} />
        <meshBasicMaterial color="#83caff" transparent opacity={0.25} toneMapped={false} />
      </mesh>
      <mesh rotation={[0, 0, -0.48]}>
        <torusGeometry args={[1.09, 0.006, 4, 80]} />
        <meshBasicMaterial color="#168BFF" transparent opacity={0.2} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 0, 0.65]} intensity={8} color="#168BFF" distance={8} decay={2} />
    </group>
  )
}

function RegionOrbit({ regionId }: { regionId: string }) {
  const region = universeRegions.find((item) => item.id === regionId)
  if (!region) return null

  return (
    <group position={region.center}>
      <mesh>
        <torusGeometry args={[1.72, 0.009, 4, 72]} />
        <meshBasicMaterial color="#168BFF" transparent opacity={0.32} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.18, 0.12, 0.5]}>
        <torusGeometry args={[2.06, 0.006, 4, 72]} />
        <meshBasicMaterial color={region.color} transparent opacity={0.2} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.08]}>
        <sphereGeometry args={[0.055, 10, 8]} />
        <meshBasicMaterial color="#8ed2ff" toneMapped={false} />
      </mesh>
    </group>
  )
}

function WorldGeometry({ shape }: { shape: UniverseWorldShape }) {
  switch (shape) {
    case 'box': return <boxGeometry args={[0.66, 0.66, 0.66]} />
    case 'cone': return <coneGeometry args={[0.43, 0.74, 6]} />
    case 'cylinder': return <cylinderGeometry args={[0.34, 0.43, 0.72, 8]} />
    case 'dodecahedron': return <dodecahedronGeometry args={[0.48, 0]} />
    case 'icosahedron': return <icosahedronGeometry args={[0.48, 0]} />
    case 'octahedron': return <octahedronGeometry args={[0.5, 0]} />
    case 'sphere': return <sphereGeometry args={[0.47, 16, 12]} />
    case 'tetrahedron': return <tetrahedronGeometry args={[0.56, 0]} />
  }
}

interface WorldNodeProps {
  world: UniverseWorld
  selected: boolean
  onSelect: (id: UniverseWorldId) => void
}

function WorldNode({ world, selected, onSelect }: WorldNodeProps) {
  const node = useRef<THREE.Group>(null)
  const scaleProgress = useRef(1)
  const [hovered, setHovered] = useState(false)
  const hoverPhase = world.number * 0.71

  useFrame(({ clock }, delta) => {
    if (!node.current) return
    const floating = Math.sin(clock.elapsedTime * 0.52 + hoverPhase) * 0.075
    const targetScale = selected ? 1.48 : hovered ? 1.18 : 1
    scaleProgress.current += (targetScale - scaleProgress.current) * (1 - Math.exp(-delta * 7))
    node.current.position.y = world.position[1] + floating
    node.current.rotation.y += delta * (selected ? 0.16 : 0.075)
    node.current.rotation.z = Math.sin(clock.elapsedTime * 0.3 + hoverPhase) * 0.035
    node.current.scale.setScalar(world.scale * scaleProgress.current)
  })

  const select = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onSelect(world.id)
  }
  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(true)
    document.body.style.cursor = 'pointer'
  }
  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(false)
    document.body.style.cursor = 'auto'
  }

  const glowIntensity = selected ? 0.92 : hovered ? 0.64 : 0.28

  return (
    <group ref={node} position={world.position} scale={world.scale}>
      <mesh position={[0, -0.34, 0]} rotation={[0.12, 0.2, -0.08]}>
        <dodecahedronGeometry args={[0.57, 0]} />
        <meshStandardMaterial
          color="#102b4f"
          emissive={world.accent}
          emissiveIntensity={selected ? 0.27 : hovered ? 0.18 : 0.08}
          roughness={0.72}
          metalness={0.22}
          flatShading
        />
      </mesh>
      <mesh>
        <WorldGeometry shape={world.shape} />
        <meshStandardMaterial
          color={world.accent}
          emissive={world.accent}
          emissiveIntensity={glowIntensity}
          roughness={0.36}
          metalness={0.32}
          flatShading={world.shape !== 'sphere'}
        />
      </mesh>
      <mesh rotation={[0.2, 0.1, -0.25]}>
        <torusGeometry args={[0.72, selected ? 0.024 : 0.014, 5, 52]} />
        <meshBasicMaterial color="#168BFF" transparent opacity={selected ? 0.98 : hovered ? 0.78 : 0.54} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.9, 0.12, 0.58]}>
        <torusGeometry args={[0.86, 0.008, 4, 52]} />
        <meshBasicMaterial color={world.accent} transparent opacity={selected ? 0.78 : hovered ? 0.58 : 0.3} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.94, 0]}>
        <sphereGeometry args={[0.045, 10, 8]} />
        <meshBasicMaterial color="#d8f1ff" toneMapped={false} />
      </mesh>
      <mesh
        onClick={select}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[1.06, 12, 10]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  )
}

interface CameraRigProps {
  phase: 'entering' | 'explore'
  selectedWorld: UniverseWorldId | null
  cameraTarget: [number, number]
  pointerOffset: { current: [number, number] }
  onEntranceComplete: () => void
}

function CameraRig({ phase, selectedWorld, cameraTarget, pointerOffset, onEntranceComplete }: CameraRigProps) {
  const { camera } = useThree()
  const travelTime = useRef(0)
  const completed = useRef(false)

  useFrame((_, delta) => {
    if (phase === 'entering') {
      travelTime.current = Math.min(travelTime.current + delta, 1.7)
      const progress = travelTime.current / 1.7
      const eased = 1 - (1 - progress) ** 3
      camera.position.set(0, 0, THREE.MathUtils.lerp(23, 15, eased))
      camera.lookAt(0, 0, -0.35)
      if (progress >= 1 && !completed.current) {
        completed.current = true
        onEntranceComplete()
      }
      return
    }

    const world = getUniverseWorld(selectedWorld)
    const targetX = (world?.position[0] ?? cameraTarget[0]) + pointerOffset.current[0]
    const targetY = (world?.position[1] ?? cameraTarget[1]) + pointerOffset.current[1]
    const targetDistance = world ? 8.6 : 15
    const smoothing = 1 - Math.exp(-delta * (world ? 1.8 : 1.05))
    camera.position.x += (targetX - camera.position.x) * smoothing
    camera.position.y += (targetY - camera.position.y) * smoothing
    camera.position.z += (targetDistance - camera.position.z) * smoothing
    camera.lookAt(targetX, targetY, -0.35)
  })

  return null
}

export default function UniverseScene({ phase, selectedWorld, cameraTarget, pointerOffset, onSelectWorld, onEntranceComplete }: UniverseSceneProps) {
  const selected = getUniverseWorld(selectedWorld)

  return (
    <>
      <color attach="background" args={['#08152D']} />
      <fog attach="fog" args={['#08152D', 19, 42]} />
      <ambientLight intensity={0.62} color="#b5d2ff" />
      <pointLight position={[0, 1, 4]} intensity={20} color="#168BFF" distance={25} decay={2} />
      <pointLight position={[-6, -2, -1]} intensity={7} color="#4779ff" distance={18} decay={2} />
      {selected && <pointLight position={selected.position} intensity={12} color="#168BFF" distance={6} decay={2} />}
      <StarField />
      <UniverseCore />
      <PortalHalo />
      {universeRegions.map((region) => <RegionOrbit key={region.id} regionId={region.id} />)}
      {universeWorlds.map((world) => (
        <WorldNode
          key={world.id}
          world={world}
          selected={world.id === selectedWorld}
          onSelect={onSelectWorld}
        />
      ))}
      <CameraRig
        phase={phase}
        selectedWorld={selectedWorld}
        cameraTarget={cameraTarget}
        pointerOffset={pointerOffset}
        onEntranceComplete={onEntranceComplete}
      />
    </>
  )
}
