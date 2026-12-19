import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { randomUUID } from 'node:crypto'
import { JSDOM } from 'jsdom'

const require = createRequire(import.meta.url)
const { parse, compileScript } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

test('私有组件加载、退出、权限改变及延迟脚本回调不会恢复正文', async () => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/' })
  const previous = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  const Vue = require('vue')
  const session = Vue.reactive({ revision: 0, allowed: true })
  const source = await readFile(
    new URL('../docs/.vitepress/theme/components/PrivateArticle.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(source)
  const script = compileScript(descriptor, { id: 'private-test', inlineTemplate: true }).content
  const { code } = await transformWithEsbuild(script, 'PrivateArticle.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  const sandbox = {
    module,
    exports: module.exports,
    document: dom.window.document,
    crypto: { randomUUID },
    setTimeout,
    clearTimeout,
    URLSearchParams,
    require: (id) =>
      id === 'vue'
        ? Vue
        : id === 'vitepress'
        ? { withBase: (path) => path }
        : id.includes('useSiteSession')
        ? { siteSession: session, canAccess: () => session.allowed, ensureSession: async () => {} }
        : Vue.defineComponent({
            props: ['permission'],
            setup(_, { slots }) {
              return () => slots.default?.()
            },
          }),
  }
  vm.runInNewContext(code, sandbox)
  const app = Vue.createApp(module.exports.default, { article: 'test.md' })
  const flush = async () => {
    await new Promise((resolve) => setImmediate(resolve))
    await Vue.nextTick()
  }
  try {
    app.mount('#app')
    await flush()
    const registry = sandbox.__BLOG_PRIVATE_ARTICLES__
    const [oldToken, oldCallback] = [...registry.callbacks.entries()][0]
    const scriptElement = dom.window.document.querySelector('script')
    assert.match(
      scriptElement.src,
      /https:\/\/example\.test\/\.netlify\/functions\/private-article\?/,
    )
    assert.equal(new URL(scriptElement.src).searchParams.get('id'), 'test.md')
    const component = Vue.defineComponent({ setup: () => () => Vue.h('article', 'private body') })
    registry.receive(oldToken, component, '.test{color:red}')
    await flush()
    assert.equal(dom.window.document.querySelector('article').textContent, 'private body')
    assert.ok(dom.window.document.querySelector('style'))
    session.allowed = false
    session.revision++
    oldCallback(component, '.stale{color:red}')
    await flush()
    assert.equal(dom.window.document.querySelector('article'), null)
    assert.equal(dom.window.document.querySelector('script'), null)
    assert.equal(dom.window.document.querySelector('style'), null)
    assert.equal(registry.callbacks.size, 0)
    session.allowed = true
    session.revision++
    await flush()
    const [newToken] = registry.callbacks.keys()
    assert.notEqual(newToken, oldToken)
    app.unmount()
    registry.receive(newToken, component, '.late{color:red}')
    await flush()
    assert.equal(dom.window.document.querySelector('article'), null)
    assert.equal(registry.callbacks.size, 0)
  } finally {
    app.unmount()
    dom.window.close()
    for (const [key, value] of previous) {
      if (value) Object.defineProperty(globalThis, key, value)
      else delete globalThis[key]
    }
  }
})
