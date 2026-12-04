// Cloudflare Pages Function: 为 /works/**/*.mp4 补齐标准 HTTP 206 Range 分段响应，
// 解决 *.pages.dev 上浏览器无法拖动视频进度条的问题。

function parseRange(rangeHeader, totalSize) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim())
  if (!match) return null

  const [, startStr, endStr] = match
  let start
  let end

  if (startStr === '' && endStr === '') return null

  if (startStr === '') {
    // 后缀范围: bytes=-500
    const suffix = parseInt(endStr, 10)
    if (Number.isNaN(suffix) || suffix <= 0) return null
    start = Math.max(0, totalSize - suffix)
    end = totalSize - 1
  } else {
    start = parseInt(startStr, 10)
    end = endStr === '' ? totalSize - 1 : parseInt(endStr, 10)
  }

  if (
    Number.isNaN(start) ||
    Number.isNaN(end) ||
    start < 0 ||
    start >= totalSize ||
    end < start
  ) {
    return null
  }

  return { start, end: Math.min(end, totalSize - 1) }
}

function sliceStream(readable, start, end) {
  let pos = 0
  const reader = readable.getReader()

  return new ReadableStream({
    async pull(controller) {
      while (true) {
        const { done, value } = await reader.read()
        if (done) {
          controller.close()
          return
        }

        const chunkStart = pos
        const chunkEnd = pos + value.byteLength - 1
        pos += value.byteLength

        if (chunkEnd < start) {
          continue
        }

        const sliceFrom = Math.max(0, start - chunkStart)
        const sliceTo = Math.min(value.byteLength, end - chunkStart + 1)
        controller.enqueue(value.subarray(sliceFrom, sliceTo))

        if (chunkEnd >= end) {
          await reader.cancel()
          controller.close()
          return
        }
        return
      }
    },
    cancel() {
      return reader.cancel()
    },
  })
}

export async function onRequest(context) {
  const { request, env } = context
  const url = new URL(request.url)

  // 只处理 .mp4 视频，其余图片/PDF 直接走默认静态资源
  if (!url.pathname.toLowerCase().endsWith('.mp4')) {
    return context.next()
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return context.next()
  }

  // 直接从 Pages 静态资源层拉取原始未压缩文件
  const assetReq = new Request(url.toString(), {
    method: request.method === 'HEAD' ? 'HEAD' : 'GET',
  })
  const assetRes = await env.ASSETS.fetch(assetReq)

  if (!assetRes.ok) {
    return assetRes
  }

  const baseHeaders = new Headers()
  baseHeaders.set('Content-Type', 'video/mp4')
  baseHeaders.set('Accept-Ranges', 'bytes')
  baseHeaders.set('Cache-Control', 'public, max-age=86400')
  const etag = assetRes.headers.get('ETag')
  if (etag) baseHeaders.set('ETag', etag)

  if (request.method === 'HEAD') {
    const cl = assetRes.headers.get('Content-Length')
    if (cl) baseHeaders.set('Content-Length', cl)
    return new Response(null, { status: 200, headers: baseHeaders })
  }

  const rangeHeader = request.headers.get('Range')
  if (!rangeHeader) {
    const cl = assetRes.headers.get('Content-Length')
    if (cl) baseHeaders.set('Content-Length', cl)
    return new Response(assetRes.body, { status: 200, headers: baseHeaders })
  }

  // 如果底层已经返回了 206，直接补齐头信息透传
  if (assetRes.status === 206) {
    const h = new Headers(assetRes.headers)
    h.set('Accept-Ranges', 'bytes')
    h.set('Content-Type', 'video/mp4')
    return new Response(assetRes.body, { status: 206, headers: h })
  }

  const contentLengthHeader = assetRes.headers.get('Content-Length')
  let totalSize = contentLengthHeader ? parseInt(contentLengthHeader, 10) : NaN
  let bodyBuffer = null

  if (Number.isNaN(totalSize) || totalSize <= 0 || !assetRes.body) {
    bodyBuffer = await assetRes.arrayBuffer()
    totalSize = bodyBuffer.byteLength
  }

  const range = parseRange(rangeHeader, totalSize)
  if (!range) {
    if (assetRes.body && !bodyBuffer) {
      await assetRes.body.cancel().catch(() => {})
    }
    const h = new Headers(baseHeaders)
    h.set('Content-Range', `bytes */${totalSize}`)
    return new Response(null, { status: 416, headers: h })
  }

  const { start, end } = range
  const chunkLen = end - start + 1
  baseHeaders.set('Content-Range', `bytes ${start}-${end}/${totalSize}`)
  baseHeaders.set('Content-Length', String(chunkLen))

  const slicedBody = bodyBuffer
    ? bodyBuffer.slice(start, end + 1)
    : sliceStream(assetRes.body, start, end)

  return new Response(slicedBody, {
    status: 206,
    headers: baseHeaders,
  })
}
