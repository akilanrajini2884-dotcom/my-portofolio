import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CustomCursor } from './components/interactive/CustomCursor.jsx'
import { OverlayHost } from './components/interactive/OverlayHost.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { MobileMenu } from './components/layout/MobileMenu.jsx'
import { Navbar } from './components/layout/Navbar.jsx'
import { Preloader } from './components/layout/Preloader.jsx'
import { ScrollProgress } from './components/layout/ScrollProgress.jsx'
import { WebGLFallback } from './components/three/WebGLFallback.jsx'
import { OverlayProvider } from './context/OverlayContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { useReducedMotion } from './hooks/useReducedMotion.js'
import HomePage from './pages/HomePage.jsx'

const BackgroundCanvas = lazy(() => import('./components/three/BackgroundCanvas.jsx'))
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage.jsx'))
const ResumePage = lazy(() => import('./pages/ResumePage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function DeferredBackdrop() {
  const prefersReducedMotion = useReducedMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return undefined

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 450 })
      return () => window.cancelIdleCallback(id)
    }

    const timer = window.setTimeout(() => setReady(true), 160)
    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  if (!ready || prefersReducedMotion) {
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
    <Suspense
      fallback={
        <div
          data-print-hide="true"
          className="ambient-canvas-layer pointer-events-none fixed inset-0 z-0 no-print"
        >
          <WebGLFallback />
        </div>
      }
    >
      <BackgroundCanvas />
    </Suspense>
  )
}

function RouteFallback() {
  return (
    <div className="flex min-h-[60svh] items-center justify-center px-6 pt-28">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
        Loading view...
      </p>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <OverlayProvider>
          <BrowserRouter>
            <a href="#main-content" data-print-hide="true" className="skip-link no-print">
              Skip to content
            </a>
            <DeferredBackdrop />
            <CustomCursor />
            <Preloader />
            <ScrollProgress />
            <Navbar />
            <MobileMenu />
            <OverlayHost />

            <AnimatedRoutes />

            <div data-print-hide="true" className="relative z-10 no-print">
              <Footer />
            </div>
          </BrowserRouter>
        </OverlayProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
