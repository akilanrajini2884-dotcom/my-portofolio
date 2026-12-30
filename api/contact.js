/**
 * Optional Vercel Serverless Function template for portfolio contact form submissions.
 *
 * Setup (in Vercel Project Settings -> Environment Variables):
 *   RESEND_API_KEY     — API key from Resend (never prefix with VITE_)
 *   CONTACT_TO_EMAIL   — Verified destination inbox
 *   CONTACT_FROM_EMAIL — Optional verified sender (defaults to Resend onboarding sender)
 *
 * When these environment variables are not configured, this endpoint intentionally
 * returns 503 so the frontend falls back honestly without faking a "Message Sent" state.
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' })
    }
  }

  const { name = '', email = '', subject = '', message = '', website = '' } = body || {}

  // Honeypot field: silently reject automated bots without sending email
  if (String(website).trim().length > 0) {
    return res.status(400).json({ ok: false, error: 'Spam check triggered' })
  }

  const cleanName = String(name).trim()
  const cleanEmail = String(email).trim()
  const cleanSubject = String(subject).trim() || 'Portfolio Inquiry'
  const cleanMessage = String(message).trim()

  if (cleanName.length < 2) {
    return res.status(400).json({ ok: false, error: 'Please provide your name.' })
  }
  if (!EMAIL_REGEX.test(cleanEmail)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' })
  }
  if (cleanMessage.length < 10) {
    return res.status(400).json({ ok: false, error: 'Please enter a message (at least 10 characters).' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>'

  if (!apiKey || !toEmail) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: 'Contact email service is not configured on this deployment.',
    })
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: cleanEmail,
        subject: `[Portfolio] ${cleanSubject} — ${cleanName}`,
        text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\n${cleanMessage}`,
      }),
    })

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: 'Unable to deliver message through email provider.',
      })
    }

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({
      ok: false,
      error: 'Network error while reaching email provider.',
    })
  }
}
