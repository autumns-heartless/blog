import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createDirectoryHandler } from '../netlify/functions/ai-resource-directory.mjs'

const request = (query = '?source=skillhub', method = 'GET') =>
  new Request(`https://blog.example/api/ai-resource-directory${query}`, { method })
const hub = (overrides = {}) => ({
  code: 0,
  data: {
    skills: [
      {
        name: '组件工具',
        slug: 'components',
        namespace: { handle: 'demo' },
        description: 'Build React components',
        description_zh: '创建 React 组件',
        stars: 42,
        category: 'dev-programming',
        subCategories: [{ key: 'dev-frontend', name: '前端开发' }],
        upstream_url: 'https://github.com/demo/repo/tree/main/skills/components',
        safety_report_url: 'https://secret.example/private?token=never-return',
        ...overrides,
      },
    ],
    total: 25,
  },
})
const mp = (overrides = {}) => ({
  success: true,
  data: {
    skills: [
      {
        id: 'demo-prd-skill-md',
        name: 'product-spec',
        description: 'Write PRD with acceptance criteria',
        githubUrl: 'https://github.com/demo/repo/tree/main/skills/prd',
        skillUrl: 'https://skillsmp.com/creators/demo/repo/prd',
        stars: 500,
        ...overrides,
      },
    ],
    pagination: { total: 25, hasNext: true },
  },
})

test('English text mislabeled as a Chinese description is kept behind the original description', async () => {
  const handler = createDirectoryHandler({
    fetch: async () =>
      Response.json(
        hub({
          description: 'A unique tool for something unspecified',
          description_zh: 'A unique tool for something unspecified',
        }),
      ),
  })
  const data = await (await handler(request())).json()
  assert.match(data.items[0].description, /中文说明待补充/)
  assert.equal(data.items[0].originalDescription, 'A unique tool for something unspecified')
})

test('validates source, category, page, query and methods before upstream requests', async () => {
  const handler = createDirectoryHandler({ fetch: () => assert.fail('unexpected fetch') })
  for (const query of [
    '?source=other',
    '?source=__proto__',
    '?source=skillhub&page=0',
    '?source=skillhub&page=51',
    '?source=skillhub&page=1.5',
    '?source=skillhub&category=invalid',
    '?source=skillhub&url=https://evil.example',
    '?source=skillhub&page=1&page=2',
    `?source=skillhub&q=${'a'.repeat(81)}`,
  ])
    assert.equal((await handler(request(query))).status, 400)
  assert.equal((await handler(request('?source=skillhub', 'POST'))).status, 405)
})

test('SkillHub maps broad source categories, paginates twelve items and keeps platform metrics separate', async () => {
  let observed
  const handler = createDirectoryHandler({
    now: 0,
    fetch: async (input, options) => {
      observed = new URL(input)
      assert.ok(options.signal)
      return Response.json(hub())
    },
  })
  const payload = await (
    await handler(
      request('?source=skillhub&page=2&category=%E5%89%8D%E7%AB%AF%E5%BC%80%E5%8F%91&q=button'),
    )
  ).json()
  assert.equal(observed.origin, 'https://api.skillhub.cn')
  assert.equal(observed.searchParams.get('pageSize'), '12')
  assert.equal(observed.searchParams.get('category'), 'dev-programming')
  assert.equal(observed.searchParams.get('keyword'), 'button')
  assert.equal(payload.items[0].description, '创建 React 组件')
  assert.equal(payload.items[0].originalDescription, 'Build React components')
  assert.equal(payload.items[0].metricLabel, '来源平台收藏')
  assert.equal(payload.items[0].metricValue, 42)
  assert.equal(payload.items[0].sourceUrl, 'https://skillhub.cn/skills/demo/components')
  assert.deepEqual(payload.items[0].categoryLabels, ['开发编程', '前端开发'])
  assert.equal(payload.page, 2)
  assert.equal(payload.hasNext, true)
  assert.equal(JSON.stringify(payload).includes('never-return'), false)
  assert.match(payload.notice, /不代表职业准确排名/)
})

test('SkillsMP uses repository stars, generates Chinese explanation and preserves original text', async () => {
  let observed
  const handler = createDirectoryHandler({
    fetch: async (input) => {
      observed = new URL(input)
      return Response.json(mp())
    },
  })
  const payload = await (
    await handler(request('?source=skillsmp&category=%E4%BA%A7%E5%93%81&q=wireframe'))
  ).json()
  assert.equal(observed.origin, 'https://skillsmp.com')
  assert.equal(observed.searchParams.get('limit'), '12')
  assert.equal(observed.searchParams.get('q'), 'product requirements prototype wireframe')
  assert.equal(payload.items[0].metricLabel, '所属仓库 Star')
  assert.equal(payload.items[0].metricValue, 500)
  assert.match(payload.items[0].description, /PRD/)
  assert.match(payload.items[0].description, /需求|功能/)
  assert.equal(payload.items[0].originalDescription, 'Write PRD with acceptance criteria')
  assert.deepEqual(payload.items[0].categoryLabels, ['产品'])
})

test('shares pending work and caches each parameter set for five minutes', async () => {
  let time = 0
  let calls = 0
  const handler = createDirectoryHandler({
    now: () => time,
    fetch: async () => {
      calls++
      return Response.json(hub())
    },
  })
  await Promise.all([handler(request()), handler(request()), handler(request())])
  assert.equal(calls, 1)
  time = 299999
  await handler(request())
  assert.equal(calls, 1)
  await handler(request('?source=skillhub&page=2'))
  assert.equal(calls, 2)
  time = 300000
  await handler(request())
  assert.equal(calls, 3)
})

test('returns cached data marked stale after refresh fails, and respects upstream 403 without bypass', async () => {
  let time = 0
  let fail = false
  let calls = 0
  const handler = createDirectoryHandler({
    now: () => time,
    fetch: async () => {
      calls++
      return fail ? new Response('', { status: 403 }) : Response.json(hub())
    },
  })
  const original = await (await handler(request())).json()
  time = 300001
  fail = true
  const stale = await (await handler(request())).json()
  assert.equal(stale.stale, true)
  assert.equal(stale.fetchedAt, original.fetchedAt)
  assert.match(stale.notice, /SkillHub 暂时不可用/)
  const failed = await handler(request('?source=skillsmp'))
  assert.equal(failed.status, 502)
  assert.match((await failed.json()).error, /SkillsMP 暂时不可用/)
  assert.equal(calls, 3)
})

test('sanitizes links, strips query tokens and never passes unknown upstream fields', async () => {
  const handler = createDirectoryHandler({
    fetch: async (input) =>
      new URL(input).hostname === 'api.skillhub.cn'
        ? Response.json(hub({ upstream_url: 'javascript:alert(1)' }))
        : Response.json(
            mp({
              githubUrl: 'https://github.com.evil.example/demo/repo',
              skillUrl: 'https://evil.example/steal?token=secret',
              report: { token: 'secret' },
            }),
          ),
  })
  const hubData = await (await handler(request())).json()
  const mpData = await (await handler(request('?source=skillsmp'))).json()
  assert.equal(hubData.items[0].repository, undefined)
  assert.equal(mpData.items[0].repository, undefined)
  assert.equal(mpData.items[0].sourceUrl, 'https://skillsmp.com')
  assert.equal(JSON.stringify(mpData).includes('secret'), false)
})

test('handles final pages, null metrics and malformed source responses', async () => {
  const final = hub({ stars: '50' })
  final.data.total = 12
  const handler = createDirectoryHandler({ fetch: async () => Response.json(final) })
  const data = await (await handler(request())).json()
  assert.equal(data.hasNext, false)
  assert.equal(data.items[0].metricValue, null)
  const invalid = createDirectoryHandler({ fetch: async () => Response.json({ data: {} }) })
  assert.equal((await invalid(request())).status, 502)
})
