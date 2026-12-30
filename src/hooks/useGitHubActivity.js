import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'

const CACHE_TTL_MS = 15 * 60 * 1000 // ~15 minutes

function getCacheKey(username) {
  return `akilan-github-cache:${username.toLowerCase()}`
}

function readCache(username) {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.sessionStorage.getItem(getCacheKey(username))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      window.sessionStorage.removeItem(getCacheKey(username))
      return null
    }
    return parsed.data
  } catch {
    return null
  }
}

function writeCache(username, data) {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(
      getCacheKey(username),
      JSON.stringify({ timestamp: Date.now(), data })
    )
  } catch {
    // Ignore storage quota/access errors
  }
}

/**
 * Fetches public GitHub profile, repositories, and recent public events
 * with 15-minute sessionStorage caching. Never invents fallback metrics.
 */
export function useGitHubActivity(username) {
  const envUsername =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_GITHUB_USERNAME
      ? String(import.meta.env.VITE_GITHUB_USERNAME).trim()
      : ''
  const argUsername = typeof username === 'string' ? username.trim() : ''
  const fallbackUsername =
    typeof profile.githubUsername === 'string' ? profile.githubUsername.trim() : ''
  const trimmed = envUsername || argUsername || fallbackUsername

  const [state, setState] = useState(() => ({
    status: trimmed ? 'loading' : 'unconfigured',
    profile: null,
    repos: [],
    events: [],
    error: '',
    fetchedAt: null,
  }))

  useEffect(() => {
    if (!trimmed) {
      setState({
        status: 'unconfigured',
        profile: null,
        repos: [],
        events: [],
        error: '',
        fetchedAt: null,
      })
      return undefined
    }

    const cached = readCache(trimmed)
    if (cached) {
      setState({
        status: 'ready',
        ...cached,
        error: '',
      })
      return undefined
    }

    const controller = new AbortController()
    setState((prev) => ({ ...prev, status: 'loading', error: '' }))

    const base = `https://api.github.com/users/${encodeURIComponent(trimmed)}`
    const headers = { Accept: 'application/vnd.github+json' }

    Promise.all([
      fetch(base, { headers, signal: controller.signal }),
      fetch(`${base}/repos?sort=updated&per_page=4&type=owner`, {
        headers,
        signal: controller.signal,
      }),
      fetch(`${base}/events/public?per_page=5`, {
        headers,
        signal: controller.signal,
      }),
    ])
      .then(async ([profileRes, reposRes, eventsRes]) => {
        if (profileRes.status === 403 || reposRes.status === 403 || eventsRes.status === 403) {
          throw new Error('rate-limit')
        }
        if (profileRes.status === 404) {
          throw new Error('not-found')
        }
        if (!profileRes.ok) {
          throw new Error('network')
        }

        const profileData = await profileRes.json()
        const reposData = reposRes.ok ? await reposRes.json() : []
        const eventsData = eventsRes.ok ? await eventsRes.json() : []

        const payload = {
          profile: {
            login: profileData.login,
            name: profileData.name || profileData.login,
            avatarUrl: profileData.avatar_url,
            htmlUrl: profileData.html_url,
            bio: profileData.bio || '',
            publicRepos: profileData.public_repos,
            followers: profileData.followers,
            following: profileData.following,
          },
          repos: Array.isArray(reposData)
            ? reposData.slice(0, 4).map((repo) => ({
                id: repo.id,
                name: repo.name,
                htmlUrl: repo.html_url,
                description: repo.description || '',
                language: repo.language || '',
                stars: repo.stargazers_count,
                updatedAt: repo.updated_at,
              }))
            : [],
          events: Array.isArray(eventsData)
            ? eventsData.slice(0, 5).map((ev) => ({
                id: ev.id,
                type: ev.type,
                repo: ev.repo?.name || '',
                createdAt: ev.created_at,
              }))
            : [],
          fetchedAt: new Date().toISOString(),
        }

        writeCache(trimmed, payload)
        setState({
          status: 'ready',
          ...payload,
          error: '',
        })
      })
      .catch((error) => {
        if (error && error.name === 'AbortError') return
        const code = error?.message || 'network'
        setState({
          status: 'error',
          profile: null,
          repos: [],
          events: [],
          error:
            code === 'rate-limit'
              ? 'GitHub API rate limit reached. Please retry in a few minutes.'
              : code === 'not-found'
                ? `GitHub user "${trimmed}" was not found.`
                : 'Unable to reach GitHub public API right now (offline or blocked).',
          fetchedAt: null,
        })
      })

    return () => controller.abort()
  }, [trimmed])

  return state
}
