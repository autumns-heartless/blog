import { createHash } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'
import { digest } from './favorites.mjs'

const limit = 4 * 1024 * 1024

function reply(status) {
  return new Response(null, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Authorization',
    },
  })
}

export async function favoriteBackup(
  request,
  openManifest,
  openBackups,
  userInfo,
  version = digest,
) {
  const ref = new URL(request.url).searchParams.get('ref') || ''
  if (!/^[a-f0-9]{64}$/.test(ref)) return reply(400)
  if (request.method === 'PUT') {
    const chunks = []
    let size = 0
    const reader = request.body?.getReader()
    if (!reader) return reply(400)
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > limit) {
        await reader.cancel()
        return reply(413)
      }
      chunks.push(Buffer.from(value))
    }
    request = new Request(request.url, {
      method: 'PUT',
      headers: request.headers,
      body: Buffer.concat(chunks),
    })
  }
  // This store is used only after GET authentication or an exact PUT content hash.
  let approved
  const check = () =>
    (approved ||= (async () => {
      const body = await openManifest().get(version)
      if (typeof body !== 'string' || createHash('sha256').update(body).digest('hex') !== version)
        throw new Error('Manifest is unavailable.')
      const manifest = JSON.parse(body)
      if (!manifest.favorites?.some((item) => item.backup?.ref === ref))
        throw new Error('Backup is not referenced.')
    })())
  return privateJson(
    request,
    () => ({
      async get(key) {
        await check()
        return openBackups().get(key)
      },
      async set(key, body, options) {
        await check()
        return openBackups().set(key, body, options)
      },
    }),
    userInfo,
    ref,
  )
}

export default (request) =>
  favoriteBackup(
    request,
    () => getStore({ name: 'login-favorites', consistency: 'strong' }),
    () => getStore({ name: 'login-favorite-backups', consistency: 'strong' }),
    fetch,
  )
