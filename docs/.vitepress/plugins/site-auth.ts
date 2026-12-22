import type { Plugin } from 'vite'

// Only the explicit loopback preview uses temporary storage.
export function siteAuthPlugin(): Plugin {
  const names = new Set([
    'site-session',
    'site-access',
    'personal-prompts',
    'prompt-catalog',
    'private-article',
    'private-article-asset',
    'favorites',
    'favorite-cover',
    'favorite-detail',
    'favorite-backup',
    'install',
    'tiaotiao',
    'tiaotiao-short',
  ])
  return {
    name: 'site-auth-dev',
    apply: 'serve',
    config() {
      return {
        server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private/**'] } },
      }
    },
    async configureServer(server) {
      if (process.env.BLOG_LOCAL_FRIEND === '1') {
        const { mountLocalFriend } = await import('../../../scripts/local-friend-store.mjs')
        mountLocalFriend(server)
      }
      server.middlewares.use(async (incoming, outgoing, next) => {
        const url = new URL(incoming.url || '/', `http://${incoming.headers.host || 'localhost'}`)
        const name = url.pathname.match(/^\/\.netlify\/functions\/([a-z0-9-]+)$/)?.[1]
        if (!name || !names.has(name)) return next()
        try {
          const headers = new Headers()
          for (const [key, value] of Object.entries(incoming.headers)) {
            if (value) headers.set(key, Array.isArray(value) ? value.join(', ') : value)
          }
          let body: Buffer | undefined
          if (!['GET', 'HEAD'].includes(incoming.method || 'GET')) {
            const parts: Buffer[] = []
            let size = 0
            for await (const part of incoming) {
              size += part.length
              if (size > 16384) {
                outgoing.writeHead(413, { 'Cache-Control': 'no-store' })
                outgoing.end()
                return
              }
              parts.push(part)
            }
            body = Buffer.concat(parts)
          }
          const module = await import(
            /* @vite-ignore */ new URL(`../../../netlify/functions/${name}.mjs`, import.meta.url)
              .href
          )
          const result: Response = await module.default(
            new Request(url, { method: incoming.method || 'GET', headers, body }),
            { ip: incoming.socket.remoteAddress || 'local' },
          )
          outgoing.statusCode = result.status
          result.headers.forEach((value, key) => outgoing.setHeader(key, value))
          outgoing.end(Buffer.from(await result.arrayBuffer()))
        } catch {
          outgoing.writeHead(503, {
            'Content-Type': 'application/json',
            'Cache-Control': 'private, no-store',
          })
          outgoing.end(JSON.stringify({ error: 'temporarily_unavailable' }))
        }
      })
    },
  }
}
