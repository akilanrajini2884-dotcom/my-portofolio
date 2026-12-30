import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion.js'

const easeCinematic = [0.22, 1, 0.36, 1]

/**
 * Reusable scroll-triggered entrance wrapper using Framer Motion only.
 * Never attach GSAP transform tweens directly to this same DOM node.
 */
export function SectionReveal({
  children,
  delay = 0,
  y = 20,
  className,
  amount = 0.12,
}) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.55, delay, ease: easeCinematic }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
