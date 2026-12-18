import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildFavoritesDelivery, digestOf } from '../scripts/favorites-bundle.mjs'
import { favorites } from '../netlify/functions/favorites.mjs'
import { favoriteDetail } from '../netlify/functions/favorite-detail.mjs'
import { favoriteCover } from '../netlify/functions/favorite-cover.mjs'
import { createDeliveryRuntime } from '../netlify/lib/favorites-delivery.mjs'
import { publishDelivery } from '../scripts/publish-favorites.mjs'

const pixel =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a9xsAAAAASUVORK5CYII='
const endpoint = 'https://example.invalid/.netlify/functions/'
const member = async () => Response.json({ sub: 'reader' })
const input = (count = 1) => ({
  tip: { intro: '收藏', command: '保存', description: '说明' },
  favorites: Array.from({ length: count }, (_, i) => ({
    id: 'entry-' + i,
    name: '条目 ' + i,
    category: i === count - 1 ? '末项分类' : '开发',
    date: '2026-12-18',
    tags: ['测试'],
    type: 'article',
    status: '待读',
    summary: '简述',
    note: '',
    author: i === count - 1 ? '末项作者' : '作者',
    archived: i === 0,
    originalUrl: 'https://example.org/' + i,
    links: [{ label: '原文', url: 'https://example.org/' + i }],
    cover: pixel,
    aiSummary: {
      format: 'adaptive-v1',
      lead: '只有总结里有的搜词' + i,
      points: ['要点'],
      sourceKind: 'article-text',
      basis: 'partial-text',
      generatedAt: '2026-12-18T00:00:00Z',
      sourceHash: digestOf('正文'),
    },
    backup: { status: 'saved', text: '正文', images: [] },
  })),
})
const req = (path, auth = true) =>
  new Request(endpoint + path, { headers: auth ? { Authorization: 'Bearer test' } : {} })
const manifestStore = (bundle) => () => ({ get: async () => bundle.body })
const mapStore = (data) => () => ({
  get: async (key) => data.get(key),
  set: async (key, text) => {
    data.set(key, text)
    return { modified: true }
  },
})

test('千条收藏只传当前页，封面与总结正文不进入列表，远端筛选仍覆盖全库', async () => {
  const source = input(1000)
  const bundle = buildFavoritesDelivery(source)
  assert.equal(bundle.collection.schemaVersion, 2)
  assert.deepEqual(source, input(1000))
  assert.equal(bundle.covers.size, 1)
  const response = await favorites(req('favorites'), manifestStore(bundle), member, bundle.version)
  const body = await response.text(),
    page = JSON.parse(body)
  assert.equal(page.favorites.length, 12)
  assert.equal(page.total, 1000)
  assert.equal(page.pagination.total, 1000)
  assert.ok(Buffer.byteLength(body) < 30000)
  assert.ok(!body.includes('data:image'))
  assert.ok(page.favorites.every((x) => !x.aiSummary && !x.searchText && x.coverRef && x.detailRef))
  assert.ok(page.facets.categories.includes('末项分类'))
  const filtered = await (
    await favorites(
      req('favorites?query=' + encodeURIComponent('只有总结里有的搜词999')),
      manifestStore(bundle),
      member,
      bundle.version,
    )
  ).json()
  assert.equal(filtered.pagination.total, 1)
  assert.equal(filtered.favorites[0].id, 'entry-999')
  const archived = await (
    await favorites(req('favorites?scope=archived'), manifestStore(bundle), member, bundle.version)
  ).json()
  assert.equal(archived.pagination.total, 1)
  assert.equal(archived.favorites[0].id, 'entry-0')
})

test('摘要与封面按当前清单引用授权读取，不可读任意存储，封面返回图片而不是base64 JSON', async () => {
  const bundle = buildFavoritesDelivery(input())
  const item = bundle.collection.favorites[0]
  const manifest = manifestStore(bundle)
  let opened = 0
  const denied = () => {
    opened++
    throw Error('must not read')
  }
  for (const handler of [favoriteDetail, favoriteCover]) {
    const ref = handler === favoriteDetail ? item.detailRef : item.coverRef
    assert.equal(
      (await handler(req('asset?ref=' + ref, false), denied, denied, member, bundle.version))
        .status,
      401,
    )
    assert.equal(
      (
        await handler(
          req('asset?ref=' + ref + '&version=' + 'a'.repeat(64)),
          denied,
          denied,
          member,
          bundle.version,
        )
      ).status,
      409,
    )
  }
  assert.equal(opened, 0)
  const detail = await favoriteDetail(
    req('asset?ref=' + item.detailRef),
    manifest,
    mapStore(bundle.details),
    member,
    bundle.version,
  )
  assert.equal(detail.status, 200)
  assert.equal((await detail.json()).aiSummary.lead, '只有总结里有的搜词0')
  const cover = await favoriteCover(
    req('asset?ref=' + item.coverRef),
    manifest,
    mapStore(bundle.covers),
    member,
    bundle.version,
  )
  assert.equal(cover.status, 200)
  assert.equal(cover.headers.get('content-type'), 'image/png')
  assert.deepEqual(
    Buffer.from(await cover.arrayBuffer()),
    Buffer.from(pixel.split(',')[1], 'base64'),
  )
  assert.match(cover.headers.get('cache-control'), /private, no-store/)
  assert.equal(
    (
      await favoriteCover(
        req('asset?ref=' + 'f'.repeat(64)),
        manifest,
        denied,
        member,
        bundle.version,
      )
    ).status,
    404,
  )
  assert.equal(opened, 0)
  const corrupt = mapStore(new Map([[item.detailRef, '{}']]))
  assert.equal(
    (
      await favoriteDetail(
        req('asset?ref=' + item.detailRef),
        manifest,
        corrupt,
        member,
        bundle.version,
      )
    ).status,
    503,
  )
})

test('缓存限定在已认证身份和不可变目录，身份过期会重新验证且不复用拒绝结果', async () => {
  const bundle = buildFavoritesDelivery(input())
  let now = 0,
    identities = 0,
    reads = 0,
    reject = false
  const runtime = createDeliveryRuntime(() => now)
  const identity = async () => {
    identities++
    return reject ? new Response(null, { status: 401 }) : Response.json({ sub: 'reader' })
  }
  const store = () => ({
    get: async () => {
      reads++
      return bundle.body
    },
  })
  const run = () => favorites(req('favorites'), store, identity, bundle.version, runtime)
  assert.equal((await run()).status, 200)
  assert.equal((await run()).status, 200)
  assert.equal(identities, 1)
  assert.equal(reads, 1)
  now = 15001
  reject = true
  assert.equal((await run()).status, 401)
  assert.equal(identities, 2)
  assert.equal(reads, 1)
  reject = false
  assert.equal((await run()).status, 200)
  assert.equal(identities, 3)
  now = 60001
  assert.equal((await run()).status, 200)
  assert.equal(reads, 2)
})

test('素材只能按清单引用的精确内容上传，错误版本与篡改内容不写入存储', async () => {
  const bundle = buildFavoritesDelivery(input())
  const item = bundle.collection.favorites[0]
  let writes = 0
  const store = () => ({
    get: async () => bundle.details.get(item.detailRef),
    set: async () => {
      writes++
      return { modified: true }
    },
  })
  const upload = (body, ref = item.detailRef) =>
    new Request(endpoint + 'favorite-detail?ref=' + ref, { method: 'PUT', body })
  const run = (request) =>
    favoriteDetail(request, manifestStore(bundle), store, member, bundle.version)
  assert.equal((await run(upload('wrong'))).status, 403)
  assert.equal(writes, 0)
  assert.equal((await run(upload('{}', digestOf('{}')))).status, 404)
  assert.equal(writes, 0)
  assert.equal((await run(upload(bundle.details.get(item.detailRef)))).status, 201)
  assert.equal(writes, 1)
})

test('发布使用有界并发，逐个上传精确散列并只重试短暂失败', async () => {
  const bundle = buildFavoritesDelivery(input(20))
  let active = 0,
    peak = 0,
    attempts = 0
  const seen = new Set()
  const result = await publishDelivery(bundle, {
    origin: 'https://preview--qtmyx.netlify.app',
    concurrency: 3,
    fetchImpl: async (url, options) => {
      active++
      peak = Math.max(peak, active)
      await new Promise((done) => setTimeout(done, 1))
      active--
      const location = new URL(url)
      const ref = location.searchParams.get('ref') || bundle.version
      assert.equal(digestOf(options.body), ref)
      if (location.pathname.endsWith('/favorites') && attempts++ === 0)
        return new Response(null, { status: 503 })
      seen.add(location.pathname + ':' + ref)
      return new Response(null, { status: 201 })
    },
  })
  assert.ok(peak <= 3)
  assert.equal(attempts, 2)
  assert.equal(seen.size, 1 + bundle.backups.size + bundle.details.size + bundle.covers.size)
  assert.equal(result.items, 20)
})
