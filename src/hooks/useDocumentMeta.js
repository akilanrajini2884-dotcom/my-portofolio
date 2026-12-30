import { useEffect } from 'react'
import { profile } from '../data/profile.js'

function upsertMeta(attribute, key, content) {
  if (typeof document === 'undefined' || !content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

export function useDocumentMeta({ title, description } = {}) {
  useEffect(() => {
    if (typeof document === 'undefined') return

    const fullTitle = title
      ? `${title} — ${profile.name}`
      : `${profile.name} — ${profile.role}`
    const metaDescription = description || profile.bio

    document.title = fullTitle
    upsertMeta('name', 'description', metaDescription)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', metaDescription)
  }, [title, description])
}
