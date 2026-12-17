import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, renameSync, mkdirSync, copyFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { canonicalUrl, upsertFavorite } from './favorites-archive.mjs'
import { buildFavoritesBundle } from './favorites-bundle.mjs'

const defaultFile = fileURLToPath(new URL('../.private/favorites/collection.json', import.meta.url))

// Only these paths contain a complete content identity. Other URLs keep query parameters.
export function sourceIdentity(value) {
  const url = new URL(canonicalUrl(value))
  const note =
    /^(?:www\.)?xiaohongshu\.com$/.test(url.hostname) &&
    url.pathname.match(/^\/(?:explore|discovery\/item)\/([a-f0-9]{24})\/?$/i)
  if (note) return `https://www.xiaohongshu.com/explore/${note[1].toLowerCase()}`
  if (url.hostname === 'mp.weixin.qq.com' && /^\/s\/[^/]+\/?$/.test(url.pathname))
    return url.origin + url.pathname.replace(/\/$/, '')
  return url.href
}

function sourceTime(value) {
  if (!value) return undefined
  assert.match(value, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/, '来源时间格式不正确')
  const iso = value.replace(' ', 'T') + ':00+08:00'
  const date = new Date(iso)
  assert.ok(Number.isFinite(+date), '来源时间不正确')
  assert.equal(new Date(+date + 8 * 3600000).toISOString().slice(0, 16), value.replace(' ', 'T'))
  return iso
}

function platform(url) {
  const host = new URL(url).hostname
  if (host === 'mp.weixin.qq.com') return '微信公众号'
  if (/(^|\.)xiaohongshu\.com$/.test(host)) return '小红书'
  if (/(^|\.)douyin\.com$/.test(host)) return '抖音'
  return host === 'github.com' ? 'GitHub' : host.replace(/^www\./, '')
}

export function importWechat(
  input,
  original,
  { now = new Date().toISOString(), classifications = {} } = {},
) {
  assert.ok(Array.isArray(input.records), '缺少提取记录')
  assert.ok(Array.isArray(original.favorites), '缺少原收藏')
  if (input.confirmedCount !== undefined) assert.equal(input.records.length, input.confirmedCount)
  const collection = structuredClone(original)
  const importedAt = new Date(now).toISOString()
  const date = new Date(Date.parse(importedAt) + 8 * 3600000).toISOString().slice(0, 10)
  const resources = input.resourceLinks || []
  const placed = new Set()
  const rows = input.records.flatMap((row) => {
    const related = resources.filter(
      (resource) =>
        resource.afterArticleUrl &&
        sourceIdentity(resource.afterArticleUrl) === sourceIdentity(row.url),
    )
    related.forEach((resource) => placed.add(resource))
    return [row, ...related]
  })
  rows.push(...resources.filter((resource) => !placed.has(resource)))
  const results = []
  for (const row of rows) {
    assert.ok(row.title?.trim(), '条目缺少标题')
    const identity = sourceIdentity(row.url)
    const url = new URL(row.url)
    if (platform(row.url) === '小红书')
      assert.match(identity, /\/explore\/[a-f0-9]{24}$/i, '小红书链接缺少笔记 ID')
    const choice = classifications[identity] || {}
    const resource = !input.records.includes(row)
    const type =
      choice.type ||
      (resource
        ? url.hostname === 'github.com'
          ? 'project'
          : 'tool'
        : platform(row.url) === '小红书' && url.searchParams.get('type') === 'video'
        ? 'video'
        : 'article')
    const author =
      !resource && row.source && !/未.*显示|截断/.test(row.source)
        ? row.source.replace(/^小红书\s*·\s*/, '')
        : undefined
    const existing = collection.favorites.find((item) =>
      [item.originalUrl, ...(item.links || []).map((l) => l.url)].filter(Boolean).some((value) => {
        try {
          return sourceIdentity(value) === identity
        } catch {
          return false
        }
      }),
    )
    const entry = {
      id: 'saved-' + createHash('sha256').update(identity).digest('hex').slice(0, 16),
      name: row.title,
      category: choice.category || '待整理',
      date,
      type,
      status: type === 'video' ? '待看' : type === 'article' ? '待读' : '待体验',
      platform: platform(row.url),
      tags: choice.tags || [],
      summary: '',
      note: row.titleStatus || '',
      links: [{ label: '查看原文', url: row.url }],
      originalUrl: row.url,
      ...(author ? { author } : {}),
      ...(sourceTime(row.publishedAt) ? { publishedAt: sourceTime(row.publishedAt) } : {}),
      ...(sourceTime(row.sharedAt) ? { sharedAt: sourceTime(row.sharedAt) } : {}),
      importedFrom: {
        source: input.source || '微信文件传输助手界面',
        sourceLabel: row.source || '',
        importedAt,
        ...(row.messageOrder ? { messageOrder: row.messageOrder } : {}),
        ...(row.extractionIndex ? { extractionIndex: row.extractionIndex } : {}),
        ...(row.titleStatus ? { titleStatus: row.titleStatus } : {}),
      },
      backup: { status: 'link-only', sourceUrl: row.url, message: '已导入原链接，尚未保存正文。' },
    }
    // Match a changed share token without replacing earlier notes, status, dates or backups.
    const result = upsertFavorite(
      collection,
      existing
        ? {
            ...entry,
            originalUrl:
              existing.originalUrl ||
              existing.links.find((l) => sourceIdentity(l.url) === identity).url,
          }
        : entry,
    )
    for (const field of ['sharedAt', 'importedFrom'])
      if (!result.item[field] && entry[field]) result.item[field] = entry[field]
    results.push({ id: result.item.id, identity, name: row.title, created: result.created })
  }
  buildFavoritesBundle(collection)
  return {
    collection,
    report: {
      importedAt,
      sourceScope: input.scope,
      articles: input.records.length,
      resources: input.resourceLinks?.length || 0,
      added: results.filter((r) => r.created).length,
      merged: results.filter((r) => !r.created).length,
      total: collection.favorites.length,
      unresolved: input.unresolved || [],
      results,
    },
  }
}

export function main(args = process.argv.slice(2)) {
  const { values } = parseArgs({
    args,
    options: {
      input: { type: 'string' },
      collection: { type: 'string' },
      classifications: { type: 'string' },
      write: { type: 'boolean' },
    },
  })
  assert.ok(values.input, '需要 --input 提取记录.json；默认只预览，--write 才写入私有收藏。')
  const path = resolve(values.collection || defaultFile)
  const originalText = readFileSync(path, 'utf8')
  const input = JSON.parse(readFileSync(resolve(values.input), 'utf8').replace(/^\uFEFF/, ''))
  const classifications = values.classifications
    ? JSON.parse(readFileSync(resolve(values.classifications), 'utf8').replace(/^\uFEFF/, ''))
    : {}
  const { collection, report } = importWechat(input, JSON.parse(originalText), { classifications })
  if (values.write) {
    const folder = resolve(dirname(path), 'imports', report.importedAt.replace(/[:.]/g, '-'))
    mkdirSync(folder, { recursive: true })
    copyFileSync(path, resolve(folder, 'before.json'), 1)
    writeFileSync(resolve(folder, 'report.json'), JSON.stringify(report, null, 2) + '\n', {
      flag: 'wx',
    })
    assert.equal(readFileSync(path, 'utf8'), originalText, '源文件被其他进程修改，请重新导入')
    const temp = path + `.${process.pid}.tmp`
    writeFileSync(temp, JSON.stringify(collection, null, 2) + '\n', { flag: 'wx' })
    renameSync(temp, path)
    console.log('私有导入已完成；未提交、上传或发布。回退与报告：' + folder)
  }
  console.log(
    JSON.stringify(
      { ...report, results: undefined, unresolved: report.unresolved.length },
      null,
      2,
    ),
  )
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    main()
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
