import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Cpu, GraduationCap, Mail, MapPin } from 'lucide-react'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { profile } from '../data/profile.js'
import { useMediaQuery } from '../hooks/useMediaQuery.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { gsap } from '../lib/gsapConfig.js'

const easeCinematic = [0.22, 1, 0.36, 1]

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const enableTilt = isFinePointer && !prefersReducedMotion

  const sectionRef = useRef(null)
  const titleParallaxRef = useRef(null)
  const portraitTiltRef = useRef(null)
  const [portraitFailed, setPortraitFailed] = useState(false)

  const heroImgSrc = profile.heroPhoto || profile.photo
  const hasHeroPhoto = Boolean(heroImgSrc && heroImgSrc.trim()) && !portraitFailed

  // GSAP vertical depth parallax on a dedicated wrapper node (One-Owner transform rule)
  useEffect(() => {
    const section = sectionRef.current
    const titleWrap = titleParallaxRef.current
    if (!section || !titleWrap || prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.to(titleWrap, {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  // Cursor-reactive 3D micro-tilt on the hero portrait stage
  useEffect(() => {
    if (!enableTilt) return undefined
    const section = sectionRef.current
    const frame = portraitTiltRef.current
    if (!section || !frame) return undefined

    const onMove = (event) => {
      const rect = section.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      frame.style.transform = `perspective(1200px) rotateY(${(px * 7.5).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg) translate3d(${(px * 10).toFixed(1)}px, ${(py * 6).toFixed(1)}px, 0)`
    }

    const onLeave = () => {
      frame.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)'
    }

    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerleave', onLeave)
    return () => {
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [enableTilt])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-x-clip pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-0"
    >
      {/* Subtle scrim behind left typography column so display type stays razor-legible in both themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 62% at 22% 48%, color-mix(in srgb, var(--bg-primary) 72%, transparent), transparent 76%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 px-6 sm:px-8 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-4 lg:px-10">
        {/* Layer 2 Left — Editorial Display Typography & Actions */}
        <div ref={titleParallaxRef} className="relative z-20 lg:col-span-6 xl:col-span-6 flex flex-col items-start lg:py-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: easeCinematic }}
            className="flex flex-wrap items-center gap-2"
          >
            <Badge variant="accent" dot>
              B.Tech IT • 2nd Year
            </Badge>
            <Badge variant="neutral">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Salem, India
            </Badge>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: easeCinematic }}
            className="hero-display mt-5 text-[var(--text-primary)] drop-shadow-[0_6px_32px_rgba(0,0,0,0.35)]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: easeCinematic }}
            className="mt-5 font-mono text-xs sm:text-[13px] tracking-[0.08em] uppercase text-[var(--accent-primary-ink)]"
          >
            {profile.role}
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: easeCinematic }}
            className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: easeCinematic }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollToSection('projects')}
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('contact')}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </Button>
          </motion.div>

          {/* Grounded College Line */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-9 flex items-center gap-2.5 border-t border-[var(--glass-border)] pt-5 text-xs sm:text-sm text-[var(--text-secondary)]"
          >
            <GraduationCap
              className="h-4 w-4 shrink-0 text-[var(--accent-primary-ink)]"
              aria-hidden="true"
            />
            <span>{profile.education.college}</span>
          </motion.div>
        </div>

        {/* Layer 2 Right — Edge-Masked Crimson-Blazer Portrait + Layer 3 Telemetry Chips */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: easeCinematic }}
          className="relative z-10 lg:col-span-6 xl:col-span-6 flex items-end justify-center lg:self-end lg:pt-20"
        >
          <div className="relative w-full max-w-[430px] sm:max-w-[480px] lg:max-w-[540px] xl:max-w-[590px]">
            {/* Ambient studio crimson glow ring directly behind blazer shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 top-[12%] bottom-[8%] rounded-full blur-[90px] opacity-75"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, var(--radial-glow-primary) 0%, var(--radial-glow-secondary) 48%, transparent 74%)',
              }}
            />

            {/* Tilted portrait stage */}
            <div
              ref={portraitTiltRef}
              style={{
                transition: 'transform 220ms var(--ease-cinematic)',
              }}
              className="relative will-change-transform"
            >
              <div className="hero-portrait-rim relative aspect-[3/4] w-full overflow-hidden rounded-[2rem]">
                {hasHeroPhoto ? (
                  <img
                    src={heroImgSrc}
                    alt={profile.heroPhotoAlt || profile.name}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    onError={() => setPortraitFailed(true)}
                    className="hero-portrait-mask h-full w-full select-none object-cover object-top origin-top scale-[1.08]"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={profile.heroPhotoAlt || profile.name}
                    className="glass-panel flex h-full w-full items-center justify-center rounded-[2rem] border border-[var(--glass-border-accent)]"
                  >
                    <span className="font-display text-7xl font-bold tracking-[-0.04em] text-[var(--accent-primary-ink)]">
                      {profile.initials}
                    </span>
                  </div>
                )}

                {/* Soft bottom obsidian melt so portrait blends seamlessly into the perspective grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
                  style={{
                    background:
                      'linear-gradient(to top, var(--bg-primary) 6%, color-mix(in srgb, var(--bg-primary) 55%, transparent) 42%, transparent 100%)',
                  }}
                />
              </div>

              {/* Layer 3 — Floating Minimal Glass Telemetry Chips (strictly verified info, away from face) */}
              <div className="pointer-events-none absolute top-[12%] -right-1 sm:right-2 hidden sm:flex items-center gap-2 rounded-full border border-[var(--glass-border-accent)] bg-[var(--glass-bg-strong)] px-3.5 py-2 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
                <Cpu className="h-3.5 w-3.5 text-[var(--accent-primary-ink)]" aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium text-[var(--text-primary)]">
                  Full Stack • AI
                </span>
              </div>

              <div className="pointer-events-none absolute bottom-[12%] left-2 sm:-left-4 flex items-center gap-2.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-4 py-2.5 backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.42)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent-primary-glow)] shadow-[0_0_10px_var(--accent-primary-glow)]"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    B.Tech IT • 2nd Year
                  </p>
                  <p className="text-xs font-medium text-[var(--text-primary)]">
                    Salem, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
