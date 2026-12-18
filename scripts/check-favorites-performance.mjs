import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { buildFavoritesBundle, buildFavoritesDelivery } from './favorites-bundle.mjs'
import { pageFromManifest } from '../netlify/lib/favorites-delivery.mjs'

const source = JSON.parse(
  readFileSync(new URL('../.private/favorites/collection.json', import.meta.url), 'utf8'),
)
const old = buildFavoritesBundle(source),
  delivery = buildFavoritesDelivery(source)
const first = pageFromManifest(
  delivery.collection,
  new URLSearchParams('page=1&pageSize=12'),
  delivery.version,
)
const bytes = (value) =>
  Buffer.byteLength(typeof value === 'string' ? value : JSON.stringify(value))
assert.equal(first.favorites.length, Math.min(12, source.favorites.length))
assert.ok(bytes(first) < 40 * 1024, '首屏清单不应超过40KiB（含完整筛选选项）')
assert.ok(
  first.favorites.every(
    (item) => !item.aiSummary && !item.searchText && !item.cover?.startsWith('data:'),
  ),
  '首屏不得夹带完整摘要、检索文本或内嵌图片',
)
assert.equal(delivery.collection.favorites.length, source.favorites.length)
assert.deepEqual(delivery.backups, old.backups, '拆分发布不能改变原文备份')
assert.ok(bytes(first) < bytes(old.body) / 10, '首屏清单至少减少90%')
console.log(
  JSON.stringify(
    {
      count: source.favorites.length,
      beforeListBytes: bytes(old.body),
      afterFirstPageBytes: bytes(first),
      afterFirstPageGzipBytes: gzipSync(JSON.stringify(first)).length,
      reducedPercent: Number(((1 - bytes(first) / bytes(old.body)) * 100).toFixed(2)),
      returnedCards: first.favorites.length,
      privateCovers: delivery.covers.size,
      details: delivery.details.size,
      preservedBackups: delivery.backups.size,
      searchIndexBytes: bytes(delivery.body),
    },
    null,
    2,
  ),
)
