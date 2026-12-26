import { useCallback, useEffect, useState } from 'react'
import type { Episode } from '../types'

export default function useEpisodes() {
  const [episodes, setEpisodes] = useState<Episode[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => {
    setLoading(true)
    setError('')
    setAttempt((value) => value + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://nge-api.dev/v1/episodes', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Archive returned ${response.status}`)
        return response.json() as Promise<{ data: Episode[] }>
      })
      .then((payload) => setEpisodes(payload.data ?? []))
      .catch((caught: unknown) => {
        if (caught instanceof DOMException && caught.name === 'AbortError') return
        setError(caught instanceof Error ? caught.message : 'Unable to load episodes')
      })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [attempt])

  return { episodes, loading, error, retry }
}
