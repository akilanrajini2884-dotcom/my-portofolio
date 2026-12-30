import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'

/**
 * Crimson precision cursor enabled strictly on fine-pointer desktop devices
 * and disabled whenever prefers-reduced-motion: reduce is active.
 */
export function CustomCursor() {
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const prefersReducedMotion = useReducedMotion()
  const enabled = isFinePointer && !prefersReducedMotion

  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined

    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return undefined

    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100
    let visible = false
    let rafId = 0

    const updateVisibility = (show) => {
      visible = show
      const opacity = show ? '1' : '0'
      ring.style.opacity = opacity
      dot.style.opacity = opacity
    }

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (!visible) updateVisibility(true)

      const interactive = event.target?.closest?.(
        'a, button, input, textarea, select, [role="tab"], [role="button"]'
      )
      const hovered = Boolean(interactive)
      ring.style.width = hovered ? '46px' : '28px'
      ring.style.height = hovered ? '46px' : '28px'
      ring.style.borderColor = hovered
        ? 'var(--accent-primary-glow)'
        : 'rgba(225, 29, 72, 0.35)'
      ring.style.boxShadow = hovered
        ? '0 0 22px rgba(255, 46, 76, 0.25)'
        : 'none'
    }

    const onLeave = () => updateVisibility(false)

    const animate = () => {
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`

      rafId = window.requestAnimationFrame(animate)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(rafId)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div aria-hidden="true" data-print-hide="true" className="pointer-events-none fixed inset-0 z-[110] no-print">
      <div
        ref={ringRef}
        style={{
          opacity: 0,
          width: '28px',
          height: '28px',
          borderColor: 'rgba(225, 29, 72, 0.35)',
          transition:
            'opacity 180ms ease, width 180ms ease, height 180ms ease, border-color 180ms ease, box-shadow 180ms ease',
        }}
        className="fixed top-0 left-0 rounded-full border will-change-transform"
      />
      <div
        ref={dotRef}
        style={{
          opacity: 0,
          transition: 'opacity 140ms ease',
        }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary-glow)] shadow-[0_0_12px_var(--accent-primary-glow)] will-change-transform"
      />
    </div>
  )
}
