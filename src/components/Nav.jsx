import { useEffect, useState } from 'react'
import { profile } from '../data/site'

const NAV = [
  { id: 'work', label: '我做过的' },
  { id: 'about', label: '关于我' },
  { id: 'contact', label: '联系方式' },
]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(1, y / h) : 0)

      if (y < 240) {
        setActive('')
        return
      }

      const probe = y + window.innerHeight * 0.35
      let current = ''
      for (const n of NAV) {
        const el = document.getElementById(n.id)
        if (el && el.offsetTop <= probe) {
          current = n.id
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <div className="progress" style={{ width: `${progress * 100}%` }} />
      <header className={`nav ${solid ? 'is-solid' : ''}`}>
        <div className="nav__inner">
          <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            
            <span>
              <span className="brand__name">{profile.brand || profile.name}</span>
              <span className="brand__sub" style={{ display: 'block' }}>Portfolio · 2028</span>
            </span>
          </a>

          <nav className="nav__links">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`nav__link ${active === n.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault()
                  go(n.id)
                }}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="nav__cta">
            <a
              className="btn"
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go('contact')
              }}
            >
              <span>联系我</span>
              <span className="btn__dot" />
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
