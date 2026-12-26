import { describe, expect, it } from 'vitest'
import { buildAniyanWatchUrl } from './watchLinks'

describe('JustWatch search links', () => {
  it('builds the UK series search URL', () => {
    expect(buildAniyanWatchUrl('Neon Genesis Evangelion'))
      .toBe('https://www.justwatch.com/uk/search?q=Neon%20Genesis%20Evangelion')
  })

  it('URL-encodes an exact movie title', () => {
    expect(buildAniyanWatchUrl('The End: Evangelion'))
      .toBe('https://www.justwatch.com/uk/search?q=The%20End%3A%20Evangelion')
  })
})
