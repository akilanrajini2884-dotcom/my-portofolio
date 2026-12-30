import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Download, Eye, EyeOff, Printer } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/ui/Button.jsx'
import { experience } from '../data/experience.js'
import { getConfiguredLinks, profile } from '../data/profile.js'
import { additionalProjects, featuredProjects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import { useResumePdfAvailable } from '../hooks/useResumePdfAvailable.js'

function waitForImage(imgEl) {
  if (!imgEl || imgEl.complete) return Promise.resolve()
  return new Promise((resolve) => {
    const done = () => {
      imgEl.removeEventListener('load', done)
      imgEl.removeEventListener('error', done)
      resolve()
    }
    imgEl.addEventListener('load', done, { once: true })
    imgEl.addEventListener('error', done, { once: true })
  })
}

export default function ResumePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const pdfStatus = useResumePdfAvailable(profile.resumePdfUrl)
  const hasRealPdf = pdfStatus === 'available'
  const configuredLinks = getConfiguredLinks()

  // Toggle portrait off for a photo-free ATS resume (defaults to profile.showPhotoOnResume)
  const [showPhoto, setShowPhoto] = useState(() => profile.showPhotoOnResume !== false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const portraitImgRef = useRef(null)
  const hasAutoPrintedRef = useRef(false)

  const hasPhoto = showPhoto && Boolean(profile.photo && profile.photo.trim()) && !photoFailed
  const shouldAutoPrint = searchParams.get('print') === 'true'

  useDocumentMeta({
    title: 'Resume',
    description: `Print-ready A4 resume for ${profile.name} — ${profile.education.degree}, ${profile.education.college}.`,
  })

  // Auto-trigger print dialog once when navigated via /resume?print=true
  useEffect(() => {
    if (!shouldAutoPrint || hasAutoPrintedRef.current) return undefined
    hasAutoPrintedRef.current = true

    let cancelled = false

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve()

    const imgReady = hasPhoto ? waitForImage(portraitImgRef.current) : Promise.resolve()
    const safeTimeout = new Promise((resolve) => window.setTimeout(resolve, 1200))

    Promise.race([Promise.all([fontsReady, imgReady]), safeTimeout]).then(() => {
      if (cancelled) return
      // Strip ?print=true before printing so refreshes never re-open the print dialog
      if (typeof window !== 'undefined' && window.history?.replaceState) {
        window.history.replaceState(null, '', '/resume')
      }
      setSearchParams({}, { replace: true })
      window.setTimeout(() => {
        if (!cancelled) {
          window.print()
        }
      }, 60)
    })

    return () => {
      cancelled = true
    }
  }, [shouldAutoPrint, hasPhoto, setSearchParams])

  const handlePrint = () => {
    window.print()
  }

  return (
    <main
      id="main-content"
      className="mx-auto min-h-[85svh] max-w-[920px] px-4 pt-28 pb-24 sm:px-8 sm:pt-32"
    >
      {/* Top Action Bar — screen only */}
      <div
        data-print-hide="true"
        className="no-print mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <Button variant="ghost" size="sm" to="/#resume" className="-ml-2 self-start">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Button>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowPhoto((prev) => !prev)}
            aria-pressed={showPhoto}
          >
            {showPhoto ? (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                Hide Photo (ATS Mode)
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                Show Photo
              </>
            )}
          </Button>

          {hasRealPdf ? (
            <Button
              variant="secondary"
              size="md"
              href={profile.resumePdfUrl}
              download="AKILAN_R_Resume.pdf"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </Button>
          ) : null}

          <Button variant="primary" size="md" onClick={handlePrint}>
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print / Save as PDF
          </Button>
        </div>
      </div>

      {!hasRealPdf ? (
        <div
          data-print-hide="true"
          className="no-print mb-6 rounded-xl border border-dashed border-[var(--glass-border-hover)] bg-[var(--bg-elevated)]/80 px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]"
        >
          No static PDF is uploaded yet at{' '}
          <code className="font-mono text-[var(--text-primary)]">
            public/resume/AKILAN_R_Resume.pdf
          </code>
          . Use <strong className="font-medium text-[var(--text-primary)]">Print / Save as PDF</strong>{' '}
          (A4, Portrait, enable <em>Background graphics</em> if desired) for a complete,
          white-paper PDF anytime.
        </div>
      ) : null}

      {/* Dedicated Printable A4 Resume Document */}
      <article
        id="printable-resume"
        className="print-sheet glass-panel-strong rounded-3xl p-6 sm:p-11 text-[var(--text-primary)]"
      >
        {/* Resume Header — uses <div> (not <header>) so @media print header rules never hide it */}
        <div
          role="banner"
          className="resume-header print-avoid-break border-b border-[var(--glass-border-hover)] pb-5"
        >
          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.03em] text-[var(--text-primary)]">
                {profile.name}
              </h1>
              <p className="resume-accent mt-1 text-sm font-medium text-[var(--accent-primary-ink)]">
                {profile.role}
              </p>
              <p className="resume-muted mt-1.5 font-mono text-xs text-[var(--text-secondary)]">
                {profile.location}
              </p>

              {configuredLinks.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs">
                  {configuredLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="resume-link font-mono text-[var(--text-secondary)] hover:text-[var(--accent-primary-ink)] hover:underline"
                      >
                        {link.label}: {link.href.replace(/^https?:\/\//, '').replace(/^mailto:/, '')}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            {hasPhoto ? (
              <div className="resume-photo-frame h-24 w-24 sm:h-[104px] sm:w-[104px] shrink-0 overflow-hidden rounded-2xl border border-[var(--glass-border-hover)] bg-[var(--bg-elevated)]">
                <img
                  ref={portraitImgRef}
                  src={profile.photo}
                  alt={profile.photoAlt || profile.name}
                  loading="eager"
                  decoding="sync"
                  onError={() => setPhotoFailed(true)}
                  className="print-portrait-crop h-full w-full object-cover object-top origin-top scale-[1.08]"
                />
              </div>
            ) : null}
          </div>
        </div>

        {/* Professional Summary */}
        <section className="resume-section mt-5">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Professional Summary
          </h2>
          <p className="resume-body mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {profile.bio}
          </p>
        </section>

        {/* Education */}
        <section className="resume-section mt-6">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Education
          </h2>
          <div className="print-avoid-break mt-2 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {profile.education.degree} ({profile.education.year})
              </p>
              <p className="resume-body text-sm text-[var(--text-secondary)]">
                {profile.education.college}
              </p>
            </div>
            <span className="resume-muted font-mono text-xs text-[var(--text-secondary)] shrink-0">
              {profile.education.location}
            </span>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="resume-section mt-6">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed">
            {skillGroups.map((group) => (
              <p key={group.id} className="print-avoid-break">
                <strong className="font-semibold text-[var(--text-primary)]">
                  {group.title}:
                </strong>{' '}
                <span className="resume-body text-[var(--text-secondary)]">
                  {group.items
                    .map((item) =>
                      item.note && item.group !== 'portfolio-stack'
                        ? `${item.name} (${item.note})`
                        : item.name
                    )
                    .join(', ')}
                </span>
              </p>
            ))}
          </div>
        </section>

        {/* Featured Projects (All 4 Core Projects) */}
        <section className="resume-section mt-6">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Featured Projects
          </h2>
          <div className="mt-3 space-y-3.5">
            {featuredProjects.map((project) => (
              <div
                key={project.slug}
                className="resume-item print-avoid-break border-l-2 border-[var(--accent-primary-border)] pl-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <span className="resume-muted font-mono text-[10.5px] text-[var(--text-secondary)]">
                    {project.category} · {project.status}
                  </span>
                </div>
                <p className="resume-body mt-1 text-[12.5px] leading-snug text-[var(--text-secondary)]">
                  {project.solution}
                </p>
                <p className="resume-muted mt-1 font-mono text-[10.5px] text-[var(--text-secondary)]">
                  Stack: {project.techStack.join(', ')}
                </p>
              </div>
            ))}
          </div>

          <p className="resume-body print-avoid-break mt-3.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
            <strong className="font-semibold text-[var(--text-primary)]">
              Additional Prototypes:
            </strong>{' '}
            {additionalProjects
              .map((project) => `${project.title} (${project.tagline.replace(/\.$/, '')})`)
              .join('; ')}
            .
          </p>
        </section>

        {/* Internship */}
        <section className="resume-section mt-6">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Internship
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {experience.internships.map((intern) => (
              <div key={intern.id} className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {intern.role} — {intern.organization}, {intern.location}
                  </p>
                  <span className="resume-muted font-mono text-[11px] text-[var(--text-secondary)]">
                    {intern.credential}
                  </span>
                </div>
                <p className="resume-body mt-0.5 text-[12.5px] text-[var(--text-secondary)]">
                  {intern.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Hackathons & Competitions */}
        <section className="resume-section mt-6">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Hackathons &amp; Competitions
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-[13px]">
            {experience.hackathons.map((hack) => (
              <li key={hack.id} className="print-avoid-break leading-snug">
                <strong className="font-semibold text-[var(--text-primary)]">{hack.title}</strong>
                <span className="resume-body text-[var(--text-secondary)]">
                  {' '}— {hack.status}
                  {hack.date ? ` (${hack.date})` : ''}
                  {hack.detail ? `: ${hack.detail}` : ''}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Workshops & Training Programs */}
        <section className="resume-section mt-6">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Workshops &amp; Programs
          </h2>
          <div className="mt-2.5 space-y-2">
            {experience.programs.map((program) => (
              <div key={program.id} className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {program.title} — {program.organization}
                  </p>
                  <span className="resume-muted font-mono text-[11px] text-[var(--text-secondary)]">
                    {program.date}
                  </span>
                </div>
                <p className="resume-body mt-0.5 text-[12.5px] text-[var(--text-secondary)]">
                  Topics: {program.topics.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications, Coursework & Learning Platforms */}
        <section className="resume-section mt-6">
          <h2 className="resume-heading font-mono-label text-[var(--accent-primary-ink)]">
            Certifications, Coursework &amp; Learning
          </h2>
          <ul className="mt-2.5 space-y-1 text-[13px]">
            {experience.certifications.map((cert) => (
              <li
                key={cert.id}
                className="resume-body print-avoid-break leading-snug text-[var(--text-secondary)]"
              >
                <strong className="font-semibold text-[var(--text-primary)]">
                  {cert.provider}:
                </strong>{' '}
                {cert.title}
              </li>
            ))}
            <li className="resume-body print-avoid-break leading-snug text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-primary)]">
                Learner Accounts:
              </strong>{' '}
              {experience.learningPlatforms.map((platform) => platform.name).join(', ')}
            </li>
          </ul>
        </section>
      </article>
    </main>
  )
}
