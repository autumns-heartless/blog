import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { createPersonalPromptsHandler } from '../netlify/functions/lib/personal-prompts-handler.mjs'

test('个人精选每次读取均先鉴权，拒绝匿名、无权限及失效会话', async () => {
  let status = 401
  let reads = 0
  const handler = createPersonalPromptsHandler({
    authorize: async (request, permission) => {
      assert.equal(permission, 'prompts:read')
      assert.equal(request.headers.get('Cookie'), 'blog_session=test')
      return status
    },
    loadPrompts: async () => {
      reads++
      return [{ id: 'private-test', prompt: 'private text' }]
    },
  })
  const request = () =>
    new Request('https://example.test/.netlify/functions/personal-prompts', {
      headers: { Cookie: 'blog_session=test' },
    })
  for (const value of [401, 403, 503, 200, 401]) {
    status = value
    const response = await handler(request())
    assert.equal(response.status, value)
    assert.equal(response.headers.get('Cache-Control'), 'private, no-store')
    assert.equal(response.headers.get('Netlify-CDN-Cache-Control'), 'no-store')
    assert.equal(response.headers.get('CDN-Cache-Control'), 'no-store')
    assert.equal(response.headers.get('Vary'), 'Cookie, Authorization')
    const body = await response.json()
    if (value === 200) assert.equal(body.entries[0].prompt, 'private text')
    else assert.equal(body.entries, undefined)
  }
  assert.equal(reads, 1)
})

test('个人精选异常不泄漏正文，拒绝非GET请求', async () => {
  const handler = createPersonalPromptsHandler({
    authorize: async () => {
      throw new Error('secret')
    },
    loadPrompts: async () => {
      throw new Error('must not run')
    },
  })
  assert.equal((await handler(new Request('https://test/', { method: 'POST' }))).status, 405)
  const response = await handler(new Request('https://test/'))
  assert.equal(response.status, 503)
  assert.doesNotMatch(await response.text(), /secret|must not run/)
})

test('公共提示词入口只保留筛选器和授权加载，不导入私密数据', async () => {
  const filter = await readFile(new URL('../docs/prompts/prompts.mjs', import.meta.url), 'utf8')
  assert.doesNotMatch(filter, /export const prompts|agent-instruction-audit|各运行 3 次/)
  const component = await readFile(
    new URL('../docs/prompts/PromptLibrary.vue', import.meta.url),
    'utf8',
  )
  assert.doesNotMatch(component, /import.*\bprompts\b.*from.*prompts\.mjs|\.private/)
  assert.match(component, /personal-prompts/)
  assert.match(component, /siteSession\.revision/)
  for (const file of ['../docs/prompts/index.md', '../docs/prompts/explore/index.md']) {
    assert.match(
      await readFile(new URL(file, import.meta.url), 'utf8'),
      /SiteAccessGate permission="prompts:read"/,
    )
  }
})
