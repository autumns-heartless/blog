import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { filterFavorites } from '../docs/favorites/collection.js'
import { favorites } from '../netlify/functions/favorites.mjs'

const body = JSON.stringify({ favorites: [{ name: 'Example' }] })
const version = createHash('sha256').update(body).digest('hex')
const endpoint = 'https://example.invalid/.netlify/functions/favorites'
const member = () => Response.json({ sub: 'example' })
const request = () => new Request(endpoint, { headers: { Authorization: 'Bearer fixture' } })
const publish = (body) => new Request(endpoint, { method: 'PUT', body })

test('未登录、凭据失效、身份缺失或验证服务不可用时均不读取收藏', async () => {
  let calls = 0
  const store = () => {
    calls++
    throw new Error()
  }
  for (const [input, verify, status] of [
    [new Request(endpoint), member, 401],
    [request(), () => new Response(null, { status: 401 }), 401],
    [request(), () => Response.json({ sub: ' ' }), 401],
    [request(), () => new Response(null, { status: 500 }), 503],
    [
      request(),
      () => {
        throw new Error()
      },
      503,
    ],
    [new Request(endpoint, { method: 'POST' }), member, 405],
    [publish('other'), member, 403],
  ]) {
    const response = await favorites(input, store, verify, version)
    assert.equal(response.status, status)
    assert.equal(await response.text(), '')
    assert.match(response.headers.get('cache-control'), /no-store/)
  }
  assert.equal(calls, 0)
})

test('只允许发布当前版本，回读成功后仅登录用户可取，不允许缓存', async () => {
  const blobs = new Map()
  const store = () => ({
    set(key, text, { onlyIfNew }) {
      assert.equal(onlyIfNew, true)
      if (blobs.has(key)) return { modified: false }
      blobs.set(key, text)
      return { modified: true }
    },
    get(key) {
      return blobs.get(key)
    },
  })
  const run = (input) => favorites(input, store, member, version)
  assert.equal((await run(request())).status, 503)
  assert.equal((await run(publish(body))).status, 201)
  assert.equal((await run(publish(body))).status, 204)
  assert.equal((await run(new Request(endpoint))).status, 401)
  const response = await run(request())
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('vary'), 'Cookie, Authorization')
  assert.equal(response.headers.get('netlify-cdn-cache-control'), 'no-store')
  assert.match(response.headers.get('cache-control'), /private, no-store/)
  assert.equal(await response.text(), body)
  blobs.set(version, 'wrong')
  assert.equal((await run(request())).status, 503)
  assert.equal((await run(publish(body))).status, 503)
})

const sample = [
  { name: '新工具', category: '开发工具', tags: ['开发'], date: '2026-12-16', status: '使用中' },
  {
    name: 'ExampleA',
    category: '图形工具',
    tags: ['示意图'],
    date: '2026-12-15',
    status: '待体验',
    summary: '科普',
  },
  {
    name: 'ExampleB',
    category: '图形工具',
    tags: ['配图'],
    date: '2026-12-15',
    status: '已体验',
    note: '博客配图',
  },
]
const names = (opts) => filterFavorites(sample, { query: '', ...opts }).map((item) => item.name)

test('支持按记得的场景和名称组合查找，也能切换到其他分类', () => {
  assert.deepEqual(names({ query: '  EXAMPLEb   博客配图 ' }), ['ExampleB'])
  assert.deepEqual(names({ query: '科普  示意' }), ['ExampleA'])
  assert.deepEqual(names({ category: '开发工具' }), ['新工具'])
  assert.deepEqual(names({ category: '图形工具', tag: '示意图', status: '已体验' }), [])
  assert.deepEqual(names({ category: '图形工具', status: '已体验' }), ['ExampleB'])
})

test('收藏时间正反排序包含同日录入顺序，不修改原集合', () => {
  const initial = sample.map((item) => item.name)
  assert.deepEqual(names({ oldest: true }), ['ExampleB', 'ExampleA', '新工具'])
  assert.deepEqual(names({ oldest: false }), ['新工具', 'ExampleA', 'ExampleB'])
  assert.deepEqual(
    sample.map((item) => item.name),
    initial,
  )
})
