import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/**
 * Accessible lightbox modal for verified project screenshots.
 * Supports Escape to close, ArrowLeft/ArrowRight navigation, focus trapping,
 * body scroll locking, and focus restoration to the opener element.
 */
export function ScreenshotLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  projectTitle,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const closeButtonRef = useRef(null)
  const dialogRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    previousFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 20)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        event.preventDefault()
        onChangeIndex((activeIndex + 1) % items.length)
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        event.preventDefault()
        onChangeIndex((activeIndex - 1 + items.length) % items.length)
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex])

  const currentItem = isOpen ? items[activeIndex] : null

  return (
    <AnimatePresence>
      {isOpen && currentItem ? (
        <motion.div
          key="screenshot-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 p-4 sm:p-8 backdrop-blur-md no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot ${activeIndex + 1} of ${items.length}`}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel-strong relative flex w-full max-w-5xl flex-col gap-4 rounded-2xl p-4 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary-ink)]">
                  {projectTitle} · {activeIndex + 1} / {items.length}
                </p>
                {currentItem.caption ? (
                  <p className="truncate text-sm text-[var(--text-secondary)]">
                    {currentItem.caption}
                  </p>
                ) : null}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close screenshot viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border-hover)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[72svh] items-center justify-center overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--bg-primary)]">
              <img
                src={currentItem.src}
                alt={currentItem.alt}
                className="max-h-[72svh] w-auto max-w-full object-contain"
              />

              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border-hover)] bg-[var(--glass-bg-strong)] text-[var(--text-primary)] hover:scale-105 transition-transform cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border-hover)] bg-[var(--glass-bg-strong)] text-[var(--text-primary)] hover:scale-105 transition-transform cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <p className="text-center font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--text-secondary)]">
              Use Arrow keys to navigate · Press Esc to close
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
