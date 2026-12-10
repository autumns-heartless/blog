import type { Plugin } from 'vite'
import { createSteamHandler } from '../../../netlify/functions/steam-mostplayed.mjs'

// Serve the same handler locally; production requests are handled by Netlify Functions.
export function steamApiPlugin(): Plugin {
  const steamHandler = createSteamHandler(process.env.STEAM_API_BASE_URL || 'http://127.0.0.1:3000')
  return {
    name: 'steam-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/steam/mostplayed', async (request, response) => {
        try {
          const url = new URL(request.originalUrl || request.url || '/', 'http://localhost')
          const result = await steamHandler(new Request(url, { method: request.method || 'GET' }))
          response.statusCode = result.status
          result.headers.forEach((value, name) => response.setHeader(name, value))
          response.end(await result.text())
        } catch (error) {
          console.error('Steam development endpoint failed:', error)
          response.statusCode = 500
          response.setHeader('Content-Type', 'application/json; charset=utf-8')
          response.end(JSON.stringify({ error: '本地榜单接口异常，请查看终端日志' }))
        }
      })
    },
  }
}
