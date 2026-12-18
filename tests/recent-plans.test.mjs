import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import { createRecentPlansHandler } from '../netlify/functions/lib/recent-plans-handler.mjs'

const domain = 'auth.example.test'
const request = (token = true, method = 'GET') =>
  new Request('https://example.test/.netlify/functions/recent-plans', {
    method,
    headers: token ? { Authorization: 'Bearer test-token' } : {},
  })

test('近期规划未登录、登录失效或身份异常时不会读取正文', async () => {
  let reads = 0
  const loadPlans = async () => {
    reads++
    return { items: ['private fixture'] }
  }
  for (const [req, userInfo, status] of [
    [
      request(false),
      () => {
        throw new Error()
      },
      401,
    ],
    [
      request(true, 'POST'),
      () => {
        throw new Error()
      },
      405,
    ],
    [request(), () => new Response(null, { status: 401 }), 401],
    [request(), () => new Response(null, { status: 403 }), 401],
    [request(), () => Response.json({}), 401],
    [request(), () => Response.json({ sub: ' ' }), 401],
    [request(), () => Response.json({ sub: 123 }), 401],
    [request(), () => new Response(null, { status: 500 }), 503],
    [
      request(),
      () => {
        throw new Error('network failed')
      },
      503,
    ],
  ]) {
    const response = await createRecentPlansHandler({ domain, loadPlans, userInfo })(req)
    assert.equal(response.status, status)
    assert.doesNotMatch(await response.text(), /private fixture/)
    assert.match(response.headers.get('Cache-Control'), /no-store/)
    assert.equal(response.headers.get('Netlify-CDN-Cache-Control'), 'no-store')
  }
  assert.equal(reads, 0)
})

test('有效登录即可读取近期规划，不限定邮箱', async () => {
  for (const identity of [
    { sub: 'user-one' },
    { sub: 'user-two', email: 'other@example.test', email_verified: false },
  ]) {
    const handler = createRecentPlansHandler({
      domain,
      loadPlans: async () => ({ items: ['private fixture'] }),
      userInfo: async (url, options) => {
        assert.equal(url, 'https://auth.example.test/userinfo')
        assert.equal(options.headers.Authorization, 'Bearer test-token')
        assert.equal(options.redirect, 'error')
        return Response.json(identity)
      },
    })
    const response = await handler(request())
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { items: ['private fixture'] })
    assert.equal(response.headers.get('Vary'), 'Cookie, Authorization')
  }
})

test('正文缺失或格式异常不会返回半成品', async () => {
  for (const loadPlans of [
    async () => {
      throw new Error()
    },
    async () => ({ items: [123] }),
  ]) {
    const response = await createRecentPlansHandler({
      domain,
      loadPlans,
      userInfo: async () => Response.json({ sub: 'user-one' }),
    })(request())
    assert.equal(response.status, 503)
  }
})

test('近期规划静态页面不含正文，SSR 不请求登录或内容', async () => {
  const source = await readFile(
    new URL('../docs/todoList/RecentPlans.vue', import.meta.url),
    'utf8',
  )
  const markdown = await readFile(new URL('../docs/todoList/recent.md', import.meta.url), 'utf8')
  assert.doesNotMatch(markdown, /^\d+\. /m)
  assert.match(markdown, /noindex, nofollow/)
  assert.match(source, /data-pagefind-ignore/)
  const require = createRequire(import.meta.url)
  const { parse, compileScript } = require('vue/compiler-sfc')
  const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
  const vue = require('vue')
  const { renderToString } = require('vue/server-renderer')
  const { descriptor } = parse(source)
  const compiled = compileScript(descriptor, {
    id: 'recent-plans-test',
    inlineTemplate: true,
  }).content
  const { code } = await transformWithEsbuild(compiled, 'RecentPlans.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  let authCalls = 0
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require: (name) => {
      if (name === 'vue') return vue
      return {
        ensureSession: async () => {
          authCalls++
          throw new Error()
        },
        openSiteLogin: () => {},
        canAccess: () => false,
        siteSession: { status: 'checking', role: 'guest', permissions: [] },
        authFetch: () => {
          throw new Error('SSR must not request content')
        },
      }
    },
  })
  const html = await renderToString(vue.createSSRApp(module.exports.default))
  assert.equal(authCalls, 0)
  assert.match(html, /正在确认访问权限/)
  assert.doesNotMatch(html, /private fixture/)
})
