import test from 'node:test'
import assert from 'node:assert/strict'
import {
  parseAgentSkillsHubIndex,
  AGENTSKILLSHUB_INDEX_URL,
} from '../netlify/functions/lib/agentskillshub-directory.mjs'
import { createDirectoryHandler } from '../netlify/functions/ai-resource-directory.mjs'

const payload = (skills = []) => ({ v: 1, generated_at: '2026-12-18T17:42:53.774Z', skills })
const row = (overrides = {}) => ({
  f: 'demo/skills',
  n: 'skills',
  s: 40,
  c: 'claude-skill',
  d: 'Build Vue components and responsive layouts',
  q: 99,
  g: 'safe',
  w: '不可信的分类词',
  ...overrides,
})
const request = (params = '') =>
  new Request(`https://blog.example/api/ai-resource-directory?source=agentskillshub${params}`)

test('only explicit public repository metadata is retained and duplicate identities are merged', () => {
  const index = parseAgentSkillsHubIndex(
    payload([
      row(),
      row({ f: 'DEMO/SKILLS' }),
      row({ f: '../private' }),
      row({ f: 'https://evil.example/repo' }),
      row({ f: 'owner/other', s: -1 }),
    ]),
  )
  assert.equal(index.items.length, 2)
  assert.equal(index.items[0].repository, 'https://github.com/demo/skills')
  assert.equal(index.items[0].sourceUrl, 'https://agentskillshub.top/skill/demo/skills/')
  assert.equal(index.items[1].stars, null)
  for (const field of ['q', 'g', 'w', 'wk', 'quality_score', 'security_grade'])
    assert.equal(field in index.items[0], false)
  assert.throws(() => parseAgentSkillsHubIndex({ skills: [] }), /格式异常/)
  assert.throws(() => parseAgentSkillsHubIndex(payload([row({ f: '../private' })])), /有效仓库/)
})

test('directory uses one public index for pages, searches and profession filters; no database requests', async () => {
  let calls = 0
  const handler = createDirectoryHandler({
    now: 0,
    fetch: async (url, options) => {
      calls++
      assert.equal(url, AGENTSKILLSHUB_INDEX_URL)
      assert.deepEqual(options.headers, { Accept: 'application/json' })
      assert.ok(options.signal)
      return Response.json(
        payload([
          ...Array.from({ length: 25 }, (_, i) =>
            row({ f: `demo/vue-${i}`, n: `Vue-${i}`, s: 100 - i }),
          ),
          row({ f: 'demo/pytest', n: 'pytest', s: 200, d: 'Generate unit tests using pytest' }),
          row({ f: 'demo/unknown', n: 'unknown', d: 'An unspecified package' }),
        ]),
      )
    },
  })
  const first = await (await handler(request())).json()
  assert.equal(first.items.length, 12)
  assert.equal(first.total, 27)
  assert.equal(first.items[0].name, 'pytest')
  assert.match(first.items[0].metricLabel, /原站记录的仓库 Star/)
  assert.match(first.notice, /仓库级/)
  const second = await (await handler(request('&page=2'))).json()
  assert.equal(second.items.length, 12)
  assert.equal(second.hasNext, true)
  assert.notEqual(second.items[0].id, first.items[0].id)
  const category = await (await handler(request('&category=前端开发'))).json()
  assert.equal(category.total, 25)
  const searched = await (await handler(request('&q=pytest'))).json()
  assert.equal(searched.total, 1)
  const unknown = await (await handler(request('&q=unknown&category=其他'))).json()
  assert.equal(unknown.total, 0, 'unknown purpose is not forced into Other')
  assert.equal(calls, 1)
})

test('index fetch is shared across concurrent queries and stale results remain marked on upstream failure', async () => {
  let time = 0,
    calls = 0,
    fail = false
  const handler = createDirectoryHandler({
    now: () => time,
    fetch: async () => {
      calls++
      await new Promise((resolve) => setTimeout(resolve, 5))
      return fail ? new Response('', { status: 403 }) : Response.json(payload([row()]))
    },
  })
  const responses = await Promise.all([handler(request()), handler(request('&q=vue'))])
  assert.ok(responses.every((response) => response.status === 200))
  assert.equal(calls, 1)
  fail = true
  time = 301_000
  const stale = await (await handler(request())).json()
  assert.equal(stale.stale, true)
  assert.equal(stale.items.length, 1)
  assert.match(stale.notice, /此前缓存/)
  assert.equal((await handler(request('&q=unseen'))).status, 502)
})

test('invalid or oversized index returns explicit failure without falling back to private endpoints', async () => {
  for (const response of [
    Response.json({ skills: [] }),
    new Response('', { headers: { 'content-length': '64000001' } }),
  ]) {
    let calls = 0
    const handler = createDirectoryHandler({
      fetch: async (url) => {
        calls++
        assert.equal(url, AGENTSKILLSHUB_INDEX_URL)
        return response
      },
    })
    assert.equal((await handler(request())).status, 502)
    assert.equal(calls, 1)
  }
})

test('expired index checks lightweight metadata and downloads again only when the generation changes', async () => {
  let time = 0
  let generation = '2026-12-18T17:42:53.774Z'
  const calls = []
  const handler = createDirectoryHandler({
    now: () => time,
    fetch: async (url) => {
      calls.push(url)
      if (url.endsWith('/search-index-meta.json'))
        return Response.json({ v: 1, generated_at: generation, count: 1, min_stars: 5 })
      return Response.json({
        ...payload([row({ n: time ? 'Updated' : 'Original' })]),
        generated_at: generation,
      })
    },
  })
  assert.equal((await (await handler(request())).json()).items[0].name, 'Original')
  time = 300001
  const same = await (await handler(request('&q=Vue'))).json()
  assert.equal(same.items[0].name, 'Original')
  assert.equal(same.stale, false)
  assert.deepEqual(calls, [
    AGENTSKILLSHUB_INDEX_URL,
    'https://agentskillshub.top/search-index-meta.json',
  ])
  time += 300001
  generation = '2026-12-19T17:42:53.774Z'
  const updated = await (await handler(request())).json()
  assert.equal(updated.items[0].name, 'Updated')
  assert.equal(updated.sourceUpdatedAt, generation)
  assert.deepEqual(calls.slice(-2), [
    'https://agentskillshub.top/search-index-meta.json',
    AGENTSKILLSHUB_INDEX_URL,
  ])
})

test('failed metadata checks never mark old contents fresh or silently refetch the full index', async () => {
  for (const meta of [
    new Response('', { status: 503 }),
    Response.json({ v: 1, generated_at: 'bad', count: 1 }),
  ]) {
    let time = 0
    const calls = []
    const handler = createDirectoryHandler({
      now: () => time,
      fetch: async (url) => {
        calls.push(url)
        return url.endsWith('/search-index-meta.json')
          ? meta.clone()
          : Response.json(payload([row()]))
      },
    })
    const original = await (await handler(request())).json()
    time = 300001
    const old = await (await handler(request())).json()
    assert.equal(old.stale, true)
    assert.equal(old.fetchedAt, original.fetchedAt)
    assert.equal((await handler(request('&q=unseen'))).status, 502)
    assert.equal(calls.filter((url) => url === AGENTSKILLSHUB_INDEX_URL).length, 1)
  }
})

test('concurrent expiry checks share metadata requests and replacement invalidates derived categories and sorting', async () => {
  let time = 0
  let changed = false
  let metadataCalls = 0
  let downloads = 0
  const handler = createDirectoryHandler({
    now: () => time,
    fetch: async (url) => {
      if (url.endsWith('/search-index-meta.json')) {
        metadataCalls++
        await Promise.resolve()
        return Response.json({ v: 1, generated_at: payload().generated_at, count: changed ? 2 : 1 })
      }
      downloads++
      return Response.json(
        payload(
          changed
            ? [
                row({ n: 'helper', d: 'Generate unit tests using pytest', s: 1 }),
                row({
                  f: 'demo/new-helper',
                  n: 'new helper',
                  d: 'Generate unit tests using pytest',
                  s: 20,
                }),
              ]
            : [row({ n: 'helper' })],
        ),
      )
    },
  })
  assert.equal((await (await handler(request('&category=前端开发'))).json()).total, 1)
  time = 300001
  changed = true
  const responses = await Promise.all([
    handler(request('&category=测试')),
    handler(request('&q=pytest')),
    handler(request('&category=前端开发')),
  ])
  const [testing, searched, frontend] = await Promise.all(
    responses.map((response) => response.json()),
  )
  assert.equal(metadataCalls, 1)
  assert.equal(downloads, 2)
  assert.equal(testing.total, 2)
  assert.equal(testing.items[0].name, 'new helper')
  assert.equal(searched.total, 2)
  assert.equal(frontend.total, 0)
})
