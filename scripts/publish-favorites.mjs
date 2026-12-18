// Keep source/export complete; publish only the compact index and hashed assets.
// --prepare pins the index. Deploy matching functions to a preview, --publish to
// that preview, verify it, and only then promote the deploy to production.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { buildFavoritesDelivery, favoritesPublishOrigin } from './favorites-bundle.mjs'
import { assertFavoritesPolicy } from './favorites-audit.mjs'

export async function publishDelivery(bundle, { origin, fetchImpl = fetch, concurrency = 4 } = {}) {
  const base = favoritesPublishOrigin(origin)
  const upload = async (path, content) => {
    let last
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetchImpl(base + path, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          redirect: 'error',
          signal: AbortSignal.timeout(30000),
          body: content,
        })
        if ([201, 204].includes(response.status)) return
        const error = Object.assign(new Error('Publish failed: HTTP ' + response.status), {
          retry: response.status >= 500 || response.status === 429,
        })
        throw error
      } catch (error) {
        last = error
        if (error.retry === false || attempt === 2) throw error
        await new Promise((done) => setTimeout(done, 250 * 2 ** attempt))
      }
    }
    throw last
  }
  await upload('/.netlify/functions/favorites', bundle.body)
  const tasks = [
    ...[...bundle.backups].map(([ref, body]) => ['favorite-backup', ref, body]),
    ...[...bundle.details].map(([ref, body]) => ['favorite-detail', ref, body]),
    ...[...bundle.covers].map(([ref, body]) => ['favorite-cover', ref, body]),
  ]
  let next = 0
  await Promise.all(
    Array.from({ length: Math.max(1, Math.min(8, concurrency)) }, async () => {
      while (next < tasks.length) {
        const [endpoint, ref, content] = tasks[next++]
        await upload(
          '/.netlify/functions/' + endpoint + '?ref=' + ref + '&version=' + bundle.version,
          content,
        )
      }
    }),
  )
  return {
    items: bundle.collection.favorites.length,
    backups: bundle.backups.size,
    details: bundle.details.size,
    covers: bundle.covers.size,
  }
}

export async function main(args = process.argv.slice(2)) {
  const handler = new URL('../netlify/functions/favorites.mjs', import.meta.url)
  const input = JSON.parse(
    readFileSync(new URL('../.private/favorites/collection.json', import.meta.url), 'utf8'),
  )
  assertFavoritesPolicy(input)
  const bundle = buildFavoritesDelivery(input)
  const source = readFileSync(handler, 'utf8')
  const pin = "const digest = '" + bundle.version + "'"
  if (args[0] === '--prepare') {
    const updated = source.replace(/const digest = '[^']+'/, pin)
    assert.ok(updated.includes(pin))
    if (updated !== source) writeFileSync(handler, updated)
    console.log(
      'Validated %d items; pinned the compact collection manifest (%d bytes).',
      bundle.collection.favorites.length,
      Buffer.byteLength(bundle.body),
    )
  } else if (args[0] === '--check') {
    console.log(
      'Validated %d items, %d backups, %d details and %d covers. No files changed or data published.',
      bundle.collection.favorites.length,
      bundle.backups.size,
      bundle.details.size,
      bundle.covers.size,
    )
  } else if (args[0] === '--publish') {
    assert.ok(source.includes(pin), 'Prepare and deploy the matching version first.')
    const flag = args.indexOf('--base-url')
    assert.ok(flag === -1 || args[flag + 1], '--base-url requires a preview URL.')
    const result = await publishDelivery(bundle, {
      origin: flag === -1 ? undefined : args[flag + 1],
    })
    console.log(
      'Verified %d items, %d backups, %d details and %d covers on the server.',
      result.items,
      result.backups,
      result.details,
      result.covers,
    )
  } else throw new Error('Expected --check, --prepare or --publish')
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
