import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, existsSync } from 'node:fs'
import { statuses, hasSummary, platformFor } from '../docs/favorites/collection.js'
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
    if (item.sourceCheck) {
      assert.ok(
        Number.isInteger(item.sourceCheck.httpStatus) &&
          item.sourceCheck.httpStatus >= 100 &&
          item.sourceCheck.httpStatus <= 599,
        '来源 HTTP 状态码不正确。',
      )
      assert.ok(Number.isFinite(Date.parse(item.sourceCheck.checkedAt)), '来源检查时间不正确。')
    }
    if (item.aiSummary) {
      const summary = item.aiSummary
      if (summary.sourceKind)
        assert.ok(
          [
            'article-text',
            'post-caption',
            'video-caption',
            'site-overview',
            'project-readme',
            'article-images',
            'post-images',
          ].includes(summary.sourceKind),
          'AI 总结来源类型不正确。',
        )
      const textValid = (value, max = 4000) =>
        typeof value === 'string' && !!value.trim() && value.length <= max
      const listValid = (value, max = 12) =>
        Array.isArray(value) &&
        value.length > 0 &&
        value.length <= max &&
        value.every((part) => textValid(part))
      if (summary.format === 'adaptive-v1') {
        assert.ok(
          textValid(summary.lead) && listValid(summary.points, 8),
          'AI 总结结论或要点不正确。',
        )
        if (summary.sections !== undefined)
          assert.ok(
            Array.isArray(summary.sections) &&
              summary.sections.length <= 6 &&
              summary.sections.every(
                (section) =>
                  textValid(section.title, 100) &&
                  listValid(section.items, 20) &&
                  (section.ordered === undefined || typeof section.ordered === 'boolean'),
              ),
            'AI 总结详情不正确。',
          )
        if (summary.advice !== undefined)
          assert.ok(listValid(summary.advice, 8), 'AI 补充建议不正确。')
      } else {
        assert.ok(summary.format === undefined, '不支持的 AI 总结格式。')
        for (const key of ['what', 'why'])
          assert.ok(
            typeof summary[key] === 'string' && summary[key].trim() && summary[key].length <= 4000,
            'AI 总结段落不正确。',
          )
        assert.ok(
          Array.isArray(summary.how) &&
            summary.how.length > 0 &&
            summary.how.length <= 12 &&
            summary.how.every(
              (step) => typeof step === 'string' && step.trim() && step.length <= 4000,
            ),
          'AI 总结步骤不正确。',
        )
      }
      if (summary.evidence) {
        const evidence = summary.evidence
        assert.ok(
          Number.isInteger(evidence.imagesRead) &&
            evidence.imagesRead >= 0 &&
            evidence.imagesRead <= 1000,
          '图片阅读数量不正确。',
        )
        if (evidence.imagesTotal !== undefined)
          assert.ok(
            Number.isInteger(evidence.imagesTotal) &&
              evidence.imagesTotal >= evidence.imagesRead &&
              evidence.imagesTotal <= 1000,
            '图片总数量不正确。',
          )
        assert.ok(textValid(evidence.note, 2000), '总结依据说明不正确。')
        if (summary.sourceKind?.endsWith('-images'))
          assert.ok(evidence.imagesRead > 0, '图片总结必须有图片阅读依据。')
      } else assert.ok(!summary.sourceKind?.endsWith('-images'), '图片总结缺少阅读依据。')
      assert.ok(
        ['full-text', 'partial-text'].includes(summary.basis) &&
          Number.isFinite(Date.parse(summary.generatedAt)),
        'AI 总结依据或时间不正确。',
      )
      assert.ok(
        item.backup?.text?.trim() && summary.sourceHash === digestOf(item.backup.text),
        'AI 总结必须对应当前正文。',
      )
      if (summary.caveat)
        assert.ok(typeof summary.caveat === 'string' && summary.caveat.length <= 2000)
    }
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
      } else if (/^\/images\/favorites-topic\/[a-z-]+\.jpg$/.test(item.cover)) {
        assert.ok(
          existsSync(new URL('.' + item.cover, new URL('public/', docsDir))),
          '主题配图不存在。',
        )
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
  return { collection, body, version: digestOf(body), backups }
}

// Source/export remains complete. The online catalog contains only card data and a
// private search index; large images and summaries live in independent hashed blobs.
export function buildFavoritesDelivery(input, options = {}) {
  const legacy = buildFavoritesBundle(input, options)
  const details = new Map(),
    covers = new Map()
  const fields = [
    'id',
    'name',
    'category',
    'date',
    'sharedAt',
    'status',
    'tags',
    'type',
    'author',
    'originalUrl',
    'publishedAt',
    'modifiedAt',
    'sourceCheck',
    'metrics',
    'starred',
    'archived',
    'lastViewedAt',
  ]
  const favorites = legacy.collection.favorites.map((item) => {
    const card = Object.fromEntries(
      fields.filter((key) => item[key] !== undefined).map((key) => [key, item[key]]),
    )
    card.platform = platformFor(item)
    card.links = item.links.map(({ label, url }) => ({ label, url }))
    if (item.backup)
      card.backup = Object.fromEntries(
        ['status', 'ref']
          .filter((key) => item.backup[key] !== undefined)
          .map((key) => [key, item.backup[key]]),
      )
    card.hasSummary = hasSummary(item)
    if (card.hasSummary)
      card.summaryMeta = { sourceKind: item.aiSummary.sourceKind, basis: item.aiSummary.basis }
    const detail = Object.fromEntries(
      [
        'id',
        'summary',
        'aiSummary',
        'note',
        'readingNotes',
        'highlights',
        'links',
        'originalUrl',
        'backup',
        'coverSource',
      ]
        .filter((key) => item[key] !== undefined)
        .map((key) => [key, item[key]]),
    )
    const detailBody = JSON.stringify(detail)
    card.detailRef = digestOf(detailBody)
    details.set(card.detailRef, detailBody)
    if (item.cover?.startsWith('data:')) {
      const match = item.cover.match(
        /^data:(image\/(?:png|jpeg|gif|webp|avif|svg\+xml));base64,([A-Za-z0-9+/=]+)$/,
      )
      assert.ok(match, '封面数据格式不正确。')
      const imageBody = JSON.stringify({ mime: match[1], data: match[2] })
      card.coverRef = digestOf(imageBody)
      covers.set(card.coverRef, imageBody)
    } else if (item.cover) card.cover = item.cover // Existing licensed public topic photos.
    if (item.coverSource) card.coverSource = { kind: item.coverSource.kind }
    const summary = item.aiSummary || {}
    card.searchText = [
      item.name,
      item.category,
      item.summary,
      summary.what,
      summary.why,
      ...(summary.how || []),
      summary.lead,
      ...(summary.points || []),
      ...(summary.sections || []).flatMap((section) => [section.title, ...section.items]),
      ...(summary.advice || []),
      item.note,
      item.author,
      item.readingNotes,
      ...(item.highlights || []),
      ...(item.tags || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase()
    return card
  })
  const collection = { schemaVersion: 2, tip: legacy.collection.tip, favorites }
  const body = JSON.stringify(collection)
  assert.ok(Buffer.byteLength(body) <= 32 * 1024 * 1024, '收藏检索目录超过 32 MB，请拆分目录。')
  return { collection, body, version: digestOf(body), backups: legacy.backups, details, covers }
}
