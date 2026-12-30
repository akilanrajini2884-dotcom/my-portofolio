import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Send, Sparkles, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useOverlay } from '../../context/OverlayContext.jsx'
import {
  chatbotMeta,
  knowledgeBase,
  suggestedPrompts,
} from '../../data/chatbotKnowledge.js'
import { projects } from '../../data/projects.js'
import { cn } from '../../lib/cn.js'

/**
 * Grounded client-side keyword/intent matcher reading strictly from src/data/*.
 * Zero exposed API keys, deterministic verified answers, instant replies.
 */
function findGroundedReply(rawQuery) {
  const query = String(rawQuery || '').toLowerCase().trim()
  if (!query) {
    return { text: chatbotMeta.fallbackResponse, links: [] }
  }

  // Exact/strong project match first
  const matchedProject = projects.find(
    (project) =>
      query.includes(project.slug.replace(/-/g, ' ')) ||
      query.includes(project.slug) ||
      query.includes(project.title.toLowerCase()) ||
      (project.altTitle && query.includes(project.altTitle.toLowerCase()))
  )
  if (matchedProject) {
    return {
      text: `${matchedProject.title} (${matchedProject.category}, ${matchedProject.status}): ${matchedProject.solution} Tech stack: ${matchedProject.techStack.join(', ')}.`,
      links: [{ label: `Open ${matchedProject.title} case study`, to: `/projects/${matchedProject.slug}` }],
    }
  }

  // Resume shortcut
  if (query.includes('resume') || query.includes('cv') || query.includes('pdf')) {
    return {
      text: 'You can view the print-ready A4 CV page at /resume and save it as PDF directly via Print / Save as PDF.',
      links: [{ label: 'Open Resume Page', to: '/resume' }],
    }
  }

  // Score knowledge base entries by keyword matches
  const words = query.split(/[^a-z0-9]+/).filter(Boolean)
  let bestEntry = null
  let bestScore = 0

  for (const entry of knowledgeBase) {
    let score = 0
    for (const kw of entry.keywords) {
      const lowerKw = kw.toLowerCase()
      if (query.includes(lowerKw)) {
        score += lowerKw.includes(' ') ? 3 : 2
      } else if (words.some((w) => w.length > 2 && lowerKw.startsWith(w))) {
        score += 1
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestEntry = entry
    }
  }

  if (bestEntry && bestScore > 0) {
    const links =
      bestEntry.id === 'featured-projects'
        ? [{ label: 'Browse Projects', to: '/#projects' }]
        : bestEntry.id === 'contact'
          ? [{ label: 'Go to Contact', to: '/#contact' }]
          : []
    return { text: bestEntry.answer, links }
  }

  return { text: chatbotMeta.fallbackResponse, links: [] }
}

export function ChatbotDrawer() {
  const { isChatbotOpen, closeAll } = useOverlay()
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: chatbotMeta.greeting,
      links: [],
    },
  ])
  const [input, setInput] = useState('')

  const inputRef = useRef(null)
  const scrollRef = useRef(null)
  const openerRef = useRef(null)

  useEffect(() => {
    if (isChatbotOpen) {
      openerRef.current = document.activeElement
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
      return () => window.clearTimeout(timer)
    }

    if (openerRef.current && typeof openerRef.current.focus === 'function') {
      openerRef.current.focus()
      openerRef.current = null
    }
    return undefined
  }, [isChatbotOpen])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isChatbotOpen])

  const sendPrompt = (rawText) => {
    const trimmed = String(rawText || '').trim()
    if (!trimmed) return

    const reply = findGroundedReply(trimmed)
    const stamp = Date.now()

    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, role: 'user', text: trimmed, links: [] },
      { id: `a-${stamp + 1}`, role: 'assistant', text: reply.text, links: reply.links },
    ])
    setInput('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    sendPrompt(input)
  }

  return (
    <AnimatePresence>
      {isChatbotOpen ? (
        <motion.div
          key="chatbot-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeAll}
          data-print-hide="true"
          className="fixed inset-0 z-[85] flex items-end sm:items-end justify-end bg-black/45 p-3 sm:p-6 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`${chatbotMeta.assistantName} portfolio assistant`}
        >
          <motion.div
            initial={{ opacity: 0, x: 24, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 20, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel-strong flex h-[min(560px,82svh)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[var(--glass-border-hover)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--glass-border)] bg-[var(--bg-elevated)]/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-secondary-border)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold leading-tight">
                    {chatbotMeta.assistantName}
                  </h3>
                  <p className="font-mono text-[10px] text-[var(--text-secondary)]">
                    Grounded in verified src/data
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeAll}
                aria-label="Close AI assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              aria-live="polite"
              aria-relevant="additions text"
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[var(--bg-primary)]/90"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex flex-col max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'ml-auto bg-[var(--accent-primary)] text-white font-medium rounded-br-sm'
                      : 'mr-auto border border-[var(--glass-border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] rounded-bl-sm'
                  )}
                >
                  <p>{msg.text}</p>
                  {msg.links && msg.links.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {msg.links.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          onClick={closeAll}
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent-secondary)] hover:underline"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            {/* Suggested Prompts */}
            <div className="flex flex-wrap gap-1.5 border-t border-[var(--glass-border)] bg-[var(--bg-elevated)]/70 px-3 py-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendPrompt(prompt)}
                  className="rounded-full border border-[var(--glass-border)] bg-[var(--bg-primary)]/80 px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-secondary-border)] hover:text-[var(--accent-secondary)] cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[var(--glass-border)] bg-[var(--bg-elevated)] px-3 py-3"
            >
              <label htmlFor="portfolio-chatbot-input" className="sr-only">
                Ask a question about AKILAN R
              </label>
              <input
                ref={inputRef}
                id="portfolio-chatbot-input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about skills, RupeePilot, hackathons..."
                className="w-full rounded-full border border-[var(--glass-border)] bg-[var(--bg-primary)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none focus:border-[var(--accent-secondary)]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white hover:brightness-110 shadow-[0_0_18px_rgba(225,29,72,0.35)] cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
