import assert from 'node:assert/strict'
import test from 'node:test'
import { buildCrawlBoard, createAiResourcesHandler } from '../netlify/functions/ai-resources.mjs'
import { createCrawlState } from '../netlify/functions/lib/ai-resources-top100.mjs'

const time = Date.parse('2026-12-19T00:00:00Z')
const request = (query = '?cached=1') =>
  new Request(`https://blog.example/api/ai-resources${query}`)
function savedState(name = 'Vue components') {
  const state = createCrawlState({ now: time })
  state._lastAdvancedAt = time
  state.entries.vue = {
    id: 'skill:vue',
    name,
    type: 'skill',
    repository: 'https://github.com/demo/vue',
    skillPath: 'skills/vue/SKILL.md',
    description: 'Build Vue frontend components',
    stars: 10,
  }
  return state
}

test('cached first response uses the bundled board without storage, upstream, or timestamp changes', async () => {
  const snapshot = buildCrawlBoard(savedState())
  const handler = createAiResourcesHandler({
    snapshot,
    now: () => time + 60000,
    storage: {
      read: () => assert.fail('cached path must not read storage'),
      update: () => assert.fail('cached path must not update storage'),
    },
    advance: () => assert.fail('cached path must not advance'),
  })
  const response = await handler(request('?cached=1&type=skill&category=前端开发'))
  assert.equal(response.status, 200)
  const data = await response.json()
  assert.equal(data.resources.length, 1)
  assert.equal(data.fetchedAt, snapshot.fetchedAt)
  assert.equal(data.stale, true)
  assert.equal(data.partial, true)
  assert.ok(data.warnings.some((line) => /缓存|快照/.test(line)))
  assert.equal((await handler(request('?cached=1&type=mcp'))).status, 200)
  assert.equal((await (await handler(request('?cached=1&type=mcp'))).json()).resources.length, 0)
})

test('cached requests prefer the last completed board and never join a pending refresh', async () => {
  let state = savedState('Current Vue')
  let currentTime = time
  let release
  let entered
  const enteredRefresh = new Promise((resolve) => {
    entered = resolve
  })
  const deferred = new Promise((resolve) => {
    release = resolve
  })
  const handler = createAiResourcesHandler({
    snapshot: buildCrawlBoard(savedState('Bundled Vue')),
    now: () => currentTime,
    storage: {
      read: async () => structuredClone(state),
      update: async (operation) => {
        state = await operation(structuredClone(state))
        return state
      },
    },
    advance: async (next) => {
      entered()
      await deferred
      next.updatedAt = new Date(currentTime).toISOString()
    },
  })
  await handler(request(''))
  currentTime += 60001
  const refreshing = handler(request(''))
  await enteredRefresh
  try {
    const cached = await (await handler(request())).json()
    assert.equal(cached.resources[0].name, 'Current Vue')
    assert.equal(cached.fetchedAt, new Date(time).toISOString())
    assert.equal(cached.stale, true)
  } finally {
    release()
  }
  const refreshed = await (await refreshing).json()
  assert.equal(refreshed.fetchedAt, new Date(currentTime).toISOString())
})

test('cached mode validates its value and duplicate parameters and has an explicit empty-cache response', async () => {
  const handler = createAiResourcesHandler({
    snapshot: null,
    storage: { read: () => assert.fail(), update: () => assert.fail() },
  })
  assert.equal((await handler(request())).status, 503)
  for (const query of [
    '?cached=0',
    '?cached=true',
    '?cached=',
    '?cached=1&cached=1',
    '?cached=1&type=skill&type=mcp',
    '?cached=1&unknown=x',
  ])
    assert.equal((await handler(request(query))).status, 400, query)
})
