import assert from 'node:assert/strict'
import test from 'node:test'
import { journal } from '../netlify/functions/tiaotiao.mjs'

const sample = '<p>Test fixture</p>'
const isArticle = (text) => text === sample
const signedIn = () => Response.json({ sub: 'reader' })
const request = (method = 'GET', body, token = true) =>
  new Request('https://example.org/.netlify/functions/tiaotiao', {
    method, body, headers: token ? { Authorization: 'Bearer test-fixture' } : {},
  })

test('no content or store access for anonymous or rejected readers', async () => {
  let accessed = false
  const store = () => { accessed = true }
  for (const [req, auth, status] of [
    [request('GET', undefined, false), signedIn, 401],
    [request(), () => new Response(null, { status: 401 }), 401],
    [request(), () => Response.json({}), 401],
    [request(), () => { throw new Error() }, 503],
    [request('POST'), signedIn, 405],
    [request('PUT', sample), signedIn, 403],
  ]) {
    const res = await journal(req, store, auth)
    assert.equal(res.status, status)
    assert.equal(await res.text(), '')
    assert.match(res.headers.get('cache-control'), /no-store/)
  }
  assert.equal(accessed, false)
})

test('publish only the pre-approved article once, then require Auth0 before reading', async () => {
  const entries = new Map()
  const store = () => ({
    set(key, value, options) {
      assert.equal(options.onlyIfNew, true)
      if (entries.has(key)) return { modified: false }
      entries.set(key, value)
      return { modified: true }
    },
    get: key => entries.get(key),
  })
  const publish = () => journal(request('PUT', sample), store, signedIn, isArticle)
  assert.equal((await publish()).status, 201)
  assert.equal((await publish()).status, 409)
  const result = await journal(request(), store, (url, options) => {
    assert.match(url, /^https:\/\/[^/]+\.auth0\.com\/userinfo$/)
    assert.equal(options.headers.Authorization, 'Bearer test-fixture')
    return signedIn()
  }, isArticle)
  assert.equal(result.status, 200)
  assert.equal(await result.text(), sample)
  assert.match(result.headers.get('cache-control'), /private, no-store/)
  assert.equal(result.headers.get('netlify-cdn-cache-control'), 'no-store')
})

test('missing or changed article is never rendered', async () => {
  for (const value of [null, 'changed']) {
    const result = await journal(request(), () => ({ get: () => value }), signedIn, isArticle)
    assert.equal(result.status, 503)
    assert.equal(await result.text(), '')
  }
})

test('seeding requires a byte-for-byte readback and never echoes a private body', async () => {
  for (const value of [null, 'changed']) {
    const store = () => ({ set: () => ({ modified: true }), get: () => value })
    const result = await journal(request('PUT', sample, false), store, signedIn, isArticle)
    assert.equal(result.status, 503)
    assert.equal(await result.text(), '')
  }
})

test('home links to the protected reader without embedding journal content', async () => {
  const { readFileSync } = await import('node:fs')
  const load = (file) => readFileSync(new URL('../docs/' + file, import.meta.url), 'utf8')
  const home = load('index.md')
  const page = load('archiving/2026/12/15/tiaotiao.md')
  assert.match(home, /text: 共生计划\s+link: \/archiving\/2026\/12\/15\/tiaotiao\s/)
  assert.match(page, /<TiaotiaoJournal\s*\/>/)
  assert.match(page, /noindex, noarchive/)
  assert.doesNotMatch(home + page, /class="turn |data:image\/|id="part-\d+"/)
})

test('only missing editions may fall back, and unverified prior content stays private', async () => {
  for (const first of [null, 'changed']) {
    const keys = []
    const result = await journal(request(), () => ({
      get(key) {
        keys.push(key)
        return keys.length === 1 ? first : 'unverified previous version'
      },
    }), signedIn, isArticle)
    assert.equal(result.status, 503)
    assert.equal(await result.text(), '')
    assert.equal(new Set(keys).size, first === null ? 2 : 1)
  }
})
