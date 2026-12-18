import test from 'node:test'
import assert from 'node:assert/strict'
import { createFavoritesClient, clearFavoritesCache } from '../docs/favorites/favorites-client.js'

test('list cache rechecks identity and never reuses data across accounts', async () => {
  clearFavoritesCache()
  let identity = { sub: 'a', token: 'token-a' },
    calls = 0
  const client = createFavoritesClient({
    getCredentials: async () => identity,
    fetchImpl: async (_, init) => {
      calls++
      return Response.json({ version: 'v', favorites: [], who: init.headers.Authorization })
    },
  })
  assert.equal((await client.list({ page: 1 })).who, 'Bearer token-a')
  await client.list({ page: 1 })
  assert.equal(calls, 1)
  identity = { sub: 'b', token: 'token-b' }
  assert.equal((await client.list({ page: 1 })).who, 'Bearer token-b')
  assert.equal(calls, 2)
  identity = null
  await assert.rejects(client.list({ page: 1 }), { code: 'login_required' })
  identity = { sub: 'b', token: 'token-b' }
  await client.list({ page: 1 })
  assert.equal(calls, 3)
})

test('serializes server filters and pins assets to the manifest version', async () => {
  clearFavoritesCache()
  const seen = []
  const client = createFavoritesClient({
    getCredentials: async () => ({ sub: 'x', token: 't' }),
    fetchImpl: async (url) => {
      seen.push(new URL(url, 'https://example.test'))
      return Response.json({ version: 'one', favorites: [] })
    },
  })
  await client.list({
    page: 3,
    pageSize: 24,
    query: 'Vue 排版',
    category: '前端',
    sort: 'published-desc',
    dateFrom: '2026-01-01',
    metric: 'likes',
    heatMin: '3',
  })
  assert.equal(seen[0].searchParams.get('page'), '3')
  assert.equal(seen[0].searchParams.get('query'), 'Vue 排版')
  assert.equal(seen[0].searchParams.get('category'), '前端')
  assert.equal(seen[0].searchParams.get('heatMin'), '3')
  await client.detail('a'.repeat(64), 'b'.repeat(64))
  assert.equal(seen[1].pathname, '/.netlify/functions/favorite-detail')
  assert.equal(seen[1].searchParams.get('version'), 'b'.repeat(64))
})

test('does not cache failed requests and rejects aborted or changed-user responses', async () => {
  clearFavoritesCache()
  let identity = { sub: 'a', token: 't' },
    release,
    calls = 0
  const client = createFavoritesClient({
    getCredentials: async () => identity,
    fetchImpl: async () => {
      calls++
      if (calls === 1) return new Response(null, { status: 503 })
      return new Promise((resolve) => {
        release = resolve
      })
    },
  })
  await assert.rejects(client.list({}), { code: 'unavailable' })
  const controller = new AbortController()
  const pending = client.list({}, { signal: controller.signal })
  await new Promise((resolve) => setTimeout(resolve, 0))
  controller.abort()
  release(Response.json({ version: 'one', favorites: [] }))
  await assert.rejects(pending, { name: 'AbortError' })
  assert.equal(calls, 2)
})

test('late replies cannot repopulate a previous account cache', async () => {
  clearFavoritesCache()
  let sub = 'a',
    release
  const client = createFavoritesClient({
    getCredentials: async () => ({ sub, token: sub }),
    fetchImpl: async () => {
      if (sub === 'a')
        return new Promise((resolve) => {
          release = resolve
        })
      return Response.json({ version: 'v', favorites: [], owner: 'b' })
    },
  })
  const pending = client.list({})
  await new Promise((resolve) => setTimeout(resolve, 0))
  sub = 'b'
  assert.equal((await client.list({})).owner, 'b')
  release(Response.json({ version: 'v', favorites: [], owner: 'a' }))
  await assert.rejects(pending, { name: 'AbortError' })
  assert.equal((await client.list({})).owner, 'b')
})

test('cover traffic is limited to four concurrent requests', async () => {
  clearFavoritesCache()
  let active = 0,
    peak = 0
  const client = createFavoritesClient({
    getCredentials: async () => ({ sub: 'covers', token: 't' }),
    fetchImpl: async () => {
      active++
      peak = Math.max(peak, active)
      await new Promise((resolve) => setTimeout(resolve, 10))
      active--
      return new Response(new Uint8Array([1]), { headers: { 'content-type': 'image/png' } })
    },
  })
  await Promise.all(
    Array.from({ length: 12 }, (_, i) =>
      client.cover(i.toString(16).padStart(64, '0'), 'a'.repeat(64)),
    ),
  )
  assert.equal(peak, 4)
})

test('a delayed old credential lookup cannot switch identity back after a newer request', async () => {
  clearFavoritesCache()
  let first = true,
    release
  const client = createFavoritesClient({
    getCredentials: () => {
      if (first) {
        first = false
        return new Promise((resolve) => {
          release = resolve
        })
      }
      return Promise.resolve({ sub: 'new', token: 'new' })
    },
    fetchImpl: async (_, init) =>
      Response.json({ version: 'v', favorites: [], token: init.headers.Authorization }),
  })
  const old = client.list({ page: 1 })
  assert.equal((await client.list({ page: 2 })).token, 'Bearer new')
  release({ sub: 'old', token: 'old' })
  await assert.rejects(old, { name: 'AbortError' })
  assert.equal((await client.list({ page: 2 })).token, 'Bearer new')
})

test('credential lookup is abortable even before a network request is started', async () => {
  clearFavoritesCache()
  let requests = 0
  const client = createFavoritesClient({
    getCredentials: () => new Promise(() => {}),
    fetchImpl: () => {
      requests++
    },
  })
  const controller = new AbortController()
  const pending = client.list({}, { signal: controller.signal })
  controller.abort()
  await assert.rejects(pending, { name: 'AbortError' })
  assert.equal(requests, 0)
})

test('a stalled credential lookup has a finite deadline', async (t) => {
  clearFavoritesCache()
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const client = createFavoritesClient({ getCredentials: () => new Promise(() => {}) })
  const pending = client.list({})
  const rejected = assert.rejects(pending, { code: 'auth_timeout' })
  t.mock.timers.tick(15000)
  await rejected
})
