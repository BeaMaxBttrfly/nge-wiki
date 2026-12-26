import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import CharacterDetailPage from './pages/CharacterDetailPage'
import Preloader from './components/Preloader'
import SiteHeader from './components/SiteHeader'
import CharactersPage from './pages/CharactersPage'
import EpisodeDetailPage from './pages/EpisodeDetailPage'
import EpisodesPage from './pages/EpisodesPage'
import HomePage from './pages/HomePage'
import MovieDetailPage from './pages/MovieDetailPage'
import MoviesPage from './pages/MoviesPage'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    document.title = 'NGE // Evangelion Archive'
  }, [])

  if (!ready) return <Preloader onComplete={() => setReady(true)} />

  return (
    <div className="app-shell">
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/episodes/:id" element={<EpisodeDetailPage />} />
        <Route path="/movies/:id" element={<MovieDetailPage />} />
        <Route path="/characters/:id" element={<CharacterDetailPage />} />
        <Route path="/episodes" element={<EpisodesPage />} />
        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
