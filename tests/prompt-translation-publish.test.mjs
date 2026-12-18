import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, readFile, writeFile, rm, readdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import {
  claimBatch,
  completeBatch,
  hashSource,
  initQueue,
} from '../scripts/lib/prompt-translation-queue.mjs'
import {
  loadCompletedBatches,
  publishBatches,
  stageSource,
  uploadTranslations,
  verifyPublication,
} from '../scripts/publish-prompt-translation-batches.mjs'

const source = (id) => ({
  id,
  type: 'TEXT',
  title: 'Source title',
  originalPrompt: 'Explain ${topic} in detail.',
  source: { title: 'Source title', author: 'Writer', url: 'https://example.com', votes: 1 },
  date: '2026-12-18',
  category: '编程与工程',
  translationStatus: 'pending',
})
const translation = (id) => ({
  id,
  title: '中文解释',
  category: '编程与工程',
  tags: ['解释', '学习'],
  summary: '详细解释指定主题。',
  explanation: ['保留输入变量。'],
  inputs: ['主题'],
  useWhen: '需要主题介绍时。',
  result: '完整的中文介绍。',
  prompt: '请详细解释 ${topic}。',
})
async function fixture(t, { unresolved = false } = {}) {
  const root = await mkdtemp(path.join(tmpdir(), 'translation-publish-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const input = path.join(root, 'input.json'),
    dir = path.join(root, 'queue'),
    dataDir = path.join(root, 'data')
  const sources = [source('one'), ...(unresolved ? [source('unresolved')] : [])]
  await writeFile(input, JSON.stringify(sources))
  await initQueue({ dir, input })
  const claim = await claimBatch({ dir, owner: 'test' })
  await writeFile(
    claim.outputPath,
    JSON.stringify({
      entries: [translation('one')],
      unresolved: unresolved ? [{ id: 'unresolved', reason: '需要人工安全复核。' }] : [],
    }),
  )
  await writeFile(
    claim.reviewPath,
    JSON.stringify({
      batchId: claim.batchId,
      reviewedIds: sources.map((entry) => entry.id),
      notes: [],
      sourceHashes: Object.fromEntries(
        sources.map((entry) => [entry.id, hashSource(entry.originalPrompt)]),
      ),
      outputHash: hashSource(await readFile(claim.outputPath)),
    }),
  )
  await completeBatch({ dir, owner: 'test', batch: claim.batchId })
  return { root, dir, dataDir, claim }
}

test('safe staging is idempotent, preserves previous modules and never evaluates their contents', async (t) => {
  const { dir, dataDir } = await fixture(t)
  const initial = await publishBatches({ dir, stageSource: true }, { dataDir })
  assert.equal(initial.stagedBatchesAdded, 1)
  const moduleFile = path.join(dataDir, 'prompt-translations-batches', '0001.mjs')
  const moduleBefore = await readFile(moduleFile, 'utf8')
  const second = await publishBatches({ dir, stageSource: true }, { dataDir })
  assert.equal(second.stagedBatchesAdded, 0)
  assert.equal(await readFile(moduleFile, 'utf8'), moduleBefore)
  const batches = await loadCompletedBatches(dir)
  const extra = { ...batches[0], id: '0002', entries: [{ ...batches[0].entries[0], id: 'two' }] }
  await stageSource([extra], dataDir)
  const aggregator = await readFile(path.join(dataDir, 'prompt-translations-batches.mjs'), 'utf8')
  assert.match(aggregator, /0001\.mjs/)
  assert.match(aggregator, /0002\.mjs/)
  const changed = { ...batches[0], entries: [{ ...batches[0].entries[0], prompt: '冲突译文。' }] }
  await assert.rejects(stageSource([changed], dataDir), /Conflicting staged batch/)
  assert.equal(await readFile(moduleFile, 'utf8'), moduleBefore)
  await writeFile(moduleFile, 'throw new Error("must never execute");')
  await assert.rejects(stageSource([], dataDir), /Unrecognized generated module/)
})

test('tampered original output, ready metadata, review and done counts are rejected before staging', async (t) => {
  const { dir, dataDir, claim } = await fixture(t)
  const originals = new Map(
    await Promise.all(
      [claim.outputPath, claim.readyPath, claim.reviewPath, claim.donePath].map(async (file) => [
        file,
        await readFile(file),
      ]),
    ),
  )
  const reject = () => assert.rejects(publishBatches({ dir, stageSource: true }, { dataDir }))
  await writeFile(claim.outputPath, `${originals.get(claim.outputPath)}\n`)
  await reject()
  await writeFile(claim.outputPath, originals.get(claim.outputPath))
  const ready = JSON.parse(originals.get(claim.readyPath))
  ready.entries[0].source.author = 'Changed attribution'
  await writeFile(claim.readyPath, JSON.stringify(ready))
  await reject()
  await writeFile(claim.readyPath, originals.get(claim.readyPath))
  const review = JSON.parse(originals.get(claim.reviewPath))
  review.sourceHashes.one = hashSource('other')
  await writeFile(claim.reviewPath, JSON.stringify(review))
  await reject()
  await writeFile(claim.reviewPath, originals.get(claim.reviewPath))
  const done = JSON.parse(originals.get(claim.donePath))
  done.translated = 99
  await writeFile(claim.donePath, JSON.stringify(done))
  await reject()
  await assert.rejects(readdir(dataDir), /ENOENT/)
})

class MemoryStore {
  data = { preserved: { note: 'Unrelated existing item' } }
  etag = 1
  writes = 0
  race = false
  async getWithMetadata(key, options) {
    assert.equal(key, 'translations')
    assert.equal(options.type, 'json')
    return { data: structuredClone(this.data), etag: String(this.etag) }
  }
  async setJSON(key, data, options) {
    assert.equal(key, 'translations')
    this.writes++
    assert.equal(typeof options.onlyIfMatch, 'string')
    if (this.race) {
      this.race = false
      this.data.concurrent = { note: 'Concurrent item' }
      this.etag++
      return { modified: false }
    }
    if (options.onlyIfMatch !== String(this.etag)) return { modified: false }
    this.data = structuredClone(data)
    this.etag++
    return { modified: true }
  }
}

test('CAS upload preserves concurrent data and is idempotent without snapshot writes', async (t) => {
  const { dir } = await fixture(t)
  const batches = await loadCompletedBatches(dir),
    store = new MemoryStore()
  store.race = true
  assert.equal((await uploadTranslations(store, batches)).registryAdded, 1)
  assert.deepEqual(store.data.preserved, { note: 'Unrelated existing item' })
  assert.deepEqual(store.data.concurrent, { note: 'Concurrent item' })
  assert.equal(store.writes, 2)
  assert.equal((await uploadTranslations(store, batches)).registryIdentical, 1)
  assert.equal(store.writes, 2)
  store.data.one.prompt = '已有的不同译文。'
  await assert.rejects(uploadTranslations(store, batches), /Registry conflict/)
  assert.equal(store.writes, 2)
})

test('missing registry uses conditional creation', async (t) => {
  const { dir } = await fixture(t)
  let written = false
  const store = {
    async getWithMetadata() {
      return null
    },
    async setJSON(key, entries, options) {
      assert.equal(key, 'translations')
      assert.deepEqual(options, { onlyIfNew: true })
      assert.equal(entries.one.id, 'one')
      written = true
      return { modified: true }
    },
  }
  await uploadTranslations(store, await loadCompletedBatches(dir))
  assert.equal(written, true)
})

test('publication marker requires exact Chinese prompt and original hash; unresolved stays separate', async (t) => {
  const { dir } = await fixture(t, { unresolved: true })
  const batches = await loadCompletedBatches(dir)
  const expected = batches[0].entries[0]
  const fetcher = async (url) => {
    assert.equal(new URL(url).pathname, '/.netlify/functions/prompt-catalog')
    assert.equal(new URL(url).searchParams.get('id'), 'one')
    return Response.json({ entry: expected })
  }
  const result = await verifyPublication(batches, { dir, baseUrl: 'https://example.com', fetcher })
  assert.equal(result.published, 1)
  assert.equal(result.pendingPublication, 0)
  assert.equal(result.batches[0].unresolved, 1)
  const marker = JSON.parse(await readFile(path.join(dir, 'published', '0001.json')))
  assert.deepEqual(marker.ids, ['one'])
  assert.equal(marker.unresolved, 1)
})

test('pending or changed public data never gets a publication marker', async (t) => {
  const { dir } = await fixture(t)
  const batches = await loadCompletedBatches(dir),
    entry = batches[0].entries[0]
  for (const altered of [
    { ...entry, prompt: '另一译文。' },
    { ...entry, originalPrompt: 'Changed source' },
    { ...entry, translationStatus: 'pending' },
  ]) {
    const result = await verifyPublication(batches, {
      dir,
      baseUrl: 'https://example.com',
      fetcher: async () => Response.json({ entry: altered }),
    })
    assert.equal(result.pendingPublication, 1)
    assert.equal(result.published, 0)
    await assert.rejects(readFile(path.join(dir, 'published', '0001.json')), /ENOENT/)
  }
})
