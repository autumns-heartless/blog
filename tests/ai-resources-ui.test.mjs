import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import * as model from '../docs/ai-resources/resource-model.mjs'
import { createResourceClient } from '../docs/ai-resources/resource-client.mjs'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const { parse, compileScript } = require('vue/compiler-sfc')

const item = (overrides = {}) => ({
  id: 'mcp:acme/browser',
  name: 'Browser MCP',
  type: 'mcp',
  categories: ['前端开发', '测试'],
  summary: '操作浏览器并检查网页。',
  useCases: ['自动完成页面操作与回归验证。'],
  repository: 'https://github.com/acme/browser',
  homepage: 'https://example.com/browser',
  stars: 200,
  owner: 'acme',
  updatedAt: null,
  descriptionSource: '项目公开文档',
  ...overrides,
})
const snapshot = () => ({
  resources: [
    item(),
    item({
      id: 'skill:acme/design',
      name: 'Design Skill',
      type: 'skill',
      stars: 900,
      categories: ['前端开发', 'UI/UX设计'],
      summary: '设计页面布局与视觉方案。',
      useCases: ['设计页面布局。'],
      purposeTags: ['界面视觉设计'],
      classificationEvidence: ['用途说明支持：界面视觉设计。'],
      directoryEvidence: [
        {
          id: 'skillhub:demo/design',
          source: 'SkillHub',
          sourceUrl: 'https://skillhub.cn/skills/demo/design',
          identityMatch: '名称及完整公开说明一致，唯一匹配',
          sourceSubcategories: [{ key: 'design-ui', name: 'UI 设计' }],
          sourceMetrics: { stars: 123 },
        },
      ],
    }),
    item({
      id: 'plugin:acme/server',
      name: 'Server Plugin',
      type: 'plugin',
      stars: null,
      categories: ['后端开发'],
      useCases: ['开发接口。'],
    }),
  ],
  fetchedAt: '2026-12-18T08:00:00.000Z',
  refreshIntervalSeconds: 60,
  boards: { plugin: 1, mcp: 1, skills: { 前端开发: 1, 'UI/UX设计': 1 } },
  coverage: {
    entries: 3,
    discoveryComplete: false,
    scopeComplete: false,
    sources: [{ id: 'registry', name: 'MCP 官方 Registry', status: 'running', scanned: 200 }],
  },
  stale: false,
  partial: false,
  warnings: [],
  sources: [{ name: 'GitHub', url: 'https://github.com' }],
})

test('filters combine type, category, Chinese use case search and real star sorting', () => {
  const board = model.readBoard(snapshot())
  assert.deepEqual(
    model.filterResources(board.resources).map((r) => r.stars),
    [900, 200, null],
  )
  assert.equal(
    model.filterResources(board.resources, {
      category: '前端开发',
      type: 'mcp',
      query: '回归 Browser',
    }).length,
    1,
  )
  assert.equal(
    model.filterResources(board.resources, { type: 'skill', category: '运维' }).length,
    0,
  )
  assert.equal(model.filterResources(board.resources, { query: '   ' }).length, 3)
})

test('rejects malformed snapshots, unknown stars and duplicate IDs; sanitizes optional links', () => {
  assert.throws(() => model.readBoard({ ...snapshot(), fetchedAt: 'invalid' }))
  assert.throws(() => model.readBoard({ ...snapshot(), resources: [item({ stars: -1 })] }))
  assert.throws(() => model.readBoard({ ...snapshot(), resources: [item(), item()] }))
  assert.throws(() =>
    model.readBoard({ ...snapshot(), resources: [item({ repository: 'javascript:alert(1)' })] }),
  )
  const board = model.readBoard({
    ...snapshot(),
    resources: [item({ homepage: 'javascript:alert(1)' })],
    sources: [{ name: 'unsafe', url: 'data:text/html,test' }],
  })
  assert.equal(board.resources[0].homepage, null)
  assert.deepEqual(board.sources, [])
})

test('rendered board supports filtering, details, failed refresh retention, retry and hidden-tab pause', async () => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/ai-resources/' })
  const original = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    original.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  let hidden = false
  Object.defineProperty(dom.window.document, 'hidden', { get: () => hidden })
  const vue = await import('vue')
  const source = await readFile(
    new URL('../docs/ai-resources/ResourceLeaderboard.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(source)
  const compiled = compileScript(descriptor, { id: 'resources-test', inlineTemplate: true }).content
  const { code } = await transformWithEsbuild(compiled, 'ResourceLeaderboard.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  let calls = 0
  let fail = false
  const timers = new Map()
  let sequence = 0
  const context = {
    module,
    exports: module.exports,
    window: dom.window,
    document: dom.window.document,
    AbortController,
    URL,
    console,
    setTimeout: (fn, delay) => {
      const id = ++sequence
      timers.set(id, { fn, delay })
      return id
    },
    clearTimeout: (id) => timers.delete(id),
    fetch: async (url) => {
      assert.ok(['/api/ai-resources', '/api/ai-resources?cached=1'].includes(url))
      calls++
      if (fail) throw new Error('Network unavailable')
      return { ok: true, json: async () => snapshot() }
    },
  }
  const client = createResourceClient({ fetchImpl: context.fetch })
  context.require = (name) =>
    name === 'vue'
      ? vue
      : name === './resource-client.mjs'
      ? { resourceClient: client }
      : name === './ResourceSkeleton.vue'
      ? { default: { template: '<div class="resource-skeleton"></div>' }, __esModule: true }
      : model
  vm.runInNewContext(code, context)
  const app = vue.createApp(module.exports.default)
  const flush = async () => {
    for (let i = 0; i < 20; i++) {
      await Promise.resolve()
      await vue.nextTick()
    }
  }
  const click = async (selector, label) => {
    const button = [...document.querySelectorAll(selector)].find((node) =>
      node.textContent.includes(label),
    )
    assert.ok(button, label)
    button.click()
    await flush()
  }
  try {
    app.mount('#app')
    await flush()
    assert.equal(calls, 2)
    assert.match(document.querySelector('.coverage-panel').textContent, /MCP 官方 Registry/)
    assert.match(document.querySelector('.coverage-panel').textContent, /采集尚未完成/)
    assert.match(document.querySelector('.update-controls').textContent, /每分钟/)
    assert.equal(document.querySelectorAll('.resource-row').length, 1)
    assert.match(document.querySelector('.resource-row').textContent, /Design Skill/)
    await click('.type-tabs button', 'MCP')
    assert.equal(document.querySelectorAll('.resource-row').length, 1)
    assert.equal(document.querySelector('.category-filters'), null)
    await click('.type-tabs button', 'Skill')
    await click('.category-filters button', '运维')
    assert.match(document.querySelector('.empty-state').textContent, /没有找到/)
    await click('.empty-state button', '重置筛选')
    const input = document.querySelector('input')
    input.value = '设计'
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await flush()
    assert.equal(document.querySelectorAll('.resource-row').length, 1)
    input.value = 'Design'
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await flush()
    assert.equal(document.querySelectorAll('.resource-row').length, 1)
    await click('.view-toggle button', '卡片')
    assert.equal(document.querySelector('.resource-list').classList.contains('card-layout'), true)
    assert.equal(calls, 2)
    await click('.view-toggle button', '列表')
    assert.equal(document.querySelector('.resource-list').classList.contains('card-layout'), false)
    await click('.reader-trigger', '用途与使用入口')
    assert.equal(document.querySelector('.resource-reader').open, true)
    assert.match(document.querySelector('#reader-title').textContent, /Design Skill/)
    assert.match(document.querySelector('.purpose-tags').textContent, /界面视觉设计/)
    assert.match(document.querySelector('.detail-body').textContent, /为什么归入这些分类/)
    assert.match(
      document.querySelector('.directory-evidence').textContent,
      /不参与 GitHub Star 排名/,
    )
    assert.equal(
      document.querySelector('.resource-links a').getAttribute('href'),
      'https://example.com/browser',
    )
    document.querySelector('.reader-heading button').click()
    await flush()
    assert.equal(document.querySelector('.resource-reader').open, false)
    fail = true
    await click('.refresh-button', '刷新榜单')
    assert.match(document.querySelector('.notice').textContent, /已保留现有榜单/)
    assert.equal(document.querySelectorAll('.resource-row').length, 1)
    hidden = true
    document.dispatchEvent(new dom.window.Event('visibilitychange'))
    assert.equal([...timers.values()].filter((timer) => timer.delay === 60_000).length, 0)
    fail = false
    hidden = false
    document.dispatchEvent(new dom.window.Event('visibilitychange'))
    await flush()
    assert.equal(calls, 3)
    assert.equal(document.querySelector('.notice'), null)
    assert.equal([...timers.values()].filter((timer) => timer.delay === 60_000).length, 1)
  } finally {
    app.unmount()
    assert.equal(timers.size, 0)
    assert.equal(document.documentElement.classList.contains('ai-resources-active'), false)
    dom.window.close()
    for (const [key, descriptor] of original)
      descriptor ? Object.defineProperty(globalThis, key, descriptor) : delete globalThis[key]
  }
})
