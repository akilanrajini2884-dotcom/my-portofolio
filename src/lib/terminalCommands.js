import { experience } from '../data/experience.js'
import { getGithubUrl, profile } from '../data/profile.js'
import { projects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'

export const TERMINAL_COMMANDS = [
  'help',
  'whoami',
  'edu',
  'skills',
  'projects',
  'open',
  'achievements',
  'github',
  'resume',
  'contact',
  'theme',
  'clear',
  'exit',
]

/**
 * Pure command parser returning structured output lines and an optional UI action.
 * Zero side effects — reads strictly from src/data/*.
 */
export function parseTerminalCommand(rawInput) {
  const input = String(rawInput || '').trim()
  if (!input) {
    return { lines: [], action: null }
  }

  const [rawCmd, ...args] = input.split(/\s+/)
  const cmd = rawCmd.toLowerCase()
  const argText = args.join(' ').trim()
  const argLower = argText.toLowerCase()

  switch (cmd) {
    case 'help':
      return {
        lines: [
          { type: 'accent', text: 'Available commands:' },
          { type: 'info', text: '  help                  List available commands' },
          { type: 'info', text: '  whoami                Verified developer identity' },
          { type: 'info', text: '  edu                   Academic background' },
          { type: 'info', text: '  skills [category]     Skills (languages, frontend, backend, ai, database)' },
          { type: 'info', text: '  projects              List core & additional projects with slugs' },
          { type: 'info', text: '  open <slug>           Navigate to /projects/<slug>' },
          { type: 'info', text: '  achievements          Hackathons, internship, workshops & certs' },
          { type: 'info', text: '  github                Show GitHub configuration status' },
          { type: 'info', text: '  resume                Open printable /resume view' },
          { type: 'info', text: '  contact               Scroll to Contact section & show links' },
          { type: 'info', text: '  theme dark|light      Switch portfolio color theme' },
          { type: 'info', text: '  clear                 Clear terminal history' },
          { type: 'info', text: '  exit                  Close terminal drawer' },
        ],
        action: null,
      }

    case 'whoami':
      return {
        lines: [
          { type: 'accent', text: profile.name },
          { type: 'info', text: profile.role },
          { type: 'muted', text: `Location: ${profile.location}` },
          { type: 'info', text: profile.bio },
        ],
        action: null,
      }

    case 'edu':
      return {
        lines: [
          { type: 'accent', text: profile.education.degree },
          { type: 'info', text: `${profile.education.year} · ${profile.education.college}` },
          { type: 'muted', text: profile.education.location },
        ],
        action: null,
      }

    case 'skills': {
      const matched = argLower
        ? skillGroups.filter(
            (group) =>
              group.id.toLowerCase().includes(argLower) ||
              group.title.toLowerCase().includes(argLower)
          )
        : skillGroups

      if (matched.length === 0) {
        return {
          lines: [
            {
              type: 'error',
              text: `No skill category matched "${argText}". Try: languages, frontend, backend, ai, database.`,
            },
          ],
          action: null,
        }
      }

      const lines = []
      for (const group of matched) {
        lines.push({ type: 'accent', text: `[${group.index}] ${group.title}` })
        const formatted = group.items
          .map((item) => (item.note ? `${item.name} (${item.note})` : item.name))
          .join(', ')
        lines.push({ type: 'info', text: `  ${formatted}` })
      }
      return { lines, action: null }
    }

    case 'projects': {
      const core = projects.filter((p) => p.featured)
      const extra = projects.filter((p) => !p.featured)
      const lines = [{ type: 'accent', text: 'Core Featured Projects (4):' }]
      for (const p of core) {
        lines.push({
          type: 'info',
          text: `  - ${p.title} [${p.slug}] · ${p.category} (${p.status})`,
        })
      }
      lines.push({ type: 'accent', text: 'Additional Projects (4):' })
      for (const p of extra) {
        lines.push({
          type: 'muted',
          text: `  - ${p.title} [${p.slug}] · ${p.category} (${p.status})`,
        })
      }
      lines.push({ type: 'muted', text: 'Tip: run "open rupeepilot" to view a case study.' })
      return { lines, action: null }
    }

    case 'open': {
      if (!argLower) {
        return {
          lines: [
            {
              type: 'error',
              text: `Usage: open <slug>. Available: ${projects.map((p) => p.slug).join(', ')}`,
            },
          ],
          action: null,
        }
      }

      const found = projects.find(
        (p) =>
          p.slug.toLowerCase() === argLower ||
          p.title.toLowerCase() === argLower
      )

      if (!found) {
        return {
          lines: [
            {
              type: 'error',
              text: `Project "${argText}" not found. Available slugs: ${projects.map((p) => p.slug).join(', ')}`,
            },
          ],
          action: null,
        }
      }

      return {
        lines: [{ type: 'accent', text: `Opening case study: ${found.title} (/projects/${found.slug})...` }],
        action: { type: 'navigate', path: `/projects/${found.slug}` },
      }
    }

    case 'achievements': {
      const lines = [
        { type: 'accent', text: 'Internship:' },
        ...experience.internships.map((i) => ({
          type: 'info',
          text: `  - ${i.role}, ${i.organization} (${i.location}) — ${i.credential}`,
        })),
        { type: 'accent', text: 'Hackathons:' },
        ...experience.hackathons.map((h) => ({
          type: 'info',
          text: `  - ${h.title}${h.date ? ` (${h.date})` : ''} — ${h.status}`,
        })),
        { type: 'accent', text: 'Programs & Certifications:' },
        ...experience.programs.map((p) => ({
          type: 'info',
          text: `  - ${p.title}, ${p.organization} (${p.date})`,
        })),
        ...experience.certifications.map((c) => ({
          type: 'muted',
          text: `  - ${c.provider}: ${c.title}`,
        })),
      ]
      return { lines, action: null }
    }

    case 'github': {
      const githubUrl = getGithubUrl()
      if (!githubUrl) {
        return {
          lines: [
            { type: 'muted', text: 'GitHub username is not configured yet in src/data/profile.js.' },
            { type: 'info', text: 'Scrolling to Contact / GitHub Activity section...' },
          ],
          action: { type: 'scroll', id: 'contact' },
        }
      }
      return {
        lines: [
          { type: 'accent', text: `GitHub: @${profile.githubUsername}` },
          { type: 'info', text: githubUrl },
        ],
        action: { type: 'scroll', id: 'contact' },
      }
    }

    case 'resume':
      return {
        lines: [{ type: 'accent', text: 'Opening printable resume view (/resume)...' }],
        action: { type: 'navigate', path: '/resume' },
      }

    case 'contact': {
      const lines = [{ type: 'accent', text: 'Navigating to #contact...' }]
      if (profile.email.trim()) {
        lines.push({ type: 'info', text: `Email: ${profile.email.trim()}` })
      } else {
        lines.push({ type: 'muted', text: 'Email is not yet configured in src/data/profile.js.' })
      }
      if (profile.linkedinUrl.trim()) {
        lines.push({ type: 'info', text: `LinkedIn: ${profile.linkedinUrl.trim()}` })
      }
      return {
        lines,
        action: { type: 'scroll', id: 'contact' },
      }
    }

    case 'theme': {
      if (argLower !== 'dark' && argLower !== 'light') {
        return {
          lines: [{ type: 'error', text: 'Usage: theme dark | theme light' }],
          action: null,
        }
      }
      return {
        lines: [{ type: 'accent', text: `Switched color theme to ${argLower} mode.` }],
        action: { type: 'theme', theme: argLower },
      }
    }

    case 'clear':
      return { lines: [], action: { type: 'clear' } }

    case 'exit':
      return { lines: [], action: { type: 'exit' } }

    default:
      return {
        lines: [
          {
            type: 'error',
            text: `Command not recognized: "${rawCmd}". Type "help" for available commands.`,
          },
        ],
        action: null,
      }
  }
}
