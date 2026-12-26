import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import CharacterCard from './components/CharacterCard'
import characters from './data/characters.json'
import type { Character } from './characters'

const episode = {
  id: 'episode-1',
  episode_number: 1,
  title: 'Angel Attack',
  title_japanese: '使徒、襲来',
  air_date: '1995-10-04',
  synopsis: 'Shinji arrives in Tokyo-3 and is recruited to pilot Unit-01.',
  show_id: 'show-1',
}

const movie = {
  id: 'movie-1',
  title: 'The End of Evangelion',
  title_japanese: '新世紀エヴァンゲリオン劇場版 Air/まごころを、君に',
  release_date: '1997-07-19',
  runtime: 87,
  synopsis: 'SEELE launches an attack on NERV headquarters.',
  studio_id: 'studio-1',
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

async function openRoute(path: string) {
  vi.useFakeTimers()
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
  act(() => {
    vi.advanceTimersByTime(2400)
  })
  vi.useRealTimers()
}

function respondWith(data: unknown[]) {
  return {
    ok: true,
    status: 200,
    json: async () => ({ data }),
  }
}

describe('episode and movie detail routes', () => {
  it('loads episode details from a direct route', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respondWith([episode])))
    await openRoute('/episodes/episode-1')

    expect(await screen.findByRole('heading', { name: 'Angel Attack' })).toBeTruthy()
    expect(screen.getByText('使徒、襲来')).toBeTruthy()
    expect(screen.getByText('1995-10-04')).toBeTruthy()
    expect(screen.getByText(episode.synopsis)).toBeTruthy()
    const watchLink = screen.getByRole('link', { name: /watch here/i })
    expect(watchLink.getAttribute('href'))
      .toBe('https://www.justwatch.com/uk/search?q=Neon%20Genesis%20Evangelion')
    expect(watchLink.getAttribute('target')).toBe('_blank')
    expect(watchLink.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('loads movie details from a direct route', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respondWith([movie])))
    await openRoute('/movies/movie-1')

    expect(await screen.findByRole('heading', { name: 'The End of Evangelion' })).toBeTruthy()
    expect(screen.getByText('1997-07-19')).toBeTruthy()
    expect(screen.getByText('87 min')).toBeTruthy()
    expect(screen.getByText(movie.synopsis)).toBeTruthy()
    const watchLink = screen.getByRole('link', { name: /watch here/i })
    expect(watchLink.getAttribute('href'))
      .toBe('https://www.justwatch.com/uk/search?q=The%20End%20of%20Evangelion')
    expect(watchLink.getAttribute('target')).toBe('_blank')
    expect(watchLink.getAttribute('rel')).toBe('noopener noreferrer')
  })

  it('shows not found for an unknown API record', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respondWith([])))
    await openRoute('/episodes/missing-id')

    expect(await screen.findByRole('heading', { name: 'Record not found' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /back to archive/i }).getAttribute('href')).toBe('/episodes')
  })

  it('shows a retryable error for a failed episode fetch', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockRejectedValueOnce(new Error('Network unavailable'))
      .mockResolvedValueOnce(respondWith([episode])))
    await openRoute('/episodes/episode-1')

    expect((await screen.findByRole('alert')).textContent).toContain('Network unavailable')
    expect(screen.queryByText(/record not found/i)).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /retry connection/i }))

    expect(await screen.findByRole('heading', { name: 'Angel Attack' })).toBeTruthy()
  })
})

describe('character detail routes', () => {
  it('links a character card to its ID route', () => {
    const rei = characters.find((character) => character.id === 'rei') as Character
    render(
      <MemoryRouter>
        <CharacterCard character={rei} />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: /rei ayanami/i }).getAttribute('href')).toBe('/characters/rei')
  })

  it('uses the local PNG portrait on a character detail page', async () => {
    await openRoute('/characters/rei')

    const portrait = await screen.findByRole('img', { name: 'Rei Ayanami' })
    expect(portrait.getAttribute('src')).toBe('/rei.png')
    expect(screen.queryByRole('link', { name: /watch here/i })).toBeNull()
  })

  it('uses the local WebP portrait for Kaworu', async () => {
    await openRoute('/characters/kaworu')

    const portrait = await screen.findByRole('img', { name: 'Kaworu Nagisa' })
    expect(portrait.getAttribute('src')).toBe('/kaworu.webp')
  })

  it('shows not found for an unknown character', async () => {
    await openRoute('/characters/missing-id')

    expect(await screen.findByRole('heading', { name: 'Record not found' })).toBeTruthy()
    expect(screen.getByRole('link', { name: /back to archive/i }).getAttribute('href')).toBe('/characters')
  })
})
