import { test } from 'node:test'
import assert from 'node:assert/strict'
import { favoriteBackup } from '../netlify/functions/favorite-backup.mjs'
import {
  buildFavoritesBundle,
  digestOf,
  favoritesPublishOrigin,
} from '../scripts/favorites-bundle.mjs'

test('可先向当前站点的预览部署写入备份，拒绝其他站点和不安全的地址', () => {
  assert.equal(favoritesPublishOrigin(), 'https://qtmyx.netlify.app')
  assert.equal(
    favoritesPublishOrigin('https://abc123--qtmyx.netlify.app/'),
    'https://abc123--qtmyx.netlify.app',
  )
  for (const url of [
    'http://qtmyx.netlify.app',
    'https://example.netlify.app',
    'https://qtmyx.netlify.app.evil.test',
    'https://qtmyx.netlify.app/path',
    'https://user:password@qtmyx.netlify.app',
    'https://qtmyx.netlify.app?x=1',
  ]) {
    assert.throws(() => favoritesPublishOrigin(url))
  }
})

const content = JSON.stringify({ status: 'saved', text: 'Saved article text', images: [] })
const ref = digestOf(content)
const manifest = JSON.stringify({ favorites: [{ id: 'a', backup: { status: 'saved', ref } }] })
const version = digestOf(manifest)
const endpoint = 'https://example.invalid/.netlify/functions/favorite-backup?ref=' + ref
const member = async () => Response.json({ sub: 'example' })
const get = (authorized = true) =>
  new Request(endpoint, { headers: authorized ? { authorization: 'Bearer fixture' } : {} })
const put = (body = content) => new Request(endpoint, { method: 'PUT', body })

test('备份请求必须先完成登录认证，未登录时不读取任何存储', async () => {
  let reads = 0
  const forbidden = () => {
    reads++
    throw new Error('must not read')
  }
  for (const [request, identity, status] of [
    [get(false), member, 401],
    [get(), async () => new Response(null, { status: 401 }), 401],
    [get(), async () => Response.json({}), 401],
    [get(), async () => new Response(null, { status: 503 }), 503],
    [put('wrong'), member, 403],
    [new Request(endpoint, { method: 'POST' }), member, 405],
  ]) {
    const response = await favoriteBackup(request, forbidden, forbidden, identity, version)
    assert.equal(response.status, status)
    assert.match(response.headers.get('cache-control'), /no-store/)
  }
  assert.equal(reads, 0)
})

test('仅当前目录引用的精确版本可上传和读取，读取失败不泄露正文', async () => {
  const data = new Map()
  const store = () => ({
    get: async (key) => data.get(key),
    set: async (key, value, { onlyIfNew }) => {
      assert.equal(onlyIfNew, true)
      const exists = data.has(key)
      if (!exists) data.set(key, value)
      return { modified: !exists }
    },
  })
  const readManifest = () => ({
    get: async (key) => {
      assert.equal(key, version)
      return manifest
    },
  })
  const run = (request) => favoriteBackup(request, readManifest, store, member, version)
  assert.equal((await run(put())).status, 201)
  assert.equal((await run(put())).status, 204)
  const response = await run(get())
  assert.equal(response.status, 200)
  assert.equal(await response.text(), content)
  assert.equal(response.headers.get('vary'), 'Cookie, Authorization')
  const otherManifest = JSON.stringify({ favorites: [] })
  const blocked = await favoriteBackup(
    get(),
    () => ({ get: () => otherManifest }),
    store,
    member,
    digestOf(otherManifest),
  )
  assert.equal(blocked.status, 503)
  assert.equal(await blocked.text(), '')
  data.set(ref, 'corrupted')
  assert.equal((await run(get())).status, 503)
})

test('目录损坏、非法 ref 和超过体积限制的上传均拒绝', async () => {
  const mustNotOpen = () => {
    throw new Error('not allowed')
  }
  assert.equal(
    (
      await favoriteBackup(
        new Request('https://example.invalid/?ref=no'),
        mustNotOpen,
        mustNotOpen,
        member,
        version,
      )
    ).status,
    400,
  )
  assert.equal(
    (
      await favoriteBackup(
        put('x'.repeat(4 * 1024 * 1024 + 1)),
        mustNotOpen,
        mustNotOpen,
        member,
        version,
      )
    ).status,
    413,
  )
  const response = await favoriteBackup(
    get(),
    () => ({ get: () => '{}' }),
    mustNotOpen,
    member,
    version,
  )
  assert.equal(response.status, 503)
})

const sample = () => ({
  tip: { intro: '收藏', command: '保存', description: '说明' },
  favorites: [
    {
      id: 'a',
      name: '收藏',
      category: '前端',
      date: '2026-12-16',
      status: '待读',
      type: 'article',
      tags: [],
      summary: '',
      note: '',
      links: [{ label: '原文', url: 'https://example.com' }],
      backup: { status: 'saved', text: '正文', capturedAt: '2026-12-16T01:00:00Z', images: [] },
    },
  ],
})

test('发布时目录剥离正文并引用独立备份，原始私有数据保持不变', () => {
  const input = sample()
  const before = JSON.stringify(input)
  const bundle = buildFavoritesBundle(input)
  assert.equal(JSON.stringify(input), before)
  assert.equal(bundle.collection.favorites[0].backup.text, undefined)
  assert.equal(bundle.backups.size, 1)
  const key = bundle.collection.favorites[0].backup.ref
  assert.equal(digestOf(bundle.backups.get(key)), key)
  assert.equal(JSON.parse(bundle.backups.get(key)).text, '正文')
  assert.equal(bundle.version, digestOf(bundle.body))
})

test('不能发布不存在的备份、远程占位图片或错误热度', () => {
  const noContent = sample()
  delete noContent.favorites[0].backup.text
  assert.throws(() => buildFavoritesBundle(noContent), /没有正文/)
  const remote = sample()
  remote.favorites[0].backup.images.push({ src: 'https://example.com/image.png' })
  assert.throws(() => buildFavoritesBundle(remote), /备份图片/)
  const metrics = sample()
  metrics.favorites[0].metrics = { likes: -1 }
  assert.throws(() => buildFavoritesBundle(metrics), /热度/)
})

test('AI 总结只发布经过校验且与当前正文匹配的纯文本内容', () => {
  const input = sample()
  input.favorites[0].aiSummary = {
    what: '工具介绍',
    why: '省去重复步骤',
    how: ['配置', '运行'],
    basis: 'partial-text',
    generatedAt: '2026-12-17T03:00:00Z',
    sourceHash: digestOf('正文'),
  }
  assert.equal(buildFavoritesBundle(input).collection.favorites[0].aiSummary.what, '工具介绍')
  input.favorites[0].aiSummary.sourceKind = 'video-caption'
  assert.equal(
    buildFavoritesBundle(input).collection.favorites[0].aiSummary.sourceKind,
    'video-caption',
  )
  input.favorites[0].aiSummary.sourceKind = 'invented'
  assert.throws(() => buildFavoritesBundle(input), /来源类型/)
  input.favorites[0].aiSummary.sourceKind = 'video-caption'
  input.favorites[0].backup.text = '更新后的正文'
  assert.throws(() => buildFavoritesBundle(input), /当前正文/)
  input.favorites[0].backup.text = '正文'
  input.favorites[0].aiSummary.how = []
  assert.throws(() => buildFavoritesBundle(input), /步骤/)
})

test('按内容组织的总结校验要点、详情和图片证据', () => {
  const input = sample()
  input.favorites[0].aiSummary = {
    format: 'adaptive-v1',
    lead: '先验证再交付。',
    points: ['保留真实检查结果'],
    sections: [{ title: '执行步骤', items: ['运行检查'], ordered: true }],
    sourceKind: 'article-images',
    evidence: { imagesRead: 2, imagesTotal: 3, note: '已读取其中两张图片。' },
    basis: 'partial-text',
    generatedAt: '2026-12-17T08:00:00Z',
    sourceHash: digestOf('正文'),
  }
  assert.equal(buildFavoritesBundle(input).collection.favorites[0].aiSummary.lead, '先验证再交付。')
  input.favorites[0].aiSummary.evidence.imagesRead = 4
  assert.throws(() => buildFavoritesBundle(input), /图片总数量/)
  input.favorites[0].aiSummary.evidence.imagesRead = 0
  assert.throws(() => buildFavoritesBundle(input), /图片阅读依据/)
  input.favorites[0].aiSummary.evidence.imagesRead = 2
  input.favorites[0].aiSummary.points = []
  assert.throws(() => buildFavoritesBundle(input), /结论或要点/)
  input.favorites[0].aiSummary.points = ['合法要点']
  input.favorites[0].aiSummary.sections[0].items = []
  assert.throws(() => buildFavoritesBundle(input), /详情/)
})
