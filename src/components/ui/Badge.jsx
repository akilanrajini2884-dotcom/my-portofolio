import { cn } from '../../lib/cn.js'

const badgeVariants = {
  neutral:
    'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--glass-border)]',
  accent:
    'bg-[var(--accent-primary-soft)] text-[var(--accent-primary-ink)] border-[var(--accent-primary-border)]',
  solidAccent:
    'bg-[var(--accent-primary)] text-white border-transparent font-semibold',
  blue:
    'bg-[var(--accent-secondary-soft)] text-[var(--accent-primary-ink)] border-[var(--accent-secondary-border)]',
}

export function Badge({
  children,
  variant = 'neutral',
  className,
  dot = false,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none tracking-[0.04em]',
        badgeVariants[variant] || badgeVariants.neutral,
        className
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            variant === 'neutral'
              ? 'bg-[var(--text-secondary)]'
              : variant === 'solidAccent'
                ? 'bg-white'
                : 'bg-[var(--accent-primary-glow)] shadow-[0_0_8px_var(--accent-primary-glow)]'
          )}
        />
      ) : null}
      {children}
    </span>
  )
}
