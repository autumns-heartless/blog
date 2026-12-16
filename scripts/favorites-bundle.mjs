import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { statuses } from '../docs/favorites/collection.js'
import { rasterImage } from './favorites-archive.mjs'

export const digestOf = (body) => createHash('sha256').update(body).digest('hex')

export function favoritesPublishOrigin(value = 'https://qtmyx.netlify.app') {
  const url = new URL(value)
  const isSite =
    url.hostname === 'qtmyx.netlify.app' || /^[a-z0-9-]+--qtmyx\.netlify\.app$/.test(url.hostname)
  assert.ok(
    url.protocol === 'https:' &&
      isSite &&
      !url.username &&
      !url.password &&
      !url.port &&
      url.pathname === '/' &&
      !url.search &&
      !url.hash,
    '发布地址必须是当前博客的 Netlify 主站或预览地址。',
  )
  return url.origin
}

function checkImage(value) {
  const match = String(value).match(
    /^data:(image\/(?:png|jpeg|gif|webp|avif));base64,([A-Za-z0-9+/=]+)$/,
  )
  assert.ok(match, '备份图片必须是已保存的 PNG、JPEG、GIF、WebP 或 AVIF。')
  rasterImage(Buffer.from(match[2], 'base64'), match[1])
}

export function buildFavoritesBundle(
  input,
  {
    privateDir = new URL('../.private/favorites/', import.meta.url),
    docsDir = new URL('../docs/', import.meta.url),
  } = {},
) {
  const collection = structuredClone(input)
  const backups = new Map()
  const { favorites, tip } = collection
  assert.ok(Array.isArray(favorites), '缺少收藏列表。')
  assert.ok(tip?.intro && tip.command && tip.description, '缺少收藏提示。')
  assert.equal(
    new Set(favorites.map((item) => item.id)).size,
    favorites.length,
    '存在重复收藏 ID。',
  )
  for (const item of favorites) {
    assert.ok(
      item.id && item.category && item.name && Array.isArray(item.links) && item.links.length,
      '收藏基础字段不完整。',
    )
    assert.ok(
      Array.isArray(item.tags) &&
        [...statuses, '待读', '在读', '已读', '待看', '已看', '待整理'].includes(item.status),
      '收藏状态或标签不正确。',
    )
    assert.equal(
      new Date(item.date).toISOString().slice(0, 10),
      item.date,
      '收藏日期必须为 YYYY-MM-DD。',
    )
    if (item.type)
      assert.ok(['tool', 'project', 'article', 'video', 'inspiration'].includes(item.type))
    for (const field of ['publishedAt', 'modifiedAt'])
      if (item[field]) assert.ok(Number.isFinite(Date.parse(item[field])), '来源时间不正确。')
    for (const { label, url } of item.links) {
      assert.ok(label && typeof url === 'string')
      if (url.startsWith('/') && !url.startsWith('//')) {
        const path = url.split(/[?#]/)[0]
        assert.ok(!path.includes('..'), '不允许跨目录链接。')
        assert.ok(
          existsSync(new URL('.' + path + (path.endsWith('/') ? 'index.md' : '.md'), docsDir)),
          '站内链接不存在。',
        )
      } else assert.ok(['https:', 'http:'].includes(new URL(url).protocol), '不支持的链接协议。')
    }
    if (item.cover) {
      if (item.cover.startsWith('data:')) {
        if (!item.cover.startsWith('data:image/svg+xml;base64,')) checkImage(item.cover)
      } else {
        assert.match(item.cover, /^[a-zA-Z0-9_-]+\.svg$/)
        const svg = readFileSync(new URL(item.cover, privateDir), 'utf8').replace(/\r\n/g, '\n')
        item.cover = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64')
      }
    }
    if (item.metrics) {
      for (const key of ['views', 'likes', 'comments'])
        if (item.metrics[key] !== undefined)
          assert.ok(
            Number.isFinite(item.metrics[key]) && item.metrics[key] >= 0,
            '热度只能是非负数字，未知值请留空。',
          )
      if (item.metrics.capturedAt) assert.ok(Number.isFinite(Date.parse(item.metrics.capturedAt)))
    }
    if (item.backup) {
      const backup = item.backup
      assert.ok(['saved', 'partial', 'link-only'].includes(backup.status), '备份状态不正确。')
      const hasContent = !!backup.text?.trim() || !!backup.images?.length
      assert.ok(backup.status === 'link-only' || hasContent, '没有正文或图片，不能标记为已备份。')
      for (const image of backup.images || []) checkImage(image.src)
      const { text, images, ref: ignoredRef, ...meta } = backup
      if (hasContent) {
        const body = JSON.stringify({
          ...meta,
          ...(text ? { text } : {}),
          ...(images?.length ? { images } : {}),
        })
        assert.ok(Buffer.byteLength(body) <= 4 * 1024 * 1024, '单条备份超过发布大小限制。')
        const ref = digestOf(body)
        backups.set(ref, body)
        item.backup = { ...meta, ref }
      } else item.backup = meta
    }
  }
  const body = JSON.stringify(collection)
  assert.ok(
    Buffer.byteLength(body) <= 4 * 1024 * 1024,
    '收藏目录超过发布大小限制，请减少内嵌封面大小。',
  )
  return { collection, body, version: digestOf(body), backups }
}
