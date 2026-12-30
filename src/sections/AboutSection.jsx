import { Compass, GraduationCap, MapPin, Milestone, User } from 'lucide-react'
import { SectionReveal } from '../components/motion/SectionReveal.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { ProfilePortrait } from '../components/ui/ProfilePortrait.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { TiltGlassCard } from '../components/ui/TiltGlassCard.jsx'
import { profile } from '../data/profile.js'

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[var(--glass-border)] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-10">
        <SectionReveal>
          <SectionHeader
            index="01"
            eyebrow="About"
            title="Engineering with clarity and curiosity"
            description="A concise overview of my academic foundation, developer journey, and direction in software and applied AI."
          />
        </SectionReveal>

        {/* Bento Grid with 3D TiltGlassCards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Dedicated Portrait Card */}
          <SectionReveal delay={0.04} className="md:col-span-5 lg:col-span-4">
            <TiltGlassCard
              padding="sm"
              maxTilt={5}
              className="group flex h-full flex-col"
              innerClassName="flex flex-col gap-3.5"
            >
              <div className="relative aspect-square md:aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--glass-border)] transition-colors duration-300 group-hover:border-[var(--glass-border-accent)]">
                <ProfilePortrait
                  loading="lazy"
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.08]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                    {profile.name}
                  </p>
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    {profile.location}
                  </p>
                </div>
                <Badge variant="accent" dot className="shrink-0">
                  IT · Yr 2
                </Badge>
              </div>
            </TiltGlassCard>
          </SectionReveal>

          {/* Right Stack — Intro + Education */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-5">
            <SectionReveal delay={0.08} className="flex-1">
              <TiltGlassCard
                padding="lg"
                maxTilt={4}
                className="h-full"
                innerClassName="flex h-full flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-[var(--accent-primary-ink)]">
                    <User className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono-label">Profile Overview</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
                    {profile.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs tracking-[0.04em] text-[var(--accent-primary-ink)]">
                    {profile.role}
                  </p>
                  <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--glass-border)] pt-5">
                  {profile.roles.map((roleLabel) => (
                    <Badge key={roleLabel} variant="neutral">
                      {roleLabel}
                    </Badge>
                  ))}
                  <Badge variant="accent" dot>
                    {profile.location}
                  </Badge>
                </div>
              </TiltGlassCard>
            </SectionReveal>

            <SectionReveal delay={0.12}>
              <TiltGlassCard
                padding="lg"
                maxTilt={4}
                innerClassName="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
              >
                <div>
                  <div className="flex items-center gap-2.5 text-[var(--accent-primary-ink)]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono-label">Education</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold leading-snug tracking-[-0.025em]">
                    {profile.education.degree}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-[var(--text-primary)]">
                    {profile.education.college}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {profile.education.location}
                  </p>
                </div>

                <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-1.5 shrink-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Current Standing
                  </span>
                  <Badge variant="accent">{profile.education.year}</Badge>
                </div>
              </TiltGlassCard>
            </SectionReveal>
          </div>

          {/* Developer Journey */}
          <SectionReveal delay={0.15} className="md:col-span-7">
            <TiltGlassCard padding="lg" maxTilt={4} className="h-full">
              <div className="flex items-center gap-2.5 text-[var(--accent-primary-ink)]">
                <Milestone className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono-label">Developer Journey</span>
              </div>

              <ol className="mt-5 space-y-4">
                {profile.developerJourney.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] font-mono text-[10px] font-semibold text-[var(--accent-primary-ink)]"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </TiltGlassCard>
          </SectionReveal>

          {/* Career Objectives */}
          <SectionReveal delay={0.18} className="md:col-span-5">
            <TiltGlassCard
              padding="lg"
              maxTilt={4}
              className="h-full"
              innerClassName="flex h-full flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-2.5 text-[var(--accent-primary-ink)]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-label">Career Objectives</span>
                </div>

                <ul className="mt-5 space-y-3.5">
                  {profile.careerObjectives.map((objective, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary-glow)] shadow-[0_0_8px_var(--accent-primary-glow)]"
                      />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="border-t border-[var(--glass-border)] pt-4 font-mono text-[11px] text-[var(--text-secondary)]">
                Focused on honest fundamentals and practical software builds.
              </p>
            </TiltGlassCard>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
