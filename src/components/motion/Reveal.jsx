import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import { gsap } from '../../lib/gsapConfig.js'

/**
 * GSAP + ScrollTrigger reveal wrapper with strict gsap.context() cleanup.
 * Owns its own wrapper DOM node so GSAP never conflicts with Framer Motion transforms.
 */
export function Reveal({
  children,
  y = 24,
  duration = 0.7,
  delay = 0,
  start = 'top 86%',
  className,
}) {
  const containerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const el = containerRef.current
    if (!el || prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [y, duration, delay, start, prefersReducedMotion])

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
