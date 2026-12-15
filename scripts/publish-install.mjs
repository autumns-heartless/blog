// node scripts/publish-install.mjs --prepare <path to private manifest.json>
// Deploy the pinned function, then repeat with --publish. No binaries are transferred.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { buildCatalog } from '../docs/install/catalog.js'
import { makeSources } from '../netlify/lib/install-sources.mjs'

import { validateRules } from '../docs/install/plan.js'

// Use --sources for vendor links or --plan for the optional WinGet map.
const [, , mode, path, option] = process.argv
assert.ok(!option || ['--sources', '--plan'].includes(option))
assert.ok(path && ['--prepare', '--publish'].includes(mode))
const catalog = buildCatalog(JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')))
const sources = option === '--sources'
const plan = option === '--plan'
const payload = plan
  ? validateRules(
      catalog.entries,
      JSON.parse(readFileSync(new URL('../.private/install/plan.json', import.meta.url), 'utf8')),
    )
  : sources
  ? makeSources(
      catalog.entries,
      JSON.parse(
        readFileSync(new URL('../.private/install/sources.json', import.meta.url), 'utf8'),
      ),
    )
  : catalog
const body = JSON.stringify(payload)
const hash = createHash('sha256').update(body).digest('hex')
const handler = new URL('../netlify/functions/install.mjs', import.meta.url)
const source = readFileSync(handler, 'utf8')
const name = plan ? 'planDigest' : sources ? 'sourcesDigest' : 'digest'
const pin = 'const ' + name + " = '" + hash + "'"
if (mode === '--prepare') {
  const next = source.replace(new RegExp('const ' + name + " = '[^']+'"), pin)
  assert.ok(next.includes(pin))
  if (source !== next) writeFileSync(handler, next)
} else {
  assert.ok(source.includes(pin), 'Prepare and deploy the same manifest first')
  const response = await fetch(
    'https://qtmyx.netlify.app/.netlify/functions/install' +
      (plan ? '?plan' : sources ? '?sources' : ''),
    {
      method: 'PUT',
      body,
      redirect: 'error',
      signal: AbortSignal.timeout(30000),
      headers: { 'Content-Type': 'application/json' },
    },
  )
  assert.ok([201, 204].includes(response.status), 'Publish failed, HTTP ' + response.status)
  console.log('Published and read back on server, HTTP', response.status)
}
console.log(
  mode,
  plan
    ? Object.keys(payload.packages).length
    : sources
    ? Object.keys(payload).length
    : catalog.entries.length,
  'entries',
  hash,
)
