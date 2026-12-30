import { useEffect } from 'react'
import { ArrowLeft, Download, Printer } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { ProfilePortrait } from '../components/ui/ProfilePortrait.jsx'
import { experience } from '../data/experience.js'
import { getConfiguredLinks, profile } from '../data/profile.js'
import { additionalProjects, featuredProjects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import { useResumePdfAvailable } from '../hooks/useResumePdfAvailable.js'

export default function ResumePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const pdfStatus = useResumePdfAvailable(profile.resumePdfUrl)
  const hasRealPdf = pdfStatus === 'available'
  const configuredLinks = getConfiguredLinks()

  useDocumentMeta({
    title: 'Resume',
    description: `Print-ready resume for ${profile.name} — ${profile.education.degree}, ${profile.education.college}.`,
  })

  // Trigger print once if navigated from ResumeSection's Print / Save as PDF button
  useEffect(() => {
    if (!location.state?.autoPrint) return undefined
    const timer = window.setTimeout(() => {
      window.print()
      navigate(location.pathname, { replace: true, state: null })
    }, 280)
    return () => window.clearTimeout(timer)
  }, [location.state, location.pathname, navigate])

  const handlePrint = () => {
    window.print()
  }

  return (
    <main
      id="main-content"
      className="mx-auto min-h-[85svh] max-w-[960px] px-6 pt-28 pb-24 sm:px-8 sm:pt-32"
    >
      {/* Interactive Toolbar — hidden when printing */}
      <div className="no-print mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" size="sm" to="/#resume" className="-ml-2 self-start">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </Button>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" size="md" onClick={handlePrint}>
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print / Save as PDF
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
        </div>
      </div>

      {!hasRealPdf ? (
        <div className="no-print mb-6 rounded-xl border border-dashed border-[var(--glass-border-hover)] bg-[var(--bg-elevated)]/70 px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
          Direct PDF download activates automatically once a verified PDF is placed at{' '}
          <code className="font-mono text-[var(--text-primary)]">
            public/resume/AKILAN_R_Resume.pdf
          </code>
          . In the meantime, click <strong className="font-medium text-[var(--text-primary)]">Print / Save as PDF</strong> above for a clean A4 document.
        </div>
      ) : null}

      {/* Printable Resume Sheet */}
      <article className="print-sheet glass-panel-strong rounded-3xl p-7 sm:p-12">
        {/* Header */}
        <header className="print-border print-avoid-break border-b border-[var(--glass-border-hover)] pb-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Set profile.showPhotoOnResume = false in src/data/profile.js for a photo-free ATS version */}
              {profile.showPhotoOnResume ? (
                <ProfilePortrait
                  loading="eager"
                  className="print-avoid-break print-border h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl border border-[var(--glass-border-hover)] [print-color-adjust:exact] [-webkit-print-color-adjust:exact]"
                />
              ) : null}
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
                  {profile.name}
                </h1>
                <p className="print-muted mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                  {profile.role}
                </p>
                <p className="print-muted mt-1 text-xs font-mono text-[var(--text-secondary)]">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>

          {configuredLinks.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[var(--text-secondary)]">
              {configuredLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="hover:underline"
                  >
                    {link.label}: {link.value}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        {/* Summary */}
        <section className="print-avoid-break mt-6">
          <h2 className="font-mono-label print-muted text-[var(--accent-primary-ink)]">
            Summary
          </h2>
          <p className="print-muted mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {profile.bio}
          </p>
        </section>

        {/* Education */}
        <section className="print-avoid-break mt-7">
          <h2 className="font-mono-label print-muted text-[var(--accent-primary-ink)]">
            Education
          </h2>
          <div className="mt-2.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {profile.education.degree} ({profile.education.year})
              </p>
              <p className="print-muted text-sm text-[var(--text-secondary)]">
                {profile.education.college}
              </p>
            </div>
            <span className="print-muted font-mono text-xs text-[var(--text-secondary)]">
              {profile.education.location}
            </span>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="print-avoid-break mt-7">
          <h2 className="font-mono-label print-muted text-[var(--accent-primary-ink)]">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-sm">
            {skillGroups.map((group) => (
              <p key={group.id} className="leading-relaxed">
                <strong className="font-semibold text-[var(--text-primary)]">
                  {group.title}:
                </strong>{' '}
                <span className="print-muted text-[var(--text-secondary)]">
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

        {/* Featured Projects */}
        <section className="mt-7">
          <h2 className="font-mono-label print-muted text-[var(--accent-primary-ink)]">
            Key Projects
          </h2>
          <div className="mt-3 space-y-4">
            {featuredProjects.map((project) => (
              <div
                key={project.slug}
                className="print-avoid-break print-border border-l-2 border-[var(--glass-border-hover)] pl-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <span className="print-muted font-mono text-[11px] text-[var(--text-secondary)]">
                    {project.category} · {project.status}
                  </span>
                </div>
                <p className="print-muted mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>
                <p className="print-muted mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  Stack: {project.techStack.join(', ')}
                </p>
              </div>
            ))}
          </div>

          <p className="print-muted mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            <strong className="font-medium text-[var(--text-primary)]">
              Additional Prototypes:
            </strong>{' '}
            {additionalProjects.map((p) => p.title).join(', ')}
          </p>
        </section>

        {/* Internship & Program */}
        <section className="print-avoid-break mt-7">
          <h2 className="font-mono-label print-muted text-[var(--accent-primary-ink)]">
            Internship &amp; Training
          </h2>
          <div className="mt-3 space-y-3 text-sm">
            {experience.internships.map((intern) => (
              <div key={intern.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="font-semibold text-[var(--text-primary)]">
                    {intern.role} — {intern.organization}, {intern.location}
                  </strong>
                  <Badge variant="neutral" className="no-print">
                    {intern.credential}
                  </Badge>
                </div>
                <p className="print-muted text-xs text-[var(--text-secondary)]">
                  {intern.credential}
                </p>
              </div>
            ))}

            {experience.programs.map((program) => (
              <div key={program.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <strong className="font-semibold text-[var(--text-primary)]">
                    {program.title} — {program.organization}
                  </strong>
                  <span className="print-muted font-mono text-xs text-[var(--text-secondary)]">
                    {program.date}
                  </span>
                </div>
                <p className="print-muted text-xs text-[var(--text-secondary)]">
                  Topics: {program.topics.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Hackathons */}
        <section className="print-avoid-break mt-7">
          <h2 className="font-mono-label print-muted text-[var(--accent-primary-ink)]">
            Hackathons &amp; Competitions
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {experience.hackathons.map((hack) => (
              <li key={hack.id} className="leading-relaxed">
                <strong className="font-medium text-[var(--text-primary)]">{hack.title}</strong>
                <span className="print-muted text-[var(--text-secondary)]">
                  {' '}— {hack.status}
                  {hack.date ? ` (${hack.date})` : ''}
                  {hack.detail ? `: ${hack.detail}` : ''}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Certifications & Platforms */}
        <section className="print-avoid-break mt-7">
          <h2 className="font-mono-label print-muted text-[var(--accent-primary-ink)]">
            Certifications, Coursework &amp; Learning
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {experience.certifications.map((cert) => (
              <li key={cert.id} className="print-muted text-[var(--text-secondary)]">
                <strong className="font-medium text-[var(--text-primary)]">
                  {cert.provider}:
                </strong>{' '}
                {cert.title}
              </li>
            ))}
            <li className="print-muted text-[var(--text-secondary)]">
              <strong className="font-medium text-[var(--text-primary)]">
                Learner Accounts:
              </strong>{' '}
              {experience.learningPlatforms.map((l) => l.name).join(', ')}
            </li>
          </ul>
        </section>
      </article>
    </main>
  )
}
