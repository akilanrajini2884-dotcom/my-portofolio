import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CornerDownLeft, Terminal, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useOverlay } from '../../context/OverlayContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { profile } from '../../data/profile.js'
import { cn } from '../../lib/cn.js'
import { parseTerminalCommand, TERMINAL_COMMANDS } from '../../lib/terminalCommands.js'

const quickCommands = ['help', 'whoami', 'skills', 'projects', 'achievements', 'theme light']

const initialHistory = [
  {
    id: 'boot-1',
    kind: 'system',
    lines: [
      { type: 'accent', text: `${profile.name} — Interactive Portfolio Shell` },
      { type: 'muted', text: 'Type "help" to list commands. Press Esc to close, Tab to autocomplete.' },
    ],
  },
]

export function TerminalDrawer() {
  const { isTerminalOpen, closeAll } = useOverlay()
  const { setTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  const [entries, setEntries] = useState(initialHistory)
  const [inputValue, setInputValue] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyCursor, setHistoryCursor] = useState(-1)

  const inputRef = useRef(null)
  const scrollRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => {
    if (isTerminalOpen) {
      openerRef.current = document.activeElement
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
      return () => window.clearTimeout(timer)
    }

    if (openerRef.current && typeof openerRef.current.focus === 'function') {
      openerRef.current.focus()
      openerRef.current = null
    }
    return undefined
  }, [isTerminalOpen])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [entries, isTerminalOpen])

  const executeCommand = (raw) => {
    const command = String(raw || '').trim()
    if (!command) return

    setCmdHistory((prev) => [command, ...prev.slice(0, 30)])
    setHistoryCursor(-1)

    const { lines, action } = parseTerminalCommand(command)

    if (action?.type === 'clear') {
      setEntries(initialHistory)
      setInputValue('')
      return
    }

    if (action?.type === 'exit') {
      setInputValue('')
      closeAll()
      return
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}-${prev.length}`,
        kind: 'command',
        command,
        lines,
      },
    ])
    setInputValue('')

    if (action?.type === 'theme') {
      setTheme(action.theme)
    } else if (action?.type === 'navigate') {
      closeAll()
      navigate(action.path)
    } else if (action?.type === 'scroll') {
      closeAll()
      if (location.pathname !== '/') {
        navigate(`/#${action.id}`)
      } else {
        window.setTimeout(() => {
          document.getElementById(action.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 120)
      }
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    executeCommand(inputValue)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (cmdHistory.length === 0) return
      const nextIdx = Math.min(historyCursor + 1, cmdHistory.length - 1)
      setHistoryCursor(nextIdx)
      setInputValue(cmdHistory[nextIdx])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyCursor <= 0) {
        setHistoryCursor(-1)
        setInputValue('')
        return
      }
      const nextIdx = historyCursor - 1
      setHistoryCursor(nextIdx)
      setInputValue(cmdHistory[nextIdx])
    } else if (event.key === 'Tab') {
      event.preventDefault()
      const current = inputValue.trim().toLowerCase()
      if (!current) return
      const match = TERMINAL_COMMANDS.find((cmd) => cmd.startsWith(current))
      if (match) {
        setInputValue(match)
      }
    }
  }

  return (
    <AnimatePresence>
      {isTerminalOpen ? (
        <motion.div
          key="terminal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeAll}
          data-print-hide="true"
          className="fixed inset-0 z-[85] flex items-end justify-center bg-black/55 p-3 sm:p-6 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive developer terminal"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel-strong flex h-[min(540px,80svh)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--glass-border-hover)]"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-[var(--glass-border)] bg-[var(--bg-elevated)]/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-[var(--accent-primary-ink)]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
                  akilan@portfolio:~
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline font-mono text-[10px] text-[var(--text-secondary)]">
                  ESC to close
                </span>
                <button
                  type="button"
                  onClick={closeAll}
                  aria-label="Close terminal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Output */}
            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 font-mono text-xs leading-relaxed space-y-4 bg-[var(--bg-primary)]/92"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.kind === 'command' ? (
                    <p className="text-[var(--text-primary)]">
                      <span className="text-[var(--accent-primary-ink)]">akilan@portfolio:~$</span>{' '}
                      {entry.command}
                    </p>
                  ) : null}
                  {entry.lines.map((line, idx) => (
                    <p
                      key={idx}
                      className={cn(
                        'whitespace-pre-wrap break-words',
                        line.type === 'accent'
                          ? 'text-[var(--accent-primary-ink)] font-medium'
                          : line.type === 'error'
                            ? 'text-red-600 dark:text-red-400'
                            : line.type === 'muted'
                              ? 'text-[var(--text-secondary)]'
                              : 'text-[var(--text-primary)]'
                      )}
                    >
                      {line.text}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--glass-border)] bg-[var(--bg-elevated)]/70 px-4 py-2">
              {quickCommands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => executeCommand(cmd)}
                  className="rounded-md border border-[var(--glass-border)] bg-[var(--bg-primary)]/80 px-2 py-1 font-mono text-[10px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary-ink)] cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[var(--glass-border)] bg-[var(--bg-elevated)] px-4 py-3"
            >
              <label htmlFor="portfolio-terminal-input" className="sr-only">
                Terminal command input
              </label>
              <span className="font-mono text-xs text-[var(--accent-primary-ink)] shrink-0">
                $
              </span>
              <input
                ref={inputRef}
                id="portfolio-terminal-input"
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                spellCheck={false}
                placeholder="Type a command (e.g. help, projects, open rupeepilot)"
                className="w-full bg-transparent font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--glass-border)] text-[var(--text-secondary)] hover:border-[var(--accent-primary-border)] hover:text-[var(--accent-primary-ink)] cursor-pointer"
              >
                <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
