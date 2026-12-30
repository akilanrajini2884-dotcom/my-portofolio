import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../../data/profile.js'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'

const SESSION_KEY = 'akilan-preloader-seen'

function hasSeenPreloader() {
  if (typeof window === 'undefined') return true
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function Preloader() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !hasSeenPreloader())

  useEffect(() => {
    if (!visible) return undefined

    if (prefersReducedMotion) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore storage errors
      }
      setVisible(false)
      return undefined
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore storage errors
      }
      setVisible(false)
    }, 900)

    return () => window.clearTimeout(timer)
  }, [visible, prefersReducedMotion])

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="portfolio-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          data-print-hide="true"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[var(--bg-primary)] px-6 no-print"
          role="status"
          aria-label={`Loading ${profile.name} portfolio`}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <span className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[var(--text-primary)]">
              {profile.name}
            </span>
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[var(--glass-border)]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-[var(--accent-primary)]"
              />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
              Initializing interface
            </span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
