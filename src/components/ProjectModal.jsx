import { useEffect } from 'react'
import MediaAsset, { SmartImage } from './MediaAsset'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    document.body.classList.add('is-locked')
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="关闭">
          ✕
        </button>

        <div className="modal__media">
          <SmartImage project={project} />
        </div>

        <div className="modal__body">
          <div>
            <span className="sec-label">
              {project.no} — {project.cat}
            </span>
            <h3>{project.title}</h3>

            {'insight' in project && (project.insight || import.meta.env.DEV) && (
              <div className="pf">
                <div className="pf__label">
                  <span>Insight</span>
                  <em>我看到的</em>
                </div>
                {project.insight ? (
                  <div className="pf__body">
                    <p className="pf__lead">{project.insight}</p>
                  </div>
                ) : (
                  <div className="pf__todo">
                    <strong>待补充</strong>
                    <span>
                      一句你发现的真实痛点。例：备考季的大学生不是困，是不敢睡。
                    </span>
                  </div>
                )}
              </div>
            )}

            {'bigIdea' in project && (project.bigIdea || import.meta.env.DEV) && (
              <div className="pf">
                <div className="pf__label">
                  <span>Big Idea</span>
                  <em>怎么破题</em>
                </div>
                {project.bigIdea ? (
                  <div className="pf__body">
                    <p className="pf__lead pf__lead--accent">{project.bigIdea}</p>
                  </div>
                ) : (
                  <div className="pf__todo">
                    <strong>待补充</strong>
                    <span>
                      核心创意概念或主 slogan。例：把「提神」翻译成「再撑一会儿」的场景陪伴。
                    </span>
                  </div>
                )}
              </div>
            )}

            <div className="pf">
              <div className="pf__label">
                <span>Execution</span>
                <em>做出来的东西</em>
              </div>
              <div className="pf__body">
                <div className="media-grid">
                  {project.media.map((m) => (
                    <MediaAsset key={m.src} item={m} />
                  ))}
                </div>
              </div>
            </div>

            <div className="pf">
              <div className="pf__label">
                <span>Role</span>
                <em>我做了什么</em>
              </div>
              <div className="pf__body">
                <ul className="modal__list">
                  {project.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pf">
              <div className="pf__label">
                <span>Output</span>
                <em>最终产出</em>
              </div>
              <div className="pf__body">
                <ul className="modal__list modal__list--result">
                  {project.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="tags" style={{ marginTop: 28 }}>
              {project.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="modal__meta">
            <div>
              <small>Type</small>
              <strong>{project.client}</strong>
            </div>
            <div>
              <small>Role</small>
              <strong>{project.role}</strong>
            </div>
            <div>
              <small>Period</small>
              <strong>{project.period}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
