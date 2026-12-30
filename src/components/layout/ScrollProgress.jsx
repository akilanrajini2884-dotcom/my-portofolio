import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      data-print-hide="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[var(--accent-deep)] via-[var(--accent-primary)] to-[var(--accent-primary-glow)] shadow-[0_0_12px_rgba(255,46,76,0.55)] pointer-events-none no-print"
    />
  )
}
