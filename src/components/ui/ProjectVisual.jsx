import { ArrowDown, ArrowRight, Layers } from 'lucide-react'
import { cn } from '../../lib/cn.js'

/**
 * Honest schematic preview rendered from project.architectureSteps whenever
 * verified screenshots are not yet supplied.
 */
export function ProjectVisual({
  project,
  variant = 'compact',
  className,
}) {
  const isDetailed = variant === 'detailed'
  const steps = Array.isArray(project.architectureSteps) ? project.architectureSteps : []

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-elevated)]',
        isDetailed ? 'p-6 sm:p-8' : 'p-4 sm:p-5',
        className
      )}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-[64px]"
        style={{ background: 'var(--radial-glow-secondary)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full blur-[56px]"
        style={{ background: 'var(--radial-glow-primary)' }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary-ink)]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Architecture Preview
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
            {project.featured ? 'Core Build' : 'Additional'}
          </span>
        </div>

        {isDetailed ? (
          <ol className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:flex lg:flex-row lg:items-stretch lg:gap-0">
            {steps.map((step, idx) => (
              <li
                key={`${project.slug}-step-${idx}`}
                className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-center"
              >
                <div className="flex flex-1 flex-col justify-between rounded-xl border border-[var(--glass-border-hover)] bg-[var(--glass-bg-strong)] p-4 backdrop-blur-md">
                  <span className="font-mono text-[10px] font-semibold text-[var(--accent-secondary)]">
                    NODE {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 text-sm font-medium leading-snug text-[var(--text-primary)]">
                    {step}
                  </p>
                </div>

                {idx < steps.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center py-1.5 text-[var(--text-secondary)] lg:px-2.5 lg:py-0"
                  >
                    <ArrowDown className="h-4 w-4 lg:hidden" />
                    <ArrowRight className="hidden h-4 w-4 lg:block" />
                  </div>
                ) : null}
              </li>
            ))}
          </ol>
        ) : (
          <ol className="flex flex-col gap-2">
            {steps.slice(0, 3).map((step, idx) => (
              <li
                key={`${project.slug}-mini-${idx}`}
                className="flex items-center gap-2.5 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-bg-strong)] px-3 py-2 backdrop-blur-sm"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-2 w-2 shrink-0 rounded-full',
                    idx === 0
                      ? 'bg-[var(--accent-primary)]'
                      : idx === steps.length - 1 || idx === 2
                        ? 'bg-[var(--accent-secondary-graphic)]'
                        : 'bg-[var(--text-secondary)]'
                  )}
                />
                <span className="truncate font-mono text-[11px] text-[var(--text-primary)]">
                  {step}
                </span>
              </li>
            ))}
            {steps.length > 3 ? (
              <li className="pl-1 font-mono text-[10px] text-[var(--text-secondary)]">
                +{steps.length - 3} more architectural step{steps.length - 3 > 1 ? 's' : ''}
              </li>
            ) : null}
          </ol>
        )}
      </div>
    </div>
  )
}
