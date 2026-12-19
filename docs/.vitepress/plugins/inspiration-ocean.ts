import type { Plugin } from 'vite'
import { authConfig } from '../theme/utils/auth/auth_config.js'
import { createRecentPlansHandler } from '../../../netlify/functions/lib/recent-plans-handler.mjs'

export function inspirationOceanPlugin(): Plugin {
  const handler = createRecentPlansHandler({
    domain: authConfig.domain,
    resource: 'inspiration:read',
    loadPlans: async () =>
      (
        await import(
          new URL('../../../.private/inspiration-ocean/content.mjs', import.meta.url).href
        )
      ).default,
  })
  return {
    name: 'inspiration-ocean-dev',
    apply: 'serve',
    config() {
      return {
        server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private/**'] } },
      }
    },
    configureServer(server) {
      server.middlewares.use('/.netlify/functions/inspiration-ocean', async (request, response) => {
        const url = new URL(request.url || '/', 'http://localhost')
        const headers = new Headers()
        if (request.headers.authorization)
          headers.set('Authorization', request.headers.authorization)
        if (request.headers.cookie) headers.set('Cookie', request.headers.cookie)
        const result = await handler(new Request(url, { method: request.method || 'GET', headers }))
        response.statusCode = result.status
        result.headers.forEach((value, name) => response.setHeader(name, value))
        response.end(await result.text())
      })
    },
  }
}
