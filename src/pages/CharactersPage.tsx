import { useMemo, useState } from 'react'
import CharacterCard from '../components/CharacterCard'
import charactersData from '../data/characters.json'
import { filterCharacters, type Character } from '../characters'

export default function CharactersPage() {
  const [query, setQuery] = useState('')
  const characters = charactersData as Character[]
  const filtered = useMemo(() => filterCharacters(characters, query), [characters, query])

  return (
    <main className="archive-page characters-page">
      <header className="archive-heading character-heading">
        <div>
          <p>PERSONNEL // CLASSIFIED INDEX</p>
          <h1>Characters</h1>
        </div>
        <label className="search-box">
          <span>Search archive</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="NAME / ROLE"
          />
        </label>
      </header>
      {filtered.length === 0
        ? <div className="empty-state">No characters match "{query}"</div>
        : (
          <section className="character-grid">
            {filtered.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </section>
        )}
    </main>
  )
}
