import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'
import { readFile, access } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import {
  createPrivateArticleHandler,
  createPrivateArticleAssetHandler,
} from '../netlify/functions/lib/private-articles-handler.mjs'
import { privateArticleRoutes } from '../scripts/lib/private-article-routes.mjs'

const hash = (body) => createHash('sha256').update(body).digest('hex')
const js = 'var __PrivateArticle = {name: "test"};'
const id = hash('protected asset')
const articles = { 'test.md': { js, css: '.test { color:red }', sha256: hash(js) } }
const assets = {
  [id]: { contentType: 'application/pdf', bytes: Buffer.byteLength('protected asset'), sha256: id },
}
const openStore = () => ({
  get: async (key, options) => {
    assert.equal(key, id)
    assert.equal(options.type, 'stream')
    return new ReadableStream({
      start(controller) {
        controller.enqueue(Buffer.from('protected '))
        controller.enqueue(Buffer.from('asset'))
        controller.close()
      },
    })
  },
})
const token = '01234567-0123-0123-0123-012345678901'

test('私文脚本和资产每次验证权限，暖缓存也不能绕过撤权', async () => {
  let status = 401
  let checks = 0
  const authorize = async (request, permission) => {
    checks++
    assert.equal(permission, 'private-articles:read')
    return status
  }
  const script = createPrivateArticleHandler({ authorize, articles })
  const asset = createPrivateArticleAssetHandler({ authorize, assets, openStore })
  for (const value of [401, 403, 200, 401]) {
    status = value
    for (const [handler, query] of [
      [script, `id=test.md&token=${token}`],
      [asset, `id=${id}`],
    ]) {
      const response = await handler(new Request(`https://test/?${query}`))
      assert.equal(response.status, value)
      assert.equal(response.headers.get('Cache-Control'), 'private, no-store')
      assert.equal(response.headers.get('Vary'), 'Cookie, Authorization')
      assert.equal(response.headers.get('Netlify-CDN-Cache-Control'), 'no-store')
      if (value !== 200)
        assert.doesNotMatch(await response.text(), /__PrivateArticle|protected asset/)
    }
  }
  assert.equal(checks, 8)
})

test('私文固定路由和摘要拒绝穿越、脚本注入、原型键及损坏编译物', async () => {
  const handler = createPrivateArticleHandler({ authorize: async () => 200, articles })
  for (const bad of [
    '../test.md',
    'test.md/../../secret',
    '__proto__',
    'constructor',
    '/test.md',
  ]) {
    assert.equal(
      (await handler(new Request(`https://test/?id=${encodeURIComponent(bad)}&token=${token}`)))
        .status,
      404,
    )
  }
  assert.equal(
    (await handler(new Request('https://test/?id=test.md&token=%22);alert(1)'))).status,
    404,
  )
  const broken = createPrivateArticleHandler({
    authorize: async () => 200,
    articles: { 'test.md': { ...articles['test.md'], js: 'changed' } },
  })
  assert.equal((await broken(new Request(`https://test/?id=test.md&token=${token}`))).status, 503)
  assert.equal((await handler(new Request('https://test/', { method: 'POST' }))).status, 405)
  const asset = createPrivateArticleAssetHandler({ authorize: async () => 200, assets, openStore })
  assert.equal((await asset(new Request('https://test/?id=../../secret'))).status, 404)
})

test('受保护PDF保留浏览器分段请求语义', async () => {
  const handler = createPrivateArticleAssetHandler({
    authorize: async () => 200,
    assets,
    openStore,
  })
  const request = (range) => new Request(`https://test/?id=${id}`, { headers: { Range: range } })
  let response = await handler(request('bytes=0-8'))
  assert.equal(response.status, 206)
  assert.equal(await response.text(), 'protected')
  response = await handler(request('bytes=-5'))
  assert.equal(await response.text(), 'asset')
  assert.equal((await handler(request('bytes=100-200'))).status, 416)
})

test('18篇私有原文保留原始字节，公开路径只有授权壳', async () => {
  const root = new URL('../', import.meta.url)
  const manifest = JSON.parse(
    await readFile(new URL('.private/private-articles/migration.json', root), 'utf8'),
  )
  assert.equal(manifest.originals.length, 18)
  assert.equal(privateArticleRoutes.length, 18)
  for (const item of manifest.originals) {
    const original = await readFile(new URL(`.private/private-articles/source/${item.route}`, root))
    assert.equal(hash(original), item.sha256, item.route)
    assert.equal(original.length, item.bytes)
    const shell = await readFile(new URL(`docs/${item.route}`, root), 'utf8')
    assert.match(shell, /privateArticle: true/)
    assert.match(shell, /<PrivateArticle article=/)
    assert.doesNotMatch(shell, /<iframe|VueOffice|INTERNAL_SOFT|<Archive|<Swiper|<Font/)
  }
  for (const file of manifest.dependencies) {
    await access(new URL(`.private/private-articles/source/${file}`, root))
    await assert.rejects(access(new URL(`docs/${file}`, root)))
  }
})

test('所有编译物完整且私有Office/PDF仍使用授权资源出口', async () => {
  const { default: bundle } = await import('../.private/private-articles/bundle.mjs')
  assert.deepEqual(Object.keys(bundle.articles), privateArticleRoutes)
  for (const [route, value] of Object.entries(bundle.articles)) {
    assert.equal(hash(value.js), value.sha256, route)
    assert.ok(value.js.includes('__BLOG_PRIVATE_ARTICLES__.Vue'))
  }
  for (const [id, value] of Object.entries(bundle.assets)) {
    const data = await readFile(
      new URL(`../.private/private-articles/upload-assets/${id}`, import.meta.url),
    )
    assert.equal(data.length, value.bytes)
    assert.equal(hash(data), id)
    assert.equal(value.base64, undefined)
  }
  assert.match(bundle.articles['other/pcInstall/company.md'].js, /private-article-asset/)
  assert.match(bundle.articles['me/money.md'].js, /private-article-asset/)
  assert.doesNotMatch(bundle.articles['other/pcInstall/company.md'].js, /src:\s*"\/excel\//)
  assert.doesNotMatch(bundle.articles['other/pcInstall/index.md'].js, /icon:\s*["']\.\/images\//)
  assert.doesNotMatch(
    bundle.articles['other/pcInstall/index.md'].js,
    /icon:\s*["']\/images\/内网通/,
  )
})

test('18份受保护编译脚本可交还原Vue组件，撤销token后不执行旧脚本', async () => {
  const { default: bundle } = await import('../.private/private-articles/bundle.mjs')
  const require = createRequire(import.meta.url)
  const Vue = require('vue')
  const dom = new JSDOM('', { url: 'https://example.test', runScripts: 'outside-only' })
  const handler = createPrivateArticleHandler({
    authorize: async () => 200,
    articles: bundle.articles,
  })
  try {
    for (const route of privateArticleRoutes) {
      let component
      dom.window.__BLOG_PRIVATE_ARTICLES__ = {
        Vue,
        Vitepress: {},
        accepts: () => true,
        receive: (id, value) => {
          assert.equal(id, token)
          component = value
        },
      }
      const response = await handler(
        new Request(`https://test/?id=${encodeURIComponent(route)}&token=${token}`),
      )
      assert.equal(response.status, 200)
      const script = await response.text()
      vm.runInContext(script, dom.getInternalVMContext(), { timeout: 5000 })
      assert.ok(
        component &&
          (typeof component.render === 'function' || typeof component.setup === 'function'),
        route,
      )
      component = null
      dom.window.__BLOG_PRIVATE_ARTICLES__.accepts = () => false
      vm.runInContext(script, dom.getInternalVMContext(), { timeout: 5000 })
      assert.equal(component, null, `revoked ${route}`)
    }
  } finally {
    dom.window.close()
  }
})
