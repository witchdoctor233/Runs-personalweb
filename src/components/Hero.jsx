import { useEffect, useRef, useState } from 'react'
import { headline } from '../data/site'

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true)
  const videoRef = useRef(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v || !videoOk) return
    v.defaultMuted = true
    v.muted = true
    v.play().catch(() => {})
  }, [videoOk])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" id="top">
      <div className="hero__media">
        {videoOk ? (
          <video
            ref={videoRef}
            className="hero__video"
            src="/works/films/hero-shangyouyushi.mp4"
            poster="/works/films/poster-shangyouyushi.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onError={() => setVideoOk(false)}
          />
        ) : (
          <img className="hero__img" src="/media/hero-runs.png" alt="" aria-hidden="true" />
        )}
        <div className="hero__grid" />
      </div>
      <div className="hero__veil" />
      <div className="hero__grain" />

      <div className="hero__body">
        <div className="hero__inner">
          <div>
            <h1 className="hero__title">
              {headline.lines.map((line, i) => (
                <span className="line-mask" key={line}>
                  <span style={{ '--d': `${120 + i * 140}ms` }}>{line}</span>
                </span>
              ))}
            </h1>


            <div className="hero__actions">
              <button className="btn btn--solid" onClick={() => scrollTo('work')}>
                <span>看看我做过的</span>
                <span className="btn__dot" />
              </button>
            </div>
          </div>

        </div>
      </div>

    </section>
  )
}
