import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createAiResourcesHandler, buildCrawlBoard } from '../netlify/functions/ai-resources.mjs'
import { createCrawlState } from '../netlify/functions/lib/ai-resources-top100.mjs'
import {
  createFileCrawlStorage,
  createBlobCrawlStorage,
} from '../netlify/functions/lib/ai-resources-storage.mjs'
import {
  describeResource,
  githubRepository,
  mergeAndRank,
} from '../netlify/functions/lib/ai-resources-catalog.mjs'

const epoch = Date.parse('2026-12-18T00:00:00Z')
const request = (suffix = '', method = 'GET') =>
  new Request(`https://example.test/api/ai-resources${suffix}`, { method })
function fixture() {
  const state = createCrawlState({ now: epoch })
  state.entries = {
    'mcp:https://github.com/demo/browser': {
      name: 'Browser',
      type: 'mcp',
      repository: 'https://github.com/demo/browser',
      description: 'Browser automation',
      stars: 100,
      starsFetchedAt: new Date(epoch).toISOString(),
    },
    'skill:https://github.com/demo/unknown#unknown': {
      name: 'Vue components',
      type: 'skill',
      repository: 'https://github.com/demo/unknown',
      description: 'Build Vue frontend components',
      stars: 1000,
      skillPath: 'skills/unknown/SKILL.md',
      summary: '待核实用途',
      useCases: [],
      categories: ['其他'],
      explanationAvailable: false,
    },
  }
  state.repositories = {
    'https://github.com/demo/browser': { stars: 100 },
    'https://github.com/demo/unknown': { stars: 1000 },
  }
  state._lastAdvancedAt = epoch
  return state
}
function memoryStorage(initial = null) {
  let state = initial
  return {
    read: async () => structuredClone(state),
    update: async (op) => {
      state = await op(structuredClone(state))
      return structuredClone(state)
    },
  }
}

test('rejects invalid parameters and methods; HEAD does not touch storage or upstream', async () => {
  const handler = createAiResourcesHandler({
    storage: { read: () => assert.fail(), update: () => assert.fail() },
  })
  assert.equal((await handler(request('', 'POST'))).status, 405)
  assert.equal((await handler(request('', 'HEAD'))).status, 200)
  for (const suffix of ['?type=bad', '?category=unknown', '?url=https://example.com'])
    assert.equal((await handler(request(suffix))).status, 400)
})

test('reclassifies saved skills using their purpose and never claims global completeness', () => {
  const board = buildCrawlBoard(fixture())
  assert.equal(board.resources.length, 2)
  assert.equal(board.resources.find((x) => x.type === 'skill').name, 'Vue components')
  assert.equal(board.resources.find((x) => x.type === 'skill').explanationAvailable, true)
  assert.equal(board.pendingExplanations, 0)
  assert.ok(board.resources.find((x) => x.type === 'skill').categories.includes('前端开发'))
  assert.equal(board.coverage.complete, false)
  assert.equal(board.partial, true)
  assert.ok(board.warnings.some((line) => line.includes('不宣称全网完整')))
})

test('reads shared saved state, caches advances for a minute, and shares concurrent work', async () => {
  let time = epoch
  let calls = 0
  const storage = memoryStorage(fixture())
  const handler = createAiResourcesHandler({
    storage,
    now: () => time,
    advance: async (state) => {
      calls++
      state.updatedAt = new Date(time).toISOString()
    },
  })
  const first = await (await handler(request())).json()
  assert.equal(first.resources.length, 2)
  assert.equal(calls, 0)
  time += 60_001
  await Promise.all([handler(request()), handler(request())])
  assert.equal(calls, 1)
  const filtered = await (await handler(request('?type=skill'))).json()
  assert.equal(filtered.resources.length, 1)
  assert.equal(filtered.resources[0].type, 'skill')
  const restarted = createAiResourcesHandler({
    storage,
    now: () => time,
    advance: () => assert.fail('already advanced'),
  })
  assert.equal((await restarted(request())).status, 200)
})

test('retains usable session response when persistent store fails and never masks an empty-store error', async () => {
  let broken = false
  const store = memoryStorage(fixture())
  const storage = {
    ...store,
    read: async () => {
      if (broken) throw new Error('offline')
      return store.read()
    },
  }
  const handler = createAiResourcesHandler({ storage, now: () => epoch })
  assert.equal((await handler(request())).status, 200)
  broken = true
  const data = await (await handler(request())).json()
  assert.equal(data.stale, true)
  assert.equal(data.resources.length, 2)
  assert.equal((await createAiResourcesHandler({ storage, snapshot: null })(request())).status, 503)
})

test('local persistent state survives new instances and an active collector lock prevents concurrent writes', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ai-resource-state-'))
  const filename = join(dir, 'state.json')
  try {
    const storage = createFileCrawlStorage(filename)
    assert.equal(await storage.read(), null)
    await storage.update(async () => fixture())
    assert.equal(Object.keys((await createFileCrawlStorage(filename).read()).entries).length, 2)
    await writeFile(filename + '.lock', 'another collector')
    await storage.update(() => assert.fail('must not overwrite active collector'))
    assert.equal(Object.keys((await storage.read()).entries).length, 2)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('shared cloud storage claims conditional lease and releases it after failures', async () => {
  let data = fixture()
  let version = 1
  const store = {
    get: async () => structuredClone(data),
    getWithMetadata: async () => ({ data: structuredClone(data), etag: String(version) }),
    setJSON: async (_key, value, condition) => {
      if (condition.onlyIfMatch !== String(version)) return { modified: false }
      data = structuredClone(value)
      version++
      return { modified: true, etag: String(version) }
    },
  }
  const storage = createBlobCrawlStorage(() => store)
  await storage.update(async (state) => {
    state.requests = 7
    return state
  })
  assert.equal(data.requests, 7)
  assert.equal(data._leaseUntil, 0)
  await assert.rejects(
    storage.update(() => {
      throw new Error('failed')
    }),
  )
  assert.equal(data.requests, 7)
  assert.equal(data._leaseUntil, 0)
  data._leaseUntil = Date.now() + 60_000
  await storage.update(() => assert.fail('active lease'))
})

test('normalizes repository URLs and preserves accurate editorial design categories', () => {
  assert.equal(
    githubRepository('https://github.com/org/name.git/tree/main'),
    'https://github.com/org/name',
  )
  assert.equal(githubRepository('https://github.com.evil.example/org/name'), null)
  const details = describeResource({
    repository: 'https://github.com/pbakaus/impeccable',
    name: 'impeccable',
    description: 'audit security',
  })
  assert.deepEqual(details.categories, ['前端开发', 'UI/UX设计'])
  const rows = mergeAndRank([
    { type: 'mcp', name: 'missing', repository: 'https://github.com/demo/missing' },
    { type: 'mcp', name: 'zero', repository: 'https://github.com/demo/zero', stars: 0 },
  ])
  assert.equal(rows[0].stars, 0)
  assert.equal(rows[1].stars, null)
})

test('a new scan keeps the last results visible as stale while discovery is in progress', () => {
  const state = createCrawlState({ now: epoch })
  state._previousResources = buildCrawlBoard(fixture()).resources
  const board = buildCrawlBoard(state)
  assert.equal(board.resources.length, 2)
  assert.equal(
    board.resources.every((resource) => resource.dataStale),
    true,
  )
  assert.equal(board.stale, true)
  assert.equal(board.coverage.retainedFromPreviousScan, 2)
  state.sources.forEach((source) => {
    source.status = 'complete'
  })
  assert.equal(buildCrawlBoard(state).resources.length, 0)
})

test('serves the bundled snapshot on cold start and during a storage outage', async () => {
  const snapshot = buildCrawlBoard(fixture())
  const unavailable = {
    read: async () => {
      throw new Error('offline')
    },
    update: () => assert.fail(),
  }
  const response = await createAiResourcesHandler({ storage: unavailable, snapshot })(request())
  const board = await response.json()
  assert.equal(response.status, 200)
  assert.equal(board.resources.length, 2)
  assert.equal(board.stale, true)
  assert.equal(board.partial, true)
  const started = await createAiResourcesHandler({
    storage: memoryStorage(),
    snapshot,
    now: () => epoch,
    advance: async () => {},
  })(request())
  assert.equal((await started.json()).resources.length, 2)
})
