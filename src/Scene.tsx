import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Grid } from '@react-three/drei'
import { Module } from './Module'
import { CATALOG_BY_ART, footprint } from './catalog'
import { CELL, type Piece } from './types'

interface Props {
  pieces: Piece[]
  selectedId: string | null
  placing: boolean
  onPlace: (col: number, row: number) => void
  onSelect: (id: string | null) => void
}

export function Scene({ pieces, selectedId, placing, onPlace, onSelect }: Props) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [4, 5, 8.4], fov: 38 }}
      onPointerMissed={() => onSelect(null)}
    >
      <color attach="background" args={['#f4f2ee']} />

      <ambientLight intensity={0.65} />
      <directionalLight
        position={[4, 8, 5]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
      >
        <orthographicCamera attach="shadow-camera" args={[-8, 8, 8, -8, 0.1, 30]} />
      </directionalLight>
      <directionalLight position={[-5, 4, -3]} intensity={0.4} />

      {/* Fijne tegels + dikkere lijn per module-eenheid (4 tegels = 90 cm) */}
      <Grid
        args={[24, 24]}
        cellSize={CELL}
        cellThickness={0.5}
        cellColor="#e2ddd3"
        sectionSize={CELL * 4}
        sectionThickness={1}
        sectionColor="#d2ccbf"
        infiniteGrid
        fadeDistance={24}
        fadeStrength={1.5}
        followCamera={false}
      />

      {/* Onzichtbaar klikvlak — geeft de aangeklikte tegel door */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(e) => {
          if (!placing) return
          e.stopPropagation()
          onPlace(Math.round(e.point.x / CELL), Math.round(e.point.z / CELL))
        }}
      >
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      <Suspense fallback={null}>
        {pieces.map((p) => {
          const item = CATALOG_BY_ART[p.art]
          const fp = footprint(item)
          const odd = p.rot % 2 === 1
          const fw = odd ? fp.d : fp.w // footprint in tegels (na rotatie)
          const fd = odd ? fp.w : fp.d
          const cx = (p.col + fw / 2) * CELL
          const cz = (p.row + fd / 2) * CELL
          return (
            <group key={p.id} position={[cx, 0, cz]} rotation={[0, (p.rot * Math.PI) / 2, 0]}>
              <Module
                item={item}
                targetW={fp.w * CELL}
                targetD={fp.d * CELL}
                fabricHex={p.fabric}
                selected={p.id === selectedId}
                onSelect={() => onSelect(p.id)}
              />
            </group>
          )
        })}
      </Suspense>

      <ContactShadows position={[0, -0.005, 0]} scale={30} far={4} blur={2.6} opacity={0.3} resolution={1024} />

      <OrbitControls
        makeDefault
        enablePan
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2 - 0.02}
        minDistance={1.5}
        maxDistance={30}
        target={[0, 0.35, 0.5]}
      />
    </Canvas>
  )
}
