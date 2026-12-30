import { Activity, ExternalLink, FolderGit2, GitBranch, Star, WifiOff } from 'lucide-react'
import { Badge } from '../ui/Badge.jsx'
import { Button } from '../ui/Button.jsx'
import { GlassCard } from '../ui/GlassCard.jsx'
import { profile } from '../../data/profile.js'
import { useGitHubActivity } from '../../hooks/useGitHubActivity.js'

function formatEventLabel(type) {
  switch (type) {
    case 'PushEvent':
      return 'Pushed commits to'
    case 'CreateEvent':
      return 'Created'
    case 'WatchEvent':
      return 'Starred'
    case 'ForkEvent':
      return 'Forked'
    case 'PullRequestEvent':
      return 'Pull request on'
    case 'IssuesEvent':
      return 'Issue activity on'
    default:
      return type ? type.replace(/Event$/, '') : 'Activity on'
  }
}

function formatShortDate(iso) {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

export function GitHubActivityCard() {
  const { status, profile: ghProfile, repos, events, error } = useGitHubActivity(
    profile.githubUsername
  )

  return (
    <GlassCard padding="lg" className="flex h-full flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] text-[var(--accent-primary-ink)]">
            <GitBranch className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Live Feed · 15m Cache
            </p>
            <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
              GitHub Activity
            </h3>
          </div>
        </div>

        <Badge
          variant={
            status === 'ready'
              ? 'accent'
              : status === 'loading'
                ? 'blue'
                : 'neutral'
          }
          dot
        >
          {status === 'ready'
            ? 'Live'
            : status === 'loading'
              ? 'Syncing'
              : status === 'unconfigured'
                ? 'Unconfigured'
                : 'Offline'}
        </Badge>
      </div>

      {status === 'unconfigured' ? (
        <div className="flex flex-1 flex-col justify-center gap-2.5 rounded-2xl border border-dashed border-[var(--glass-border-hover)] bg-[var(--bg-elevated)]/65 p-5">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            GitHub username not configured yet
          </p>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Add your verified handle to{' '}
            <code className="font-mono text-[var(--text-primary)]">
              profile.githubUsername
            </code>{' '}
            in <code className="font-mono text-[var(--text-primary)]">src/data/profile.js</code>{' '}
            to stream public repos and recent events directly from GitHub&apos;s API. No fake
            contribution numbers are shown here.
          </p>
        </div>
      ) : null}

      {status === 'loading' ? (
        <div className="space-y-3" aria-live="polite" aria-busy="true">
          <div className="h-12 animate-pulse rounded-xl bg-[var(--bg-elevated)]" />
          <div className="h-16 animate-pulse rounded-xl bg-[var(--bg-elevated)]" />
          <div className="h-16 animate-pulse rounded-xl bg-[var(--bg-elevated)]" />
        </div>
      ) : null}

      {status === 'error' ? (
        <div className="flex flex-1 flex-col items-start justify-center gap-3 rounded-2xl border border-dashed border-[var(--glass-border-hover)] bg-[var(--bg-elevated)]/65 p-5">
          <WifiOff className="h-5 w-5 text-[var(--text-secondary)]" aria-hidden="true" />
          <p className="text-sm font-medium text-[var(--text-primary)]">
            Unable to load live GitHub data
          </p>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{error}</p>
        </div>
      ) : null}

      {status === 'ready' && ghProfile ? (
        <div className="flex flex-col gap-5">
          {/* Verified Public Counts */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)]/70 p-4">
            <div className="flex items-center gap-3">
              {ghProfile.avatarUrl ? (
                <img
                  src={ghProfile.avatarUrl}
                  alt={`${ghProfile.login} GitHub avatar`}
                  width="40"
                  height="40"
                  loading="lazy"
                  className="h-10 w-10 rounded-full border border-[var(--glass-border)]"
                />
              ) : null}
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {ghProfile.name}
                </p>
                <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                  @{ghProfile.login}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 font-mono text-xs text-[var(--text-secondary)]">
              <span>
                <strong className="text-[var(--text-primary)]">{ghProfile.publicRepos}</strong>{' '}
                repos
              </span>
              <span>
                <strong className="text-[var(--text-primary)]">{ghProfile.followers}</strong>{' '}
                followers
              </span>
            </div>
          </div>

          {/* Latest Public Repositories */}
          {repos.length > 0 ? (
            <div>
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                Recently Updated Repos
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {repos.map((repo) => (
                  <li key={repo.id}>
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-full flex-col justify-between gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)]/60 p-3 transition-colors hover:border-[var(--glass-border-hover)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {repo.name}
                        </span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
                      </div>
                      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-secondary)]">
                        <span>{repo.language || 'Repository'}</span>
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Recent Public Events */}
          {events.length > 0 ? (
            <div>
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                Recent Public Events
              </p>
              <ul className="space-y-1.5">
                {events.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[var(--glass-border)] px-3 py-1.5 text-xs"
                  >
                    <span className="truncate text-[var(--text-secondary)]">
                      {formatEventLabel(ev.type)}{' '}
                      <span className="font-mono text-[var(--text-primary)]">{ev.repo}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--text-secondary)]">
                      {formatShortDate(ev.createdAt)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="pt-1">
            <Button variant="outline" size="sm" href={ghProfile.htmlUrl} external>
              Open GitHub Profile
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : null}
    </GlassCard>
  )
}
