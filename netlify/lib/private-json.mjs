import { createHash } from 'node:crypto'
import { authorizeSiteRequest } from './site-auth.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'

const hash = (text) => createHash('sha256').update(text).digest('hex')

function reply(status, body = null) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Cookie, Authorization',
      'CDN-Cache-Control': 'no-store',
    },
  })
}

export async function privateJson(request, openStore, userInfo, version) {
  try {
    // Only the exact bundle approved in this deployment can be published, once.
    if (request.method === 'PUT') {
      const body = await request.text()
      if (hash(body) !== version) return reply(403)
      const store = openStore()
      const result = await store.set(version, body, { onlyIfNew: true })
      if ((await store.get(version)) !== body) return reply(503)
      return reply(result.modified ? 201 : 204)
    }
    if (request.method !== 'GET') return reply(405)
    const status = await authorizeSiteRequest(request, 'install:read', {
      domain: authConfig.domain,
      userInfo,
    })
    if (status !== 200) return reply(status)

    const body = await openStore().get(version)
    if (!body || hash(body) !== version) return reply(503)
    return reply(200, body)
  } catch {
    return reply(503)
  }
}
