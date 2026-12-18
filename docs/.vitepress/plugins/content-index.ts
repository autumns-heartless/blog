import type { Plugin } from 'vite'
import { authConfig } from '../theme/utils/auth/auth_config.js'
import { collectContentCatalog } from '../../../scripts/content-catalog.mjs'
import { createContentIndexHandler } from '../../../netlify/functions/lib/content-index-handler.mjs'

export function contentIndexPlugin(): Plugin {
  const handler = createContentIndexHandler({
    domain: authConfig.domain,
    loadCatalog: collectContentCatalog,
  })
  return {
    name: 'content-index-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/.netlify/functions/content-index', async (request, response) => {
        const headers = new Headers()
        if (request.headers.authorization)
          headers.set('Authorization', request.headers.authorization)
        if (request.headers.cookie) headers.set('Cookie', request.headers.cookie)
        const result = await handler(
          new Request('http://localhost' + (request.url || '/'), {
            method: request.method || 'GET',
            headers,
          }),
        )
        response.statusCode = result.status
        result.headers.forEach((value, name) => response.setHeader(name, value))
        response.end(await result.text())
      })
    },
  }
}
