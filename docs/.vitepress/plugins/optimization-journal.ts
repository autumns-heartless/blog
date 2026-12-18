import type { Plugin } from 'vite'
import { authConfig } from '../theme/utils/auth/auth_config.js'
import { createOptimizationJournalHandler } from '../../../netlify/functions/lib/optimization-journal-handler.mjs'

export function optimizationJournalPlugin(): Plugin {
  const handler = createOptimizationJournalHandler({
    domain: authConfig.domain,
    loadJournal: async () =>
      (
        await import(
          new URL('../../../.private/optimization-journal/content.mjs', import.meta.url).href
        )
      ).default,
  })
  return {
    name: 'optimization-journal-dev',
    apply: 'serve',
    config() {
      return {
        server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private/**'] } },
      }
    },
    configureServer(server) {
      server.middlewares.use(
        '/.netlify/functions/optimization-journal',
        async (request, response) => {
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
        },
      )
    },
  }
}
