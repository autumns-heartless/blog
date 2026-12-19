import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import * as helpers from '../docs/inspiration/ocean-layout.js'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

test('双拟物灵感海洋支持漂流海景潮汐翻页、标本展柜切换、清单视图、搜索与复制原文', async () => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/inspiration/' })
  const old = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    old.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  dom.window.matchMedia = () => ({ matches: false })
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
    setTimeout: dom.window.setTimeout.bind(dom.window),
    clearTimeout: dom.window.clearTimeout.bind(dom.window),
    require: (name) => (name === 'vue' ? vue : helpers),
  })

  const items = Array.from({ length: 16 }, (_, i) => {
    const prefix = i === 0 ? '✦ 共生计划测试 ' : i % 2 === 0 ? 'AI Skill 测试 ' : '成长与学习 '
    return `${prefix}念头 ${i + 1}。${'完整的原文不能被截断。'.repeat(10)}`
  })
  const app = vue.createApp(module.exports.default, { items })
  const flush = async () => {
    await vue.nextTick()
    await Promise.resolve()
    await vue.nextTick()
  }
  const click = async (labelPrefix) => {
    const button = [...document.querySelectorAll('button')].find(
      (b) =>
        b.textContent.replace(/\s+/g, ' ').trim().startsWith(labelPrefix) ||
        b.getAttribute('aria-label') === labelPrefix,
    )
    assert.ok(button, `Expected button starting with "${labelPrefix}"`)
    button.click()
    await flush()
    return button
  }

  try {
    app.mount('#app')
    await flush()

    // Ocean view: 7 rotating drift bottles + settled shell + full verbatim text
    assert.equal(document.querySelectorAll('.ocean-bottle-tag').length, 7)
    assert.ok(document.querySelectorAll('.ocean-shell-tag').length >= 1)
    assert.equal(document.querySelector('.thought-original').textContent.trim(), items[0])

    // Tide rotation
    await click('换一片潮汐')
    assert.match(document.querySelector('.ocean-bottle-tag').textContent, /#08/)

    // Copy verbatim text
    await click('复制原文')
    assert.equal(copied, items[0])

    // Put back and fish again
    await click('放回海里')
    assert.ok(document.querySelector('.letter-empty'))
    await click('再捞一瓶')
    assert.ok(document.querySelector('.parchment-sheet'))

    // Switch to cabinet mode & test shelf switching
    await click('标本展柜')
    assert.equal(
      document.querySelector('.stage-cabinet').style.display !== 'none',
      true,
    )
    assert.ok(document.querySelectorAll('.cabinet-slot-tag').length >= 1)
    assert.ok(document.querySelector('.desk-stationery'))
    await click('AI 与 Skill柜')
    assert.ok(document.querySelectorAll('.cabinet-slot-tag').length >= 1)

    // Search & empty state
    const input = document.querySelector('input[type="search"]')
    input.value = '找不到的词'
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await flush()
    assert.ok(document.querySelector('.ocean-empty'))
    await click('看看所有念头')
    assert.equal(document.querySelectorAll('.ocean-empty').length, 0)

    // List view
    await click('清单视图')
    assert.equal(document.querySelectorAll('.ocean-list li').length, 16)
    document.querySelectorAll('.ocean-list .list-card')[5].click()
    await flush()
    assert.equal(document.querySelector('.thought-original').textContent.trim(), items[5])
  } finally {
    app.unmount()
    dom.window.close()
    for (const [key, value] of old)
      value ? Object.defineProperty(globalThis, key, value) : delete globalThis[key]
  }
})

test('数据结构化辅助函数与减弱动效偏好规则正确', async () => {
  const records = helpers.buildThoughtRecords([
    '✦ 共生计划沉淀：把碎片想法做成系统。',
    '研究 MCP 与 Skill 自动化工作流',
    '记录日常痛点与效率提升',
    'https://example.com/note',
  ])
  assert.equal(records.length, 4)
  assert.equal(records[0].settled, true)
  assert.equal(records[0].cat, '共生工作台')
  assert.equal(records[1].cat, 'AI 与 Skill')
  assert.equal(records[2].cat, '成长与效率')
  assert.equal(records[3].cat, '随手拾遗')
  assert.equal(helpers.excerpt('一个\n念头', 10), '一个 念头')

  const source = await readFile(
    new URL('../docs/inspiration/OceanScene.vue', import.meta.url),
    'utf8',
  )
  assert.match(source, /prefers-reduced-motion: reduce/)
  assert.match(source, /animation: none/)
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
