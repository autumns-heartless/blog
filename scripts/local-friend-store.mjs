import { randomBytes } from 'node:crypto'
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { setEnvironmentContext } from '@netlify/blobs'

// Only the local Vite server calls this adapter. The same SDK, auth handlers
// and conditional writes run as on Netlify, without copying live settings.
export function createLocalStorage(origin) {
  if (
    !/^http:\/\/127\.0\.0\.1:\d+$/.test(origin) ||
    globalThis.netlifyBlobsContext ||
    process.env.NETLIFY_BLOBS_CONTEXT
  )
    throw new Error('本地密友模式仅允许使用独立的本机开发环境。')
  const token = randomBytes(32).toString('hex')
  const siteID = 'local-blog'
  const records = new Map()
  let revision = 0
  setEnvironmentContext({ siteID, token, edgeURL: origin, uncachedEdgeURL: origin })
  return async function storage(req, res, next) {
    if (!req.url.startsWith('/' + siteID + '/')) return next()
    const done = (status) => res.writeHead(status, { 'Cache-Control': 'no-store' }).end()
    if (req.headers.authorization !== 'Bearer ' + token || req.socket.remoteAddress !== '127.0.0.1')
      return done(404)
    const prefix = '/' + siteID + '/site:site-access/'
    if (!req.url.startsWith(prefix)) return done(404)
    const key = req.url.slice(prefix.length)
    if (req.method === 'GET') {
      const entry = records.get(key)
      if (!entry) return done(404)
      return res
        .writeHead(200, {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
          ETag: entry.etag,
        })
        .end(entry.data)
    }
    if (req.method === 'DELETE') {
      records.delete(key)
      return done(204)
    }
    if (req.method !== 'PUT') return done(405)
    try {
      let data = ''
      req.setEncoding('utf8')
      for await (const chunk of req) {
        data += chunk
        if (data.length > 16384) return done(413)
      }
      const previous = records.get(key)
      if (
        (req.headers['if-none-match'] === '*' && previous) ||
        (req.headers['if-match'] && req.headers['if-match'] !== previous?.etag)
      )
        return done(412)
      const etag = '"' + ++revision + '"'
      records.set(key, { data, etag })
      res.setHeader('ETag', etag)
      return done(200)
    } catch {
      return done(400)
    }
  }
}

export function mountLocalFriend(server) {
  const { host, port, strictPort, https } = server.config.server
  if (
    host !== '127.0.0.1' ||
    port !== 8380 ||
    !strictPort ||
    https ||
    !server.httpServer ||
    process.env.NETLIFY ||
    process.env.NODE_ENV !== 'development' ||
    process.env.SITE_FRIEND_PASSWORD
  )
    throw new Error('请在未配置线上凭据的本地工作区运行 pnpm dev:friend。')
  const storage = createLocalStorage('http://127.0.0.1:8380')
  server.middlewares.use(storage)
  const directory = mkdtempSync(join(tmpdir(), 'blog-friend-'))
  const file = join(directory, 'local-friend.txt')
  const password = randomBytes(12).toString('base64url')
  writeFileSync(file, password, { flag: 'wx', mode: 0o600 })
  process.env.SITE_FRIEND_PASSWORD = password
  const cleanup = () => {
    process.off('exit', cleanup)
    delete process.env.SITE_FRIEND_PASSWORD
    delete process.env.NETLIFY_BLOBS_CONTEXT
    try {
      unlinkSync(file)
      rmdirSync(directory)
    } catch {
      /* already removed */
    }
  }
  process.once('exit', cleanup)
  server.httpServer.once('close', cleanup)
  server.config.logger.info('本地密友口令文件（服务重启后失效）：' + file)
}
