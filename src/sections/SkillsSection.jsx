import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Cloud, Code2, Cpu, Database, Layout } from 'lucide-react'
import { SectionReveal } from '../components/motion/SectionReveal.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { TiltGlassCard } from '../components/ui/TiltGlassCard.jsx'
import { skillGroups } from '../data/skills.js'
import { cn } from '../lib/cn.js'

const groupIcons = {
  languages: Code2,
  frontend: Layout,
  'backend-cloud': Cloud,
  'ai-prompt': Cpu,
  'database-tools': Database,
}

const bentoSpans = {
  languages: 'md:col-span-6 lg:col-span-4',
  frontend: 'md:col-span-6 lg:col-span-8',
  'backend-cloud': 'md:col-span-6 lg:col-span-5',
  'ai-prompt': 'md:col-span-6 lg:col-span-4',
  'database-tools': 'md:col-span-12 lg:col-span-3',
}

const filterOptions = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend-cloud', label: 'Backend & Cloud' },
  { id: 'ai-prompt', label: 'AI & Prompt' },
  { id: 'database-tools', label: 'Database & Tools' },
]

export function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState('all')

  const visibleGroups = useMemo(() => {
    if (selectedGroup === 'all') return skillGroups
    return skillGroups.filter((group) => group.id === selectedGroup)
  }, [selectedGroup])

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-[var(--glass-border)] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-10">
        <SectionReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            index="02"
            eyebrow="Skills"
            title="Capability matrix & active stack"
            description="Categorized honestly by core capability and active portfolio stack — strictly without fake percentage bars."
          />

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Badge variant="neutral" dot>
              Core
            </Badge>
            <Badge variant="accent" dot>
              Active / Portfolio Stack
            </Badge>
          </div>
        </SectionReveal>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {filterOptions.map((option) => {
            const isActive = selectedGroup === option.id
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedGroup(option.id)}
                className={cn(
                  'relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.04em] transition-colors cursor-pointer',
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--glass-border)] hover:border-[var(--glass-border-accent)]'
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)] shadow-[0_0_20px_rgba(225,29,72,0.35)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{option.label}</span>
              </button>
            )
          })}
        </div>

        {/* Depth-Layered Capability Matrix */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const Icon = groupIcons[group.id] || Code2
              const hasPortfolioStack = group.items.some((item) => item.group === 'portfolio-stack')
              const coreItems = group.items.filter((item) => item.group !== 'portfolio-stack')
              const stackItems = group.items.filter((item) => item.group === 'portfolio-stack')

              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    selectedGroup === 'all'
                      ? bentoSpans[group.id] || 'md:col-span-6'
                      : 'md:col-span-12'
                  )}
                >
                  <TiltGlassCard
                    padding="lg"
                    maxTilt={4}
                    className="h-full"
                    innerClassName="flex h-full flex-col gap-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-ink)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text-secondary)]">
                            {group.index}
                          </p>
                          <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em]">
                            {group.id === 'languages' ? 'Programming Languages' : group.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {group.description}
                    </p>

                    <div className="mt-auto space-y-4 pt-1">
                      <ul className="flex flex-wrap gap-2" aria-label={`${group.title} core skills`}>
                        {coreItems.map((item) => (
                          <li
                            key={item.name}
                            className="inline-flex flex-col rounded-xl border border-[var(--glass-border)] bg-[var(--bg-surface)]/80 px-3 py-2 transition-colors hover:border-[var(--glass-border-accent)]"
                          >
                            <span className="text-sm font-medium text-[var(--text-primary)] leading-tight">
                              {item.name}
                            </span>
                            {item.note ? (
                              <span className="mt-0.5 font-mono text-[10px] text-[var(--accent-primary-ink)]">
                                {item.note}
                              </span>
                            ) : null}
                          </li>
                        ))}
                      </ul>

                      {hasPortfolioStack ? (
                        <div className="border-t border-[var(--glass-border)] pt-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary-ink)] mb-2.5">
                            Active / Portfolio Stack
                          </p>
                          <ul
                            className="flex flex-wrap gap-2"
                            aria-label={`${group.title} active portfolio stack`}
                          >
                            {stackItems.map((item) => (
                              <li
                                key={item.name}
                                className="inline-flex items-center rounded-full border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent-primary-ink)]"
                              >
                                {item.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </TiltGlassCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
