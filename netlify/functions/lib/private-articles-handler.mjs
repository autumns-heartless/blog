import { createHash } from 'node:crypto'

function headers(type = 'application/json; charset=utf-8') {
  return {
    'Content-Type': type,
    'Cache-Control': 'private, no-store',
    'Netlify-CDN-Cache-Control': 'no-store',
    'CDN-Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Cookie, Authorization',
  }
}
const error = (status) =>
  new Response(
    JSON.stringify({
      error:
        status === 401
          ? 'login_required'
          : status === 403
          ? 'forbidden'
          : status === 404
          ? 'not_found'
          : 'request_failed',
    }),
    { status, headers: headers() },
  )

export function createPrivateArticleHandler({ authorize, articles }) {
  return async (request) => {
    if (request.method !== 'GET') return error(405)
    try {
      const status = await authorize(request, 'private-articles:read')
      if (status !== 200) return error(status)
      const url = new URL(request.url)
      const id = url.searchParams.get('id')
      const token = url.searchParams.get('token')
      if (!id || !Object.hasOwn(articles, id) || !/^[a-f0-9-]{36}$/.test(token || ''))
        return error(404)
      const article = articles[id]
      if (createHash('sha256').update(article.js).digest('hex') !== article.sha256)
        return error(503)
      // The only executable content is a fixed local build, never request input.
      // JSON encoding and a strict token alphabet keep the callback non-executable.
      const script = `(function(){\nif (!globalThis.__BLOG_PRIVATE_ARTICLES__?.accepts(${JSON.stringify(
        token,
      )})) return;\n${article.js}\n;globalThis.__BLOG_PRIVATE_ARTICLES__?.receive(${JSON.stringify(
        token,
      )}, __PrivateArticle.default || __PrivateArticle, ${JSON.stringify(article.css)});\n})();`
      return new Response(script, { headers: headers('text/javascript; charset=utf-8') })
    } catch {
      return error(503)
    }
  }
}

export function createPrivateArticleAssetHandler({ authorize, assets, openStore }) {
  return async (request) => {
    if (request.method !== 'GET') return error(405)
    try {
      const status = await authorize(request, 'private-articles:read')
      if (status !== 200) return error(status)
      const id = new URL(request.url).searchParams.get('id')
      if (!/^[a-f0-9]{64}$/.test(id || '') || !Object.hasOwn(assets, id)) return error(404)
      const asset = assets[id]
      let start = 0
      let end = asset.bytes - 1
      const responseHeaders = {
        ...headers(asset.contentType),
        'Accept-Ranges': 'bytes',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      }
      const range = request.headers.get('Range')
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range)
        start = Number(match?.[1] || 0)
        end = match?.[2] ? Number(match[2]) : asset.bytes - 1
        if (match && !match[1] && match[2]) {
          start = Math.max(0, asset.bytes - Number(match[2]))
          end = asset.bytes - 1
        }
        if (
          !match ||
          (!match[1] && !match[2]) ||
          !Number.isSafeInteger(start) ||
          !Number.isSafeInteger(end) ||
          start > end ||
          start >= asset.bytes
        )
          return new Response(null, {
            status: 416,
            headers: { ...responseHeaders, 'Content-Range': `bytes */${asset.bytes}` },
          })
        end = Math.min(end, asset.bytes - 1)
      }
      const stream = await openStore().get(id, { type: 'stream', consistency: 'strong' })
      if (!stream) return error(404)
      const body = range ? sliceStream(stream, start, end) : stream
      return new Response(body, {
        status: range ? 206 : 200,
        headers: {
          ...responseHeaders,
          ...(range ? { 'Content-Range': `bytes ${start}-${end}/${asset.bytes}` } : {}),
          'Content-Length': String(end - start + 1),
        },
      })
    } catch {
      return error(503)
    }
  }
}

function sliceStream(source, start, end) {
  const reader = source.getReader()
  let position = 0
  return new ReadableStream({
    async pull(controller) {
      try {
        while (true) {
          const { value, done } = await reader.read()
          if (done) {
            controller.close()
            return
          }
          const next = position + value.length
          if (next > start && position <= end) {
            controller.enqueue(
              value.subarray(
                Math.max(0, start - position),
                Math.min(value.length, end + 1 - position),
              ),
            )
          }
          position = next
          if (position > end) {
            controller.close()
            await reader.cancel()
            return
          }
          if (next > start) return
        }
      } catch (cause) {
        controller.error(cause)
        await reader.cancel().catch(() => {})
      }
    },
    cancel: (reason) => reader.cancel(reason),
  })
}
