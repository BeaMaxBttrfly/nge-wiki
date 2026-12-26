import { useParams } from 'react-router-dom'
import DetailLayout, { DetailNotFound } from '../components/DetailLayout'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import useMovies from '../hooks/useMovies'
import { buildAniyanWatchUrl } from '../watchLinks'

export default function MovieDetailPage() {
  const { id } = useParams()
  const { movies, loading, error, retry } = useMovies()

  if (loading) return <main className="detail-page"><LoadingState label="Retrieving film record" /></main>
  if (error) return <main className="detail-page"><ErrorState message={error} onRetry={retry} /></main>

  const movie = movies.find((item) => item.id === id)
  if (!movie) return <DetailNotFound backTo="/movies" />

  return (
    <DetailLayout
      eyebrow={`NERV DATABASE // FEATURE FILM`}
      title={movie.title}
      japaneseTitle={movie.title_japanese}
      backTo="/movies"
      metadata={[
        { label: 'Release date', value: movie.release_date },
        { label: 'Runtime', value: `${movie.runtime} min` },
      ]}
      description={movie.synopsis}
      watchUrl={buildAniyanWatchUrl(movie.title, movie.title, movie.id)}
    >
      <div className="detail-art movie-art" aria-hidden="true">
        <span className="art-kicker">NEON GENESIS / CINEMA</span>
        <strong>{new Date(movie.release_date).getFullYear()}</strong>
        <span className="art-caption">THEATRICAL ARCHIVE</span>
      </div>
    </DetailLayout>
  )
}
