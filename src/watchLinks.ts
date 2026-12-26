const ANIYAN_SEARCH = 'https://aniyan.to/'

export function buildAniyanWatchUrl(query: string, title: string, id: string, episodeNumber?: number) {
  if (episodeNumber !== undefined) {
    return episodePath({ title, episode_number: episodeNumber })
  }
  return moviePath(title, id)
}

function pathSlug(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'record'
}

function movieSlug(title: string, id: string) {
  return `${pathSlug(title)}-${pathSlug(id)}`
}

function moviePath(title: string, id: string) {
  return `${ANIYAN_SEARCH}search?keyword=${encodeURIComponent(title)}`
}

function episodePath(episode: { title: string; episode_number: number }) {
  return `${ANIYAN_SEARCH}watch/neon-genesis-evangelion-d0uqe/${episode.episode_number}?lang=sub`
}

