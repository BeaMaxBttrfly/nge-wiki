import { useCallback, useEffect, useState } from 'react'
import type { Movie } from '../types'

export default function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([])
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
    fetch('https://nge-api.dev/v1/movies', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Archive returned ${response.status}`)
        return response.json() as Promise<{ data: Movie[] }>
      })
      .then((payload) => setMovies(payload.data ?? []))
      .catch((caught: unknown) => {
        if (caught instanceof DOMException && caught.name === 'AbortError') return
        setError(caught instanceof Error ? caught.message : 'Unable to load movies')
      })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [attempt])

  return { movies, loading, error, retry }
}
