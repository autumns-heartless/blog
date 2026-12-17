import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import {
  filterFavorites,
  paginateFavorites,
  backupStatus,
  metricValue,
  safeLink,
  safeImage,
  platformFor,
  availableMetrics,
  collectedAt,
  dateValue,
  hasSummary,
  summarySourceLabel,
} from '../docs/favorites/collection.js'

test('收藏页脚本和模板可一起编译，避免多语句事件经格式化后失效', () => {
  const require = createRequire(import.meta.url)
  const { parse, compileScript } = require('vue/compiler-sfc')
  for (const name of ['Favorites.vue', 'FavoritesAccess.vue']) {
    const source = readFileSync(new URL('../docs/favorites/' + name, import.meta.url), 'utf8')
    const { descriptor, errors } = parse(source)
    assert.deepEqual(errors, [])
    assert.doesNotThrow(() => compileScript(descriptor, { id: name, inlineTemplate: true }))
  }
})

const items = Array.from({ length: 31 }, (_, i) => ({
  id: String(i),
  name: `收藏${i}`,
  category: i % 2 ? '前端' : 'AI',
  date: '2026-12-16',
  type: 'article',
  status: '待读',
  tags: ['技术'],
  author: i === 30 ? '作者甲' : '',
  publishedAt: i === 30 ? '2020-01-01' : undefined,
  metrics: i % 2 ? { likes: i, capturedAt: '2026-12-16' } : undefined,
  backup: i === 30 ? { status: 'saved', text: '正文里的关键知识' } : undefined,
}))

test('从全量搜索和筛选再分页，末页和越界页正确', () => {
  const matches = filterFavorites(items, { query: '关键知识 作者甲' })
  assert.deepEqual(
    paginateFavorites(matches, 3).items.map((x) => x.id),
    ['30'],
  )
  const page = paginateFavorites(items, 3)
  assert.equal(page.total, 31)
  assert.equal(page.pages, 3)
  assert.equal(page.items.length, 7)
  assert.equal(paginateFavorites(items, 99).page, 3)
  assert.equal(paginateFavorites([], -1).page, 1)
  assert.equal(paginateFavorites(items, 1, Infinity).pageSize, 12)
})

test('发表日期和收藏日期分开，未知日期不伪造', () => {
  assert.equal(
    filterFavorites(items, { dateFrom: '2026-01-01', dateField: 'publishedAt' }).length,
    0,
  )
  assert.equal(filterFavorites(items, { dateFrom: '2026-01-01', dateField: 'date' }).length, 31)
  assert.equal(filterFavorites(items, { sort: 'published-desc' })[0].id, '30')
})

test('热度零值有效，未知值最后排序且不命中阈值', () => {
  assert.equal(metricValue({ metrics: { likes: 0 } }, 'likes'), 0)
  assert.equal(metricValue({ metrics: { likes: '10万+' } }, 'likes'), null)
  assert.equal(filterFavorites(items, { sort: 'likes-heat' })[0].id, '29')
  assert.equal(filterFavorites(items, { metric: 'likes', heatMin: '25' }).length, 3)
  assert.ok(filterFavorites(items, { sort: 'likes-heat' }).at(-1).metrics === undefined)
})

test('原转发时间优先并按完整时间排序，收藏与导入时间独立筛选', () => {
  const data = [
    { ...items[0], id: 'earlier', sharedAt: '2026-12-15T08:01:00+08:00' },
    { ...items[0], id: 'later', sharedAt: '2026-12-15T08:02:00+08:00' },
    { ...items[0], id: 'fallback', sharedAt: '2026-02-30T08:00:00+08:00' },
  ]
  assert.equal(collectedAt(data[0]), data[0].sharedAt)
  assert.equal(collectedAt(data[2]), '2026-12-16')
  assert.equal(dateValue(data[2].sharedAt), null)
  assert.deepEqual(
    filterFavorites(data, { sort: 'collected-desc' }).map((x) => x.id),
    ['fallback', 'later', 'earlier'],
  )
  assert.deepEqual(
    filterFavorites(data, { sort: 'collected-asc' }).map((x) => x.id),
    ['earlier', 'later', 'fallback'],
  )
  assert.equal(
    filterFavorites(data, { dateField: 'collectedAt', dateFrom: '2026-12-16' }).length,
    1,
  )
  assert.equal(filterFavorites(data, { dateField: 'date', dateFrom: '2026-12-16' }).length, 3)
  assert.ok(
    data.every((item) => item.date === '2026-12-16'),
    '原导入时间不被改写',
  )
})

test('只有真实非负指标可用，旧热度选择不隐藏全部无指标内容', () => {
  const data = [{ ...items[0], metrics: { likes: '99', comments: -1, views: NaN } }]
  assert.deepEqual(availableMetrics(data), [])
  assert.equal(
    filterFavorites(data, { metric: 'likes', heatMin: '100', sort: 'likes-heat' }).length,
    1,
  )
  data[0].metrics.views = 0
  assert.deepEqual(availableMetrics(data), ['views'])
  assert.equal(filterFavorites(data, { metric: 'likes', heatMin: '100' }).length, 1)
  assert.equal(filterFavorites(data, { metric: 'views', heatMin: '0' }).length, 1)
  assert.equal(filterFavorites(data, { metric: 'views', heatMin: '1' }).length, 0)
})

test('总结依据明确区分来源，残缺总结不作为可读总结', () => {
  const names = {
    'article-text': '文章文字',
    'post-caption': '图文配文',
    'video-caption': '视频配文',
    'site-overview': '官网介绍',
    'project-readme': '项目说明',
    'article-images': '文章文字与图片',
    'post-images': '图文配文与图片',
  }
  for (const [sourceKind, label] of Object.entries(names))
    assert.equal(summarySourceLabel({ sourceKind }), label)
  assert.equal(summarySourceLabel({ basis: 'full-text' }), '部分内容')
  assert.equal(hasSummary({ aiSummary: { what: '介绍', why: '用途', how: ['步骤'] } }), true)
  for (const how of [[], [''], ['步骤', null], '步骤'])
    assert.equal(hasSummary({ aiSummary: { what: '介绍', why: '用途', how } }), false)
  const adaptive = {
    format: 'adaptive-v1',
    lead: '先写验收标准，再让 AI 开发',
    points: ['保留明确的任务边界'],
  }
  assert.equal(hasSummary({ aiSummary: adaptive }), true)
  for (const points of [[], [''], [null], '要点'])
    assert.equal(hasSummary({ aiSummary: { ...adaptive, points } }), false)
  assert.equal(hasSummary({ aiSummary: { ...adaptive, lead: '' } }), false)
  const searchable = {
    ...items[0],
    aiSummary: {
      ...adaptive,
      sections: [{ title: '资源清单', items: ['版本对照表'] }],
      advice: ['单独试验'],
    },
  }
  for (const query of ['验收标准', '任务边界', '资源清单', '版本对照表', '单独试验'])
    assert.equal(filterFavorites([searchable], { query }).length, 1)
})

test('归档、重点和待整理按视图工作，旧数据仍可见', () => {
  const data = [
    { ...items[0], archived: true },
    { ...items[1], starred: true },
    { ...items[2], category: '待整理' },
  ]
  assert.equal(filterFavorites(data).length, 2)
  assert.equal(filterFavorites(data, { scope: 'archived' }).length, 1)
  assert.equal(filterFavorites(data, { scope: 'starred' }).length, 1)
  assert.equal(filterFavorites(data, { scope: 'inbox' }).length, 1)
  assert.equal(filterFavorites(data, { scope: 'all' }).length, 3)
  assert.equal(
    filterFavorites([{ name: '旧工具', date: '2026-12-15', tags: [] }], { type: 'tool' }).length,
    1,
  )
})

test('只有真实可读副本才标已备份，危险链接与远程备份图片不可用', () => {
  assert.equal(backupStatus({ backup: { status: 'saved' } }), 'link-only')
  assert.equal(backupStatus({ backup: { status: 'saved', text: '正文' } }), 'saved')
  assert.equal(backupStatus({ backup: { status: 'saved', ref: 'a'.repeat(64) } }), 'saved')
  assert.equal(backupStatus({ backup: { status: 'saved', ref: 'invalid' } }), 'link-only')
  assert.equal(backupStatus({ backup: { status: 'partial', text: '片段' } }), 'partial')
  assert.equal(safeLink('javascript:alert(1)'), '')
  assert.equal(safeLink('//evil.example'), '')
  assert.equal(safeLink('/\\evil.example'), '')
  assert.equal(safeLink('https://example.com'), 'https://example.com/')
  assert.equal(safeImage('https://example.com/image.jpg'), '')
  assert.equal(safeImage('data:image/svg+xml;base64,PHN2Zz4='), '')
  assert.equal(platformFor({ originalUrl: 'https://mp.weixin.qq.com/s/example' }), '微信公众号')
})
