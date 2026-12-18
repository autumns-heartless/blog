import assert from 'node:assert/strict'
import test from 'node:test'
import {
  PROMPT_TYPES,
  createCatalogHandler,
  hashSource,
  normalizePrompt,
  syncStep,
} from '../netlify/lib/prompt-catalog.mjs'

class MemoryStore {
  entries = new Map()
  reads = []
  counter = 0
  async get(key) {
    this.reads.push(key)
    return structuredClone(this.entries.get(key)?.data ?? null)
  }
  async getWithMetadata(key) {
    const entry = this.entries.get(key)
    return entry ? structuredClone(entry) : null
  }
  async setJSON(key, data, options = {}) {
    const old = this.entries.get(key)
    if ((options.onlyIfNew && old) || (options.onlyIfMatch && old?.etag !== options.onlyIfMatch))
      return { modified: false }
    const etag = String(++this.counter)
    this.entries.set(key, { data: structuredClone(data), etag, metadata: {} })
    return { modified: true, etag }
  }
  async delete(key) {
    this.entries.delete(key)
  }
}
const raw = (id, overrides = {}) => ({
  id,
  title: `Original ${id}`,
  content: 'This is the original prompt.',
  type: 'TEXT',
  slug: id,
  description: 'Explain technical ideas',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-12-18T00:00:00Z',
  author: { name: 'Test Author' },
  category: { name: 'Coding' },
  tags: [{ tag: { name: 'Review' } }],
  voteCount: 3,
  ...overrides,
})
const translation = (source) => ({
  title: '中文审查',
  summary: '检查代码质量',
  category: '编程与工程',
  explanation: ['用中文解释结果。'],
  inputs: ['待审查的代码'],
  tags: ['代码审查'],
  useWhen: '代码审查时',
  result: '审查结果',
  prompt: '请审查代码。',
  sourceHash: hashSource(source.content),
})

function sourceServer(entries, { fail, mutate } = {}) {
  const calls = []
  const fetcher = async (url) => {
    const query = new URL(url).searchParams
    const type = query.get('type'),
      page = Number(query.get('page'))
    calls.push({ type, page })
    assert.equal(query.get('perPage'), '100')
    assert.equal(query.get('sort'), 'oldest')
    if (fail?.(type, page, calls.length)) return new Response('unavailable', { status: 503 })
    const rows = entries.filter((entry) => entry.type === type)
    const data = {
      prompts: rows.slice((page - 1) * 100, page * 100),
      total: rows.length,
      page,
      perPage: 100,
      totalPages: Math.ceil(rows.length / 100),
    }
    return Response.json(mutate ? mutate(data, type, page) : data)
  }
  return { fetcher, calls }
}
async function publish(store, entries, extra = {}) {
  const { fetcher } = sourceServer(entries)
  let result
  for (let i = 0; i < 100; i++) {
    result = await syncStep(store, { fetch: fetcher, maxPages: 5, maxDurationMs: 60000, ...extra })
    if (result.status !== 'syncing') return result
  }
  throw Error('did not finish')
}

test('all public types are scanned, empty types work, pagination resumes and one complete snapshot publishes', async () => {
  const store = new MemoryStore()
  const rows = Array.from({ length: 103 }, (_, i) => raw(`text-${i}`))
  rows.push(
    ...Object.keys(PROMPT_TYPES)
      .filter((type) => type !== 'TEXT')
      .map((type) => raw(type, { type })),
  )
  const { fetcher, calls } = sourceServer(rows)
  let result = await syncStep(store, { fetch: fetcher, maxPages: 1 })
  assert.equal(result.status, 'syncing')
  assert.equal(await store.get('snapshot'), null)
  const stageVersion = (await store.get('sync-progress')).version
  result = await syncStep(store, { fetch: fetcher, maxPages: 1 })
  assert.deepEqual(calls.slice(0, 2), [
    { type: 'TEXT', page: 1 },
    { type: 'TEXT', page: 2 },
  ])
  assert.equal((await store.get('sync-progress')).version, stageVersion)
  while (result.status === 'syncing')
    result = await syncStep(store, { fetch: fetcher, maxPages: 3 })
  assert.equal(result.status, 'ready')
  assert.equal(result.total, rows.length)
  assert.deepEqual(new Set(calls.map((call) => call.type)), new Set(Object.keys(PROMPT_TYPES)))
  const snap = await store.get('snapshot')
  assert.equal((await store.get(snap.indexKey)).length, rows.length)
  assert.equal(await store.get('sync-progress'), null)
})

test('source failure, count drift and duplicate records cannot replace a valid published snapshot', async () => {
  const store = new MemoryStore()
  await publish(store, [raw('before')])
  const original = await store.get('snapshot')
  for (const options of [
    { fail: (type) => type === 'IMAGE' },
    { mutate: (data, type) => (type === 'TEXT' ? { ...data, total: 2, totalPages: 1 } : data) },
  ]) {
    const { fetcher } = sourceServer([raw('new')], options)
    const result = await syncStep(store, { fetch: fetcher, maxPages: 30, maxDurationMs: 60000 })
    assert.equal(result.status, 'error')
    assert.deepEqual(await store.get('snapshot'), original)
  }
  const { fetcher } = sourceServer([raw('same'), raw('same')])
  assert.equal((await syncStep(store, { fetch: fetcher, maxPages: 30 })).status, 'error')
  assert.deepEqual(await store.get('snapshot'), original)
})

test('transient source and mid-write failures preserve only the last saved checkpoint and resume it', async () => {
  const store = new MemoryStore()
  const rows = Array.from({ length: 105 }, (_, index) => raw(`retry-${index}`))
  const { fetcher } = sourceServer(rows)
  await syncStep(store, { fetch: fetcher, maxPages: 1 })
  const saved = await store.get('sync-progress')
  assert.equal(saved.page, 2)
  const unavailable = sourceServer(rows, {
    fail: (type, page) => type === 'TEXT' && page === 2,
  }).fetcher
  const failed = await syncStep(store, { fetch: unavailable, maxPages: 1 })
  assert.equal(failed.status, 'error')
  assert.equal(failed.retryable, true)
  assert.deepEqual(await store.get('sync-progress'), saved)
  assert.equal(await store.get('cleanup-queue'), null)

  const setJSON = store.setJSON.bind(store)
  store.setJSON = async (key, data, options) => {
    if (key.endsWith('TEXT-2-summary')) throw new Error('storage temporarily unavailable')
    return setJSON(key, data, options)
  }
  const failedWrite = await syncStep(store, { fetch: fetcher, maxPages: 1 })
  assert.equal(failedWrite.retryable, true)
  assert.deepEqual(await store.get('sync-progress'), saved)
  store.setJSON = setJSON
  let result
  do {
    result = await syncStep(store, { fetch: fetcher, maxPages: 8 })
  } while (result.status === 'syncing')
  assert.equal(result.status, 'ready')
  assert.equal(result.total, 105)
})

test('new tail entries cannot starve a scan; publish initial target and include additions in the next cycle', async () => {
  const store = new MemoryStore()
  const rows = Array.from({ length: 101 }, (_, index) => raw(`grow-${index}`))
  const { fetcher } = sourceServer(rows)
  await syncStep(store, { fetch: fetcher, maxPages: 1 })
  rows.push(raw('appended'))
  let result
  do {
    result = await syncStep(store, { fetch: fetcher, maxPages: 8 })
  } while (result.status === 'syncing')
  assert.equal(result.status, 'ready')
  assert.equal(result.total, 101)
  let snapshot = await store.get('snapshot')
  assert.equal(
    (await store.get(snapshot.indexKey)).some((entry) => entry.id === 'appended'),
    false,
  )
  result = await publish(store, rows)
  assert.equal(result.total, 102)
  snapshot = await store.get('snapshot')
  assert.equal(
    (await store.get(snapshot.indexKey)).some((entry) => entry.id === 'appended'),
    true,
  )
  assert.ok(snapshot.startedAt)
})

test('shrinking source totals abandon the candidate without publishing uncertain removals', async () => {
  const store = new MemoryStore()
  await publish(store, [raw('published')])
  const old = await store.get('snapshot')
  const rows = Array.from({ length: 101 }, (_, index) => raw(`shrink-${index}`))
  const { fetcher } = sourceServer(rows)
  await syncStep(store, { fetch: fetcher, maxPages: 1 })
  rows.pop()
  const result = await syncStep(store, { fetch: fetcher, maxPages: 1 })
  assert.equal(result.status, 'error')
  assert.equal(result.retryable, false)
  assert.equal(await store.get('sync-progress'), null)
  assert.deepEqual(await store.get('snapshot'), old)
})

test('source updates invalidate the translation; exactly matching translations are reused', () => {
  const source = raw('translated')
  const translations = { [source.id]: translation(source) }
  const first = normalizePrompt(source, translations)
  assert.equal(first.translationStatus, 'translated')
  assert.equal(first.prompt, '请审查代码。')
  const next = normalizePrompt({ ...source, content: 'Changed text' }, translations)
  assert.equal(next.translationStatus, 'pending')
  assert.equal(next.title, source.title)
  assert.equal(next.prompt, 'Changed text')
  assert.equal(next.category, '编程与工程')
  assert.throws(() => normalizePrompt({ ...source, id: '../oops' }), /结构/)
})

test('API lists only summaries, searches Chinese and English, validates filters and fetches detail shard on demand', async () => {
  const store = new MemoryStore()
  const translated = raw('translated', { voteCount: 100 })
  const pending = raw('pending', { type: 'IMAGE', voteCount: 2 })
  await store.setJSON('translations', { translated: translation(translated) })
  await publish(store, [translated, pending])
  const handler = createCatalogHandler({ openStore: () => store })
  const get = (query = '') =>
    handler(new Request(`https://test/.netlify/functions/prompt-catalog${query}`))
  store.reads = []
  const listResponse = await get('?pageSize=1')
  const list = await listResponse.json()
  assert.equal(list.total, 2)
  assert.equal(list.entries.length, 1)
  assert.equal(list.entries[0].title, '中文审查')
  assert.equal(list.sync.translated, 1)
  assert.equal(list.sync.pending, 1)
  assert.equal(list.sync.translationConfigured, false)
  assert.equal(list.entries[0].prompt, undefined)
  assert.equal(list.entries[0].originalPrompt, undefined)
  assert.equal(list.entries[0].shardKey, undefined)
  assert.ok(store.reads.every((key) => !/TEXT-1$/.test(key)))
  assert.equal((await (await get('?q=中文审查')).json()).total, 1)
  assert.equal((await (await get('?q=original%20translated')).json()).total, 1)
  assert.equal((await (await get('?translated=pending&type=IMAGE')).json()).total, 1)
  assert.equal((await (await get('?category=不存在')).json()).total, 0)
  assert.equal((await (await get('?page=2&pageSize=1')).json()).entries[0].id, 'pending')
  assert.equal(
    (await (await get('?id=translated')).json()).entry.originalPrompt,
    translated.content,
  )
  assert.equal((await get('?id=missing')).status, 404)
  for (const query of [
    '?id=../secret',
    '?page=-1',
    '?pageSize=1000',
    '?sort=bad',
    '?type=INVALID',
    '?translated=yes',
    '?q=' + 'a'.repeat(201),
  ]) {
    assert.equal((await get(query)).status, 400, query)
  }
  assert.equal((await handler(new Request('https://test', { method: 'POST' }))).status, 405)
  assert.match(listResponse.headers.get('netlify-cdn-cache-control'), /60/)
})

test('only a finished replacement removes missing IDs, retaining current and previous complete versions', async () => {
  const store = new MemoryStore()
  await publish(store, [raw('keep'), raw('removed')])
  const first = await store.get('snapshot')
  const handler = createCatalogHandler({ openStore: () => store })
  const { fetcher } = sourceServer([raw('keep')])
  await syncStep(store, { fetch: fetcher, maxPages: 1 })
  assert.equal(
    (await (await handler(new Request('https://test?id=removed'))).json()).entry.id,
    'removed',
  )
  let result
  do {
    result = await syncStep(store, { fetch: fetcher, maxPages: 8 })
  } while (result.status === 'syncing')
  assert.equal((await handler(new Request('https://test?id=removed'))).status, 404)
  assert.ok(await store.get(first.indexKey))
  await publish(store, [raw('keep'), raw('new')])
  assert.ok((await store.get('cleanup-queue')).includes(first.indexKey))
  await syncStep(store, { fetch: fetcher, maxPages: 1 })
  assert.equal(await store.get(first.indexKey), null)
})

test('assembly checkpoints its own cursor and defers publication when the invocation budget is low', async () => {
  const store = new MemoryStore()
  const rows = Object.keys(PROMPT_TYPES).map((type) => raw(`assembly-${type}`, { type }))
  const { fetcher } = sourceServer(rows)
  for (let i = 0; i < 18; i++) {
    const result = await syncStep(store, { fetch: fetcher, maxPages: 1 })
    assert.equal(result.status, 'syncing')
  }
  const legacy = await store.get('sync-progress')
  // A checkpoint from the first deployed implementation lacks these properties.
  for (const key of ['assemblyCursor', 'assemblyKeys', 'assembledCount', 'translatedCount'])
    delete legacy[key]
  await store.setJSON('sync-progress', legacy)
  let clock = 0
  const originalGet = store.get.bind(store)
  store.get = async (key) => {
    if (key.endsWith('-summary')) clock += 500
    return originalGet(key)
  }
  const result = await syncStep(store, {
    fetch: fetcher,
    now: () => clock,
    maxPages: 1,
    maxDurationMs: 10000,
  })
  assert.equal(result.status, 'syncing')
  assert.equal(await store.get('snapshot'), null)
  const progress = await store.get('sync-progress')
  assert.equal(progress.assemblyCursor, 5)
  assert.equal(progress.assemblyKeys.length, 1)
  assert.equal(progress.assembledCount, 5)
  const second = await syncStep(store, {
    fetch: fetcher,
    now: () => clock,
    maxPages: 1,
    maxDurationMs: 10000,
  })
  assert.equal(second.status, 'ready')
  assert.equal((await store.get('snapshot')).total, 9)
})

test('source request receives a timeout limited by the remaining work budget', async () => {
  const store = new MemoryStore()
  let clock = 0
  let calls = 0
  const { fetcher } = sourceServer([raw('budget')])
  const budgetFetch = async (url, options) => {
    assert.ok(options.signal)
    calls++
    clock += 4500
    return fetcher(url, options)
  }
  const result = await syncStep(store, {
    fetch: budgetFetch,
    now: () => clock,
    maxPages: 100,
    maxDurationMs: 10000,
  })
  assert.equal(result.status, 'syncing')
  assert.equal(calls, 2)
  assert.equal(clock, 9000)
  assert.equal(await store.get('snapshot'), null)
})

test('local full sync can advance after slow storage setup without extending the scheduled budget', async () => {
  async function attempt(maxDurationMs) {
    const store = new MemoryStore()
    let clock = 0
    const originalGet = store.get.bind(store)
    store.get = async (key) => {
      if (key === 'translations') clock += 25000
      return originalGet(key)
    }
    const { fetcher } = sourceServer([raw('slow-storage')])
    return syncStep(store, {
      fetch: fetcher,
      now: () => clock,
      maxPages: 1,
      maxDurationMs,
    })
  }
  assert.equal((await attempt(18000)).processedPages, 0)
  assert.equal((await attempt(60000)).processedPages, 1)
})

test('lease overlap skips work and expired owner cannot commit after its lease is taken', async () => {
  const store = new MemoryStore()
  await store.setJSON('sync-lease', { token: 'other', expiresAt: 100000 })
  const noFetch = async () => {
    throw Error('must not call')
  }
  assert.deepEqual(await syncStep(store, { fetch: noFetch, now: () => 1 }), { status: 'locked' })
  let clock = 200000
  const { fetcher } = sourceServer([raw('entry')])
  const hijackFetch = async (url, opts) => {
    const response = await fetcher(url, opts)
    clock += 150000
    await store.setJSON('sync-lease', { token: 'new-owner', expiresAt: clock + 120000 })
    return response
  }
  const result = await syncStep(store, { fetch: hijackFetch, now: () => clock })
  assert.equal(result.status, 'error')
  assert.equal(await store.get('snapshot'), null)
  assert.equal((await store.get('sync-lease')).token, 'new-owner')
})

test('initial missing snapshot returns a retryable status instead of an empty successful library', async () => {
  const handler = createCatalogHandler({ openStore: () => new MemoryStore() })
  const response = await handler(new Request('https://test'))
  assert.equal(response.status, 503)
  assert.equal((await response.json()).sync.total, 0)
})
