import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { journal } from '../netlify/functions/tiaotiao-short.mjs'
import { collectSiteNavigation } from '../scripts/site-navigation-catalog.mjs'
import { collectContentCatalog } from '../scripts/content-catalog.mjs'

const path = '/archiving/2026/12/18/tiaotiao-short'
const endpoint = 'https://example.org/.netlify/functions/tiaotiao-short'
const signedIn = () => Response.json({ sub: 'reader' })
const reader = () => new Request(endpoint, { headers: { Authorization: 'Bearer fixture' } })

test('the progress page rejects anonymous, invalid and unapproved requests before storage', async () => {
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

test('missing or damaged progress data never falls back to the old conversations', async () => {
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
  for (const key of keys) assert.match(key, /^tiaotiao-short\/[a-f0-9]{64}$/)
})

test('only the journal and progress page remain in the archive and the new page contains only a login shell', async () => {
  const { groups } = await collectSiteNavigation()
  assert.ok(!groups.some((group) => group.id === 'archive'))
  const { entries: items } = await collectContentCatalog()
  assert.ok(!items.some((item) => item.href.endsWith('/symbiosis-guide')))
  for (const href of [path, '/archiving/2026/12/15/tiaotiao']) {
    assert.equal(items.filter((item) => item.href === href).length, 1)
  }
  const page = await readFile(new URL('../docs' + path + '.md', import.meta.url), 'utf8')
  assert.match(page, /^title: 共生计划 · 完整建设进度表$/m)
  assert.match(page, /<TiaotiaoJournal progress \/>/)
  assert.match(page, /noindex, noarchive/)
  assert.doesNotMatch(page, /class="turn |data:image\/|id="part-\d+"/)
})

test('the retired article has no public page, reader link or server function', async () => {
  const readerSource = await readFile(
    new URL('../docs/.vitepress/theme/components/TiaotiaoJournal.vue', import.meta.url),
    'utf8',
  )
  assert.doesNotMatch(readerSource, /symbiosis-guide|guidePath/)
  assert.match(readerSource, /:href="progressPath"/)
  assert.doesNotMatch(readerSource, /对话手记（精简版）|读完整手记|直接看计划进度/)
  assert.match(readerSource, /<details v-if="!progress" class="directory"/)
  for (const file of [
    'docs/archiving/2026/12/18/symbiosis-guide.md',
    'netlify/functions/symbiosis-guide.mjs',
  ]) {
    await assert.rejects(readFile(new URL('../' + file, import.meta.url)), { code: 'ENOENT' })
  }
})
