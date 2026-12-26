import { Link } from 'react-router-dom'
import type { Episode } from '../types'

export default function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <Link className="episode-card episode-card-link" to={`/episodes/${episode.id}`}>
      <header>
        <span className="record-index">{String(episode.episode_number).padStart(2, '0')}</span>
        <time dateTime={episode.air_date}>{episode.air_date}</time>
      </header>
      <h2>{episode.title}</h2>
      <p className="japanese-title">{episode.title_japanese}</p>
      <p className="synopsis">{episode.synopsis}</p>
    </Link>
  )
}
