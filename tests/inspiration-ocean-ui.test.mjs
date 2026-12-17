import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import * as helpers from '../docs/inspiration/ocean-layout.js'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

test('海洋视图支持分页、搜索、暂停、清单、完整原文、复制及关闭恢复焦点', async () => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/inspiration/' })
  const old = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    old.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  dom.window.matchMedia = () => ({ matches: false })
  dom.window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  dom.window.HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
  let copied = ''
  Object.defineProperty(dom.window.navigator, 'clipboard', {
    value: {
      writeText: async (text) => {
        copied = text
      },
    },
  })
  const vue = await import('vue')
  const { parse, compileScript } = require('vue/compiler-sfc')
  const source = await readFile(
    new URL('../docs/inspiration/OceanScene.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(source)
  const script = compileScript(descriptor, { id: 'ocean-test', inlineTemplate: true }).content
  const { code } = await transformWithEsbuild(script, 'OceanScene.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    window: dom.window,
    document: dom.window.document,
    navigator: dom.window.navigator,
    require: (name) => (name === 'vue' ? vue : helpers),
  })
  const items = Array.from(
    { length: 16 },
    (_, i) => `测试念头 ${i + 1}。${'完整的原文不能被截断。'.repeat(20)}`,
  )
  const app = vue.createApp(module.exports.default, { items })
  const flush = async () => {
    await vue.nextTick()
    await Promise.resolve()
    await vue.nextTick()
  }
  const click = async (label) => {
    const button = [...document.querySelectorAll('button')].find(
      (b) => b.textContent.trim() === label || b.getAttribute('aria-label') === label,
    )
    assert.ok(button, label)
    button.click()
    await flush()
    return button
  }
  try {
    app.mount('#app')
    await flush()
    assert.equal(document.querySelectorAll('.thought-bubble').length, 12)
    await click('下一片海')
    assert.match(document.querySelector('.thought-bubble').getAttribute('aria-label'), /念头 13/)
    await click('暂停漂浮')
    assert.ok(document.querySelector('.is-paused'))
    const input = document.querySelector('input')
    input.value = '测试念头 16'
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await flush()
    assert.equal(document.querySelectorAll('.thought-bubble').length, 1)
    const trigger = document.querySelector('.thought-bubble')
    trigger.focus()
    trigger.click()
    await flush()
    assert.equal(document.querySelector('.thought-original').textContent, items[15])
    assert.equal(document.querySelector('dialog').open, true)
    await click('复制原文')
    assert.equal(copied, items[15])
    await click('关闭原文')
    assert.equal(document.activeElement, trigger)
    await click('清单视图')
    assert.equal(document.querySelectorAll('.ocean-list li').length, 1)
    input.value = '找不到的词'
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await flush()
    assert.ok(document.querySelector('.ocean-empty'))
    await click('看看所有念头')
    assert.equal(document.querySelectorAll('.ocean-list li').length, 16)
    Object.defineProperty(dom.window, 'innerWidth', { configurable: true, value: 390 })
    dom.window.dispatchEvent(new dom.window.Event('resize'))
    await flush()
    await click('气泡视图')
    assert.equal(document.querySelectorAll('.thought-bubble').length, 6)
  } finally {
    app.unmount()
    dom.window.close()
    for (const [key, value] of old)
      value ? Object.defineProperty(globalThis, key, value) : delete globalThis[key]
  }
})

test('气泡间距预留漂浮空间，减少动效偏好具有静态展示规则', async () => {
  assert.equal(helpers.oceanPageSize(390), 6)
  assert.equal(helpers.oceanPageSize(800), 9)
  assert.equal(helpers.oceanPageSize(1400), 12)
  assert.equal(helpers.excerpt('一个\n念头', 10), '一个 念头')
  const source = await readFile(
    new URL('../docs/inspiration/OceanScene.vue', import.meta.url),
    'utf8',
  )
  assert.match(source, /prefers-reduced-motion: reduce/)
  assert.match(source, /animation: none/)
  for (let i = 0; i < 12; i++) assert.ok(parseFloat(helpers.bubbleStyle(i)['--scale']) <= 98)
  const { parse, compileStyle } = require('vue/compiler-sfc')
  const { descriptor } = parse(source)
  const style = compileStyle({
    source: descriptor.styles[0].content,
    filename: 'OceanScene.vue',
    id: 'data-v-ocean-test',
    scoped: true,
  })
  assert.match(style.code, /\.dark \.ocean-world\s*\{/)
  assert.doesNotMatch(style.code, /\.dark\s*\{/)
})
