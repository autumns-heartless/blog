import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { journal } from '../netlify/functions/tiaotiao-short.mjs'
import { collectSiteNavigation } from '../scripts/site-navigation-catalog.mjs'

const path = '/archiving/2026/12/18/tiaotiao-short'
const endpoint = 'https://example.org/.netlify/functions/tiaotiao-short'
const signedIn = () => Response.json({ sub: 'reader' })
const reader = () => new Request(endpoint, { headers: { Authorization: 'Bearer fixture' } })

test('the abridged journal rejects anonymous, invalid and unapproved requests before storage', async () => {
  let opened = false
  for (const [req, auth, status] of [
    [new Request(endpoint), signedIn, 401],
    [reader(), () => new Response(null, { status: 401 }), 401],
    [reader(), () => Response.json({}), 401],
    [new Request(endpoint, { method: 'PUT', body: 'draft' }), signedIn, 403],
  ]) {
    const response = await journal(
      req,
      () => {
        opened = true
      },
      auth,
    )
    assert.equal(response.status, status)
    assert.equal(await response.text(), '')
    assert.match(response.headers.get('cache-control'), /no-store/)
  }
  assert.equal(opened, false)
})

test('missing or damaged abridged text never returns a different article', async () => {
  const keys = []
  for (const value of [null, 'corrupt']) {
    const res = await journal(
      reader(),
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
  assert.equal(keys.length, 2)
  assert.equal(keys[0], keys[1])
  assert.match(keys[0], /^tiaotiao-short\/[a-f0-9]{64}$/)
})

test('all three archive entries are distinct and the new page contains only a login shell', async () => {
  const { groups } = await collectSiteNavigation()
  const { items } = groups.find((group) => group.id === 'archive')
  for (const href of [
    path,
    '/archiving/2026/12/18/symbiosis-guide',
    '/archiving/2026/12/15/tiaotiao',
  ]) {
    assert.equal(items.filter((item) => item.href === href).length, 1)
  }
  const page = await readFile(new URL('../docs' + path + '.md', import.meta.url), 'utf8')
  assert.match(page, /<TiaotiaoJournal abridged \/>/)
  assert.match(page, /noindex, noarchive/)
  assert.doesNotMatch(page, /class="turn |data:image\/|id="part-\d+"/)
})
