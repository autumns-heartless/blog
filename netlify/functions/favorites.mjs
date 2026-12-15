import { createHash } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'

const digest = '9be90cb86119891cf008ec8837bd7a69f040b44b76bb2ee01c8f4d183aaec922'
const hash = (text) => createHash('sha256').update(text).digest('hex')

function reply(status, body = null) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Authorization',
    },
  })
}

export async function favorites(request, openStore, userInfo, version = digest) {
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
    const authorization = request.headers.get('Authorization')
    if (!/^Bearer [^\s]+$/i.test(authorization || '')) return reply(401)
    const identity = await userInfo('https://' + authConfig.domain + '/userinfo', {
      headers: { Authorization: authorization },
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    })
    if ([401, 403].includes(identity.status)) return reply(401)
    if (!identity.ok) return reply(503)
    const { sub } = await identity.json()
    if (typeof sub !== 'string' || !sub.trim()) return reply(401)

    const body = await openStore().get(version)
    if (!body || hash(body) !== version) return reply(503)
    return reply(200, body)
  } catch {
    return reply(503)
  }
}

export default (request) =>
  favorites(request, () => getStore({ name: 'login-favorites', consistency: 'strong' }), fetch)
