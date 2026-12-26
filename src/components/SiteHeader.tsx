import { NavLink } from 'react-router-dom'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="Evangelion archive home">
        <span>NGE</span>
        <small>ARCHIVE</small>
      </NavLink>
      <nav aria-label="Primary navigation">
        <NavLink to="/episodes">Episodes</NavLink>
        <NavLink to="/movies">Movies</NavLink>
        <NavLink to="/characters">Characters</NavLink>
      </nav>
      <span className="header-index">TOKYO-3 // 1995</span>
    </header>
  )
}
