import { useState } from 'react'
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  GitBranch,
  Globe,
  Link2,
  Mail,
  Send,
} from 'lucide-react'
import { GitHubActivityCard } from '../components/interactive/GitHubActivityCard.jsx'
import { SectionReveal } from '../components/motion/SectionReveal.jsx'
import { Badge } from '../components/ui/Badge.jsx'
import { Button } from '../components/ui/Button.jsx'
import { GlassCard } from '../components/ui/GlassCard.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { getGithubUrl, profile } from '../data/profile.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot spam field
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'sent' | 'not-configured' | 'error'
  const [feedback, setFeedback] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const hasEmail = Boolean(profile.email && profile.email.trim())
  const githubUrl = getGithubUrl()
  const hasLinkedin = Boolean(profile.linkedinUrl && profile.linkedinUrl.trim())
  const configuredSocials = Array.isArray(profile.socials)
    ? profile.socials.filter((item) => item && item.url && item.url.trim())
    : []

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).'
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status === 'not-configured' || status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleCopyEmail = async () => {
    if (!hasEmail) return
    try {
      await navigator.clipboard.writeText(profile.email.trim())
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const mailtoHref = hasEmail
    ? `mailto:${encodeURIComponent(profile.email.trim())}?subject=${encodeURIComponent(
        form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
      )}&body=${encodeURIComponent(
        `${form.message.trim()}${form.name.trim() ? `\n\n— ${form.name.trim()}` : ''}`
      )}`
    : ''

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Honeypot triggered — do not submit or claim success
    if (form.website.trim().length > 0) {
      setStatus('error')
      setFeedback('Submission blocked by spam protection.')
      return
    }

    if (!validate()) return

    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      })

      const contentType = (response.headers.get('content-type') || '').toLowerCase()
      const isJson = contentType.includes('application/json')

      // Never treat Vite/Vercel HTML fallback or missing endpoints as sent!
      if (!isJson || response.status === 404 || response.status === 405 || response.status === 503) {
        setStatus('not-configured')
        setFeedback(
          hasEmail
            ? 'Direct serverless delivery (/api/contact) is not configured yet. Use Copy Email or Open Mail Client below to send your message honestly.'
            : 'Direct serverless delivery (/api/contact) and profile.email are not configured yet. No message was sent.'
        )
        return
      }

      const payload = await response.json()
      if (!response.ok || !payload?.ok) {
        setStatus(payload?.configured === false ? 'not-configured' : 'error')
        setFeedback(payload?.error || 'Could not send message right now.')
        return
      }

      setStatus('sent')
      setFeedback('Message delivered via /api/contact.')
      setForm({ name: '', email: '', subject: '', message: '', website: '' })
    } catch {
      setStatus('not-configured')
      setFeedback(
        hasEmail
          ? 'Unable to reach /api/contact. Use Copy Email or Open Mail Client below instead.'
          : 'Unable to reach /api/contact right now, and profile.email is not configured yet. No message was sent.'
      )
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[var(--glass-border)] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px] px-6 sm:px-8 lg:px-10">
        <SectionReveal>
          <SectionHeader
            index="06"
            eyebrow="Contact"
            title="Start a conversation"
            description="Inline-validated message form with honeypot protection and honest status reporting — no fabricated success states or dead links."
          />
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Form */}
          <SectionReveal delay={0.05} className="lg:col-span-6">
            <GlassCard padding="lg" elevated className="h-full">
              <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col gap-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--accent-secondary)] focus:outline-none"
                    />
                    {errors.name ? (
                      <p id="contact-name-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--accent-secondary)] focus:outline-none"
                    />
                    {errors.email ? (
                      <p id="contact-email-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship, hackathon collaboration, or project question"
                    className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--accent-secondary)] focus:outline-none"
                  />
                </div>

                <div className="flex-1">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-secondary)]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share a brief note about what you'd like to discuss..."
                    className="w-full resize-y rounded-xl border border-[var(--glass-border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[var(--accent-secondary)] focus:outline-none"
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {/* Honeypot spam field (hidden from assistive tech and human users) */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="contact-website">Leave blank</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                {/* Live Status Feedback */}
                {feedback ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col gap-3 rounded-xl border border-[var(--glass-border-hover)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed"
                  >
                    <div className="flex items-start gap-2.5">
                      {status === 'sent' ? (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary-ink)]" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" aria-hidden="true" />
                      )}
                      <p className="text-[var(--text-primary)]">{feedback}</p>
                    </div>

                    {status === 'not-configured' && hasEmail ? (
                      <div className="flex flex-wrap gap-2">
                        <Button variant="secondary" size="sm" onClick={handleCopyEmail}>
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy Email
                            </>
                          )}
                        </Button>
                        <Button variant="outline" size="sm" href={mailtoHref}>
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          Open Mail Client
                        </Button>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'submitting'}
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </Button>

                  <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                    Endpoint: /api/contact
                  </span>
                </div>
              </form>
            </GlassCard>
          </SectionReveal>

          {/* Right Column — Channels & GitHub Activity */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionReveal delay={0.1}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Email Card */}
                <GlassCard interactive={hasEmail} padding="md" className="flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <Mail className="h-4 w-4 text-[var(--accent-primary-ink)]" aria-hidden="true" />
                    <Badge variant={hasEmail ? 'accent' : 'neutral'}>
                      {hasEmail ? 'Configured' : 'Pending'}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold">Email</p>
                    <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                      {hasEmail ? profile.email : 'Not yet set in src/data/profile.js'}
                    </p>
                  </div>
                  {hasEmail ? (
                    <div className="flex items-center gap-2 pt-1">
                      <Button variant="ghost" size="sm" onClick={handleCopyEmail} className="-ml-2">
                        {copiedEmail ? 'Copied' : 'Copy'}
                      </Button>
                      <Button variant="ghost" size="sm" href={`mailto:${profile.email.trim()}`}>
                        Compose
                      </Button>
                    </div>
                  ) : null}
                </GlassCard>

                {/* GitHub Card */}
                <GlassCard interactive={Boolean(githubUrl)} padding="md" className="flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <GitBranch className="h-4 w-4 text-[var(--accent-primary-ink)]" aria-hidden="true" />
                    <Badge variant={githubUrl ? 'accent' : 'neutral'}>
                      {githubUrl ? 'Configured' : 'Pending'}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold">GitHub</p>
                    <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                      {githubUrl ? `@${profile.githubUsername}` : 'Username not yet configured'}
                    </p>
                  </div>
                  {githubUrl ? (
                    <Button variant="ghost" size="sm" href={githubUrl} external className="-ml-2 self-start">
                      Open Profile
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  ) : null}
                </GlassCard>

                {/* LinkedIn Card */}
                <GlassCard interactive={hasLinkedin} padding="md" className="flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <Link2 className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <Badge variant={hasLinkedin ? 'blue' : 'neutral'}>
                      {hasLinkedin ? 'Configured' : 'Pending'}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold">LinkedIn</p>
                    <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                      {hasLinkedin ? 'Verified LinkedIn URL' : 'URL not yet configured'}
                    </p>
                  </div>
                  {hasLinkedin ? (
                    <Button variant="ghost" size="sm" href={profile.linkedinUrl} external className="-ml-2 self-start">
                      Open Profile
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  ) : null}
                </GlassCard>

                {/* Additional Socials Card */}
                <GlassCard padding="md" className="flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <Globe className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                    <Badge variant={configuredSocials.length > 0 ? 'blue' : 'neutral'}>
                      {configuredSocials.length > 0 ? `${configuredSocials.length} Links` : 'None Set'}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold">Other Socials</p>
                    {configuredSocials.length > 0 ? (
                      <ul className="mt-1.5 flex flex-wrap gap-2">
                        {configuredSocials.map((social) => (
                          <li key={social.url}>
                            <a
                              href={social.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-xs text-[var(--accent-secondary)] hover:underline"
                            >
                              {social.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        Optional social links can be added to <code className="font-mono">profile.socials</code>.
                      </p>
                    )}
                  </div>
                </GlassCard>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.14} className="flex-1">
              <GitHubActivityCard />
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
