import type { Plugin } from 'vite'
import handler from '../../../netlify/functions/ai-resources.mjs'
import directoryHandler from '../../../netlify/functions/ai-resource-directory.mjs'

export function aiResourcesPlugin(): Plugin {
  return {
    name: 'ai-resources-dev',
    configureServer(server) {
      for (const [route, handle] of [
        ['/api/ai-resources', handler],
        ['/api/ai-resource-directory', directoryHandler],
      ] as const)
        server.middlewares.use(route, async (request, response) => {
          try {
            const result = await handle(
              new Request(new URL(request.originalUrl || request.url || '/', 'http://localhost'), {
                method: request.method || 'GET',
              }),
            )
            response.statusCode = result.status
            result.headers.forEach((value, name) => response.setHeader(name, value))
            response.end(await result.text())
          } catch {
            response.statusCode = 502
            response.setHeader('Content-Type', 'application/json; charset=utf-8')
            response.end(JSON.stringify({ error: '暂时无法获取工具榜单，请稍后重试' }))
          }
        })
    },
  }
}
