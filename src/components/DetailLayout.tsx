import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface DetailLayoutProps {
  eyebrow: string
  title: string
  japaneseTitle: string
  backTo: string
  metadata: { label: string; value: string }[]
  description: string
  children: ReactNode
}

export default function DetailLayout({
  eyebrow,
  title,
  japaneseTitle,
  backTo,
  metadata,
  description,
  children,
}: DetailLayoutProps) {
  return (
    <main className="detail-page">
      <article className="detail-shell">
        <Link className="detail-back" to={backTo}>← Back to archive</Link>
        <div className="detail-columns">
          <section className="detail-copy">
            <p className="detail-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="detail-japanese">{japaneseTitle}</p>
            <dl className="detail-metadata">
              {metadata.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="detail-description">{description}</p>
          </section>
          <aside className="detail-visual" aria-label={`${title} visual`}>
            {children}
          </aside>
        </div>
      </article>
    </main>
  )
}

export function DetailNotFound({ backTo }: { backTo: string }) {
  return (
    <main className="detail-page">
      <section className="detail-not-found">
        <p>ARCHIVE // RECORD NOT FOUND</p>
        <h1>Record not found</h1>
        <Link className="detail-back" to={backTo}>← Back to archive</Link>
      </section>
    </main>
  )
}
