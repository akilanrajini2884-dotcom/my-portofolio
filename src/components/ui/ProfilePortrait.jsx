import { useState } from 'react'
import { profile } from '../../data/profile.js'
import { cn } from '../../lib/cn.js'

/**
 * Reusable portrait component with top-anchored cropping (scale-[1.06] origin-top)
 * to keep face/shoulders centered and cleanly crop out the bottom-right corner mark,
 * plus an honest geometric AR monogram fallback if the image is missing or fails to load.
 */
export function ProfilePortrait({
  src = profile.photo,
  alt = profile.photoAlt || profile.name,
  className,
  imgClassName,
  loading = 'lazy',
  monogramClassName,
}) {
  const [failed, setFailed] = useState(false)
  const hasPhoto = Boolean(src && src.trim()) && !failed

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[var(--bg-elevated)]',
        className
      )}
    >
      {hasPhoto ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full object-cover object-top origin-top scale-[1.06] transition-transform duration-500 [print-color-adjust:exact] [-webkit-print-color-adjust:exact]',
            imgClassName
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            'relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--bg-elevated)]',
            monogramClassName
          )}
        >
          <div
            aria-hidden="true"
            className="architectural-grid pointer-events-none absolute inset-0 opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-32 w-32 rounded-full blur-[52px]"
            style={{ background: 'var(--radial-glow-primary)' }}
          />
          <span
            aria-hidden="true"
            className="relative z-10 inline-flex h-[42%] aspect-square items-center justify-center rounded-2xl border border-[var(--accent-primary-border)] bg-[var(--accent-primary-soft)] font-display text-3xl sm:text-4xl font-bold tracking-[-0.04em] text-[var(--accent-primary-ink)]"
          >
            {profile.initials}
          </span>
        </div>
      )}
    </div>
  )
}
