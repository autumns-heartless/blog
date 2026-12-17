import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'
import { buildFavoritesBundle } from './favorites-bundle.mjs'
import { sourceIdentity } from './favorites-import-wechat.mjs'

const defaultInput = new URL('../.private/favorites/collection.json', import.meta.url)
const sourceKinds = new Set([
  'article-text',
  'post-caption',
  'video-caption',
  'site-overview',
  'project-readme',
  'article-images',
  'post-images',
])
const coverKinds = new Set([
  'open-graph',
  'twitter',
  'schema',
  'wechat-card',
  'manual',
  'article-image',
  'topic-photo',
])
const nonempty = (value) => typeof value === 'string' && !!value.trim()
const usesImageSummary = (summary) =>
  typeof summary?.sourceKind === 'string' && summary.sourceKind.endsWith('-images')

// Checks structure and traceability. Reading quality and image interpretation still
// require the per-article review described in docs/favorites/FavoritesGuide.vue.
export function auditFavorites(input) {
  const errors = [],
    pending = []
  const issue = (item, code, message) => errors.push({ id: item?.id || null, code, message })
  try {
    buildFavoritesBundle(input)
  } catch (error) {
    issue(null, 'invalid-bundle', error.message)
  }
  const items = Array.isArray(input?.favorites) ? input.favorites : []
  const sources = new Map()
  for (const item of items) {
    if (!item || typeof item !== 'object') {
      issue(null, 'invalid-item', '收藏条目必须是对象。')
      continue
    }
    const source =
      item.originalUrl ||
      (Array.isArray(item.links) ? item.links.find((link) => nonempty(link?.url))?.url : undefined)
    if (!source) issue(item, 'source-missing', '缺少来源链接。')
    else if (/^https?:/i.test(source)) {
      try {
        const url = new URL(source)
        assert.ok(!url.username && !url.password)
        const identity = sourceIdentity(source)
        if (sources.has(identity))
          issue(item, 'duplicate-source', '与 ' + sources.get(identity) + ' 指向同一来源，请合并。')
        else sources.set(identity, item.id)
      } catch {
        issue(item, 'invalid-source', '来源链接不是有效的公开 HTTP / HTTPS 地址。')
      }
    } else if (!/^\/(?!\/)/.test(source)) issue(item, 'invalid-source', '来源链接格式不正确。')

    if (item.cover && (!coverKinds.has(item.coverSource?.kind) || !nonempty(item.coverSource?.url)))
      issue(item, 'cover-source-missing', '封面必须记录来源；主题配图使用 topic-photo 明确标识。')

    const summary = item.aiSummary
    if (!summary) {
      const reason =
        item.backup?.message || (item.sourceCheck?.httpStatus === 404 ? '原文已确认返回 404。' : '')
      if (!nonempty(reason)) issue(item, 'pending-reason-missing', '没有总结时必须记录待补充原因。')
      pending.push({ id: item.id, reason: reason || '未记录原因' })
      continue
    }
    if (typeof summary !== 'object' || Array.isArray(summary)) {
      issue(item, 'invalid-summary', '总结必须是结构化对象。')
      continue
    }
    if (summary.format !== 'adaptive-v1' || ['what', 'why', 'how'].some((key) => key in summary))
      issue(item, 'summary-format', '发布总结须使用 adaptive-v1，不保留固定三问字段。')
    if (!sourceKinds.has(summary.sourceKind))
      issue(item, 'summary-source-missing', '总结必须说明依据的内容类型。')
    if (!nonempty(summary.evidence?.note))
      issue(item, 'summary-evidence-missing', '总结必须说明实际阅读范围及缺口。')
    if (
      summary.basis === 'full-text' &&
      summary.evidence?.imagesTotal > summary.evidence?.imagesRead
    )
      issue(item, 'incomplete-full-summary', '尚有未读图片，不能标为全文依据。')
    if (usesImageSummary(summary) && !(summary.evidence?.imagesRead > 0))
      issue(item, 'image-evidence-missing', '图片总结必须记录实际读取数量。')
  }
  return {
    policyVersion: 'favorites-v1',
    passed: errors.length === 0,
    totals: {
      items: items.length,
      summaries: items.filter((item) => item?.aiSummary).length,
      pending: pending.length,
      imageSummaries: items.filter((item) => usesImageSummary(item?.aiSummary)).length,
      topicCovers: items.filter((item) => item?.coverSource?.kind === 'topic-photo').length,
      missingCovers: items.filter((item) => !item?.cover).length,
      unclassified: items.filter((item) => !item?.category || item.category === '待整理').length,
      unknownPublishedDates: items.filter((item) => !item?.publishedAt).length,
    },
    errors,
    pending,
  }
}

export function assertFavoritesPolicy(input) {
  const report = auditFavorites(input)
  assert.ok(
    report.passed,
    '收藏规范检查失败：\n' + report.errors.map((e) => `${e.id || '目录'}：${e.message}`).join('\n'),
  )
  return report
}

export function main(args = process.argv.slice(2)) {
  const { values } = parseArgs({
    args,
    options: { input: { type: 'string' }, json: { type: 'boolean' } },
  })
  const input = JSON.parse(
    readFileSync(values.input ? resolve(values.input) : defaultInput, 'utf8').replace(
      /^\uFEFF/,
      '',
    ),
  )
  const report = auditFavorites(input)
  if (values.json) console.log(JSON.stringify(report, null, 2))
  else {
    const t = report.totals
    console.log(
      `收藏规范检查${report.passed ? '通过' : '失败'}：${t.items} 条收藏，${t.summaries} 条总结，${
        t.pending
      } 条待补充。`,
    )
    console.log(
      `图片总结 ${t.imageSummaries}；主题配图 ${t.topicCovers}；缺封面 ${t.missingCovers}；待分类 ${t.unclassified}；发表时间未知 ${t.unknownPublishedDates}。`,
    )
    for (const e of report.errors) console.error(`${e.id || '目录'}：${e.message}`)
    console.log('此检查只读，不抓取、不生成总结、不发布；内容准确性须按篇复核。')
  }
  if (!report.passed) process.exitCode = 1
  return report
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    main()
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
