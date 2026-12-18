import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

test('目录只读取当前文章，按主题跳转偏移高亮，退出后移除', async (t) => {
  const { window } = new JSDOM('<main></main><article></article><h2 id="part-3">Other</h2>')
  const { document } = window
  const original = new Map()
  for (const key of ['window', 'document', 'Element', 'SVGElement', 'HTMLElement']) {
    original.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: window[key] })
  }
  t.after(() => {
    window.close()
    for (const [key, descriptor] of original) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else delete globalThis[key]
    }
  })

  const vue = await import('vue')
  const { parse, compileScript } = require('vue/compiler-sfc')
  const source = await readFile(
    new URL('../docs/.vitepress/theme/components/JournalOutline.vue', import.meta.url),
    'utf8',
  )
  const script = compileScript(parse(source).descriptor, { id: 'outline', inlineTemplate: true })
  const { code } = await transformWithEsbuild(script.content, 'outline.ts', { format: 'cjs' })
  const module = { exports: {} }
  let frame
  let offset = 134
  vm.runInNewContext(code, {
    module,
    window,
    document,
    HTMLElement: window.HTMLElement,
    require: (name) => (name === 'vue' ? vue : { getScrollOffset: () => offset }),
    requestAnimationFrame: (fn) => {
      frame = fn
      return 1
    },
    cancelAnimationFrame: () => {
      frame = undefined
    },
  })
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2500 })
  const article = document.querySelector('article')
  article.innerHTML = '<h2 id="part-1">One</h2><h2 id="part-2">Two</h2>'
  article.lastChild.getBoundingClientRect = () => ({ top: 110 })
  const app = vue.createApp(module.exports.default, { article })
  app.mount(document.querySelector('main'))
  const active = () => document.querySelector('a[aria-current]')?.hash
  frame()
  await vue.nextTick()
  assert.equal(document.links.length, 2)
  assert.equal(active(), '#part-2')
  offset = 90
  window.dispatchEvent(new window.Event('resize'))
  frame()
  await vue.nextTick()
  assert.equal(active(), '#part-1')
  app.unmount()
  window.dispatchEvent(new window.Event('scroll'))
  assert.equal(frame, undefined)
  assert.equal(document.links.length, 0)
})
