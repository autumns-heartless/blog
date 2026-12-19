import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import {
  getWorkReportImageEntries,
  restoreWorkReportImages,
} from '../scripts/lib/work-report-images.mjs'
import { createPrivateArticleAssetHandler } from '../netlify/functions/lib/private-articles-handler.mjs'
import bundle from '../.private/private-articles/bundle.mjs'

const require = createRequire(import.meta.url)
const { parse, compileScript } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')

test('获准替代的两张PNG纳入私有编译物，原图床不再被引用', async () => {
  const js = bundle.articles['me/money.md'].js
  assert.doesNotMatch(js, /zx-picture-bed|code-old\.png|code-new\.png|_v1\.svg/)
  for (const file of ['code-comparison.png', 'frontend-plan-20240908.png']) {
    const data = await readFile(
      new URL(`../.private/private-articles/assets/work-report/${file}`, import.meta.url),
    )
    const id = hash(data)
    assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(bundle.assets[id].bytes, data.length)
    assert.equal(bundle.assets[id].contentType, 'image/png')
    assert.ok(js.includes(id))
    const uploaded = await readFile(
      new URL(`../.private/private-articles/upload-assets/${id}`, import.meta.url),
    )
    assert.deepEqual(uploaded, data)
  }
  assert.ok(js.includes('历史截图，清晰度有限'))
  assert.ok(js.includes('2024 年 9 月旧版'))
})

test('20张真实备份经鉴权返回PNG，大图和两种模式均使用同一资源映射', async () => {
  const source = await readFile(
    new URL('../.private/private-articles/source/me/Swiper.vue', import.meta.url),
    'utf8',
  )
  const entries = getWorkReportImageEntries(source)
  assert.equal(entries.length, 20)
  const expected = []
  const bytesById = new Map()
  const compiled = await restoreWorkReportImages(source, async (path) => {
    const bytes = await readFile(
      new URL(`../.private/private-articles/assets${path}`, import.meta.url),
    )
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.ok(bytes.readUInt32BE(16) > 0 && bytes.readUInt32BE(20) > 0)
    const id = hash(bytes)
    assert.equal(bundle.assets[id].contentType, 'image/png')
    assert.equal(bundle.assets[id].bytes, bytes.length)
    assert.ok(bundle.articles['me/money.md'].js.includes(id))
    bytesById.set(id, bytes)
    const url = `/.netlify/functions/private-article-asset?id=${id}`
    expected[entries.findIndex((entry) => path === `/work-report/${entry.fileName}`)] = url
    return url
  })
  const handler = createPrivateArticleAssetHandler({
    authorize: async (req) => (req.headers.has('Cookie') ? 200 : 401),
    assets: bundle.assets,
    openStore: () => ({
      get: async (id) =>
        new ReadableStream({
          start(controller) {
            controller.enqueue(bytesById.get(id))
            controller.close()
          },
        }),
    }),
  })
  for (const url of expected) {
    assert.equal((await handler(new Request(`https://test${url}`))).status, 401)
    const response = await handler(
      new Request(`https://test${url}`, { headers: { Cookie: 'fixture=1' } }),
    )
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('Content-Type'), 'image/png')
    assert.equal(
      hash(Buffer.from(await response.arrayBuffer())),
      new URL(`https://test${url}`).searchParams.get('id'),
    )
  }
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://test/' })
  const previous = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  let app
  try {
    const Vue = require('vue')
    const { descriptor } = parse(compiled)
    const script = compileScript(descriptor, { id: 'gallery-test', inlineTemplate: true }).content
    const { code } = await transformWithEsbuild(script, 'Gallery.ts', {
      loader: 'ts',
      format: 'cjs',
    })
    const module = { exports: {} }
    vm.runInNewContext(code, {
      module,
      exports: module.exports,
      require: (id) => {
        if (id === 'vue') return Vue
        if (id.includes('playVideo.svg')) return '/fixture-icon.svg'
        throw new Error(`Unexpected dependency: ${id}`)
      },
      document: dom.window.document,
    })
    app = Vue.createApp(module.exports.default)
    app.mount('#app')
    await Vue.nextTick()
    const doc = dom.window.document
    const thumbnails = () =>
      [...doc.querySelectorAll('.swiperList img')].map((image) => image.getAttribute('src'))
    assert.deepEqual(thumbnails(), expected)
    for (let index = 0; index < entries.length; index++) {
      doc.querySelectorAll('.swiperList li')[index].click()
      await Vue.nextTick()
      assert.equal(doc.querySelector('.bigBox img').getAttribute('src'), expected[index])
    }
    doc.querySelectorAll('.tab span')[1].click()
    await Vue.nextTick()
    assert.ok(doc.querySelector('iframe').src.startsWith('https://www.youtube.com/embed/'))
    assert.deepEqual(thumbnails(), expected)
    assert.equal(doc.querySelector('[onerror]'), null)
    doc.querySelectorAll('.tab span')[0].click()
    await Vue.nextTick()
    assert.equal(doc.querySelector('.bigBox img').getAttribute('src'), expected.at(-1))
  } finally {
    app?.unmount()
    dom.window.close()
    for (const [key, value] of previous) {
      if (value) Object.defineProperty(globalThis, key, value)
      else delete globalThis[key]
    }
  }
})
