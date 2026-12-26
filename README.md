# NGE Archive

A responsive Evangelion archive built with React, TypeScript, and Vite. Browse episode and movie records, explore character profiles and portraits, and follow UK JustWatch searches from episode and movie detail pages to check current legal availability.

The archive does not host or play video. Streaming availability varies by region and can change over time.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest test suite |

## Pages

- `/` — archive home
- `/episodes` — episode index
- `/episodes/:id` — episode details with a series-level JustWatch UK search
- `/movies` — movie index
- `/movies/:id` — movie details with a title-specific JustWatch UK search
- `/characters` — character index
- `/characters/:id` — character profile

Episode detail pages search JustWatch for *Neon Genesis Evangelion*, since the API has no episode-specific provider or watch identifiers. Movie pages search by the movie's API title. Both links open a JustWatch UK search page—not direct playback—in a new tab; availability and results may vary.

## Data sources

- Episodes: `https://nge-api.dev/v1/episodes`
- Movies: `https://nge-api.dev/v1/movies`
- Character records: [`src/data/characters.json`](./src/data/characters.json)
- Character portraits: image files in `public/` (PNG and WebP)

Episode and movie pages load archive records from the API. Character records and portrait paths are maintained locally.

## Project layout

```text
src/
  components/   Shared layout, navigation, loading, and archive components
  data/         Local character records
  hooks/        Episode and movie API data hooks
  pages/        Home, index, and detail routes
  App.tsx       Application routes
  App.css       Archive styles
public/         Static assets and character portraits
```
