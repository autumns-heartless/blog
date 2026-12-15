import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { favorites, filterFavorites, statuses } from '../docs/favorites/collection.js'

test('收藏 ID 唯一、状态和日期有效、站内教程和插画存在', () => {
  assert.equal(new Set(favorites.map((item) => item.id)).size, favorites.length)
  for (const item of favorites) {
    assert.ok(item.id && item.category && item.name && item.note && item.links.length)
    assert.ok(statuses.includes(item.status))
    assert.equal(new Date(item.date).toISOString().slice(0, 10), item.date)
    if (item.cover) assert.ok(existsSync(new URL('../docs/public' + item.cover, import.meta.url)))
    for (const { url } of item.links) {
      if (url.startsWith('/')) {
        const path = url.split(/[?#]/)[0]
        assert.ok(
          existsSync(
            new URL('../docs' + path + (path.endsWith('/') ? 'index.md' : '.md'), import.meta.url),
          ),
          url,
        )
      } else assert.equal(new URL(url).protocol, 'https:')
    }
  }
})

const sample = [
  { name: '新工具', category: '开发工具', tags: ['开发'], date: '2026-12-16', status: '使用中' },
  {
    name: 'MoneyPrinterTurbo',
    category: 'AI 视频制作',
    tags: ['AI 配音'],
    date: '2026-12-15',
    status: '待体验',
    summary: '科普',
  },
  {
    name: 'OpenFilm',
    category: 'AI 视频制作',
    tags: ['宣传片'],
    date: '2026-12-15',
    status: '已体验',
    note: '博客宣传片',
  },
]
const names = (opts) => filterFavorites(sample, { query: '', ...opts }).map((item) => item.name)

test('支持按记得的场景和名称组合查找，也能切换到其他分类', () => {
  assert.deepEqual(names({ query: '  OPENfilm   博客宣传片 ' }), ['OpenFilm'])
  assert.deepEqual(names({ query: '科普  配音' }), ['MoneyPrinterTurbo'])
  assert.deepEqual(names({ category: '开发工具' }), ['新工具'])
  assert.deepEqual(names({ category: 'AI 视频制作', tag: 'AI 配音', status: '已体验' }), [])
  assert.deepEqual(names({ category: 'AI 视频制作', status: '已体验' }), ['OpenFilm'])
})

test('收藏时间正反排序包含同日录入顺序，不修改原集合', () => {
  const initial = sample.map((item) => item.name)
  assert.deepEqual(names({ oldest: true }), ['OpenFilm', 'MoneyPrinterTurbo', '新工具'])
  assert.deepEqual(names({ oldest: false }), ['新工具', 'MoneyPrinterTurbo', 'OpenFilm'])
  assert.deepEqual(
    sample.map((item) => item.name),
    initial,
  )
})
