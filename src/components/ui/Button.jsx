import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn.js'

const variantStyles = {
  primary:
    'bg-[var(--accent-primary)] text-white font-semibold border border-[rgba(255,255,255,0.12)] hover:brightness-110 hover:shadow-[var(--shadow-crimson)] active:scale-[0.985] shadow-[0_6px_24px_rgba(225,29,72,0.22)]',
  secondary:
    'glass-panel text-[var(--text-primary)] border-[var(--glass-border-hover)] hover:border-[var(--glass-border-accent)] hover:bg-[var(--bg-surface)] active:scale-[0.985]',
  outline:
    'bg-transparent text-[var(--text-primary)] border border-[var(--glass-border-hover)] hover:border-[var(--accent-primary-ink)] hover:text-[var(--accent-primary-ink)] hover:bg-[var(--accent-primary-soft)] active:scale-[0.985]',
  ghost:
    'bg-transparent text-[var(--text-secondary)] border border-transparent hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg)]',
}

const sizeStyles = {
  sm: 'h-9 px-3.5 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-sm sm:text-[0.95rem] gap-2.5',
  icon: 'h-9 w-9 p-0 justify-center',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  to,
  href,
  external = false,
  type = 'button',
  disabled = false,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center rounded-full font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer transition-all duration-200 select-none',
    'disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none',
    variantStyles[variant] || variantStyles.primary,
    sizeStyles[size] || sizeStyles.md,
    className
  )

  if (to && !disabled) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  )
}
