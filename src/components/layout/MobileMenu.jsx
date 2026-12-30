import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sparkles, Sun, Terminal, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useOverlay } from '../../context/OverlayContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { navLinks, profile } from '../../data/profile.js'
import { Button } from '../ui/Button.jsx'

export function MobileMenu() {
  const { isMobileMenuOpen, closeAll, openTerminal, openChatbot } = useOverlay()
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLinkClick = (event, item) => {
    event.preventDefault()
    closeAll()

    if (location.pathname !== '/') {
      navigate(`/#${item.id}`)
      return
    }

    const target = document.getElementById(item.id)
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 120)
    }
  }

  return (
    <AnimatePresence>
      {isMobileMenuOpen ? (
        <motion.div
          key="mobile-menu-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-print-hide="true"
          className="fixed inset-0 z-[80] bg-[var(--bg-primary)]/92 backdrop-blur-2xl lg:hidden no-print"
          role="dialog"
          aria-modal="true"
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full flex-col justify-between px-6 py-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 font-display text-base font-bold tracking-[-0.02em]">
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-primary)] font-mono text-[11px] font-bold text-white shadow-[0_0_16px_rgba(225,29,72,0.4)]"
                >
                  {profile.initials}
                </span>
                <span>{profile.name}</span>
              </div>

              <button
                type="button"
                onClick={closeAll}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border-hover)] text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Links */}
            <nav aria-label="Mobile section navigation" className="flex flex-col gap-2 my-auto py-8">
              {navLinks.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleLinkClick(event, item)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline justify-between border-b border-[var(--glass-border)] py-3.5"
                >
                  <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary-ink)]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {item.index}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Quick Tools */}
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2.5">
                <Button variant="secondary" size="md" onClick={openTerminal}>
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  Terminal
                </Button>
                <Button variant="secondary" size="md" onClick={openChatbot}>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  AI Assistant
                </Button>
              </div>
              <Button variant="outline" size="md" onClick={toggleTheme} className="w-full">
                {isDark ? (
                  <>
                    <Sun className="h-4 w-4" aria-hidden="true" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" aria-hidden="true" />
                    Dark Mode
                  </>
                )}
              </Button>
              <p className="pt-1 text-center font-mono text-[11px] text-[var(--text-secondary)]">
                {profile.location}
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
