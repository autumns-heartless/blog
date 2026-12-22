import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { collectPublicPages } from '../scripts/public-pages.mjs'

const { projects } = JSON.parse(await readFile('data/projects.json', 'utf8'))

test('published portfolio cards resolve to unique public page routes', async () => {
  const pages = await collectPublicPages(process.cwd())
  const ids = new Set()
  for (const p of projects) {
    assert.match(p.id, /^[a-z0-9-]+$/)
    assert.ok(!ids.has(p.id) && !p.preview, p.id)
    ids.add(p.id)
    const path = '/works/' + p.id
    assert.ok(
      pages.some((page) => page.href === path),
      path,
    )
    const page = await readFile('docs' + path + '.md', 'utf8')
    assert.match(page, /^contentKind: page\s*$/m)
    assert.ok(page.includes('id="' + p.id + '"'))
    assert.ok(p.value.trim() && p.summary.trim())
    const anchors = p.blocks.map((b) => b.id)
    assert.equal(new Set([...anchors, 'project-links']).size, anchors.length + 1)
    for (const link of p.links) assert.match(link.url, /^(https?:\/\/|\/(?!\/))/)
  }
})

test('project illustrations, screenshots and technical diagrams have valid local files and descriptions', async () => {
  for (const p of projects) {
    const images = [p.cover]
    for (const block of p.blocks) {
      if (block.type === 'gallery')
        for (const shot of block.data.items) {
          assert.ok(shot.caption.trim())
          images.push(shot)
        }
      if (block.type === 'technical')
        for (const item of block.data.sections) images.push(...(item.diagrams ?? []))
      if (block.type === 'challenges')
        for (const item of block.data.items) images.push(...(item.technical?.diagrams ?? []))
    }
    for (const image of images) {
      assert.ok(image.alt.trim() && image.width > 0 && image.height > 0)
      assert.ok(['illustration', 'screenshot', 'redacted'].includes(image.kind))
      for (const file of [image.src, image.thumbnail].filter(Boolean)) {
        assert.match(file, /^(?:[\w-]+\/)*[\w.-]+\.(?:svg|jpg|jpeg|png|webp|avif)$/i)
        assert.ok((await stat('docs/public/assets/projects/' + p.id + '/' + file)).isFile())
      }
    }
  }
})
