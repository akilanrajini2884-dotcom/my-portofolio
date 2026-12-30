import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Multi-layer procedural 3D cyber-sculptural assembly:
 * - Brushed-obsidian geodesic icosahedron inner core (titanium-silver in Light Mode)
 * - Outer counter-rotating wireframe lattice (frosted smoked glass in Light Mode)
 * - Segmented metallic gyroscopic torus arcs with glowing crimson energy nodes
 * - Breathing pulse and damped pointer micro-tilt
 */
export function CrimsonNeuralCore({
  isDark = true,
  scrollProgressRef,
  enablePointer = true,
  position = [2.15, 0.35, -1.8],
  scale = 1,
}) {
  const rootRef = useRef(null)
  const coreRef = useRef(null)
  const latticeRef = useRef(null)
  const arcARef = useRef(null)
  const arcBRef = useRef(null)
  const arcCRef = useRef(null)
  const nodesRef = useRef(null)

  const geometries = useMemo(() => {
    const innerCore = new THREE.IcosahedronGeometry(0.76, 1)
    const innerEdges = new THREE.EdgesGeometry(innerCore, 15)
    const outerLattice = new THREE.IcosahedronGeometry(1.62, 1)
    const outerGlass = new THREE.IcosahedronGeometry(1.58, 2)

    // Segmented metallic gyroscopic torus arcs
    const arcA = new THREE.TorusGeometry(2.08, 0.022, 16, 96, Math.PI * 1.48)
    const arcB = new THREE.TorusGeometry(2.38, 0.018, 16, 96, Math.PI * 1.28)
    const arcC = new THREE.TorusGeometry(2.68, 0.011, 12, 128, Math.PI * 2)
    const nodeBead = new THREE.SphereGeometry(0.044, 12, 12)

    // Deduplicated outer lattice vertex positions for instanced energy nodes
    const posAttr = outerLattice.attributes.position
    const seen = new Set()
    const vertices = []
    for (let i = 0; i < posAttr.count; i += 1) {
      const x = posAttr.getX(i)
      const y = posAttr.getY(i)
      const z = posAttr.getZ(i)
      const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`
      if (!seen.has(key)) {
        seen.add(key)
        vertices.push(new THREE.Vector3(x, y, z))
      }
    }

    return { innerCore, innerEdges, outerLattice, outerGlass, arcA, arcB, arcC, nodeBead, vertices }
  }, [])

  useEffect(() => {
    return () => {
      geometries.innerCore.dispose()
      geometries.innerEdges.dispose()
      geometries.outerLattice.dispose()
      geometries.outerGlass.dispose()
      geometries.arcA.dispose()
      geometries.arcB.dispose()
      geometries.arcC.dispose()
      geometries.nodeBead.dispose()
    }
  }, [geometries])

  useEffect(() => {
    const mesh = nodesRef.current
    if (!mesh) return
    const dummy = new THREE.Object3D()
    geometries.vertices.forEach((vec, idx) => {
      dummy.position.copy(vec)
      const beadScale = idx % 4 === 0 ? 1.35 : 0.78
      dummy.scale.setScalar(beadScale)
      dummy.updateMatrix()
      mesh.setMatrixAt(idx, dummy.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  }, [geometries])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const scroll = scrollProgressRef?.current ?? 0

    if (rootRef.current) {
      // Shift cleanly behind/away as user scrolls down past the hero
      const targetX = position[0] - scroll * 1.45
      const targetY = position[1] + Math.sin(t * 0.75) * 0.08 - scroll * 2.15
      const targetZ = position[2] - scroll * 3.8
      const baseScale = scale * (1 - scroll * 0.28)
      const pulse = 1 + Math.sin(t * 1.35) * 0.022

      rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, targetX, 4, dt)
      rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4, dt)
      rootRef.current.position.z = THREE.MathUtils.damp(rootRef.current.position.z, targetZ, 4, dt)
      rootRef.current.scale.setScalar(Math.max(0.45, baseScale * pulse))

      const targetRotY = (enablePointer ? state.pointer.x * 0.36 : 0) + scroll * 1.25
      const targetRotX = (enablePointer ? -state.pointer.y * 0.24 : 0) + scroll * 0.45
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 4.5, dt)
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 4.5, dt)
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.24
      coreRef.current.rotation.x += dt * 0.1
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y += dt * 0.12
      latticeRef.current.rotation.z -= dt * 0.05
    }
    if (arcARef.current) {
      arcARef.current.rotation.z += dt * 0.34
    }
    if (arcBRef.current) {
      arcBRef.current.rotation.z -= dt * 0.24
    }
    if (arcCRef.current) {
      arcCRef.current.rotation.z += dt * 0.08
    }
  })

  const palette = isDark
    ? {
        coreColor: '#121217',
        coreEmissive: '#7F1D1D',
        coreEmissiveIntensity: 0.42,
        edgeColor: '#FF2E4C',
        glassColor: '#1A1116',
        glassOpacity: 0.16,
        wireColor: '#DC2626',
        wireOpacity: 0.42,
        arcA: '#FF2E4C',
        arcB: '#DC2626',
        arcC: '#7F1D1D',
        beadColor: '#FF2E4C',
        beadEmissive: 1.35,
      }
    : {
        coreColor: '#CBD5E1',
        coreEmissive: '#9F1239',
        coreEmissiveIntensity: 0.08,
        edgeColor: '#9F1239',
        glassColor: '#E2E8F0',
        glassOpacity: 0.32,
        wireColor: '#475569',
        wireOpacity: 0.26,
        arcA: '#BE123C',
        arcB: '#881337',
        arcC: '#94A3B8',
        beadColor: '#BE123C',
        beadEmissive: 0.25,
      }

  return (
    <group ref={rootRef} position={position} scale={scale}>
      {/* Brushed obsidian / titanium-silver inner geodesic core */}
      <group ref={coreRef}>
        <mesh geometry={geometries.innerCore}>
          <meshPhysicalMaterial
            color={palette.coreColor}
            emissive={palette.coreEmissive}
            emissiveIntensity={palette.coreEmissiveIntensity}
            metalness={0.92}
            roughness={isDark ? 0.22 : 0.18}
            clearcoat={1}
            clearcoatRoughness={0.14}
            flatShading
          />
        </mesh>
        <lineSegments geometry={geometries.innerEdges}>
          <lineBasicMaterial color={palette.edgeColor} transparent opacity={isDark ? 0.72 : 0.42} />
        </lineSegments>
      </group>

      {/* Outer counter-rotating wireframe lattice + subtle smoked glass + instanced energy beads */}
      <group ref={latticeRef}>
        <mesh geometry={geometries.outerGlass}>
          <meshPhysicalMaterial
            color={palette.glassColor}
            transparent
            opacity={palette.glassOpacity}
            roughness={0.28}
            metalness={0.15}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>

        <mesh geometry={geometries.outerLattice}>
          <meshBasicMaterial
            color={palette.wireColor}
            wireframe
            transparent
            opacity={palette.wireOpacity}
          />
        </mesh>

        <instancedMesh
          ref={nodesRef}
          args={[geometries.nodeBead, null, geometries.vertices.length]}
        >
          <meshStandardMaterial
            color={palette.beadColor}
            emissive={palette.beadColor}
            emissiveIntensity={palette.beadEmissive}
            roughness={0.2}
            metalness={0.65}
          />
        </instancedMesh>
      </group>

      {/* Segmented metallic gyroscopic torus arcs */}
      <group rotation={[Math.PI * 0.36, -0.32, 0.15]}>
        <mesh ref={arcARef} geometry={geometries.arcA}>
          <meshStandardMaterial
            color={palette.arcA}
            emissive={palette.arcA}
            emissiveIntensity={isDark ? 0.95 : 0.16}
            metalness={0.82}
            roughness={0.22}
          />
        </mesh>
      </group>

      <group rotation={[Math.PI * 0.62, 0.46, -0.2]}>
        <mesh ref={arcBRef} geometry={geometries.arcB}>
          <meshStandardMaterial
            color={palette.arcB}
            emissive={palette.arcB}
            emissiveIntensity={isDark ? 0.72 : 0.12}
            metalness={0.85}
            roughness={0.26}
          />
        </mesh>
      </group>

      <group rotation={[Math.PI * 0.49, 0.08, 0]}>
        <mesh ref={arcCRef} geometry={geometries.arcC}>
          <meshStandardMaterial
            color={palette.arcC}
            transparent
            opacity={isDark ? 0.55 : 0.35}
            metalness={0.8}
            roughness={0.32}
          />
        </mesh>
      </group>
    </group>
  )
}
