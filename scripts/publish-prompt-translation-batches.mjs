import { mkdir, open, readFile, readdir, rename, unlink } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { randomUUID } from 'node:crypto'
import {
  canonical,
  evaluateOutput,
  hashSource,
  validateReview,
} from './lib/prompt-translation-queue.mjs'

const translationFields = [
  'title',
  'category',
  'tags',
  'summary',
  'explanation',
  'useWhen',
  'result',
  'inputs',
  'prompt',
]
const moduleHeader = '// Generated from reviewed local translation batches. Do not edit.\n'
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const readJSON = async (file) => JSON.parse(await readFile(file, 'utf8'))
async function optionalJSON(file) {
  try {
    return await readJSON(file)
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}
async function atomicWrite(file, content) {
  await mkdir(path.dirname(file), { recursive: true })
  const temporary = `${file}.${randomUUID()}.tmp`
  let handle
  try {
    handle = await open(temporary, 'wx')
    await handle.writeFile(content, 'utf8')
    await handle.sync()
    await handle.close()
    handle = null
    await rename(temporary, file)
  } finally {
    await handle?.close()
    await unlink(temporary).catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
  }
}
const atomicJSON = (file, value) => atomicWrite(file, `${JSON.stringify(value, null, 2)}\n`)
function sameTranslation(a, b) {
  return (
    a?.sourceHash === b?.sourceHash &&
    canonical(translationFields.map((key) => a?.[key])) ===
      canonical(translationFields.map((key) => b?.[key]))
  )
}

// Read JSON only: prompts and generated seed modules are never evaluated as code.
export async function loadCompletedBatches(dir) {
  const manifest = await readJSON(path.join(dir, 'manifest.json'))
  if (manifest.format !== 1 || !Array.isArray(manifest.batches))
    throw new Error('Invalid queue manifest')
  const batchIds = new Set(),
    entryIds = new Set(),
    batches = []
  for (const metadata of manifest.batches) {
    const id = metadata?.id
    if (typeof id !== 'string' || !/^\d{4,}$/.test(id) || batchIds.has(id))
      throw new Error('Invalid or duplicate manifest batch ID')
    batchIds.add(id)
    const done = await optionalJSON(path.join(dir, 'done', `${id}.json`))
    if (!done) continue
    const [source, ready, review, outputBytes] = await Promise.all([
      readJSON(path.join(dir, 'batches', `${id}-source.json`)),
      readJSON(path.join(dir, 'ready', `${id}.json`)),
      readJSON(path.join(dir, 'reviews', `${id}.json`)),
      readFile(path.join(dir, 'outputs', `${id}.json`)),
    ])
    const outputHash = hashSource(outputBytes)
    if (
      !Array.isArray(source) ||
      source.length !== metadata.count ||
      hashSource(canonical(source)) !== metadata.sourceHash ||
      done.sourceHash !== metadata.sourceHash
    )
      throw new Error(`Batch ${id}: source integrity mismatch`)
    if (
      done.batchId !== id ||
      done.outputHash !== outputHash ||
      ready.batchId !== id ||
      ready.outputHash !== outputHash
    )
      throw new Error(`Batch ${id}: output hash mismatch`)
    for (const entry of source) {
      if (!/^[a-zA-Z0-9_-]{1,120}$/.test(entry.id) || entryIds.has(entry.id))
        throw new Error(`Batch ${id}: duplicate or invalid source ID`)
      entryIds.add(entry.id)
    }
    const evaluated = evaluateOutput(source, JSON.parse(outputBytes.toString('utf8')))
    if (!evaluated.ok) throw new Error(`Batch ${id}: output validation failed`)
    validateReview(review, source, id, outputHash)
    if (
      done.translated !== evaluated.translated ||
      done.unresolved !== evaluated.unresolved ||
      done.reviewRequired !== evaluated.reviewRequired
    )
      throw new Error(`Batch ${id}: completion counts mismatch`)
    const originalById = new Map(source.map((entry) => [entry.id, entry]))
    const expectedEntries = evaluated.entries.map((entry) => {
      const original = originalById.get(entry.id)
      const date = original.date || done.completedAt?.slice(0, 10)
      if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date))
        throw new Error(`Batch ${id}: invalid source date`)
      return {
        ...original,
        ...entry,
        originalPrompt: original.originalPrompt,
        source: original.source,
        date,
        sourceHash: hashSource(original.originalPrompt),
        translationStatus: 'translated',
      }
    })
    const expectedUnresolved = evaluated.unresolvedEntries.map((entry) => ({
      ...entry,
      sourceHash: hashSource(originalById.get(entry.id).originalPrompt),
    }))
    if (
      canonical(ready) !==
      canonical({
        batchId: id,
        outputHash,
        entries: expectedEntries,
        unresolved: expectedUnresolved,
      })
    )
      throw new Error(`Batch ${id}: ready data differs from reviewed output or original metadata`)
    batches.push({
      id,
      sourceHash: metadata.sourceHash,
      outputHash,
      entries: expectedEntries,
      unresolved: expectedUnresolved,
    })
  }
  return batches
}

function moduleText(entries) {
  return `${moduleHeader}export const entries = ${JSON.stringify(entries, null, 2)};\n`
}
function readModule(content, filename) {
  const prefix = `${moduleHeader}export const entries = `
  if (!content.startsWith(prefix) || !content.endsWith(';\n'))
    throw new Error(`Unrecognized generated module: ${filename}`)
  const entries = JSON.parse(content.slice(prefix.length, -2))
  if (!Array.isArray(entries)) throw new Error(`Invalid generated module: ${filename}`)
  return entries
}
export async function stageSource(batches, dataDir) {
  await mkdir(dataDir, { recursive: true })
  const lockPath = path.join(dataDir, '.prompt-translation-stage.lock')
  const lock = await open(lockPath, 'wx').catch((error) => {
    if (error.code === 'EEXIST')
      throw new Error('Translation source staging is locked; no automatic lock stealing')
    throw error
  })
  try {
    const folder = path.join(dataDir, 'prompt-translations-batches')
    await mkdir(folder, { recursive: true })
    const modules = new Map()
    for (const filename of await readdir(folder)) {
      if (!filename.endsWith('.mjs')) continue
      if (!/^\d{4,}\.mjs$/.test(filename))
        throw new Error(`Unexpected translation module: ${filename}`)
      modules.set(
        filename.slice(0, -4),
        readModule(await readFile(path.join(folder, filename), 'utf8'), filename),
      )
    }
    const newModules = []
    for (const batch of batches) {
      if (modules.has(batch.id)) {
        if (canonical(modules.get(batch.id)) !== canonical(batch.entries))
          throw new Error(`Conflicting staged batch ${batch.id}`)
      } else {
        modules.set(batch.id, batch.entries)
        newModules.push(batch)
      }
    }
    const seen = new Map()
    for (const entries of modules.values())
      for (const entry of entries) {
        if (
          !isObject(entry) ||
          typeof entry.id !== 'string' ||
          typeof entry.sourceHash !== 'string'
        )
          throw new Error('Invalid staged translation')
        if (seen.has(entry.id) && !sameTranslation(seen.get(entry.id), entry))
          throw new Error(`Conflicting staged translation ${entry.id}`)
        seen.set(entry.id, entry)
      }
    const aggregatorPath = path.join(dataDir, 'prompt-translations-batches.mjs')
    try {
      const existing = await readFile(aggregatorPath, 'utf8')
      if (!existing.startsWith(moduleHeader))
        throw new Error('Refusing to overwrite a non-generated translation aggregator')
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
    for (const batch of newModules)
      await atomicWrite(path.join(folder, `${batch.id}.mjs`), moduleText(batch.entries))
    const ids = [...modules.keys()].sort()
    const imports = ids
      .map(
        (id) => `import { entries as batch_${id} } from './prompt-translations-batches/${id}.mjs'`,
      )
      .join('\n')
    const arrays = ids.map((id) => `...batch_${id}`).join(', ')
    const aggregator = `${moduleHeader}${imports}${
      imports ? '\n\n' : ''
    }export const entries = [...new Map([${arrays}].map((entry) => [entry.id, entry])).values()];\n`
    let previous
    try {
      previous = await readFile(aggregatorPath, 'utf8')
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
    if (previous !== aggregator) await atomicWrite(aggregatorPath, aggregator)
    return {
      stagedBatchesAdded: newModules.length,
      stagedModules: modules.size,
      stagedEntries: seen.size,
    }
  } finally {
    await lock.close()
    await unlink(lockPath)
  }
}

export async function uploadTranslations(store, batches) {
  const incoming = batches.flatMap((batch) => batch.entries)
  if (!incoming.length) return { registryAdded: 0, registryIdentical: 0 }
  for (let attempt = 0; attempt < 5; attempt++) {
    const current = await store.getWithMetadata('translations', { type: 'json' })
    if (current && (!isObject(current.data) || typeof current.etag !== 'string' || !current.etag))
      throw new Error('Invalid translations registry or missing CAS ETag')
    const merged = { ...(current?.data || {}) }
    let added = 0,
      identical = 0
    for (const entry of incoming) {
      if (Object.hasOwn(merged, entry.id)) {
        const existing = merged[entry.id]
        if (
          (existing?.id !== undefined && existing.id !== entry.id) ||
          !sameTranslation(existing, entry)
        )
          throw new Error(`Registry conflict for translation ${entry.id}`)
        identical++
      } else {
        Object.defineProperty(merged, entry.id, {
          value: entry,
          enumerable: true,
          writable: true,
          configurable: true,
        })
        added++
      }
    }
    if (!added) return { registryAdded: 0, registryIdentical: identical }
    const result = await store.setJSON(
      'translations',
      merged,
      current ? { onlyIfMatch: current.etag } : { onlyIfNew: true },
    )
    if (result.modified) return { registryAdded: added, registryIdentical: identical }
  }
  throw new Error('Translations registry changed repeatedly; no unconditional overwrite attempted')
}

export async function verifyPublication(batches, { dir, baseUrl, fetcher = globalThis.fetch }) {
  const base = new URL(baseUrl)
  if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password)
    throw new Error('Invalid public catalog base URL')
  const checks = batches.flatMap((batch) => batch.entries.map((entry) => ({ batch, entry })))
  const live = new Set(),
    failures = []
  let cursor = 0
  await Promise.all(
    Array.from({ length: Math.min(4, checks.length) }, async () => {
      while (cursor < checks.length) {
        const { batch, entry } = checks[cursor++]
        try {
          const url = new URL('/.netlify/functions/prompt-catalog', base)
          url.searchParams.set('id', entry.id)
          const response = await fetcher(url.href, {
            signal: AbortSignal.timeout(15000),
            redirect: 'error',
            cache: 'no-store',
          })
          if (!response.ok) {
            failures.push({ batchId: batch.id, id: entry.id, reason: `http_${response.status}` })
            continue
          }
          const actual = (await response.json()).entry
          if (
            actual?.id === entry.id &&
            actual.translationStatus === 'translated' &&
            actual.prompt === entry.prompt &&
            typeof actual.originalPrompt === 'string' &&
            hashSource(actual.originalPrompt) === entry.sourceHash
          )
            live.add(entry.id)
          else failures.push({ batchId: batch.id, id: entry.id, reason: 'pending_or_mismatch' })
        } catch {
          failures.push({ batchId: batch.id, id: entry.id, reason: 'request_failed' })
        }
      }
    }),
  )
  const summaries = []
  for (const batch of batches) {
    const published = batch.entries.filter((entry) => live.has(entry.id)).length
    const pending = batch.entries.length - published
    summaries.push({ batchId: batch.id, published, pending, unresolved: batch.unresolved.length })
    if (published > 0 && pending === 0)
      await atomicJSON(path.join(dir, 'published', `${batch.id}.json`), {
        batchId: batch.id,
        sourceHash: batch.sourceHash,
        outputHash: batch.outputHash,
        verifiedAt: new Date().toISOString(),
        baseUrl: base.origin,
        translated: published,
        unresolved: batch.unresolved.length,
        ids: batch.entries.map((entry) => entry.id),
      })
  }
  return {
    published: live.size,
    pendingPublication: checks.length - live.size,
    publicationFailures: failures.length,
    batches: summaries,
  }
}

export async function publishBatches(options, dependencies = {}) {
  const dir = path.resolve(options.dir)
  const batches = await loadCompletedBatches(dir)
  const entries = batches.reduce((total, batch) => total + batch.entries.length, 0)
  const result = {
    completedBatches: batches.length,
    entries,
    unresolved: batches.reduce((total, batch) => total + batch.unresolved.length, 0),
    registryAdded: 0,
    pendingPublication: entries,
  }
  if (options.stageSource)
    Object.assign(
      result,
      await stageSource(
        batches,
        dependencies.dataDir || fileURLToPath(new URL('./data', import.meta.url)),
      ),
    )
  if (options.upload) {
    let store = dependencies.store
    if (!store) {
      const siteID = process.env.NETLIFY_SITE_ID,
        token = process.env.NETLIFY_AUTH_TOKEN || process.env.NETLIFY_TOKEN
      if (!siteID || !token)
        throw new Error(
          '--upload requires NETLIFY_SITE_ID and NETLIFY_AUTH_TOKEN (or NETLIFY_TOKEN)',
        )
      const { getStore } = await import('@netlify/blobs')
      store = getStore({
        name: 'prompt-square',
        siteID,
        token,
        consistency: 'strong',
        fetch: (url, init = {}) => fetch(url, { ...init, signal: AbortSignal.timeout(15000) }),
      })
    }
    Object.assign(result, await uploadTranslations(store, batches))
  }
  if (options.verify) {
    const baseUrl =
      options.baseUrl || process.env.PROMPT_CATALOG_BASE_URL || process.env.NETLIFY_SITE_URL
    if (!baseUrl)
      throw new Error('--verify requires --base-url or PROMPT_CATALOG_BASE_URL / NETLIFY_SITE_URL')
    Object.assign(
      result,
      await verifyPublication(batches, { dir, baseUrl, fetcher: dependencies.fetcher }),
    )
  }
  return result
}

async function main() {
  const args = process.argv.slice(2),
    options = {}
  for (let index = 0; index < args.length; index++) {
    const key = args[index]
    const flags = { '--stage-source': 'stageSource', '--upload': 'upload', '--verify': 'verify' }
    const values = { '--dir': 'dir', '--base-url': 'baseUrl' }
    const name = flags[key] || values[key]
    if (!name || Object.hasOwn(options, name)) throw new Error('Invalid or duplicate argument')
    if (flags[key]) options[name] = true
    else {
      const value = args[++index]
      if (!value || value.startsWith('--')) throw new Error(`${key} requires a value`)
      options[name] = value
    }
  }
  if (!options.dir || !path.isAbsolute(options.dir))
    throw new Error('--dir must specify an absolute queue directory')
  console.log(JSON.stringify(await publishBatches(options)))
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href)
  main().catch((error) => {
    console.error(JSON.stringify({ ok: false, error: error.message }))
    process.exitCode = 1
  })
