import type { Character } from '../characters'
import { Link } from 'react-router-dom'

export default function CharacterCard({ character }: { character: Character }) {
  const initials = character.name.split(' ').map((part) => part[0]).join('').slice(0, 2)

  return (
    <Link className="character-card character-card-link" to={`/characters/${character.id}`}>
      <div className="character-portrait">
        {character.image
          ? <img src={character.image} alt={character.name} />
          : <span>{initials}</span>}
      </div>
      <div className="character-copy">
        <p>{character.affiliation}</p>
        <h2>{character.name}</h2>
        <span className="japanese-title">{character.nameJapanese}</span>
        <strong>{character.role}</strong>
        <p className="synopsis">{character.description}</p>
      </div>
    </Link>
  )
}
