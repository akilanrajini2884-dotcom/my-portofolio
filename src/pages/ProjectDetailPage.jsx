import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  ImageOff,
  Maximize2,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { GlassCard } from '../components/ui/GlassCard.jsx'
import { ProjectVisual } from '../components/ui/ProjectVisual.jsx'
import { ScreenshotLightbox } from '../components/ui/ScreenshotLightbox.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { getProjectBySlug, projects } from '../data/projects.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import NotFoundPage from './NotFoundPage.jsx'

function normalizeScreenshots(screenshots, title) {
  if (!Array.isArray(screenshots)) return []
  return screenshots
    .map((entry, idx) => {
      if (typeof entry === 'string' && entry.trim()) {
        return {
          src: entry.trim(),
          alt: `${title} screenshot ${idx + 1}`,
          caption: `${title} — View ${idx + 1}`,
        }
      }
      if (entry && typeof entry === 'object' && typeof entry.src === 'string' && entry.src.trim()) {
        return {
          src: entry.src.trim(),
          alt: entry.alt || `${title} screenshot ${idx + 1}`,
          caption: entry.caption || '',
        }
      }
      return null
    })
    .filter(Boolean)
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useEffect(() => {
    setLightboxIndex(null)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [slug])

  useDocumentMeta({
    title: project ? project.title : 'Project Not Found',
    description: project ? project.tagline : 'Requested project case study was not found.',
  })

  const screenshots = useMemo(
    () => (project ? normalizeScreenshots(project.screenshots, project.title) : []),
    [project]
  )

  if (!project) {
    return (
      <NotFoundPage
        eyebrow="Case Study Not Found"
        title="Project not found"
        description="No verified project matches this URL slug. Browse the featured builds to open an existing case study."
        backTo="/#projects"
        backLabel="Back to Projects"
      />
    )
  }

  const currentIdx = projects.findIndex((item) => item.slug === project.slug)
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length]
  const nextProject = projects[(currentIdx + 1) % projects.length]
  const hasRepo = Boolean(project.repoUrl && project.repoUrl.trim())
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim())
  const hasRealScreenshots = screenshots.length > 0

  return (
    <main
      id="main-content"
      className="mx-auto min-h-[85svh] max-w-[1360px] px-6 pt-28 pb-24 sm:px-8 sm:pt-32 lg:px-10"
    >
      <Button variant="ghost" size="sm" to="/#projects" className="mb-8 -ml-2">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Button>

      {/* Case Study Header */}
      <GlassCard padding="lg" elevated>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={project.featured ? 'accent' : 'blue'}>
              {project.category}
            </Badge>
            <Badge variant="neutral">{project.status}</Badge>
            {project.year ? <Badge variant="neutral">{project.year}</Badge> : null}
            {!project.featured ? <Badge variant="neutral">Additional Build</Badge> : null}
          </div>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            CASE STUDY / {String(currentIdx + 1).padStart(2, '0')}
          </span>
        </div>

        <h1 className="mt-6 font-display text-[clamp(2.1rem,5.5vw,4.2rem)] font-bold leading-[1.04] tracking-[-0.035em]">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
          {project.tagline}
        </p>

        {/* External Links (gracefully hidden when empty) */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--glass-border)] pt-6">
          {hasLive ? (
            <Button variant="primary" size="md" href={project.liveUrl} external>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </Button>
          ) : null}
          {hasRepo ? (
            <Button variant="secondary" size="md" href={project.repoUrl} external>
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              Source Code
            </Button>
          ) : null}
          {!hasLive && !hasRepo ? (
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              Repository and live deployment links are not yet published for this project.
            </p>
          ) : null}
        </div>
      </GlassCard>

      {/* Problem & Solution */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <GlassCard padding="lg" className="flex flex-col gap-3">
          <p className="font-mono-label text-[var(--accent-primary-ink)]">01 / Problem</p>
          <p className="text-[var(--text-secondary)] leading-relaxed">{project.problem}</p>
        </GlassCard>
        <GlassCard padding="lg" className="flex flex-col gap-3">
          <p className="font-mono-label text-[var(--accent-secondary)]">02 / Solution</p>
          <p className="text-[var(--text-secondary)] leading-relaxed">{project.solution}</p>
        </GlassCard>
      </div>

      {/* Architecture Flow Preview */}
      <section className="mt-6" aria-label="Architecture flow preview">
        <GlassCard padding="lg">
          <SectionHeader
            index="03"
            eyebrow={hasRealScreenshots ? 'System Architecture' : 'Architecture Preview'}
            title="High-level system flow"
            description={
              hasRealScreenshots
                ? 'Conceptual step-by-step architecture of this project.'
                : 'Honest Architecture Preview generated from project metadata while real application screenshots are pending.'
            }
          />
          <ProjectVisual project={project} variant="detailed" className="mt-6" />
        </GlassCard>
      </section>

      {/* Tech Stack & Key Features */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <GlassCard padding="lg" className="lg:col-span-5">
          <p className="font-mono-label text-[var(--accent-secondary)]">04 / Tech Stack</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-xl border border-[var(--glass-border-hover)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard padding="lg" className="lg:col-span-7">
          <p className="font-mono-label text-[var(--accent-primary-ink)]">05 / Key Features</p>
          <ul className="mt-5 space-y-3">
            {project.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-ink)]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      {/* Screenshots Gallery */}
      <section className="mt-6" aria-label="Screenshots gallery">
        <GlassCard padding="lg">
          <SectionHeader
            index="06"
            eyebrow="Gallery"
            title="Screenshots"
            description={
              hasRealScreenshots
                ? 'Select any screenshot to open the keyboard-accessible lightbox viewer.'
                : 'No verified screenshots have been uploaded for this build yet.'
            }
          />

          {hasRealScreenshots ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {screenshots.map((shot, idx) => (
                <button
                  key={`${shot.src}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] text-left transition-all hover:border-[var(--glass-border-hover)] cursor-pointer"
                  aria-label={`Inspect ${shot.alt}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                    <span className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                      {shot.caption || shot.alt}
                    </span>
                    <Maximize2
                      className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary-ink)]"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-dashed border-[var(--glass-border-hover)] bg-[var(--bg-elevated)]/60 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--bg-primary)] text-[var(--text-secondary)]">
                  <ImageOff className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    Screenshots pending upload
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Real screenshots will render here with full keyboard lightbox support once
                    added to <code className="font-mono text-[var(--text-primary)]">src/data/projects.js</code>.
                    Refer to the Architecture Preview above in the meantime.
                  </p>
                </div>
              </div>
              <Badge variant="neutral">Honest Placeholder</Badge>
            </div>
          )}
        </GlassCard>
      </section>

      {/* Prev / Next Project Navigation */}
      <nav
        aria-label="Adjacent project case studies"
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <Link
          to={`/projects/${prevProject.slug}`}
          className="glass-panel group flex flex-col gap-1.5 rounded-2xl p-5 transition-all hover:border-[var(--glass-border-hover)] hover:-translate-y-0.5"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            Previous Project
          </span>
          <span className="font-display text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary-ink)]">
            {prevProject.title}
          </span>
        </Link>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="glass-panel group flex flex-col items-end gap-1.5 rounded-2xl p-5 text-right transition-all hover:border-[var(--glass-border-hover)] hover:-translate-y-0.5"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
            Next Project
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary-ink)]">
            {nextProject.title}
          </span>
        </Link>
      </nav>

      {/* Lightbox Modal */}
      <ScreenshotLightbox
        items={screenshots}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        projectTitle={project.title}
      />
    </main>
  )
}
