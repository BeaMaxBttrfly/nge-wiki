import { Link } from 'react-router-dom'
import type { Movie } from '../types'

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link className="movie-card movie-card-link" to={`/movies/${movie.id}`}>
      <div className="movie-meta">
        <time dateTime={movie.release_date}>{movie.release_date}</time>
        <span>{movie.runtime} min</span>
      </div>
      <h2>{movie.title}</h2>
      <p className="japanese-title">{movie.title_japanese}</p>
      <p className="synopsis">{movie.synopsis}</p>
    </Link>
  )
}
