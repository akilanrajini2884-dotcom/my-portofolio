import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Smooth scroll-linked & mouse-linked 3D camera rig using THREE.MathUtils.damp.
 * Keeps camera gliding effortlessly from Hero down through About, Skills,
 * Projects, Achievements, Resume, and Contact.
 */
export function CameraRig({ scrollProgressRef, enablePointer = true }) {
  const { camera } = useThree()

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const scroll = scrollProgressRef?.current ?? 0

    const pointerX = enablePointer ? state.pointer.x * 0.65 : 0
    const pointerY = enablePointer ? state.pointer.y * 0.35 : 0

    // Camera glides slightly upward & pulls back as user scrolls down sections
    const targetX = pointerX - Math.sin(scroll * Math.PI) * 0.45
    const targetY = 1.05 + scroll * 1.15 + pointerY
    const targetZ = 7.4 + scroll * 2.1

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.2, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.2, dt)

    camera.lookAt(
      THREE.MathUtils.damp(0, scroll * -0.4, 3, dt),
      -0.25 - scroll * 0.85,
      -2.2
    )
  })

  return null
}
