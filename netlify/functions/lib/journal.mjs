import { createHash } from 'node:crypto'
import { authorizeSiteRequest } from '../../lib/site-auth.mjs'
import { getStore } from '@netlify/blobs'
import { authConfig } from '../../../docs/.vitepress/theme/utils/auth/auth_config.js'

function reply(status, html = null) {
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Cookie, Authorization',
      'CDN-Cache-Control': 'no-store',
    },
  })
}

export function createJournal({ prefix, digest, previous }) {
  const key = prefix + digest
  const matches = (html) => createHash('sha256').update(html).digest('hex') === digest
  async function journal(request, openStore, userInfo, isArticle = matches) {
    try {
      // Only the exact pre-approved document can be seeded, once. No generic upload.
      if (request.method === 'PUT') {
        const html = await request.text()
        if (!isArticle(html)) return reply(403)
        const store = openStore()
        const result = await store.set(key, html, { onlyIfNew: true })
        // A successful seed also verifies the complete stored edition without returning its body.
        if ((await store.get(key)) !== html) return reply(503)
        return reply(result.modified ? 201 : 409)
      }
      if (request.method !== 'GET') return reply(405)
      const status = await authorizeSiteRequest(request, 'journals:read', {
        domain: authConfig.domain,
        userInfo,
      })
      if (status !== 200) return reply(status)
      const store = openStore()
      const html = await store.get(key)
      // Keep the existing article readable between deploying and seeding a new edition.
      if (html === null && previous) {
        const prior = await store.get(prefix + previous)
        if (prior && createHash('sha256').update(prior).digest('hex') === previous)
          return reply(200, prior)
      }
      if (!html || !isArticle(html)) return reply(503)
      return reply(200, html)
    } catch {
      return reply(503)
    }
  }
  return {
    journal,
    handler: (request) =>
      journal(request, () => getStore({ name: 'login-journals', consistency: 'strong' }), fetch),
  }
}
