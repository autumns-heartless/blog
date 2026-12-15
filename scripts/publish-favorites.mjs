// Edit the ignored .private/favorites/collection.json and SVGs locally.
// Run node scripts/publish-favorites.mjs --prepare, deploy the updated function,
// then run node scripts/publish-favorites.mjs --publish. Never commit the bundle.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { statuses } from '../docs/favorites/collection.js'

const dir = new URL('../.private/favorites/', import.meta.url)
const handler = new URL('../netlify/functions/favorites.mjs', import.meta.url)
const collection = JSON.parse(readFileSync(new URL('collection.json', dir), 'utf8'))
const { favorites, tip } = collection
assert.ok(tip.intro && tip.command && tip.description)
assert.equal(new Set(favorites.map((item) => item.id)).size, favorites.length)
for (const item of favorites) {
  assert.ok(item.id && item.category && item.name && item.note && item.summary && item.links.length)
  assert.ok(Array.isArray(item.tags) && statuses.includes(item.status))
  assert.equal(new Date(item.date).toISOString().slice(0, 10), item.date)
  for (const { label, url } of item.links) {
    assert.ok(label)
    if (url.startsWith('/')) {
      const path = url.split(/[?#]/)[0]
      assert.ok(
        existsSync(
          new URL('../docs' + path + (path.endsWith('/') ? 'index.md' : '.md'), import.meta.url),
        ),
      )
    } else assert.equal(new URL(url).protocol, 'https:')
  }
  if (item.cover) {
    assert.match(item.cover, /^[a-zA-Z0-9_-]+\.svg$/)
    const svg = readFileSync(new URL(item.cover, dir), 'utf8').replace(/\r\n/g, '\n')
    item.cover = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64')
  }
}
const body = JSON.stringify(collection)
const version = createHash('sha256').update(body).digest('hex')
const source = readFileSync(handler, 'utf8')
const pin = "const digest = '" + version + "'"
if (process.argv[2] === '--prepare') {
  const updated = source.replace(/const digest = '[^']+'/, pin)
  assert.ok(updated.includes(pin))
  if (updated !== source) writeFileSync(handler, updated)
  console.log('Validated and pinned %d items.', favorites.length)
} else if (process.argv[2] === '--publish') {
  assert.ok(source.includes(pin), 'Prepare and deploy the matching version first.')
  const result = await fetch('https://qtmyx.netlify.app/.netlify/functions/favorites', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
    body,
  })
  assert.ok([201, 204].includes(result.status), 'Publish failed: HTTP ' + result.status)
  console.log('Verified %d items on the server. HTTP %d', favorites.length, result.status)
} else throw new Error('Expected --prepare or --publish')
