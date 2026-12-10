import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSteamHandler } from '../netlify/functions/steam-mostplayed.mjs'

const request = (query = '?limit=1', method = 'GET') =>
  new Request(`http://localhost/api/steam/mostplayed${query}`, { method })
const payload = () => ({
  count: 1,
  updated_at: '2026-12-10T10:50:00Z',
  fetched_at: '2026-12-10T10:52:00Z',
  stale: false,
  metadata_incomplete: false,
  data: [
    {
      rank: 1,
      appid: 730,
      name: 'Counter-Strike 2',
      image: null,
      current_players: 50,
      peak_players: 100,
      url: 'https://store.steampowered.com/app/730/',
    },
  ],
})
const handler = () => createSteamHandler('https://steam-python.example')

test('calls Python and maps snake_case fields for GET and HEAD', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(String(url), 'https://steam-python.example/api/steam/mostplayed?limit=1')
    assert.ok(options.signal)
    return Response.json(payload())
  })
  const response = await handler()(request())
  assert.equal(response.status, 200)
  const data = await response.json()
  assert.equal(data.games[0].currentPlayers, 50)
  assert.equal(data.games[0].peakPlayers, 100)
  assert.equal(data.updatedAt, payload().updated_at)
  assert.equal(data.fetchedAt, payload().fetched_at)
  assert.equal(data.count, 1)
  assert.equal(data.stale, false)
  assert.equal(response.headers.get('Cache-Control'), 'no-store')
  const head = await handler()(request('?limit=1', 'HEAD'))
  assert.equal(head.status, 200)
  assert.equal(await head.text(), '')
})

test('validates limits, methods and configuration before upstream calls', async (t) => {
  t.mock.method(globalThis, 'fetch', () => assert.fail('Unexpected upstream request'))
  for (const limit of ['0', '101', '-1', '1.5', '1e2', 'abc', '']) {
    assert.equal((await handler()(request(`?limit=${limit}`))).status, 400)
  }
  assert.equal((await handler()(request('?limit=1', 'POST'))).status, 405)
  assert.equal((await createSteamHandler(undefined)(request())).status, 503)
  assert.equal((await createSteamHandler('file:///tmp')(request())).status, 503)
})

test('preserves stale status, source time and missing names from Python', async (t) => {
  const source = payload()
  source.stale = true
  source.data[0].name = null
  t.mock.method(globalThis, 'fetch', async () => Response.json(source))
  const data = await (await handler()(request())).json()
  assert.equal(data.stale, true)
  assert.equal(data.updatedAt, source.updated_at)
  assert.equal(data.metadataIncomplete, true)
  assert.equal(data.games[0].name, null)
  assert.equal(data.games[0].currentPlayers, 50)
})

test('reports Python transport and HTTP failures as 502', async (t) => {
  t.mock.method(console, 'error', () => {})
  for (const fetcher of [
    async () => {
      throw new Error('offline')
    },
    async () => new Response('', { status: 503 }),
  ]) {
    t.mock.method(globalThis, 'fetch', fetcher)
    assert.equal((await handler()(request())).status, 502)
  }
})

test('rejects malformed Python data rather than inventing counts', async (t) => {
  t.mock.method(console, 'error', () => {})
  const mutations = [
    (p) => {
      p.data[0].current_players = '50'
    },
    (p) => {
      p.data[0].rank = 2
    },
    (p) => {
      p.updated_at = 'invalid'
    },
    (p) => {
      p.count = 100
    },
    (p) => {
      p.data[0].image = 'javascript:alert(1)'
    },
    (p) => {
      p.data = [null]
    },
  ]
  for (const mutate of mutations) {
    const source = payload()
    mutate(source)
    t.mock.method(globalThis, 'fetch', async () => Response.json(source))
    assert.equal((await handler()(request())).status, 502)
  }
})
