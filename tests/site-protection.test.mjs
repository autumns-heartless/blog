import test from 'node:test'
import assert from 'node:assert/strict'
import { createProtectedCatalogHandler } from '../netlify/lib/protected-prompt-catalog.mjs'
import { createRecentPlansHandler } from '../netlify/functions/lib/recent-plans-handler.mjs'
import { createSiteNavigationHandler } from '../netlify/functions/lib/site-navigation-handler.mjs'
import { routePermission } from '../netlify/lib/site-route-permissions.mjs'
import { filterNavigation } from '../netlify/lib/site-route-permissions.mjs'
import { createFavoritesClient, clearFavoritesCache } from '../docs/favorites/favorites-client.js'

test('prompt list and detail caches cannot bypass current authorization', async () => {
  let status = 200,
    reads = 0
  const permissions = []
  const handler = createProtectedCatalogHandler({
    authorize: async (_, permission) => {
      permissions.push(permission)
      return status
    },
    catalogHandler: async () => {
      reads++
      return Response.json(
        { prompt: 'private body' },
        { headers: { 'Cache-Control': 'public, max-age=60' } },
      )
    },
  })
  for (const query of ['', '?id=private-id']) {
    const request = new Request('https://site.test/.netlify/functions/prompt-catalog' + query)
    status = 200
    const allowed = await handler(request)
    assert.equal(allowed.status, 200)
    assert.equal(allowed.headers.get('cache-control'), 'private, no-store')
    assert.equal(allowed.headers.get('vary'), 'Cookie, Authorization')
    status = 401
    assert.equal((await handler(request)).status, 401)
    status = 403
    assert.equal((await handler(request)).status, 403)
  }
  assert.equal(reads, 2)
  assert.deepEqual(permissions, Array(6).fill('prompts:read'))
})

test('inspiration and recent plans require their own permission before reading', async () => {
  let reads = 0
  for (const resource of ['recent-plans:read', 'inspiration:read']) {
    const handler = createRecentPlansHandler({
      resource,
      authorize: async (_, needed) => {
        assert.equal(needed, resource)
        return 403
      },
      loadPlans: async () => {
        reads++
        return { items: ['private'] }
      },
    })
    assert.equal((await handler(new Request('https://site.test/data'))).status, 403)
  }
  assert.equal(reads, 0)
})

test('friend navigation includes only granted protected pages and public pages', async () => {
  const handler = createSiteNavigationHandler({
    getAccess: async () => ({
      status: 200,
      role: 'friend',
      permissions: ['site-navigation:read', 'prompts:read'],
    }),
    loadCatalog: async () => ({
      groups: [
        {
          id: 'a',
          title: 'a',
          items: [
            { title: 'prompts', href: '/prompts/' },
            { title: 'favorites', href: '/favorites/' },
            { title: 'private', href: '/other/vue3/tutorial-1' },
            { title: 'owner', href: '/access/' },
            { title: 'public', href: '/steam/' },
          ],
        },
      ],
    }),
  })
  const response = await handler(new Request('https://site.test/data'))
  assert.deepEqual(
    (await response.json()).groups[0].items.map((item) => item.title),
    ['prompts', 'public'],
  )
  assert.equal(routePermission('/other/pcInstall/index.html'), 'private-articles:read')
})

test('favorites accepts cookie sessions without sending bearer credentials', async () => {
  clearFavoritesCache()
  let identity = { sub: 'site:friend:1', cookie: true },
    calls = 0
  const client = createFavoritesClient({
    getCredentials: async () => identity,
    fetchImpl: async (_, init) => {
      calls++
      assert.equal(init.credentials, 'same-origin')
      assert.equal(init.headers.Authorization, undefined)
      return Response.json({ version: 'v', favorites: [] })
    },
  })
  await client.list({})
  await client.list({})
  assert.equal(calls, 1)
  identity = { sub: 'site:friend:2', cookie: true }
  await client.list({})
  assert.equal(calls, 2)
  identity = null
  await assert.rejects(client.list({}), { code: 'login_required' })
  client.dispose()
})

test('content index permission filtering preserves coherent counts and book links', () => {
  const publicEntry = { href: '/steam/', kind: 'page', date: null, requiresLogin: false }
  const privateEntry = { href: '/favorites/', kind: 'page', date: null, requiresLogin: true }
  const value = filterNavigation({ entries: [publicEntry, privateEntry], books: [
    { id: 1, hrefs: ['/steam/', '/favorites/'], count: 2 },
  ], stats: {} }, { role: 'friend', permissions: ['site-navigation:read'] })
  assert.deepEqual(value.entries, [publicEntry])
  assert.deepEqual(value.books[0].hrefs, ['/steam/'])
  assert.equal(value.books[0].count, 1)
  assert.deepEqual(value.stats, {total: 1, articles: 0, examples: 0, pages: 1, undated: 1})
  assert.equal(routePermission('/archiving/2026/12/15/tiaotiao'), 'journals:read')
})
