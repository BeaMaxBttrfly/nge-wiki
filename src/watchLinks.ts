const JUSTWATCH_UK_SEARCH = 'https://www.justwatch.com/uk/search?q='

export function buildJustWatchSearchUrl(query: string) {
  return `${JUSTWATCH_UK_SEARCH}${encodeURIComponent(query)}`
}
