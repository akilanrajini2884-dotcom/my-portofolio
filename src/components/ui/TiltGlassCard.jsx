import { useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'
import { cn } from '../../lib/cn.js'

/**
 * 3D interactive glass card with perspective tilt, dynamic radial crimson cursor
 * spotlight glow, and subtle Z-depth layering. Automatically disables tilt on
 * touch devices and whenever prefers-reduced-motion: reduce is active.
 */
export function TiltGlassCard({
  as: Component = 'div',
  children,
  className,
  innerClassName,
  elevated = false,
  padding = 'md',
  maxTilt = 6,
  ...props
}) {
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const prefersReducedMotion = useReducedMotion()
  const enableTilt = isFinePointer && !prefersReducedMotion

  const cardRef = useRef(null)
  const spotlightRef = useRef(null)

  const paddingClass =
    padding === 'none'
      ? 'p-0'
      : padding === 'sm'
        ? 'p-4 sm:p-5'
        : padding === 'lg'
          ? 'p-7 sm:p-9'
          : 'p-5 sm:p-7'

  const handlePointerMove = (event) => {
    if (!enableTilt) return
    const el = cardRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    const rotateY = (px - 0.5) * maxTilt * 2
    const rotateX = (0.5 - py) * maxTilt * 2

    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`

    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '1'
      spotlightRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, var(--spotlight-color), transparent 68%)`
    }
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (el) {
      el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0'
    }
  }

  return (
    <Component
      ref={cardRef}
      onPointerMove={enableTilt ? handlePointerMove : undefined}
      onPointerLeave={enableTilt ? handlePointerLeave : undefined}
      style={{
        transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)',
        transformStyle: 'preserve-3d',
        transition: 'transform 260ms var(--ease-cinematic), border-color 260ms ease, box-shadow 260ms ease',
      }}
      className={cn(
        elevated ? 'glass-panel-strong' : 'glass-panel',
        'group/tilt relative overflow-hidden rounded-[var(--radius-card)] hover:border-[var(--glass-border-accent)] will-change-transform',
        paddingClass,
        className
      )}
      {...props}
    >
      {/* Dynamic cursor-tracked crimson spotlight */}
      <span
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      {/* Top crimson hairline highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary-glow)]/45 to-transparent opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
      />
      <div
        className={cn('relative z-10 h-full', innerClassName)}
        style={enableTilt ? { transform: 'translateZ(18px)' } : undefined}
      >
        {children}
      </div>
    </Component>
  )
}
