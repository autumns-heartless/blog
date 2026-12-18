import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkPrivateBuild } from '../scripts/check-private-build.mjs'
import { prompts } from '../.private/personal-prompts/content.mjs'
import bundle from '../.private/private-articles/bundle.mjs'

test('公开构建检查拒绝私密提示词及静态资源原字节泄漏', async () => {
  const output = await mkdtemp(join(tmpdir(), 'private-build-check-'))
  const root = fileURLToPath(new URL('../', import.meta.url))
  try {
    await writeFile(join(output, 'index.html'), '<h1>公开页面</h1>')
    assert.equal((await checkPrivateBuild(root, output)).files, 1)
    await writeFile(join(output, 'index.html'), prompts[0].prompt)
    await assert.rejects(checkPrivateBuild(root, output), /Private content leaked/)
    await writeFile(join(output, 'index.html'), '<h1>公开页面</h1>')
    const [id] = Object.keys(bundle.assets)
    const { readFile } = await import('node:fs/promises')
    await writeFile(
      join(output, 'stale-asset.bin'),
      await readFile(new URL(`../.private/private-articles/upload-assets/${id}`, import.meta.url)),
    )
    await assert.rejects(checkPrivateBuild(root, output), /Private asset leaked/)
  } finally {
    await rm(output, { recursive: true, force: true })
  }
})
