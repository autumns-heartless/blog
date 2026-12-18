import { createHash } from 'node:crypto'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import {
  availableMetrics,
  defaultFilters,
  filterFavorites,
  paginateFavorites,
  platformFor,
} from '../../docs/favorites/collection.js'

export const hash = (body) => createHash('sha256').update(body).digest('hex')
const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  Vary: 'Authorization',
}
export const reply = (status, body = null, extra = {}) =>
  new Response(body, { status, headers: { ...headers, ...extra } })

// Per warm function only; nothing is written to browser storage or shared caches.
export const createDeliveryRuntime = (now = Date.now) => ({
  now,
  identities: new Map(),
  manifests: new Map(),
})

export async function authorize(request, userInfo, runtime) {
  const authorization = request.headers.get('Authorization')
  if (!/^Bearer [^\s]+$/i.test(authorization || '')) return 401
  const key = hash(authorization)
  const cached = runtime?.identities.get(key)
  if (cached && cached.expires > runtime.now()) return 200
  try {
    const result = await userInfo('https://' + authConfig.domain + '/userinfo', {
      headers: { Authorization: authorization },
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    })
    if ([401, 403].includes(result.status)) {
      runtime?.identities.delete(key)
      return 401
    }
    if (!result.ok) return 503
    const { sub } = await result.json()
    if (typeof sub !== 'string' || !sub.trim()) return 401
    if (runtime) {
      if (runtime.identities.size >= 128)
        runtime.identities.delete(runtime.identities.keys().next().value)
      runtime.identities.set(key, { expires: runtime.now() + 15000 })
    }
    return 200
  } catch {
    return 503
  }
}

export async function readManifest(openStore, version, runtime) {
  const cached = runtime?.manifests.get(version)
  if (cached && cached.expires > runtime.now()) return cached.value
  const body = await openStore().get(version)
  if (typeof body !== 'string' || hash(body) !== version) throw Error('Invalid manifest')
  const value = { body, data: JSON.parse(body) }
  if (runtime && Buffer.byteLength(body) < 16 * 1024 * 1024) {
    if (runtime.manifests.size >= 2) runtime.manifests.delete(runtime.manifests.keys().next().value)
    runtime.manifests.set(version, { value, expires: runtime.now() + 60000 })
  }
  return value
}

async function requestBody(request, maxBytes) {
  const reader = request.body?.getReader()
  if (!reader) return ''
  const chunks = []
  let size = 0
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > maxBytes) {
      await reader.cancel()
      throw Object.assign(Error('Too large'), { status: 413 })
    }
    chunks.push(Buffer.from(value))
  }
  return Buffer.concat(chunks).toString('utf8')
}

async function put(request, openStore, version, maxBytes) {
  const body = await requestBody(request, maxBytes)
  if (hash(body) !== version) return reply(403)
  const store = openStore()
  const result = await store.set(version, body, { onlyIfNew: true })
  if ((await store.get(version)) !== body) return reply(503)
  return reply(result.modified ? 201 : 204)
}

const sorted = (list) =>
  [...new Set(list.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'zh-CN'))
export function pageFromManifest(data, search, version) {
  const filters = { ...defaultFilters, scope: 'all' }
  for (const key of Object.keys(filters))
    if (search.has(key)) filters[key] = search.get(key).slice(0, 512)
  if (
    !['date', 'publishedAt', 'collectedAt', 'modifiedAt', 'lastViewedAt'].includes(
      filters.dateField,
    )
  )
    filters.dateField = 'publishedAt'
  if (!['all', 'active', 'archived', 'starred', 'unread', 'inbox'].includes(filters.scope))
    filters.scope = 'all'
  const page = paginateFavorites(
    filterFavorites(data.favorites, filters),
    search.get('page'),
    search.get('pageSize'),
  )
  return {
    schemaVersion: 2,
    version,
    tip: data.tip,
    favorites: page.items.map(({ searchText, ...item }) => item),
    pagination: { page: page.page, pages: page.pages, total: page.total, pageSize: page.pageSize },
    total: data.favorites.length,
    facets: {
      categories: sorted(data.favorites.map((item) => item.category)),
      tags: sorted(data.favorites.flatMap((item) => item.tags || [])),
      platforms: sorted(data.favorites.map(platformFor)),
      authors: sorted(data.favorites.map((item) => item.author)),
      metrics: availableMetrics(data.favorites),
    },
  }
}

export async function deliverFavorites(request, openStore, userInfo, version, runtime) {
  try {
    if (request.method === 'PUT') return await put(request, openStore, version, 32 * 1024 * 1024)
    if (request.method !== 'GET') return reply(405)
    const authorized = await authorize(request, userInfo, runtime)
    if (authorized !== 200) return reply(authorized)
    const search = new URL(request.url).searchParams
    if (search.has('version') && search.get('version') !== version) return reply(409)
    const { body, data } = await readManifest(openStore, version, runtime)
    if (data.schemaVersion !== 2) return reply(200, body)
    return reply(200, JSON.stringify(pageFromManifest(data, search, version)))
  } catch (error) {
    return reply(error.status || 503)
  }
}

export async function deliverAsset(
  kind,
  request,
  openManifest,
  openAssets,
  userInfo,
  version,
  runtime,
) {
  try {
    const search = new URL(request.url).searchParams
    const ref = search.get('ref') || ''
    if (!/^[a-f0-9]{64}$/.test(ref)) return reply(400)
    if (!['GET', 'PUT'].includes(request.method)) return reply(405)
    if (request.method === 'GET') {
      const authorized = await authorize(request, userInfo, runtime)
      if (authorized !== 200) return reply(authorized)
    }
    if (search.has('version') && search.get('version') !== version) return reply(409)
    let body
    if (request.method === 'PUT') {
      body = await requestBody(request, 4 * 1024 * 1024)
      if (hash(body) !== ref) return reply(403)
    }
    const { data } = await readManifest(openManifest, version, runtime)
    const referenced = data.favorites?.some((item) =>
      kind === 'backup' ? item.backup?.ref === ref : item[kind + 'Ref'] === ref,
    )
    if (!referenced) return reply(kind === 'backup' ? 503 : 404)
    const store = openAssets()
    if (request.method === 'PUT') {
      const result = await store.set(ref, body, { onlyIfNew: true })
      if ((await store.get(ref)) !== body) return reply(503)
      return reply(result.modified ? 201 : 204)
    }
    body = await store.get(ref)
    if (typeof body !== 'string' || hash(body) !== ref) return reply(503)
    if (kind !== 'cover') return reply(200, body)
    const image = JSON.parse(body)
    if (
      !/^image\/(png|jpeg|gif|webp|avif|svg\+xml)$/.test(image.mime) ||
      !/^[A-Za-z0-9+/=]+$/.test(image.data)
    )
      return reply(503)
    return reply(200, Buffer.from(image.data, 'base64'), {
      'Content-Type': image.mime,
      'Content-Security-Policy': "default-src 'none'; sandbox",
    })
  } catch (error) {
    return reply(error.status || 503)
  }
}
