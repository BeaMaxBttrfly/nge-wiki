import EpisodeCard from '../components/EpisodeCard'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import useEpisodes from '../hooks/useEpisodes'

export default function EpisodesPage() {
  const { episodes, loading, error, retry } = useEpisodes()
  const sorted = [...episodes].sort((a, b) => a.episode_number - b.episode_number)

  return (
    <main className="archive-page">
      <header className="archive-heading">
        <p>TV SERIES // 26 EPISODES</p>
        <h1>Episodes</h1>
      </header>
      {loading && <LoadingState label="Retrieving episode archive" />}
      {error && <ErrorState message={error} onRetry={retry} />}
      {!loading && !error && sorted.length === 0 && <div className="empty-state">No episode records found.</div>}
      {!loading && !error && sorted.length > 0 && (
        <section className="episode-grid">
          {sorted.map((episode) => <EpisodeCard key={episode.id} episode={episode} />)}
        </section>
      )}
    </main>
  )
}
