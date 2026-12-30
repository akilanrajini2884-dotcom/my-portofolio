import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const OverlayContext = createContext(null)

/**
 * Coordinates interactive overlays so Mobile Menu, Terminal, and AI Chatbot
 * never overlap awkwardly and respond cleanly to the Escape key.
 */
export function OverlayProvider({ children }) {
  const [activeOverlay, setActiveOverlay] = useState(null) // 'terminal' | 'chatbot' | 'mobile-menu' | null

  const closeAll = useCallback(() => setActiveOverlay(null), [])
  const openTerminal = useCallback(() => setActiveOverlay('terminal'), [])
  const openChatbot = useCallback(() => setActiveOverlay('chatbot'), [])
  const openMobileMenu = useCallback(() => setActiveOverlay('mobile-menu'), [])

  const toggleTerminal = useCallback(() => {
    setActiveOverlay((prev) => (prev === 'terminal' ? null : 'terminal'))
  }, [])

  const toggleChatbot = useCallback(() => {
    setActiveOverlay((prev) => (prev === 'chatbot' ? null : 'chatbot'))
  }, [])

  const toggleMobileMenu = useCallback(() => {
    setActiveOverlay((prev) => (prev === 'mobile-menu' ? null : 'mobile-menu'))
  }, [])

  useEffect(() => {
    if (!activeOverlay) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeAll()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [activeOverlay, closeAll])

  // Lock background scrolling when mobile menu is open
  useEffect(() => {
    if (activeOverlay !== 'mobile-menu') return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [activeOverlay])

  const value = useMemo(
    () => ({
      activeOverlay,
      isTerminalOpen: activeOverlay === 'terminal',
      isChatbotOpen: activeOverlay === 'chatbot',
      isMobileMenuOpen: activeOverlay === 'mobile-menu',
      openTerminal,
      openChatbot,
      openMobileMenu,
      toggleTerminal,
      toggleChatbot,
      toggleMobileMenu,
      closeAll,
    }),
    [
      activeOverlay,
      openTerminal,
      openChatbot,
      openMobileMenu,
      toggleTerminal,
      toggleChatbot,
      toggleMobileMenu,
      closeAll,
    ]
  )

  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
}

export function useOverlay() {
  const context = useContext(OverlayContext)
  if (!context) {
    throw new Error('useOverlay must be used within an OverlayProvider')
  }
  return context
}
