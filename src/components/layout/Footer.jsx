import { Link } from 'react-router-dom'
import { getConfiguredLinks, navLinks, profile } from '../../data/profile.js'

export function Footer() {
  const configuredLinks = getConfiguredLinks()
  const year = new Date().getFullYear()

  return (
    <footer
      data-print-hide="true"
      className="relative border-t border-[var(--glass-border)] bg-[var(--bg-primary)] no-print"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-10 px-6 py-12 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Identity */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-primary)] font-mono text-[11px] font-bold text-white shadow-[0_0_16px_rgba(225,29,72,0.4)]"
              >
                {profile.initials}
              </span>
              <span className="font-display text-lg font-bold tracking-[-0.02em]">
                {profile.name}
              </span>
            </div>
            <p className="max-w-sm text-sm text-[var(--text-secondary)] leading-relaxed">
              {profile.role}. {profile.education.college}, {profile.location}.
            </p>
          </div>

          {/* Sections */}
          <div className="md:col-span-4">
            <p className="font-mono-label mb-3 text-[var(--text-secondary)]">Navigation</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/resume"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  Resume Page
                </Link>
              </li>
            </ul>
          </div>

          {/* External Links — only render verified configured links */}
          <div className="md:col-span-3">
            <p className="font-mono-label mb-3 text-[var(--text-secondary)]">Links</p>
            {configuredLinks.length > 0 ? (
              <ul className="flex flex-col gap-2 text-sm">
                {configuredLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary-ink)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                External profile and contact links will appear here once configured in{' '}
                <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-primary)]">
                  src/data/profile.js
                </code>
                .
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[var(--glass-border)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">
            © {year} {profile.name}
          </p>
          <p>Designed &amp; engineered with React, Vite, Tailwind CSS &amp; Motion.</p>
        </div>
      </div>
    </footer>
  )
}
