import { Link } from 'react-router-dom'

const cards = [
  { number: '01', title: 'Episodes', to: '/episodes', copy: 'Original television broadcast archive' },
  { number: '02', title: 'Movies', to: '/movies', copy: 'Endings and Rebuild chronology' },
  { number: '03', title: 'Characters', to: '/characters', copy: 'Pilots, staff and classified personnel' },
]

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">NERV DATABASE // 1995—2021</p>
          <h1><span>NEON GENESIS</span><strong>EVANGELION</strong></h1>
          <p className="hero-subtitle">EVANGELION ARCHIVE</p>
        </div>
        <div className="hero-status">
          <span>GEHIRN</span>
          <b>ACTIVE</b>
        </div>
      </section>
      <section className="home-nav" aria-label="Archive sections">
        {cards.map((card) => (
          <Link className="home-card" to={card.to} key={card.to}>
            <span className="card-number">{card.number}</span>
            <div>
              <h2>{card.title}</h2>
              <p>{card.copy}</p>
            </div>
            <span className="card-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </section>
    </main>
  )
}
