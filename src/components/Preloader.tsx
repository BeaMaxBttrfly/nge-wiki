import { useEffect, useState } from 'react'

interface PreloaderProps {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const startedAt = Date.now()
    const progressTimer = window.setInterval(() => {
      const next = Math.min(100, Math.floor(((Date.now() - startedAt) / 2304) * 100))
      setProgress(next)
    }, 24)
    const completionTimer = window.setTimeout(onComplete, 2400)
    return () => {
      window.clearInterval(progressTimer)
      window.clearTimeout(completionTimer)
    }
  }, [onComplete])

  return (
    <main className="preloader" aria-label="Loading Evangelion Archive">
      <div className="preloader-code">NERV // SYSTEM ENTRY</div>
      <div className="preloader-glyph" aria-hidden="true">
        <span className="glyph-ring glyph-ring-a" />
        <span className="glyph-ring glyph-ring-b" />
        <span className="glyph-cross" />
        <img src="/nerv-logo.png" alt="NERV" />
      </div>
      <div className="preloader-status">
        <span>MAGI</span>
        <div className="preloader-sync">
          <div
            className="preloader-progress"
            role="progressbar"
            aria-label="System synchronization"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
          <span>SYNC {progress}%</span>
        </div>
      </div>
    </main>
  )
}
