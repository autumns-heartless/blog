import test from 'node:test'
import assert from 'node:assert/strict'
import { createResourceClient } from '../docs/ai-resources/resource-client.mjs'

const deferred = () => {
  let resolve
  const promise = new Promise((done) => {
    resolve = done
  })
  return { promise, resolve }
}

test('same query shares work; cached data is cloned and expires without being discarded', async () => {
  let time = 0,
    calls = 0
  const response = deferred()
  const client = createResourceClient({
    now: () => time,
    fetchImpl: async () => {
      calls++
      return (await response.promise).clone()
    },
    ttl: 100,
  })
  const a = client.load('/api/ai-resource-directory?source=skillhub')
  const b = client.load('/api/ai-resource-directory?source=skillhub')
  response.resolve(Response.json({ items: [{ name: 'Vue' }] }))
  const [first, second] = await Promise.all([a, b])
  assert.equal(calls, 1)
  first.items[0].name = 'changed'
  assert.equal(second.items[0].name, 'Vue')
  assert.equal(client.peek('/api/ai-resource-directory?source=skillhub').data.items[0].name, 'Vue')
  await client.load('/api/ai-resource-directory?source=skillhub')
  assert.equal(calls, 1)
  time = 101
  assert.equal(client.peek('/api/ai-resource-directory?source=skillhub').fresh, false)
  await client.load('/api/ai-resource-directory?source=skillhub')
  assert.equal(calls, 2)
})

test('force refresh bypasses fresh cache; failed refresh retains the last usable value', async () => {
  let calls = 0
  const client = createResourceClient({
    fetchImpl: async () =>
      ++calls === 1
        ? Response.json({ value: 1 })
        : Response.json({ error: '来源不可用' }, { status: 502 }),
  })
  await client.load('/api/ai-resources')
  await assert.rejects(client.load('/api/ai-resources', { force: true }), /来源不可用/)
  assert.equal(client.peek('/api/ai-resources').data.value, 1)
  assert.equal(calls, 2)
})

test('cancelling one reader keeps shared work; cancelling all readers aborts and cannot populate cache', async () => {
  const pending = deferred()
  let upstreamSignal
  const client = createResourceClient({
    fetchImpl: async (_, options) => {
      upstreamSignal = options.signal
      return pending.promise
    },
  })
  const a = new AbortController(),
    b = new AbortController()
  const first = client.load('/api/ai-resources', { signal: a.signal })
  const second = client.load('/api/ai-resources', { signal: b.signal })
  a.abort()
  await assert.rejects(first, { name: 'AbortError' })
  assert.equal(upstreamSignal.aborted, false)
  b.abort()
  await assert.rejects(second, { name: 'AbortError' })
  assert.equal(upstreamSignal.aborted, true)
  pending.resolve(Response.json({ value: 99 }))
  await new Promise((resolve) => setTimeout(resolve, 0))
  assert.equal(client.peek('/api/ai-resources'), null)
})

test('clear invalidates in-flight writes and cache has a bounded memory budget', async () => {
  const pending = deferred()
  const client = createResourceClient({ fetchImpl: async () => pending.promise })
  const request = client.load('/api/ai-resources')
  client.clear()
  pending.resolve(Response.json({ value: 1 }))
  await assert.rejects(request, { name: 'AbortError' })
  assert.equal(client.peek('/api/ai-resources'), null)
  const bounded = createResourceClient({
    maxEntries: 2,
    maxBytes: 200,
    fetchImpl: async (path) => Response.json({ path }),
  })
  for (const path of ['/a', '/b', '/c']) await bounded.load(path)
  assert.equal(bounded.peek('/a'), null)
  assert.ok(bounded.peek('/c'))
})

test('invalid responses never enter the shared cache', async () => {
  let calls = 0
  const client = createResourceClient({
    fetchImpl: async () => {
      calls++
      return Response.json({ items: 'invalid' })
    },
  })
  const parse = () => {
    throw new Error('目录返回格式异常')
  }
  await assert.rejects(client.load('/directory', { parse }), /目录返回格式异常/)
  assert.equal(client.peek('/directory'), null)
  await assert.rejects(client.load('/directory', { parse }), /目录返回格式异常/)
  assert.equal(calls, 2)
})
