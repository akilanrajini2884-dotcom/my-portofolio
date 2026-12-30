import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, GitBranch, PlusCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionReveal } from '../components/motion/SectionReveal.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { ProjectVisual } from '../components/ui/ProjectVisual.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { TiltGlassCard } from '../components/ui/TiltGlassCard.jsx'
import {
  additionalProjects,
  featuredProjects,
  projectCategories,
  projects,
} from '../data/projects.js'
import { cn } from '../lib/cn.js'

function normalizeFirstScreenshot(screenshots, fallbackAlt) {
  if (!Array.isArray(screenshots) || screenshots.length === 0) return null
  const first = screenshots[0]
  if (typeof first === 'string' && first.trim()) {
    return { src: first.trim(), alt: fallbackAlt }
  }
  if (first && typeof first === 'object' && typeof first.src === 'string' && first.src.trim()) {
    return { src: first.src.trim(), alt: first.alt || fallbackAlt }
  }
  return null
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showAdditional, setShowAdditional] = useState(false)

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    // Automatically expand additional projects if the chosen category has no featured entries
    if (category !== 'All') {
      const hasFeaturedMatch = featuredProjects.some((p) => p.category === category)
      if (!hasFeaturedMatch) {
        setShowAdditional(true)
      }
    }
  }

  const visibleProjects = useMemo(() => {
    const pool = showAdditional ? projects : featuredProjects
    if (selectedCategory === 'All') return pool
    return pool.filter((project) => project.category === selectedCategory)
  }, [selectedCategory, showAdditional])

  const projectIndexMap = useMemo(() => {
    const map = new Map()
    projects.forEach((project, idx) => {
      map.set(project.slug, String(idx + 1).padStart(2, '0'))
    })
    return map
  }, [])

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-[var(--glass-border)] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-10">
        <SectionReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="03"
            eyebrow="Projects"
            title="Selected builds & prototypes"
            description="Showing the 4 core featured projects by default. Explore additional prototypes or open any build for its full case study."
          />

          <Button
            variant={showAdditional ? 'outline' : 'secondary'}
            size="sm"
            onClick={() => {
              const next = !showAdditional
              setShowAdditional(next)
              if (
                !next &&
                selectedCategory !== 'All' &&
                !featuredProjects.some((p) => p.category === selectedCategory)
              ) {
                setSelectedCategory('All')
              }
            }}
            aria-pressed={showAdditional}
            className="self-start lg:self-auto"
          >
            <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {showAdditional
              ? 'Show Core 4 Only'
              : `Show All Projects (${projects.length})`}
          </Button>
        </SectionReveal>

        {/* Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {projectCategories.map((category) => {
            const isActive = selectedCategory === category
            const poolForCount = showAdditional ? projects : featuredProjects
            const count =
              category === 'All'
                ? poolForCount.length
                : poolForCount.filter((p) => p.category === category).length
            const existsInAll =
              category === 'All' || projects.some((p) => p.category === category)

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  'relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.04em] transition-colors cursor-pointer',
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--glass-border)] hover:border-[var(--glass-border-accent)]'
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-primary)] shadow-[0_0_20px_rgba(225,29,72,0.35)]"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  {existsInAll ? (
                    <span className={cn('opacity-80', isActive ? 'text-white' : '')}>
                      ({count === 0 && !showAdditional ? `+${additionalProjects.filter((p) => p.category === category).length}` : count})
                    </span>
                  ) : null}
                </span>
              </button>
            )
          })}
        </div>

        {/* Project Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const firstShot = normalizeFirstScreenshot(
                project.screenshots,
                `${project.title} screenshot`
              )
              const hasRepo = Boolean(project.repoUrl && project.repoUrl.trim())
              const hasLive = Boolean(project.liveUrl && project.liveUrl.trim())

              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full"
                >
                  <TiltGlassCard
                    padding="md"
                    maxTilt={4}
                    className="group scanline-hover flex h-full w-full flex-col"
                    innerClassName="flex h-full w-full flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-5">
                      {/* Visual: verified screenshot if present, otherwise honest Architecture Preview */}
                      <Link
                        to={`/projects/${project.slug}`}
                        aria-label={`Open ${project.title} case study`}
                        className="block rounded-2xl focus-visible:outline-2"
                      >
                        {firstShot ? (
                          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-elevated)]">
                            <img
                              src={firstShot.src}
                              alt={firstShot.alt}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                        ) : (
                          <ProjectVisual project={project} variant="compact" />
                        )}
                      </Link>

                      {/* Header & Badges */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant={project.featured ? 'accent' : 'blue'}>
                              {project.category}
                            </Badge>
                            <Badge variant="neutral">{project.status}</Badge>
                          </div>
                          <span className="font-mono text-xs text-[var(--text-secondary)]">
                            {projectIndexMap.get(project.slug)}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold tracking-[-0.025em]">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="transition-colors hover:text-[var(--accent-primary-ink)]"
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Stack Chips */}
                      <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
                        {project.techStack.slice(0, 5).map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[var(--glass-border)] bg-[var(--bg-elevated)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-border)] pt-4">
                      <Button variant="ghost" size="sm" to={`/projects/${project.slug}`} className="-ml-2 text-[var(--text-primary)] hover:text-[var(--accent-primary-ink)]">
                        Read Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>

                      {(hasRepo || hasLive) ? (
                        <div className="flex items-center gap-2">
                          {hasRepo ? (
                            <Button
                              variant="outline"
                              size="icon"
                              href={project.repoUrl}
                              external
                              aria-label={`${project.title} source repository`}
                              title="Source Repository"
                            >
                              <GitBranch className="h-4 w-4" aria-hidden="true" />
                            </Button>
                          ) : null}
                          {hasLive ? (
                            <Button
                              variant="outline"
                              size="icon"
                              href={project.liveUrl}
                              external
                              aria-label={`${project.title} live deployment`}
                              title="Live Demo"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </Button>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </TiltGlassCard>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom hint for additional projects */}
        {!showAdditional && additionalProjects.length > 0 ? (
          <div className="mt-10 flex justify-center">
            <Button
              variant="outline"
              size="md"
              onClick={() => setShowAdditional(true)}
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              View {additionalProjects.length} Additional Projects
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
