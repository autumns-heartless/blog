import { test } from 'node:test'
import assert from 'node:assert/strict'
import { importWechat, sourceIdentity } from '../scripts/favorites-import-wechat.mjs'

const original = { tip: { intro: '收藏', command: '保存', description: '说明' }, favorites: [] }
const url = 'https://www.xiaohongshu.com/explore/0123456789abcdef01234567?type=video&xsec_token=one'
const input = {
  records: [
    {
      title: '原卡片标题',
      url,
      source: '小红书 · 作者',
      publishedAt: null,
      sharedAt: '2026-12-04 10:38',
      messageOrder: 1,
    },
  ],
  resourceLinks: [{ title: '项目', url: 'https://github.com/example/project' }],
  unresolved: [{ title: '失效卡片' }],
}

test('导入保留来源时间、分享凭据和未知值，失效卡片只进入报告', () => {
  const { collection, report } = importWechat(input, original, { now: '2026-12-16T17:00:00Z' })
  assert.equal(report.added, 2)
  assert.equal(report.unresolved.length, 1)
  const item = collection.favorites.find((item) => item.type === 'video')
  assert.equal(item.date, '2026-12-17')
  assert.equal(item.sharedAt, '2026-12-04T10:38:00+08:00')
  assert.equal(item.publishedAt, undefined)
  assert.equal(item.metrics, undefined)
  assert.equal(item.backup.capturedAt, undefined)
  assert.equal(item.author, '作者')
  assert.equal(item.originalUrl, url)
  assert.deepEqual(original.favorites, [])
})

test('更换分享参数后重复导入不重复，不覆盖个人整理与有效备份', () => {
  const { collection } = importWechat(input, original)
  const item = collection.favorites.find((item) => item.type === 'video')
  Object.assign(item, {
    status: '已看',
    note: '我的笔记',
    category: '自定义分类',
    date: '2026-12-01',
    backup: { status: 'saved', text: '离线正文' },
  })
  const again = structuredClone(input)
  again.records[0].url = url.replace('one', 'two')
  const result = importWechat(again, collection)
  assert.equal(result.report.added, 0)
  assert.equal(result.report.merged, 2)
  assert.deepEqual(result.collection, collection)
})

test('去重仅忽略有明确身份路径的分享参数，不丢失普通链接的内容参数', () => {
  assert.equal(sourceIdentity(url), sourceIdentity(url.replace('one', 'two')))
  assert.notEqual(
    sourceIdentity('https://example.com/article?id=1'),
    sourceIdentity('https://example.com/article?id=2'),
  )
  assert.notEqual(
    sourceIdentity('https://mp.weixin.qq.com/s?__biz=a&mid=1'),
    sourceIdentity('https://mp.weixin.qq.com/s?__biz=a&mid=2'),
  )
})

test('文字资源按观察到的相邻文章插入，列表反向展示时仍保持次序', () => {
  const data = structuredClone(input)
  data.records.push({ title: '后一篇', url: 'https://mp.weixin.qq.com/s/another' })
  data.resourceLinks[0].afterArticleUrl = url
  const { collection } = importWechat(data, original)
  assert.deepEqual(
    collection.favorites.map((row) => row.name),
    ['后一篇', '项目', '原卡片标题'],
  )
})

test('拒绝错误日期、非法笔记以及源计数不一致，原数据不变', () => {
  for (const invalid of [
    { ...input, confirmedCount: 2 },
    {
      ...input,
      records: [{ ...input.records[0], url: 'https://www.xiaohongshu.com/explore?source=404' }],
    },
    { ...input, records: [{ ...input.records[0], publishedAt: '2026-02-30 10:38' }] },
  ])
    assert.throws(() => importWechat(invalid, original))
  assert.deepEqual(original.favorites, [])
})
