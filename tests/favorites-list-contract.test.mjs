import test from 'node:test'
import assert from 'node:assert/strict'
import { hasSummary, filterFavorites } from '../docs/favorites/collection.js'

test('轻量卡片的总结标记要求可加载的详情引用', () => {
  assert.equal(hasSummary({ hasSummary: true, detailRef: 'a'.repeat(64) }), true)
  assert.equal(hasSummary({ hasSummary: true }), false)
  assert.equal(hasSummary({ hasSummary: false, detailRef: 'a'.repeat(64) }), false)
})

test('服务器检索保留从详情生成的文本但不要求卡片携带完整总结', () => {
  const items = [
    { id: 'a', name: '设计', date: '2026-12-18', searchText: '界面设计 特殊术语XYZ' },
    { id: 'b', name: '其他', date: '2026-12-17', searchText: '自动化工具' },
  ]
  assert.deepEqual(
    filterFavorites(items, { query: '特殊术语xyz', scope: 'all' }).map((i) => i.id),
    ['a'],
  )
  assert.deepEqual(
    filterFavorites(items, { query: '设计 XYZ', scope: 'all' }).map((i) => i.id),
    ['a'],
  )
})
