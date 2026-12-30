import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { CameraRig } from './CameraRig.jsx'
import { CrimsonNeuralCore } from './CrimsonNeuralCore.jsx'
import { FloatingEmbers } from './FloatingEmbers.jsx'
import { createCrimsonGridMaterial } from './shaders/crimsonGridShader.js'
import { createVolumetricGlowMaterial } from './shaders/volumetricGlowShader.js'

/**
 * Shared 3D composition mounted inside BackgroundCanvas:
 * - Perspective GLSL crimson square grid floor
 * - Additive volumetric backlight aura
 * - Multi-layer CrimsonNeuralCore (positioned diagonally behind hero right)
 * - GPU-instanced floating embers
 * - Scroll + pointer reactive CameraRig
 */
export function HeroScene({ isDark = true, scrollProgressRef, scrollVelocityRef, isHome = true }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const { size } = useThree()

  const gridRef = useRef(null)
  const glowRef = useRef(null)

  const gridMaterial = useMemo(() => createCrimsonGridMaterial(true), [])
  const glowMaterial = useMemo(() => createVolumetricGlowMaterial(true), [])

  useEffect(() => {
    return () => {
      gridMaterial.dispose()
      glowMaterial.dispose()
    }
  }, [gridMaterial, glowMaterial])

  // Theme-reactive shader uniform morphing
  useEffect(() => {
    gridMaterial.uniforms.uBaseColor.value.set(isDark ? '#0A0A0C' : '#E8E9EE')
    gridMaterial.uniforms.uLineColor.value.set(isDark ? '#DC2626' : '#64748B')
    gridMaterial.uniforms.uGlowColor.value.set(isDark ? '#FF2E4C' : '#BE123C')
    gridMaterial.uniforms.uBaseOpacity.value = isDark ? 0.55 : 0.22
    gridMaterial.uniforms.uLineOpacity.value = isDark ? 0.58 : 0.30
    gridMaterial.uniforms.uIsDark.value = isDark ? 1.0 : 0.0

    glowMaterial.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending
    glowMaterial.uniforms.uPrimaryColor.value.set(isDark ? '#E11D48' : '#E11D48')
    glowMaterial.uniforms.uCoreColor.value.set(isDark ? '#FF2E4C' : '#FB7185')
    glowMaterial.uniforms.uDeepColor.value.set(isDark ? '#7F1D1D' : '#FECDD3')
    glowMaterial.uniforms.uOpacity.value = isDark ? (isHome ? 0.54 : 0.28) : isHome ? 0.22 : 0.1
    glowMaterial.needsUpdate = true
  }, [isDark, isHome, gridMaterial, glowMaterial])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const scroll = scrollProgressRef?.current ?? 0
    const velocity = scrollVelocityRef?.current ?? 0

    gridMaterial.uniforms.uTime.value = t
    gridMaterial.uniforms.uScroll.value = scroll
    gridMaterial.uniforms.uScrollVelocity.value = velocity
    gridMaterial.uniforms.uPointer.value.lerp(state.pointer, 0.06)

    glowMaterial.uniforms.uTime.value = t

    if (glowRef.current) {
      const targetGlowY = isHome ? 0.6 - scroll * 1.4 : -0.6
      glowRef.current.position.y = THREE.MathUtils.lerp(glowRef.current.position.y, targetGlowY, 0.06)
    }
  })

  // Keep hero core tucked gracefully behind the crimson-blazer portrait on desktop
  const corePosition = isHome
    ? isDesktop && size.width >= 960
      ? [2.45, 0.25, -2.1]
      : [0.0, -0.35, -3.1]
    : [3.2, 0.8, -5.6]

  const coreScale = isHome ? (isDesktop ? 1.02 : 0.72) : 0.65

  return (
    <>
      <CameraRig scrollProgressRef={scrollProgressRef} enablePointer={isFinePointer} />

      {/* Studio rim lighting */}
      <ambientLight intensity={isDark ? 0.42 : 0.95} />
      <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.9 : 2.2} color="#FFFFFF" />
      <pointLight
        position={[3.5, 2.2, -1]}
        intensity={isDark ? 28 : 12}
        distance={16}
        color={isDark ? '#FF2E4C' : '#E11D48'}
      />
      <pointLight
        position={[-4, -1.5, 2]}
        intensity={isDark ? 16 : 8}
        distance={14}
        color={isDark ? '#7F1D1D' : '#F43F5E'}
      />

      {/* Layer 0: Infinite perspective glowing square grid */}
      <mesh
        ref={gridRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.35, -4.5]}
        material={gridMaterial}
      >
        <planeGeometry args={[52, 48, 72, 72]} />
      </mesh>

      {/* Layer 0.5: Additive volumetric crimson backlight aura */}
      <mesh
        ref={glowRef}
        position={isDesktop ? [2.1, 0.6, -4.2] : [0, 0.3, -4.8]}
        material={glowMaterial}
      >
        <planeGeometry args={[12.5, 11.5]} />
      </mesh>

      {/* Layer 1: Sculptural cyber neural core */}
      <CrimsonNeuralCore
        isDark={isDark}
        scrollProgressRef={scrollProgressRef}
        enablePointer={isFinePointer}
        position={corePosition}
        scale={coreScale}
      />

      {/* Layer 1.5 / Foreground: GPU-instanced drifting embers */}
      <FloatingEmbers isDark={isDark} scrollProgressRef={scrollProgressRef} />
    </>
  )
}
