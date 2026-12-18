import test from 'node:test'
import assert from 'node:assert/strict'
import { collectContentCatalog } from '../scripts/content-catalog.mjs'

test('every indexed page and collection chapter has specific, unique tags', async () => {
  const { entries } = await collectContentCatalog()
  assert.ok(entries.length >= 200)
  for (const entry of entries) {
    assert.ok(entry.tags.length > 0, `Missing tags: ${entry.href}`)
    assert.ok(entry.tags.length <= 6, `Too many tags: ${entry.href}`)
    assert.equal(new Set(entry.tags).size, entry.tags.length, `Repeated tag: ${entry.href}`)
    for (const tag of entry.tags) {
      assert.equal(tag, tag.trim())
      assert.ok(
        !['项目依赖', '学习', 'vue3', 'vue2', 'vben', 'VSCode插件'].includes(tag),
        `Unreviewed tag ${tag}: ${entry.href}`,
      )
    }
  }
})
