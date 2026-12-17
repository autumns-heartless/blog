// Local private source remains intact; only a small manifest goes to the list endpoint.
// --prepare pins that manifest. Deploy matching functions, then --publish uploads it
// and each content-addressed backup. Never commit the private source or backups.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { buildFavoritesBundle, favoritesPublishOrigin } from './favorites-bundle.mjs'
import { assertFavoritesPolicy } from './favorites-audit.mjs'

const handler = new URL('../netlify/functions/favorites.mjs', import.meta.url)
const input = JSON.parse(
  readFileSync(new URL('../.private/favorites/collection.json', import.meta.url), 'utf8'),
)
assertFavoritesPolicy(input)
const { collection, body, version, backups } = buildFavoritesBundle(input)
const source = readFileSync(handler, 'utf8')
const pin = "const digest = '" + version + "'"

if (process.argv[2] === '--prepare') {
  const updated = source.replace(/const digest = '[^']+'/, pin)
  assert.ok(updated.includes(pin))
  if (updated !== source) writeFileSync(handler, updated)
  console.log(
    'Validated %d items and %d backups; pinned the collection manifest.',
    collection.favorites.length,
    backups.size,
  )
} else if (process.argv[2] === '--check') {
  console.log(
    'Validated %d items and %d backups. No files changed or data published.',
    collection.favorites.length,
    backups.size,
  )
} else if (process.argv[2] === '--publish') {
  assert.ok(source.includes(pin), 'Prepare and deploy the matching version first.')
  const baseFlag = process.argv.indexOf('--base-url')
  const origin = favoritesPublishOrigin(baseFlag === -1 ? undefined : process.argv[baseFlag + 1])
  assert.ok(baseFlag === -1 || process.argv[baseFlag + 1], '--base-url requires a preview URL.')
  const upload = async (endpoint, content) => {
    const result = await fetch(endpoint, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(30000),
      body: content,
    })
    assert.ok([201, 204].includes(result.status), 'Publish failed: HTTP ' + result.status)
  }
  await upload(origin + '/.netlify/functions/favorites', body)
  for (const [ref, content] of backups)
    await upload(origin + '/.netlify/functions/favorite-backup?ref=' + ref, content)
  console.log(
    'Verified %d items and %d independent backups on the server.',
    collection.favorites.length,
    backups.size,
  )
} else throw new Error('Expected --check, --prepare or --publish')
