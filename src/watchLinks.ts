const ANIYAN_SEARCH = 'https://aniyan.to/'

export function buildAniyanWatchUrl(title: string, episodeNumber?: number) {
  if (episodeNumber !== undefined) {
    return episodePath({ title, episode_number: episodeNumber })
  }
  return moviePath(title)
}

function moviePath(title: string) {
  return `${ANIYAN_SEARCH}search?keyword=${encodeURIComponent(title)}`
}

function episodePath(episode: { title: string; episode_number: number }) {
  return `${ANIYAN_SEARCH}watch/neon-genesis-evangelion-d0uqe/${episode.episode_number}?lang=sub`
}
