/**
 * Optional Vercel Serverless Function template for upgrading ChatbotDrawer to a
 * server-side Google Gemini API proxy without exposing keys in client bundles.
 *
 * Setup (in Vercel Project Settings -> Environment Variables):
 *   GEMINI_API_KEY — Server-side only (NEVER prefix with VITE_)
 *
 * By default, the portfolio uses the fast, zero-key client-side knowledge engine
 * inside ChatbotDrawer.jsx grounded strictly in src/data/.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: 'Gemini server proxy is not configured; using client-side grounded engine.',
    })
  }

  /*
   * Uncomment and customize when ready to enable live Gemini responses:
   *
   * let body = req.body
   * if (typeof body === 'string') body = JSON.parse(body)
   * const prompt = String(body?.message || '').trim()
   * if (!prompt) return res.status(400).json({ ok: false, error: 'Message is required.' })
   *
   * const geminiRes = await fetch(
   *   `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
   *   {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify({
   *       system_instruction: {
   *         parts: [{ text: 'Answer strictly using AKILAN R verified portfolio facts. Never fabricate stats, URLs, or awards.' }],
   *       },
   *       contents: [{ parts: [{ text: prompt }] }],
   *     }),
   *   }
   * )
   * const data = await geminiRes.json()
   * const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
   * return res.status(200).json({ ok: true, reply })
   */

  return res.status(503).json({
    ok: false,
    configured: false,
    error: 'Gemini proxy template is intentionally disabled until customized.',
  })
}
