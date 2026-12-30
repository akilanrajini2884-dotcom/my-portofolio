import { Download, FileText, Printer } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { SectionReveal } from '../components/motion/SectionReveal.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { GlassCard } from '../components/ui/GlassCard.jsx'
import { ProfilePortrait } from '../components/ui/ProfilePortrait.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { experience } from '../data/experience.js'
import { profile } from '../data/profile.js'
import { featuredProjects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'
import { useResumePdfAvailable } from '../hooks/useResumePdfAvailable.js'

export function ResumeSection() {
  const navigate = useNavigate()
  const pdfStatus = useResumePdfAvailable(profile.resumePdfUrl)
  const hasRealPdf = pdfStatus === 'available'

  const handlePrintRedirect = () => {
    navigate('/resume', { state: { autoPrint: true } })
  }

  return (
    <section
      id="resume"
      className="scroll-mt-24 border-t border-[var(--glass-border)] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-10">
        <SectionReveal>
          <SectionHeader
            index="05"
            eyebrow="Resume"
            title="Structured CV & print-ready view"
            description="Generated directly from the same verified portfolio data. Open the standalone resume page to save a clean PDF via print."
          />
        </SectionReveal>

        <SectionReveal delay={0.08} className="mt-12">
          <GlassCard padding="lg" elevated>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Preview Snapshot */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--glass-border)] pb-5">
                  <div className="flex items-center gap-4">
                    <ProfilePortrait
                      loading="lazy"
                      className="h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 rounded-2xl border border-[var(--glass-border-hover)]"
                    />
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
                        {profile.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[var(--accent-secondary)]">
                        {profile.role}
                      </p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {profile.education.degree} ({profile.education.year}) · {profile.education.college} · {profile.location}
                      </p>
                    </div>
                  </div>
                  <Badge variant={hasRealPdf ? 'accent' : 'neutral'}>
                    {hasRealPdf ? 'PDF Available' : 'Print-to-PDF Ready'}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono-label text-[var(--accent-primary-ink)]">Core Builds</p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--text-secondary)]">
                      {featuredProjects.map((project) => (
                        <li key={project.slug} className="flex items-center gap-2">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                          <span className="text-[var(--text-primary)] font-medium">{project.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono-label text-[var(--accent-secondary)]">Experience Highlights</p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--text-secondary)]">
                      {experience.internships.map((intern) => (
                        <li key={intern.id}>
                          {intern.role} — {intern.organization}
                        </li>
                      ))}
                      {experience.programs.map((program) => (
                        <li key={program.id}>
                          {program.title} — {program.organization} ({program.date})
                        </li>
                      ))}
                      <li>
                        {experience.hackathons.slice(0, 2).map((h) => h.title).join(', ')}
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-[var(--glass-border)] pt-4">
                  <p className="font-mono-label text-[var(--text-secondary)]">Technical Areas</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {skillGroups.map((group) => (
                      <Badge key={group.id} variant="neutral">
                        {group.title}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Column */}
              <div className="lg:col-span-4 flex flex-col gap-3 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-elevated)]/75 p-5 sm:p-6">
                <p className="font-mono-label text-[var(--text-secondary)]">Actions</p>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  View the clean single-column CV layout optimized for A4 PDF printing.
                </p>

                <div className="mt-2 flex flex-col gap-2.5">
                  <Button variant="primary" size="lg" to="/resume" className="w-full">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    View Full Resume
                  </Button>

                  {hasRealPdf ? (
                    <Button
                      variant="secondary"
                      size="lg"
                      href={profile.resumePdfUrl}
                      download="AKILAN_R_Resume.pdf"
                      className="w-full"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download PDF
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={handlePrintRedirect}
                      className="w-full"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      Print / Save as PDF
                    </Button>
                  )}
                </div>

                {!hasRealPdf ? (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    No static PDF file is uploaded yet at{' '}
                    <code className="font-mono text-[11px] text-[var(--text-primary)]">
                      public/resume/AKILAN_R_Resume.pdf
                    </code>
                    . Use <strong className="font-medium text-[var(--text-primary)]">Print / Save as PDF</strong> to generate a clean copy anytime.
                  </p>
                ) : null}
              </div>
            </div>
          </GlassCard>
        </SectionReveal>
      </div>
    </section>
  )
}
