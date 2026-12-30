import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useLocation } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext.jsx'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import { HeroScene } from './HeroScene.jsx'
import { ThreeErrorBoundary } from './ThreeErrorBoundary.jsx'
import { WebGLFallback } from './WebGLFallback.jsx'

function supportsWebGL() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

/**
 * Single shared fixed ambient WebGL backdrop mounted once behind the entire app.
 * - Lazy-loaded after hero typography paints
 * - Pauses rendering when the browser tab is hidden (document.hidden)
 * - Handles webglcontextlost recovery gracefully
 * - Falls back to pure CSS/SVG Crimson Obsidian grid for reduced motion / no WebGL
 */
export default function BackgroundCanvas() {
  const { isDark } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const location = useLocation()
  const isHome = location.pathname === '/'

  const [webglReady, setWebglReady] = useState(() => supportsWebGL())
  const [contextLost, setContextLost] = useState(false)
  const [tabVisible, setTabVisible] = useState(
    () => (typeof document === 'undefined' ? true : !document.hidden)
  )

  const scrollProgressRef = useRef(0)
  const scrollVelocityRef = useRef(0)
  const lastScrollRef = useRef(0)
  const lastTimeRef = useRef(0)

  // Normalized page scroll + velocity tracking without React re-renders
  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      const currentY = window.scrollY
      const now = performance.now()
      const dt = Math.max(16, now - lastTimeRef.current)

      scrollProgressRef.current = Math.min(1, Math.max(0, currentY / maxScroll))
      scrollVelocityRef.current = ((currentY - lastScrollRef.current) / dt) * 16

      lastScrollRef.current = currentY
      lastTimeRef.current = now
    }

    lastScrollRef.current = window.scrollY
    lastTimeRef.current = performance.now()
    updateScroll()

    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [location.pathname])

  // Pause WebGL frameloop while tab is hidden
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  if (!webglReady || contextLost || prefersReducedMotion) {
    return (
      <div
        data-print-hide="true"
        className="ambient-canvas-layer pointer-events-none fixed inset-0 z-0 no-print"
      >
        <WebGLFallback />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      data-print-hide="true"
      className="ambient-canvas-layer pointer-events-none fixed inset-0 z-0 overflow-hidden no-print"
    >
      <ThreeErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={tabVisible ? 'always' : 'demand'}
          camera={{ position: [0, 1.05, 7.4], fov: 44, near: 0.1, far: 80 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement
            const handleLost = (event) => {
              event.preventDefault()
              setContextLost(true)
            }
            const handleRestored = () => {
              setContextLost(false)
              setWebglReady(true)
            }
            canvas.addEventListener('webglcontextlost', handleLost, false)
            canvas.addEventListener('webglcontextrestored', handleRestored, false)
          }}
        >
          <HeroScene
            isDark={isDark}
            scrollProgressRef={scrollProgressRef}
            scrollVelocityRef={scrollVelocityRef}
            isHome={isHome}
          />
        </Canvas>
      </ThreeErrorBoundary>

      {/* Soft vertical vignette for razor-sharp foreground text legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 86% 78% at 50% 42%, transparent 32%, rgba(7, 7, 9, 0.72) 100%)'
            : 'radial-gradient(ellipse 86% 78% at 50% 42%, transparent 45%, rgba(248, 248, 250, 0.58) 100%)',
        }}
      />
    </div>
  )
}
