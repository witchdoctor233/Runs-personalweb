import { useEffect, useState } from 'react'

// 探测素材文件是否存在。放进 public/works/ 就自动生效，不用改代码。
export function useAsset(src) {
  const [state, setState] = useState(src ? 'checking' : 'missing')

  useEffect(() => {
    if (!src) {
      setState('missing')
      return
    }
    let alive = true
    setState('checking')
    fetch(src, { method: 'HEAD' })
      .then((r) => {
        if (!alive) return
        const ct = r.headers.get('content-type') || ''
        // vite dev 的 SPA 兜底可能把不存在的路径返回成 index.html，这里视为不存在
        setState(r.ok && !ct.includes('text/html') ? 'ok' : 'missing')
      })
      .catch(() => {
        if (alive) setState('missing')
      })
    return () => {
      alive = false
    }
  }, [src])

  return state
}

const TYPE_LABEL = { video: '视频', pdf: 'PDF', image: '图片' }

export default function MediaAsset({ item, className = '' }) {
  const state = useAsset(item.src)

  if (state !== 'ok') {
    return (
      <figure className={`asset asset--pending ${className}`}>
        <div className="asset__ph">
          <span className="asset__badge">{TYPE_LABEL[item.type] || '素材'}</span>
          <code>{item.src}</code>
          <small>待放入 public{item.src}</small>
        </div>
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    )
  }

  if (item.type === 'video') {
    return (
      <figure className={`asset ${className}`}>
        <video
          src={item.src}
          poster={item.poster}
          controls
          playsInline
          preload="metadata"
        />
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    )
  }

  if (item.type === 'pdf') {
    return (
      <figure className={`asset asset--doc ${className}`}>
        <a className="asset__doc" href={item.src} target="_blank" rel="noreferrer">
          <span className="asset__badge">PDF</span>
          <strong>{item.caption || '查看文档'}</strong>
          <em>点击在新标签页打开</em>
        </a>
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    )
  }

  return (
    <figure className={`asset ${className}`}>
      <img src={item.src} alt={item.caption || ''} loading="lazy" />
      {item.caption && <figcaption>{item.caption}</figcaption>}
    </figure>
  )
}

// 项目封面：优先用 public/works 下的真实图，没放就回落到 SVG 占位
export function SmartImage({ project, className }) {
  const state = useAsset(project.cover)
  const src = state === 'ok' ? project.cover : project.coverFallback
  return (
    <img
      src={src}
      alt={project.title}
      className={className}
      loading="lazy"
    />
  )
}
