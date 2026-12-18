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
  // Only a missing edition can try the previously approved short edition.
  assert.equal(keys.length, 3)
  assert.equal(keys[0], keys[2])
  assert.notEqual(keys[0], keys[1])
  for (const key of keys) assert.match(key, /^tiaotiao-short\/[a-f0-9]{64}$/)
})

test('only the two journals remain in the archive and the new page contains only a login shell', async () => {
  const { groups } = await collectSiteNavigation()
  const { items } = groups.find((group) => group.id === 'archive')
  assert.ok(!items.some((item) => item.href.endsWith('/symbiosis-guide')))
  for (const href of [path, '/archiving/2026/12/15/tiaotiao']) {
    assert.equal(items.filter((item) => item.href === href).length, 1)
  }
  const page = await readFile(new URL('../docs' + path + '.md', import.meta.url), 'utf8')
  assert.match(page, /<TiaotiaoJournal abridged \/>/)
  assert.match(page, /noindex, noarchive/)
  assert.doesNotMatch(page, /class="turn |data:image\/|id="part-\d+"/)
})

test('the retired article has no public page, reader link or server function', async () => {
  const readerSource = await readFile(
    new URL('../docs/.vitepress/theme/components/TiaotiaoJournal.vue', import.meta.url),
    'utf8',
  )
  assert.doesNotMatch(readerSource, /symbiosis-guide|guidePath/)
  assert.match(readerSource, /:href="abridgedPath"/)
  for (const file of [
    'docs/archiving/2026/12/18/symbiosis-guide.md',
    'netlify/functions/symbiosis-guide.mjs',
  ]) {
    await assert.rejects(readFile(new URL('../' + file, import.meta.url)), { code: 'ENOENT' })
  }
})
