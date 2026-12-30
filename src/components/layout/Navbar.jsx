import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Moon, Sparkles, Sun, Terminal, X } from 'lucide-react'
import { useOverlay } from '../../context/OverlayContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { navLinks, profile } from '../../data/profile.js'
import { cn } from '../../lib/cn.js'

export function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const {
    isTerminalOpen,
    isChatbotOpen,
    isMobileMenuOpen,
    toggleTerminal,
    toggleChatbot,
    toggleMobileMenu,
    closeAll,
  } = useOverlay()

  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track active section on homepage for crimson indicator dot
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return undefined
    }
    if (typeof IntersectionObserver === 'undefined') return undefined

    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-28% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [location.pathname])

  const handleSectionNavigate = (event, item) => {
    event.preventDefault()
    closeAll()

    if (location.pathname !== '/') {
      navigate(`/#${item.id}`)
      return
    }

    const target = document.getElementById(item.id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      data-print-hide="true"
      className={cn(
        'fixed top-0 left-0 right-0 z-[60] transition-all duration-300 no-print',
        scrolled ? 'py-2.5' : 'py-4'
      )}
    >
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <div
          className={cn(
            'flex w-full items-center justify-between rounded-full border px-3.5 py-2 sm:px-5 transition-all duration-300',
            scrolled
              ? 'glass-panel-strong border-[var(--glass-border-hover)] shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
              : 'glass-panel border-[var(--glass-border)]'
          )}
        >
          {/* Brand */}
          <Link
            to="/"
            onClick={closeAll}
            className="flex items-center gap-2.5 font-display text-sm sm:text-[0.95rem] font-bold tracking-[-0.02em] text-[var(--text-primary)] whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[10px] font-mono font-bold text-white shadow-[0_0_16px_rgba(225,29,72,0.45)]"
            >
              {profile.initials}
            </span>
            <span>{profile.name}</span>
          </Link>

          {/* Desktop Section Nav with active crimson indicator dot */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleSectionNavigate(event, item)}
                  className={cn(
                    'relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors',
                    isActive
                      ? 'text-[var(--text-primary)] bg-[var(--accent-primary-soft)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/70 hover:text-[var(--text-primary)]'
                  )}
                >
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary-glow)] shadow-[0_0_8px_var(--accent-primary-glow)]"
                    />
                  ) : null}
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTerminal}
              aria-pressed={isTerminalOpen}
              aria-label="Open interactive terminal"
              title="Interactive Terminal"
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 sm:px-3 font-mono text-[11px] font-medium transition-all cursor-pointer',
                isTerminalOpen
                  ? 'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-ink)] shadow-[0_0_16px_rgba(225,29,72,0.28)]'
                  : 'border-[var(--glass-border)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--glass-border-accent)] hover:text-[var(--text-primary)] hover:shadow-[0_0_16px_rgba(225,29,72,0.18)]'
              )}
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">CLI</span>
            </button>

            <button
              type="button"
              onClick={toggleChatbot}
              aria-pressed={isChatbotOpen}
              aria-label="Open AI assistant"
              title="AI Portfolio Assistant"
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 sm:px-3 font-mono text-[11px] font-medium transition-all cursor-pointer',
                isChatbotOpen
                  ? 'border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-ink)] shadow-[0_0_16px_rgba(225,29,72,0.28)]'
                  : 'border-[var(--glass-border)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--glass-border-accent)] hover:text-[var(--text-primary)] hover:shadow-[0_0_16px_rgba(225,29,72,0.18)]'
              )}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">AI</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-secondary)] transition-all hover:border-[var(--glass-border-accent)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-primary)] transition-all hover:border-[var(--glass-border-accent)] cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
