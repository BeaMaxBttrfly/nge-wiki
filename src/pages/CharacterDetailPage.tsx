import { useParams } from 'react-router-dom'
import type { Character } from '../characters'
import DetailLayout, { DetailNotFound } from '../components/DetailLayout'
import charactersData from '../data/characters.json'

export default function CharacterDetailPage() {
  const { id } = useParams()
  const character = (charactersData as Character[]).find((item) => item.id === id)

  if (!character) return <DetailNotFound backTo="/characters" />

  return (
    <DetailLayout
      eyebrow={`PERSONNEL // ${character.affiliation.toUpperCase()}`}
      title={character.name}
      japaneseTitle={character.nameJapanese}
      backTo="/characters"
      metadata={[
        { label: 'Role', value: character.role },
        { label: 'Affiliation', value: character.affiliation },
      ]}
      description={character.description}
    >
      <div className="character-detail-image">
        <img src={character.image} alt={character.name} />
        <span>NERV // PERSONNEL FILE</span>
      </div>
    </DetailLayout>
  )
}
