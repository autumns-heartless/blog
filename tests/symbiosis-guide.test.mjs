import test from 'node:test'
import assert from 'node:assert/strict'
import { journal as guide } from '../netlify/functions/symbiosis-guide.mjs'
import { journal as transcript } from '../netlify/functions/tiaotiao.mjs'
import { collectSiteNavigation } from '../scripts/site-navigation-catalog.mjs'

const request = (token = '') =>
  new Request('https://example.invalid/', {
    headers: token ? { Authorization: 'Bearer ' + token } : {},
  })
const signedIn = () => Response.json({ sub: 'fixture' })

test('the guide rejects guests and unapproved uploads before reading any data', async () => {
  let opened = false
  const store = () => {
    opened = true
  }
  for (const [req, auth, status] of [
    [request(), signedIn, 401],
    [request('invalid'), () => new Response(null, { status: 401 }), 401],
    [request('empty'), () => Response.json({}), 401],
    [new Request('https://example.invalid/', { method: 'PUT', body: 'draft' }), signedIn, 403],
  ]) {
    const response = await guide(req, store, auth)
    assert.equal(response.status, status)
    assert.equal(await response.text(), '')
    assert.match(response.headers.get('cache-control'), /no-store/)
  }
  assert.equal(opened, false)
})

test('a missing or damaged guide never falls back to the transcript', async () => {
  const keys = []
  for (const value of [null, 'different article']) {
    const res = await guide(
      request('fixture'),
      () => ({
        get(key) {
          keys.push(key)
          return value
        },
      }),
      signedIn,
    )
    assert.equal(res.status, 503)
    assert.equal(await res.text(), '')
  }
  // A missing edition may fall back to the old guide. A damaged one may not.
  assert.equal(keys.length, 3)
  assert.equal(keys[0], keys[2])
  assert.notEqual(keys[0], keys[1])
  assert.ok(keys.every((key) => /^symbiosis-guide\/[a-f0-9]{64}$/.test(key)))
  const original = []
  await transcript(
    request('fixture'),
    () => ({
      get(key) {
        original.push(key)
        return null
      },
    }),
    signedIn,
  )
  assert.equal(original.length, 2)
  assert.ok(original.every((key) => key.startsWith('2026-12-15/')))
})

test('both login entrances are discoverable in the archive', async () => {
  const { groups } = await collectSiteNavigation()
  const items = groups.find((group) => group.id === 'archive').items
  for (const path of ['15/tiaotiao', '18/symbiosis-guide']) {
    assert.equal(items.filter((item) => item.href === '/archiving/2026/12/' + path).length, 1)
  }
})
