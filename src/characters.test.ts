import { describe, expect, it } from 'vitest'
import { filterCharacters, type Character } from './characters'

const characters: Character[] = [
  { id: 'shinji', name: 'Shinji Ikari', nameJapanese: '碇シンジ', role: 'Third Child', affiliation: 'NERV', description: '', image: '' },
  { id: 'misato', name: 'Misato Katsuragi', nameJapanese: '葛城ミサト', role: 'Operations Director', affiliation: 'NERV', description: '', image: '' },
]

describe('filterCharacters', () => {
  it('matches English name, Japanese name, role, and affiliation case-insensitively', () => {
    expect(filterCharacters(characters, 'shinji').map((item) => item.id)).toEqual(['shinji'])
    expect(filterCharacters(characters, 'ミサト').map((item) => item.id)).toEqual(['misato'])
    expect(filterCharacters(characters, 'director').map((item) => item.id)).toEqual(['misato'])
    expect(filterCharacters(characters, 'nerv').map((item) => item.id)).toEqual(['shinji', 'misato'])
  })
})
