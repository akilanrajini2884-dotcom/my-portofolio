import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const EMBER_COUNT = 190

/**
 * GPU-instanced floating crimson embers & warm-white dust motes drifting across
 * foreground and background depth layers with sinusoidal parallax.
 */
export function FloatingEmbers({ isDark = true, scrollProgressRef }) {
  const meshRef = useRef(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const geometry = useMemo(() => new THREE.OctahedronGeometry(0.036, 0), [])

  const particles = useMemo(() => {
    const list = []
    for (let i = 0; i < EMBER_COUNT; i += 1) {
      // Deterministic pseudo-random distribution (pure/repeatable across renders)
      const seedA = Math.sin(i * 12.9898) * 43758.5453
      const seedB = Math.sin(i * 78.233) * 24634.6345
      const seedC = Math.sin(i * 39.425) * 19283.4712
      const rx = seedA - Math.floor(seedA)
      const ry = seedB - Math.floor(seedB)
      const rz = seedC - Math.floor(seedC)

      list.push({
        baseX: (rx - 0.5) * 22,
        baseY: (ry - 0.5) * 13,
        baseZ: (rz - 0.5) * 14 - 1.5,
        speed: 0.25 + (i % 7) * 0.08,
        phase: rx * Math.PI * 2,
        scale: 0.45 + rz * 1.15,
        isWarmWhite: i % 5 === 0,
      })
    }
    return list
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  // Update instance colors on theme change
  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const emberColor = new THREE.Color(isDark ? '#FF2E4C' : '#BE123C')
    const deepColor = new THREE.Color(isDark ? '#DC2626' : '#E11D48')
    const dustColor = new THREE.Color(isDark ? '#FFE4E6' : '#64748B')

    particles.forEach((p, idx) => {
      const c = p.isWarmWhite ? dustColor : idx % 2 === 0 ? emberColor : deepColor
      mesh.setColorAt(idx, c)
    })
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true
    }
  }, [isDark, particles])

  useFrame((state) => {
    const mesh = meshRef.current
    if (!mesh) return
    const t = state.clock.elapsedTime
    const scroll = scrollProgressRef?.current ?? 0
    const px = state.pointer.x * 0.45
    const py = state.pointer.y * 0.3

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i]
      const depthFactor = 0.4 + (p.baseZ + 8.5) / 14

      const y = ((p.baseY + t * p.speed * 0.55 + scroll * 4.5 + 7.5) % 15) - 7.5
      const x = p.baseX + Math.sin(t * 0.4 + p.phase) * 0.38 + px * depthFactor
      const z = p.baseZ + Math.cos(t * 0.3 + p.phase) * 0.28 + py * 0.2

      dummy.position.set(x, y, z)
      dummy.rotation.set(t * 0.4 + p.phase, t * 0.55, 0)
      dummy.scale.setScalar(p.scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }

    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[geometry, null, EMBER_COUNT]}>
      <meshBasicMaterial
        transparent
        opacity={isDark ? 0.68 : 0.38}
        toneMapped={false}
      />
    </instancedMesh>
  )
}
