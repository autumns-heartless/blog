import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { execFile } from 'node:child_process'
import { buildNetlifyFunctions } from '../scripts/build-netlify-functions.mjs'

test('云函数离开项目 node_modules 后可启动，且登录保护仍生效', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'blog-functions-'))
  try {
    const names = await buildNetlifyFunctions(dir)
    for (const name of [
      'favorites.mjs',
      'favorite-backup.mjs',
      'favorite-cover.mjs',
      'favorite-detail.mjs',
    ])
      assert.ok(names.includes(name), 'Missing function: ' + name)
    await writeFile(
      join(dir, 'check.mjs'),
      `
      import assert from 'node:assert/strict'
      import { readdir } from 'node:fs/promises'
      import favorites from './favorites.mjs'
      import backup from './favorite-backup.mjs'
      import cover from './favorite-cover.mjs'
      import detail from './favorite-detail.mjs'
      for (const name of await readdir(new URL('./', import.meta.url))) {
        if (name.endsWith('.mjs') && name !== 'check.mjs') await import('./' + name)
      }
      const a = await favorites(new Request('https://example.invalid/.netlify/functions/favorites'))
      assert.equal(a.status, 401)
      const b = await backup(new Request('https://example.invalid/.netlify/functions/favorite-backup?ref=' + 'a'.repeat(64)))
      assert.equal(b.status, 401)
      for (const [name, handler] of [['favorite-cover', cover], ['favorite-detail', detail]]) {
        const response = await handler(new Request('https://example.invalid/.netlify/functions/' + name + '?ref=' + 'a'.repeat(64)))
        assert.equal(response.status, 401)
      }
      console.log('Independent function startup and guest protection passed')
    `,
    )
    const { stdout } = await promisify(execFile)(process.execPath, [join(dir, 'check.mjs')], {
      cwd: dir,
    })
    assert.match(stdout, /Independent function startup and guest protection passed/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})
