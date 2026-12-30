import { cn } from '../../lib/cn.js'

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  children,
}) {
  const isCentered = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        isCentered ? 'items-center text-center mx-auto max-w-2xl' : 'items-start max-w-3xl',
        className
      )}
    >
      {index || eyebrow ? (
        <p className="font-mono-label flex items-center gap-2 text-[var(--accent-primary-ink)]">
          {index ? <span>{index}</span> : null}
          {index && eyebrow ? (
            <span aria-hidden="true" className="opacity-45">
              /
            </span>
          ) : null}
          {eyebrow ? <span>{eyebrow}</span> : null}
        </p>
      ) : null}
      {title ? (
        <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  )
}
