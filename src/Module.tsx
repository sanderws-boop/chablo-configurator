import { useLayoutEffect, useMemo, useRef } from 'react'
import { useLoader } from '@react-three/fiber'
import * as THREE from 'three'
import { TDSLoader } from 'three/examples/jsm/loaders/TDSLoader.js'
import type { CatalogItem } from './catalog'

interface Props {
  item: CatalogItem
  targetW: number // gewenste breedte (m) — element wordt hierop geschaald
  targetD: number // gewenste diepte (m)
  fabricHex: string
  selected?: boolean
  onSelect?: () => void
}

/** Herkent de "_po"-sokkelplaat (vs. het "_bo"-kussenlichaam). */
function isSokkel(mesh: THREE.Mesh): boolean {
  if (/_po/i.test(mesh.name)) return true
  const geo = mesh.geometry
  if (!geo) return false
  geo.computeBoundingBox()
  const bb = geo.boundingBox
  if (!bb) return false
  const dims = [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z]
  const min = Math.min(...dims)
  const max = Math.max(...dims)
  return max > 0 && min < max * 0.05
}

/**
 * Laadt één Chablo .3ds-element en zet het neer met EXACT de gevraagde breedte
 * en diepte (targetW × targetD). Eén groep: −90° X (Z-up→Y-up) + niet-uniforme
 * fit-schaal (X=breedte, Y=diepte na rotatie, Z=hoogte). De baseRot (bv.
 * verbindings-sofa) wordt in het model gebakken (rotatie om Z). Het kussen-
 * lichaam komt met zijn midden op de oorsprong (x=0, z=0), op de vloer.
 */
export function Module({ item, targetW, targetD, fabricHex, selected, onSelect }: Props) {
  const loaded = useLoader(TDSLoader, `${import.meta.env.BASE_URL}models/${item.model ?? item.art}.3ds`)
  const obj = useMemo(() => loaded.clone(true), [loaded])
  const group = useRef<THREE.Group>(null)
  const mirror = item.mirror === true
  const baseRot = item.baseRot ?? 0

  // Oriëntatie + spiegeling in het MODEL bakken zodat de groep-transform schoon
  // blijft (schaal + rotatie wisselen niet om). baseRot om Z; spiegelen flipt de
  // BREEDTE-as in model-lokaal: obj-X bij baseRot 0/2, obj-Y bij baseRot 1/3.
  useMemo(() => {
    obj.rotation.set(0, 0, (baseRot * Math.PI) / 2)
    obj.scale.set(1, 1, 1)
    if (mirror) {
      if (baseRot % 2 === 0) obj.scale.x = -1
      else obj.scale.y = -1
    }
    obj.traverse((child) => {
      const mesh = child as THREE.Mesh
      if (!mesh.isMesh) return
      if (isSokkel(mesh)) {
        mesh.visible = false
        return
      }
      mesh.visible = true
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(fabricHex),
        roughness: 0.95,
        metalness: 0,
        side: mirror ? THREE.DoubleSide : THREE.FrontSide,
        emissive: new THREE.Color(selected ? '#3b6ea5' : '#000000'),
        emissiveIntensity: selected ? 0.28 : 0,
      })
    })
  }, [obj, fabricHex, selected, mirror, baseRot])

  useLayoutEffect(() => {
    const g = group.current
    if (!g) return
    g.rotation.set(-Math.PI / 2, 0, 0)
    g.scale.setScalar(0.001)
    g.position.set(0, 0, 0)
    g.updateMatrix()

    // bbox van het zichtbare lichaam in g's EIGEN frame (parent-onafhankelijk).
    const relToG = (o: THREE.Object3D) => {
      const m = new THREE.Matrix4().identity()
      let cur: THREE.Object3D | null = o
      while (cur && cur !== g) {
        cur.updateMatrix()
        m.premultiply(cur.matrix)
        cur = cur.parent
      }
      return m
    }
    const measure = () => {
      const box = new THREE.Box3()
      const tmp = new THREE.Box3()
      const mat = new THREE.Matrix4()
      g.traverse((o) => {
        const mesh = o as THREE.Mesh
        if (!mesh.isMesh || !mesh.visible || !mesh.geometry) return
        mesh.geometry.computeBoundingBox()
        if (!mesh.geometry.boundingBox) return
        tmp.copy(mesh.geometry.boundingBox)
        mat.copy(g.matrix).multiply(relToG(mesh))
        tmp.applyMatrix4(mat)
        box.union(tmp)
      })
      return box
    }

    // 1) natuurlijke maat bij uniforme schaal
    const nat = measure()
    const natW = nat.max.x - nat.min.x || 0.001 // wereld-X = breedte
    const natD = nat.max.z - nat.min.z || 0.001 // wereld-Z = diepte

    // 2) niet-uniform fitten: scale.x→breedte, scale.y→diepte, scale.z→hoogte.
    // (spiegeling zit al in obj.scale, dus hier ALTIJD positief.)
    g.scale.set(0.001 * (targetW / natW), 0.001 * (targetD / natD), 0.001)

    // 3) centreren + op de vloer
    const box = measure()
    const center = new THREE.Vector3()
    box.getCenter(center)
    g.position.x = -center.x
    g.position.z = -center.z
    g.position.y = -box.min.y
  }, [obj, targetW, targetD, mirror, baseRot])

  return (
    <group ref={group} scale={0.001} onClick={(e) => { e.stopPropagation(); onSelect?.() }}>
      <primitive object={obj} />
    </group>
  )
}
