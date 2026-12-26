export interface Episode {
  id: string
  episode_number: number
  title: string
  title_japanese: string
  air_date: string
  synopsis: string
  show_id: string
}

export interface Movie {
  id: string
  title: string
  title_japanese: string
  release_date: string
  runtime: number
  synopsis: string
  studio_id: string
}
