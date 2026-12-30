import { cn } from '../../lib/cn.js'

export function GlassCard({
  as: Component = 'div',
  children,
  className,
  interactive = false,
  elevated = false,
  padding = 'md',
  ...props
}) {
  const paddingClass =
    padding === 'none'
      ? 'p-0'
      : padding === 'sm'
        ? 'p-4 sm:p-5'
        : padding === 'lg'
          ? 'p-7 sm:p-9'
          : 'p-5 sm:p-7'

  return (
    <Component
      className={cn(
        elevated ? 'glass-panel-strong' : 'glass-panel',
        'rounded-[var(--radius-card)] transition-all duration-300',
        interactive &&
          'hover:border-[var(--glass-border-hover)] hover:-translate-y-0.5',
        paddingClass,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
