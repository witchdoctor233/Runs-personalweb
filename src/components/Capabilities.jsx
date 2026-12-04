import Reveal from './Reveal'
import { capabilities, toolStrip } from '../data/site'

export default function Capabilities() {
  return (
    <section className="section section--tight" id="caps">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-head__left">
            <span className="sec-label">03 — Capabilities</span>
            <h2 className="sec-title">个人优势</h2>
          </div>
          <p className="sec-note">
            洞察、创意、拍摄、剪辑一次打通，也让 AI 成为创意流程里的常规工具。
          </p>
        </Reveal>

        <div className="caps">
          {capabilities.map((c, i) => (
            <Reveal className="cap" key={c.no} delay={(i % 3) * 90}>
              <span className="cap__no">{c.no}</span>
              <div className="cap__icon" aria-hidden="true" />
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <div className="tags">
                {c.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="toolstrip">
            <span className="toolstrip__label">Toolkit</span>
            {toolStrip.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
