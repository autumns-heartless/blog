import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import {
  canonicalUrl,
  assertPublicUrl,
  captureUrl,
  captureHtml,
  fetchResource,
  upsertFavorite,
  rasterImage,
  previewFromResource,
  capturePreviewUrl,
} from '../scripts/favorites-archive.mjs'
import { collect } from '../scripts/favorites-collect.mjs'

const resolve = async () => [{ address: '93.184.216.34' }]
const now = '2026-12-16T04:00:00.000Z'
const text =
  '这是用于测试阅读备份的文章正文。保存时应保留原文的重要观点，来源、作者和发表日期应彼此区分。链接失效后，用户仍然可以阅读保存下来的文本，不依赖原来的网站。'.repeat(
    5,
  )
const png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/f2UAAAAASUVORK5CYII=',
  'base64',
)
const html = (extra = '') =>
  `<html><head><title>一篇阅读测试</title><meta name="author" content="测试作者"><meta property="article:published_time" content="2020-03-02T09:00:00Z"></head><body><article><h1>一篇阅读测试</h1><p>${text}</p>${extra}<p>${text}</p></article></body></html>`

test('分享封面保存网站声明的原图，不将封面误标成正文备份', async () => {
  const preview = await previewFromResource(
    {
      url: 'https://example.com/article',
      headers: {},
      bytes: Buffer.from('<title>原文章</title><meta property="og:image" content="/cover.png">'),
    },
    {
      now,
      resolve,
      fetchImpl: async () => new Response(png, { headers: { 'content-type': 'image/png' } }),
    },
  )
  assert.equal(preview.cover, rasterImage(png, 'image/png'))
  assert.equal(preview.coverSource.kind, 'open-graph')
  assert.equal(preview.coverSource.url, 'https://example.com/cover.png')
  assert.equal(preview.presentation.embed, 'allowed')
  assert.equal(preview.backup, undefined)
})

test('缺少分享封面时选择正文配图，跳过小尺寸跟踪图', async () => {
  const preview = await previewFromResource(
    {
      url: 'https://example.com/post',
      bytes: Buffer.from(
        '<article><img src="/tracking.gif" width="1" height="1"><img data-src="/article-photo.png" width="640" height="400"></article>',
      ),
    },
    {
      now,
      resolve,
      fetchImpl: async () => new Response(png, { headers: { 'content-type': 'image/png' } }),
    },
  )
  assert.equal(preview.coverSource.kind, 'article-image')
  assert.equal(preview.coverSource.url, 'https://example.com/article-photo.png')
})

test('不采登录页共用图片，不绕过原站禁止iframe策略', async () => {
  let calls = 0
  const options = {
    now,
    resolve,
    fetchImpl: async () => {
      calls++
      throw Error('不应下载登录页封面')
    },
  }
  for (const url of [
    'https://example.com/login',
    'https://mp.weixin.qq.com/mp/wappoc_appmsgcaptcha',
  ]) {
    const preview = await previewFromResource(
      {
        url,
        headers: {},
        bytes: Buffer.from('<meta property="og:image" content="/shared-logo.png">'),
      },
      options,
    )
    assert.equal(preview.cover, undefined)
    assert.equal(preview.presentation.embed, 'blocked')
  }
  assert.equal(calls, 0)
  for (const headers of [
    { 'x-frame-options': 'SAMEORIGIN' },
    { 'content-security-policy': "default-src 'self'; frame-ancestors 'none'" },
  ]) {
    const preview = await previewFromResource(
      { url: 'https://example.com/post', headers, bytes: Buffer.from('<title>文章</title>') },
      options,
    )
    assert.equal(preview.presentation.embed, 'blocked')
  }
})

test('封面抓取继续拦截内网地址，网络失败不会声称支持内嵌', async () => {
  const preview = await previewFromResource(
    {
      url: 'https://example.com/post',
      bytes: Buffer.from('<meta property="og:image" content="http://127.0.0.1/secret.png">'),
    },
    { now, resolve },
  )
  assert.equal(preview.cover, undefined)
  assert.equal(preview.coverStatus, 'unavailable')
  const failed = await capturePreviewUrl('https://example.com/post', {
    now,
    resolve,
    fetchImpl: async () => {
      throw Error('offline')
    },
  })
  assert.equal(failed.presentation.embed, 'unknown')
})

test('规范化只去跟踪参数与普通锚点，保留内容参数和 hash 路由', () => {
  assert.equal(
    canonicalUrl('https://example.com/a?id=2&utm_source=x#top'),
    'https://example.com/a?id=2',
  )
  assert.notEqual(
    canonicalUrl('https://example.com/a?id=2'),
    canonicalUrl('https://example.com/a?id=3'),
  )
  assert.notEqual(
    canonicalUrl('https://example.com/#/one'),
    canonicalUrl('https://example.com/#/two'),
  )
  for (const value of ['file:///etc/passwd', 'javascript:alert(1)', 'https://u:p@example.com'])
    assert.throws(() => canonicalUrl(value))
})

test('拒绝私有地址、混合 DNS 和非标准端口', async () => {
  for (const url of [
    'http://127.0.0.1',
    'http://[::1]',
    'http://10.0.0.1',
    'https://example.com:3000',
    'http://localhost',
  ])
    await assert.rejects(assertPublicUrl(url, resolve))
  await assert.rejects(
    assertPublicUrl('https://example.com', async () => [
      { address: '93.184.216.34' },
      { address: '192.168.1.1' },
    ]),
  )
})

test('重定向再次校验；请求不改变有意义的 query 顺序', async () => {
  let count = 0
  const options = {
    resolve,
    fetchImpl: async (url) => {
      count++
      assert.equal(url, 'https://example.com/?z=1&a=2')
      return new Response(null, { status: 302, headers: { location: 'http://127.0.0.1/private' } })
    },
  }
  await assert.rejects(fetchResource('https://example.com/?z=1&a=2', options))
  assert.equal(count, 1)
})

test('流式正文超过上限会终止，不依赖 Content-Length', async () => {
  await assert.rejects(
    fetchResource('https://example.com/', {
      resolve,
      maxBytes: 3,
      fetchImpl: async () => new Response('12345'),
    }),
    /大小/,
  )
})

test('提取真实正文、元数据和内嵌图片；原站失效不会影响已保存图片', async () => {
  const result = await captureHtml(
    html('<img data-src="/figure.png" alt="图示">'),
    'https://example.com/post',
    {
      now,
      resolve,
      fetchImpl: async () => new Response(png, { headers: { 'content-type': 'image/png' } }),
    },
  )
  assert.equal(result.backup.status, 'saved')
  assert.equal(result.author, '测试作者')
  assert.equal(result.publishedAt, '2020-03-02T09:00:00Z')
  assert.match(result.backup.text, /用于测试阅读备份/)
  assert.equal(result.backup.images[0].src, rasterImage(png, 'image/png'))
  assert.equal(result.backup.images[0].alt, '图示')
})

test('图片失败或含视频时诚实标记为部分备份，仍保留正文', async () => {
  const result = await captureHtml(
    html('<img src="/missing.png"><video src="/clip.mp4"></video>'),
    'https://example.com/post',
    {
      now,
      resolve,
      fetchImpl: async () => new Response(null, { status: 403 }),
    },
  )
  assert.equal(result.backup.status, 'partial')
  assert.ok(result.backup.text.length > 120)
  assert.equal(result.backup.images.length, 0)
})

test('大图超过累计大小时不占用额度，后续小图仍会保存', async () => {
  const largePng = Buffer.alloc(700 * 1024)
  png.subarray(0, 8).copy(largePng)
  const result = await captureHtml(
    html(
      [1, 2, 3, 4].map((index) => `<img src="/large-${index}.png">`).join('') +
        '<img src="/small.png">',
    ),
    'https://example.com/post',
    {
      now,
      resolve,
      fetchImpl: async (url) =>
        new Response(url.endsWith('/small.png') ? png : largePng, {
          headers: { 'content-type': 'image/png' },
        }),
    },
  )
  assert.equal(result.backup.status, 'partial')
  assert.equal(result.backup.images.length, 4)
  assert.equal(result.backup.images.at(-1).src, rasterImage(png, 'image/png'))
})

test('登录页、挑战页、无正文和网络失败不伪装成完整备份', async () => {
  for (const source of [
    '<title>登录</title><p>请扫码</p>',
    html().replace('<title>一篇阅读测试</title>', '<title>安全验证</title>'),
    '<p>正文太短</p>',
  ]) {
    const result = await captureHtml(source, 'https://example.com', { now })
    assert.equal(result.backup.status, 'link-only')
    assert.equal(result.backup.text, undefined)
  }
  const result = await captureUrl('https://example.com', {
    resolve,
    fetchImpl: async () => {
      throw new Error('network')
    },
    now,
  })
  assert.equal(result.backup.status, 'link-only')
})

test('拒绝用 SVG 或伪图片充当可离线图片', () => {
  assert.throws(() => rasterImage(Buffer.from('<svg></svg>'), 'image/svg+xml'))
  assert.throws(() => rasterImage(Buffer.from('<script>bad</script>'), 'image/png'))
})

test('重复链接补充元数据，但不以抓取失败覆盖已有备份和私人笔记', () => {
  const old = {
    id: 'existing',
    originalUrl: 'https://example.com/a?id=2',
    links: [],
    note: '自己的笔记',
    backup: { status: 'saved', text },
  }
  const collection = { favorites: [old] }
  const result = upsertFavorite(collection, {
    originalUrl: 'https://example.com/a?utm_source=test&id=2',
    backup: { status: 'link-only' },
    author: '新作者',
  })
  assert.equal(result.created, false)
  assert.equal(collection.favorites.length, 1)
  assert.equal(old.backup.text, text)
  assert.equal(old.note, '自己的笔记')
  assert.equal(old.author, '新作者')
})

test('本地正文补档落盘且重复收录不增加条目，不改收藏时间', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'favorites-archive-'))
  try {
    const collectionPath = join(dir, 'collection.json')
    const file = join(dir, 'article.txt')
    await writeFile(file, text)
    const first = await collect(
      { url: 'https://example.com/p', file, reason: '将来参考' },
      { collectionPath, now },
    )
    assert.equal(first.created, true)
    assert.equal(first.backup, 'partial')
    const second = await collect(
      { url: 'https://example.com/p?utm_source=test', file },
      { collectionPath, now: '2026-12-20T00:00:00Z' },
    )
    assert.equal(second.created, false)
    const result = JSON.parse(await readFile(collectionPath, 'utf8'))
    assert.equal(result.favorites.length, 1)
    assert.equal(result.favorites[0].date, '2026-12-16')
    assert.equal(result.favorites[0].note, '将来参考')
    assert.equal(result.favorites[0].status, '待读')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('给部分备份补图片时保留已有正文', () => {
  const collection = {
    favorites: [
      {
        originalUrl: 'https://example.com/article',
        links: [],
        backup: { status: 'partial', text, images: [] },
      },
    ],
  }
  upsertFavorite(collection, {
    originalUrl: 'https://example.com/article',
    backup: { status: 'partial', images: [{ src: rasterImage(png, 'image/png') }] },
  })
  assert.equal(collection.favorites[0].backup.text, text)
  assert.equal(collection.favorites[0].backup.images.length, 1)
})

test('已备份条目也能补图片，保留原正文和图片并等待完整性复核', () => {
  const originalImage = { src: rasterImage(png, 'image/png'), alt: '原图' }
  const addedBytes = Buffer.concat([png, Buffer.from([0])])
  const addedImage = { src: rasterImage(addedBytes, 'image/png'), alt: '补图' }
  const collection = {
    favorites: [
      {
        originalUrl: 'https://example.com/article',
        links: [],
        backup: { status: 'saved', text, images: [originalImage] },
      },
    ],
  }
  upsertFavorite(collection, {
    originalUrl: 'https://example.com/article',
    backup: { status: 'partial', text: '不完整抓取', images: [originalImage, addedImage] },
  })
  const merged = collection.favorites[0].backup
  assert.equal(merged.text, text)
  assert.deepEqual(merged.images, [originalImage, addedImage])
  assert.equal(merged.status, 'partial')
  assert.match(merged.message, /尚未核对/)
  upsertFavorite(collection, {
    originalUrl: 'https://example.com/article',
    backup: { status: 'link-only' },
  })
  assert.deepEqual(collection.favorites[0].backup, merged)
})

test('网络错误仍保存可补档链接；不能用空文本冒充部分正文', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'favorites-archive-'))
  try {
    const collectionPath = join(dir, 'collection.json')
    const outcome = await collect(
      { url: 'https://example.com/video', type: 'video' },
      {
        collectionPath,
        now,
        capture: async () => ({ backup: { status: 'link-only', message: '暂不可读取' } }),
      },
    )
    assert.equal(outcome.backup, 'link-only')
    const data = JSON.parse(await readFile(collectionPath, 'utf8'))
    assert.equal(data.favorites[0].originalUrl, 'https://example.com/video')
    assert.equal(data.favorites[0].status, '待看')
    const file = join(dir, 'empty.txt')
    await writeFile(file, ' ')
    const empty = await collect({ url: 'https://example.com/empty', file }, { collectionPath, now })
    assert.equal(empty.backup, 'link-only')
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
