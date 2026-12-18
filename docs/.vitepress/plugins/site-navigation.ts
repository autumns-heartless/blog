import type { Plugin } from 'vite'
import { authConfig } from '../theme/utils/auth/auth_config.js'
import { collectSiteNavigation } from '../../../scripts/site-navigation-catalog.mjs'
import { createSiteNavigationHandler } from '../../../netlify/functions/lib/site-navigation-handler.mjs'

export function siteNavigationPlugin(): Plugin {
  const handler = createSiteNavigationHandler({
    domain: authConfig.domain,
    loadCatalog: collectSiteNavigation,
  })
  return {
    name: 'site-navigation-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/.netlify/functions/site-navigation', async (request, response) => {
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
