import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import { createResourceClient } from '../docs/ai-resources/resource-client.mjs'
import * as model from '../docs/ai-resources/resource-model.mjs'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const { parse, compileScript } = require('vue/compiler-sfc')
const fetchedAt = '2026-12-19T00:00:00Z'

function directory(name) {
  return {
    items: [
      {
        id: name,
        name,
        sourceUrl: `https://example.com/${encodeURIComponent(name)}`,
        description: '生成测试用例',
        categoryLabels: ['测试'],
        metricLabel: '仓库 Star',
        metricValue: 12,
      },
    ],
    fetchedAt,
    page: 1,
    hasNext: false,
    total: 1,
    stale: false,
  }
}

function board(name) {
  return {
    resources: [
      {
        id: 'skill:demo/vue',
        type: 'skill',
        name,
        categories: ['前端开发'],
        summary: '编写 Vue 页面',
        repository: 'https://github.com/demo/vue',
        stars: 20,
      },
    ],
    fetchedAt,
    refreshIntervalSeconds: 60,
    warnings: [],
    sources: [],
    boards: { plugin: 0, mcp: 0, skills: { 前端开发: 1 } },
    stale: false,
    partial: false,
  }
}

test('mounted resource views handle loading, cache reuse, request races and deactivation', async (context) => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/ai-resources/' })
  const originals = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  Object.defineProperty(dom.window.document, 'hidden', { value: false, configurable: true })
  const vue = await import('vue')
  const flush = async () => {
    for (let i = 0; i < 10; i++) {
      await Promise.resolve()
      await vue.nextTick()
    }
  }
  async function compile(name, imports = {}) {
    const source = await readFile(
      new URL(`../docs/ai-resources/${name}.vue`, import.meta.url),
      'utf8',
    )
    const compiled = compileScript(parse(source).descriptor, {
      id: name,
      inlineTemplate: true,
    }).content
    const { code } = await transformWithEsbuild(compiled, `${name}.ts`, {
      loader: 'ts',
      format: 'cjs',
    })
    const module = { exports: {} }
    vm.runInNewContext(code, {
      module,
      exports: module.exports,
      require: (id) => (id === 'vue' ? vue : imports[id]),
      window: dom.window,
      document: dom.window.document,
      URL,
      URLSearchParams,
      AbortController,
      console,
      setTimeout,
      clearTimeout,
    })
    return module.exports.default
  }
  const Skeleton = await compile('ResourceSkeleton')
  async function harness() {
    const calls = []
    const client = createResourceClient({
      fetchImpl: (url, options) =>
        new Promise((resolve) => {
          calls.push({
            url,
            signal: options.signal,
            respond: (data) => resolve(Response.json(data)),
          })
        }),
    })
    const imports = {
      './resource-client.mjs': { resourceClient: client },
      './resource-model.mjs': model,
      './ResourceSkeleton.vue': { __esModule: true, default: Skeleton },
    }
    const Directory = await compile('ResourceDirectory', imports)
    const Leaderboard = await compile('ResourceLeaderboard', imports)
    let app
    return {
      calls,
      client,
      Directory,
      Leaderboard,
      mount(component, props) {
        document.body.innerHTML = '<div id="app"></div>'
        app = vue.createApp(component, props)
        app.mount('#app')
      },
      async close() {
        app?.unmount()
        client.clear()
        for (const call of calls) call.respond(directory('discarded'))
        await flush()
      },
    }
  }
  const button = (selector, text) =>
    [...document.querySelectorAll(selector)].find(
      (node) => node.textContent.trim() === text || node.getAttribute('aria-label') === text,
    )
  async function click(selector, text) {
    const target = button(selector, text)
    assert.ok(target, text)
    target.click()
    await flush()
  }
  async function search(value) {
    const input = document.querySelector('.query-field input')
    input.value = value
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await vue.nextTick()
    document
      .querySelector('.directory-filters')
      .dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true }))
    await flush()
  }
  try {
    await context.test(
      'directory skeleton follows layout, refresh retains cards, and query races cannot replace new results',
      async () => {
        const h = await harness()
        try {
          h.mount(h.Directory, { source: 'agentskillshub' })
          await flush()
          assert.equal(h.calls.length, 1)
          assert.ok(document.querySelector('.resource-skeleton.skeleton-list'))
          assert.equal(
            document.querySelector('.resource-skeleton').getAttribute('aria-busy'),
            'true',
          )
          await click('.directory-view-toggle button', '卡片')
          assert.ok(document.querySelector('.resource-skeleton.skeleton-cards'))
          assert.equal(h.calls.length, 1)
          h.calls[0].respond(directory('Original result'))
          await flush()
          assert.equal(document.querySelector('.resource-skeleton'), null)
          assert.ok(document.querySelector('.directory-grid.directory-cards'))
          await click('.directory-actions button', '刷新')
          assert.equal(h.calls.length, 2)
          assert.match(document.querySelector('.directory-card').textContent, /Original result/)
          assert.equal(
            document.querySelector('.directory-results').getAttribute('aria-busy'),
            'true',
          )
          assert.equal(document.querySelector('.resource-skeleton'), null)
          await search('')
          assert.equal(h.calls.length, 2, 'duplicate query joins the current request')
          h.calls[1].respond(directory('Fresh result'))
          await flush()
          await search('slow')
          const slow = h.calls.at(-1)
          await search('fast')
          const fast = h.calls.at(-1)
          assert.equal(slow.signal.aborted, true)
          fast.respond(directory('Fast result'))
          await flush()
          slow.respond(directory('Obsolete result'))
          await flush()
          assert.match(document.querySelector('.directory-card').textContent, /Fast result/)
          assert.doesNotMatch(document.body.textContent, /Obsolete result/)
          const count = h.calls.length
          await search('')
          assert.match(document.querySelector('.directory-card').textContent, /Fresh result/)
          assert.equal(h.calls.length, count, 'returning to a cached query does not refetch')
          await search('')
          assert.equal(h.calls.length, count)
        } finally {
          await h.close()
        }
      },
    )

    await context.test(
      'leaderboard shows matching skeleton then retains fast snapshot while the live request waits',
      async () => {
        const h = await harness()
        try {
          h.mount(h.Leaderboard)
          await flush()
          assert.equal(h.calls[0].url, '/api/ai-resources?cached=1')
          assert.ok(document.querySelector('.skeleton-leaderboard.skeleton-list'))
          await click('.view-toggle button', '卡片')
          assert.ok(document.querySelector('.skeleton-leaderboard.skeleton-cards'))
          h.calls[0].respond(board('Snapshot result'))
          await flush()
          assert.equal(h.calls[1].url, '/api/ai-resources')
          assert.match(document.querySelector('.resource-row').textContent, /Snapshot result/)
          assert.equal(document.querySelector('.resource-skeleton'), null)
          assert.equal(document.querySelector('.resource-list').getAttribute('aria-busy'), 'true')
          h.calls[1].respond(board('Live result'))
          await flush()
          await click('.refresh-button', '刷新榜单')
          assert.equal(h.calls.length, 3)
          assert.match(document.querySelector('.resource-row').textContent, /Live result/)
          h.calls[2].respond(board('Updated result'))
          await flush()
          assert.match(document.querySelector('.resource-row').textContent, /Updated result/)
        } finally {
          await h.close()
        }
      },
    )

    await context.test(
      'portal deactivation aborts hidden waits and reactivation starts fresh without losing cached tabs',
      async () => {
        const h = await harness()
        try {
          const Portal = await compile('ResourcePortal', {
            './resource-client.mjs': { resourceClient: h.client },
            './ResourceDirectory.vue': { __esModule: true, default: h.Directory },
            './ResourceLeaderboard.vue': { __esModule: true, default: h.Leaderboard },
          })
          h.mount(Portal)
          await flush()
          h.calls[0].respond(board('Board snapshot'))
          await flush()
          h.calls[1].respond(board('Board live'))
          await flush()
          await click('.portal-tabs button', 'SkillHub')
          h.calls.at(-1).respond(directory('Remembered SkillHub result'))
          await flush()
          await click('.portal-tabs button', 'AgentSkillsHub')
          const obsolete = h.calls.at(-1)
          assert.ok(document.querySelector('.directory-view .resource-skeleton'))
          await click('.portal-tabs button', 'SkillHub')
          assert.equal(obsolete.signal.aborted, true)
          const count = h.calls.length
          obsolete.respond(directory('Late hidden result'))
          await flush()
          assert.equal(h.calls.length, count)
          assert.match(
            document.querySelector('.directory-card').textContent,
            /Remembered SkillHub result/,
          )
          assert.doesNotMatch(document.body.textContent, /Late hidden result/)
          await click('.portal-tabs button', 'AgentSkillsHub')
          assert.equal(h.calls.length, count + 1, 'aborted work is not reused as a valid request')
          assert.notEqual(h.calls.at(-1), obsolete)
          h.calls.at(-1).respond(directory('Current AgentSkillsHub result'))
          await flush()
          assert.match(
            document.querySelector('.directory-card').textContent,
            /Current AgentSkillsHub result/,
          )
          const finalCount = h.calls.length
          await click('.portal-tabs button', '本站榜单')
          assert.equal(h.calls.length, finalCount)
          assert.match(document.querySelector('.resource-row').textContent, /Board live/)
        } finally {
          await h.close()
        }
      },
    )
  } finally {
    dom.window.close()
    for (const [key, descriptor] of originals)
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else delete globalThis[key]
  }
})
