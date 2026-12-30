import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Briefcase, GraduationCap, ShieldCheck, Trophy } from 'lucide-react'
import { SectionReveal } from '../components/motion/SectionReveal.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { TiltGlassCard } from '../components/ui/TiltGlassCard.jsx'
import { experience } from '../data/experience.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { cn } from '../lib/cn.js'
import { gsap } from '../lib/gsapConfig.js'

const filterTabs = [
  { id: 'all', label: 'All' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'internship', label: 'Internship' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'certifications', label: 'Certifications' },
]

function buildEntries() {
  const hackathonItems = experience.hackathons.map((item) => ({
    id: item.id,
    category: 'hackathons',
    categoryLabel: 'Hackathon',
    title: item.title,
    organization: item.team || '',
    date: item.date || '',
    status: item.status,
    badgeVariant: item.status === 'Participant' ? 'accent' : 'neutral',
    detail: item.detail,
    tags: [],
    icon: Trophy,
  }))

  const internshipItems = experience.internships.map((item) => ({
    id: item.id,
    category: 'internship',
    categoryLabel: 'Internship',
    title: item.role,
    organization: `${item.organization}, ${item.location}`,
    date: item.date || '',
    status: item.credential,
    badgeVariant: 'blue',
    detail: item.detail,
    tags: [],
    icon: Briefcase,
  }))

  const workshopItems = experience.programs.map((item) => ({
    id: item.id,
    category: 'workshops',
    categoryLabel: 'Workshop / Program',
    title: item.title,
    organization: item.organization,
    date: item.date || '',
    status: 'Program',
    badgeVariant: 'accent',
    detail: item.detail,
    tags: item.topics || [],
    icon: GraduationCap,
  }))

  const certItems = experience.certifications.map((item) => ({
    id: item.id,
    category: 'certifications',
    categoryLabel: item.provider,
    title: item.title,
    organization: item.provider,
    date: '',
    status: item.kind,
    badgeVariant: item.kind === 'Certificate' ? 'blue' : 'neutral',
    detail: `${item.provider} — ${item.kind.toLowerCase()}.`,
    tags: [],
    icon: Award,
  }))

  const platformItems = experience.learningPlatforms.map((item) => ({
    id: item.id,
    category: 'certifications',
    categoryLabel: 'Learning Platform',
    title: item.name,
    organization: 'Continuous Learning',
    date: '',
    status: item.status,
    badgeVariant: 'neutral',
    detail: `Active ${item.status.toLowerCase()} on ${item.name}.`,
    tags: [],
    icon: ShieldCheck,
  }))

  return [
    ...internshipItems,
    ...hackathonItems,
    ...workshopItems,
    ...certItems,
    ...platformItems,
  ]
}

const allEntries = buildEntries()

export function AchievementsSection() {
  const [activeTab, setActiveTab] = useState('all')
  const prefersReducedMotion = useReducedMotion()
  const gridWrapperRef = useRef(null)
  const spineRef = useRef(null)

  useEffect(() => {
    const wrapper = gridWrapperRef.current
    const spine = spineRef.current
    if (!wrapper || !spine || prefersReducedMotion) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top 80%',
            end: 'bottom 65%',
            scrub: true,
          },
        }
      )
    }, wrapper)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const filteredEntries = useMemo(() => {
    if (activeTab === 'all') return allEntries
    return allEntries.filter((entry) => entry.category === activeTab)
  }, [activeTab])

  const counts = useMemo(() => {
    const map = { all: allEntries.length }
    for (const tab of filterTabs) {
      if (tab.id !== 'all') {
        map[tab.id] = allEntries.filter((entry) => entry.category === tab.id).length
      }
    }
    return map
  }, [])

  return (
    <section
      id="achievements"
      className="scroll-mt-24 border-t border-[var(--glass-border)] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-10">
        <SectionReveal>
          <SectionHeader
            index="04"
            eyebrow="Achievements & Experience"
            title="Hackathons, internship & learning"
            description="Verified participation, registrations, internship completion, program coursework, and certifications — labeled honestly with no inflated rankings or awards."
          />
        </SectionReveal>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter experience and achievements"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.04em] transition-colors cursor-pointer',
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--glass-border)] hover:border-[var(--glass-border-accent)]'
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="achievement-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)] shadow-[0_0_20px_rgba(225,29,72,0.35)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{tab.label}</span>
                  <span className={cn('opacity-80', isActive ? 'text-white' : '')}>
                    ({counts[tab.id]})
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Clean Timeline Spine (GSAP-owned) + Card Grid (Framer Motion-owned) */}
        <div ref={gridWrapperRef} className="relative mt-10 sm:pl-7">
          {/* Vertical scroll-drawn timeline spine */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-0 bottom-0 left-1.5 w-px bg-[var(--glass-border)]"
          >
              <div
                ref={spineRef}
                className="h-full w-full origin-top bg-gradient-to-b from-[var(--accent-deep)] via-[var(--accent-primary)] to-[var(--accent-primary-glow)]"
              />
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry) => {
              const Icon = entry.icon
              return (
                <motion.article
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full"
                >
                  <TiltGlassCard
                    padding="md"
                    maxTilt={4}
                    className="flex h-full w-full"
                    innerClassName="flex h-full w-full flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] text-[var(--accent-primary-ink)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <Badge variant={entry.badgeVariant}>{entry.status}</Badge>
                      </div>

                      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        {entry.categoryLabel}
                        {entry.date ? ` · ${entry.date}` : ''}
                      </p>

                      <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
                        {entry.title}
                      </h3>

                      {entry.organization ? (
                        <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">
                          {entry.organization}
                        </p>
                      ) : null}

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {entry.detail}
                      </p>
                    </div>

                    {entry.tags.length > 0 ? (
                      <ul className="flex flex-wrap gap-1.5 border-t border-[var(--glass-border)] pt-3">
                        {entry.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-[var(--glass-border)] bg-[var(--bg-elevated)]/70 px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </TiltGlassCard>
                </motion.article>
              )
            })}
          </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
