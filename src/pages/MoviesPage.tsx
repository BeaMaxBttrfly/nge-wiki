import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import MovieCard from '../components/MovieCard'
import useMovies from '../hooks/useMovies'

export default function MoviesPage() {
  const { movies, loading, error, retry } = useMovies()
  const sorted = [...movies].sort((a, b) => a.release_date.localeCompare(b.release_date))

  return (
    <main className="archive-page">
      <header className="archive-heading">
        <p>THEATRICAL // ENDINGS + REBUILD</p>
        <h1>Movies</h1>
      </header>
      {loading && <LoadingState label="Retrieving film archive" />}
      {error && <ErrorState message={error} onRetry={retry} />}
      {!loading && !error && sorted.length === 0 && <div className="empty-state">No film records found.</div>}
      {!loading && !error && sorted.length > 0 && (
        <section className="movie-grid">
          {sorted.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
        </section>
      )}
    </main>
  )
}
