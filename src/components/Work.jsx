import { useMemo, useState } from 'react'
import Reveal from './Reveal'
import { SmartImage } from './MediaAsset'
import { projectFilters, projects } from '../data/site'

export default function Work({ onOpen }) {
  const [filter, setFilter] = useState('全部')

  const list = useMemo(
    () => (filter === '全部' ? projects : projects.filter((p) => p.cat === filter)),
    [filter],
  )

  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-head__left">
            <span className="sec-label">01 — Selected Work</span>
            <h2 className="sec-title">我做过的</h2>
          </div>
          <p className="sec-note">
            写过的案子、拍过的片子、在操场上真干出来的事。视频直接点开看，案子点进去翻。
          </p>
        </Reveal>

        <div className="work__bar">
          <div className="filters">
            {projectFilters.map((f) => (
              <button
                key={f}
                className={`chip ${filter === f ? 'is-on' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="work__count">
            {String(list.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} 项目
          </span>
        </div>

        <div className="work__grid">
          {list.map((p, i) => {
            const directVideo = p.inlineVideo
              ? p.media?.find((m) => m.type === 'video')
              : null
            const isBanner = list.length % 3 === 1 && i === list.length - 1

            const cardInner = (
              <>
                <div
                  className="card__media"
                  onClick={directVideo ? (e) => e.stopPropagation() : undefined}
                >
                  <span className="card__no">{p.no}</span>
                  <span className="card__cat">{p.cat}</span>
                  {directVideo ? (
                    <video
                      src={directVideo.src}
                      poster={directVideo.poster || p.cover}
                      controls
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <SmartImage project={p} />
                  )}
                  {import.meta.env.DEV && 'bigIdea' in p && !p.bigIdea && (
                    <span className="card__todo">待补核心创意</span>
                  )}
                </div>

                <div
                  className="card__body"
                  onClick={directVideo ? () => onOpen(p) : undefined}
                >
                  <span className="card__client">{p.client}</span>
                  <h3 className="card__title">{p.title}</h3>
                  <p className="card__summary">{p.summary}</p>

                  <div className="card__foot">
                    <div className="tags">
                      {p.tags.slice(0, 3).map((t) => (
                        <span className="tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )

            if (directVideo) {
              return (
                <Reveal
                  key={p.id}
                  delay={i * 50}
                  className={`card card--video ${isBanner ? 'card--banner' : ''}`}
                  as="article"
                  aria-label={`视频项目：${p.title}`}
                >
                  {cardInner}
                </Reveal>
              )
            }

            return (
              <Reveal
                key={p.id}
                delay={i * 50}
                className={`card ${isBanner ? 'card--banner' : ''}`}
                as="button"
                onClick={() => onOpen(p)}
                aria-label={`查看项目详情：${p.title}`}
              >
                {cardInner}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
