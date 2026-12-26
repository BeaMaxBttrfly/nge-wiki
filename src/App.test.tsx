import { act, cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import Preloader from './components/Preloader'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('App', () => {
  it('reports progress before completing', () => {
    vi.useFakeTimers()
    const onComplete = vi.fn()
    render(<Preloader onComplete={onComplete} />)

    const progress = screen.getByRole('progressbar')
    expect(progress.getAttribute('aria-valuenow')).toBe('0')

    act(() => {
      vi.advanceTimersByTime(1200)
    })
    const midpoint = Number(progress.getAttribute('aria-valuenow'))
    expect(midpoint).toBeGreaterThan(0)
    expect(midpoint).toBeLessThan(100)
    expect(onComplete).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(1104)
    })
    expect(progress.getAttribute('aria-valuenow')).toBe('100')
    expect(onComplete).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(96)
    })
    expect(onComplete).toHaveBeenCalledOnce()
  })

  it('reveals the home page after the preloader completes', () => {
    vi.useFakeTimers()
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByText('NERV // SYSTEM ENTRY')).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(2400)
    })

    expect(screen.getByText('EVANGELION ARCHIVE')).toBeTruthy()
  })
})
