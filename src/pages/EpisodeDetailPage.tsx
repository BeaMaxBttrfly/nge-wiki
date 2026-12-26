import { useParams } from 'react-router-dom'
import DetailLayout, { DetailNotFound } from '../components/DetailLayout'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import useEpisodes from '../hooks/useEpisodes'
import { buildAniyanWatchUrl } from '../watchLinks'

export default function EpisodeDetailPage() {
  const { id } = useParams()
  const { episodes, loading, error, retry } = useEpisodes()

  if (loading) return <main className="detail-page"><LoadingState label="Retrieving episode record" /></main>
  if (error) return <main className="detail-page"><ErrorState message={error} onRetry={retry} /></main>

  const episode = episodes.find((item) => item.id === id)
  if (!episode) return <DetailNotFound backTo="/episodes" />

  return (
    <DetailLayout
      eyebrow={`NERV DATABASE // EPISODE ${String(episode.episode_number).padStart(2, '0')}`}
      title={episode.title}
      japaneseTitle={episode.title_japanese}
      backTo="/episodes"
      metadata={[
        { label: 'Episode', value: String(episode.episode_number).padStart(2, '0') },
        { label: 'Air date', value: episode.air_date },
      ]}
      description={episode.synopsis}
      watchUrl={buildAniyanWatchUrl('Neon Genesis Evangelion', episode.title, episode.id, episode.episode_number)}
    >
      <div className="detail-art episode-art" aria-hidden="true">
        <span className="art-kicker">NEON GENESIS / ARCHIVE</span>
        <strong>{String(episode.episode_number).padStart(2, '0')}</strong>
        <span className="art-caption">EPISODE // TOKYO-3</span>
      </div>
    </DetailLayout>
  )
}
