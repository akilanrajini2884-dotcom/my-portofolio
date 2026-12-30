import { useEffect, useState } from 'react'

/**
 * Verifies that a configured resume PDF URL actually resolves to an application/pdf
 * response instead of a Vite/Vercel SPA HTML fallback page.
 * Returns 'idle' | 'checking' | 'available' | 'missing'.
 */
export function useResumePdfAvailable(url) {
  const [status, setStatus] = useState(() => (url ? 'checking' : 'idle'))

  useEffect(() => {
    const targetUrl = typeof url === 'string' ? url.trim() : ''
    if (!targetUrl) {
      setStatus('idle')
      return undefined
    }

    const controller = new AbortController()
    setStatus('checking')

    fetch(targetUrl, { method: 'HEAD', signal: controller.signal })
      .then((response) => {
        const contentType = (response.headers.get('content-type') || '').toLowerCase()
        const isRealPdf = response.ok && contentType.includes('application/pdf')
        setStatus(isRealPdf ? 'available' : 'missing')
      })
      .catch((error) => {
        if (error && error.name === 'AbortError') return
        setStatus('missing')
      })

    return () => controller.abort()
  }, [url])

  return status
}
