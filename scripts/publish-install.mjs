// node scripts/publish-install.mjs --prepare <path to private manifest.json>
// Deploy the pinned function, then repeat with --publish. No binaries are transferred.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { buildCatalog } from '../docs/install/catalog.js'

const [, , mode, path] = process.argv
assert.ok(path && ['--prepare', '--publish'].includes(mode))
const catalog = buildCatalog(JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')))
const body = JSON.stringify(catalog)
const hash = createHash('sha256').update(body).digest('hex')
const handler = new URL('../netlify/functions/install.mjs', import.meta.url)
const source = readFileSync(handler, 'utf8')
const pin = "const digest = '" + hash + "'"
if (mode === '--prepare') {
  const next = source.replace(/const digest = '[^']+'/, pin)
  assert.ok(next.includes(pin))
  if (source !== next) writeFileSync(handler, next)
} else {
  assert.ok(source.includes(pin), 'Prepare and deploy the same manifest first')
  const response = await fetch('https://qtmyx.netlify.app/.netlify/functions/install', {
    method: 'PUT',
    body,
    redirect: 'error',
    signal: AbortSignal.timeout(30000),
    headers: { 'Content-Type': 'application/json' },
  })
  assert.ok([201, 204].includes(response.status), 'Publish failed, HTTP ' + response.status)
  console.log('Published and read back on server, HTTP', response.status)
}
console.log(mode, catalog.entries.length, 'entries', hash)
