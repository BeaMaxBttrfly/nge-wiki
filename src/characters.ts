export interface Character {
  id: string
  name: string
  nameJapanese: string
  role: string
  affiliation: string
  description: string
  image: string
}

export function filterCharacters(characters: Character[], query: string): Character[] {
  const normalized = query.trim().toLocaleLowerCase()
  if (!normalized) return characters

  return characters.filter((character) =>
    [character.name, character.nameJapanese, character.role, character.affiliation]
      .some((value) => value.toLocaleLowerCase().includes(normalized)),
  )
}
