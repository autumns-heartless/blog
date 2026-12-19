import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import { createResourceClient } from '../docs/ai-resources/resource-client.mjs'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const { parse, compileScript } = require('vue/compiler-sfc')

test('same-page source tabs, directory pagination, filters, explicit failure and iframe fallback work', async () => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/ai-resources/' })
  const originals = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  const vue = await import('vue')
  let app
  const calls = []
  let fail = false
  const compile = async (name, imports = {}) => {
    const source = await readFile(
      new URL(`../docs/ai-resources/${name}.vue`, import.meta.url),
      'utf8',
    )
    const { descriptor } = parse(source)
    const script = compileScript(descriptor, { id: 'portal-test', inlineTemplate: true }).content
    const { code } = await transformWithEsbuild(script, `${name}.ts`, {
      loader: 'ts',
      format: 'cjs',
    })
    const module = { exports: {} }
    const context = {
      module,
      exports: module.exports,
      window: dom.window,
      URL,
      URLSearchParams,
      AbortController,
      document: dom.window.document,
      console,
      setTimeout,
      clearTimeout,
      fetch: async (url) => {
        calls.push(new URL(url, 'https://example.test'))
        if (fail)
          return new Response(JSON.stringify({ error: '来源暂时不可用，请打开原站查看。' }), {
            status: 502,
          })
        return Response.json({
          source: 'skillhub',
          page: Number(calls.at(-1).searchParams.get('page')),
          hasNext: true,
          total: 42,
          fetchedAt: '2026-12-18T00:00:00Z',
          items: [
            {
              id: 'demo',
              name: 'Demo skill',
              sourceUrl: 'https://skillhub.cn/skills/demo',
              description: '生成测试用例',
              originalDescription: 'Generate regression test cases for a web application.',
              categoryLabels: ['测试生成'],
              metricLabel: '来源平台收藏',
              metricValue: 12,
            },
          ],
          notice: '按来源平台收藏数排序',
        })
      },
    }
    const client = createResourceClient({ fetchImpl: context.fetch })
    if (name !== 'ResourceSkeleton' && !imports['./ResourceSkeleton.vue'])
      imports['./ResourceSkeleton.vue'] = {
        default: await compile('ResourceSkeleton'),
        __esModule: true,
      }
    context.require = (id) =>
      id === 'vue' ? vue : id === './resource-client.mjs' ? { resourceClient: client } : imports[id]
    vm.runInNewContext(code, context)
    return module.exports.default
  }
  const flush = async () => {
    await new Promise((resolve) => setTimeout(resolve, 20))
    await vue.nextTick()
  }
  const button = (text) =>
    [...document.querySelectorAll('button')].find(
      (item) => item.getAttribute('aria-label') === text || item.textContent.trim() === text,
    )
  const click = async (text) => {
    assert.ok(button(text), text)
    button(text).click()
    await flush()
  }
  try {
    const Directory = await compile('ResourceDirectory')
    app = vue.createApp(Directory, { source: 'skillhub' })
    app.mount('#app')
    await flush()
    assert.match(document.body.textContent, /Demo skill/)
    assert.match(document.body.textContent, /来源平台收藏/)
    assert.equal(document.querySelector('h1'), null)
    assert.equal(
      document.querySelector('.directory-grid').classList.contains('directory-list'),
      true,
    )
    assert.equal(button('列表').getAttribute('aria-pressed'), 'true')
    const requestsBeforeLayoutChange = calls.length
    await click('卡片')
    assert.equal(
      document.querySelector('.directory-grid').classList.contains('directory-cards'),
      true,
    )
    assert.equal(button('卡片').getAttribute('aria-pressed'), 'true')
    assert.equal(calls.length, requestsBeforeLayoutChange, 'switching layout reuses loaded data')
    assert.match(document.querySelector('.card-description').textContent, /生成测试用例/)
    assert.match(document.querySelector('.original-description').textContent, /Generate regression/)
    await click('列表')
    assert.equal(
      document.querySelector('.directory-grid').classList.contains('directory-list'),
      true,
    )
    await click('下一页')
    assert.equal(calls.at(-1).searchParams.get('page'), '2')
    const input = document.querySelector('input')
    input.value = 'PRD'
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await vue.nextTick()
    document
      .querySelector('form')
      .dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true }))
    await flush()
    assert.equal(calls.at(-1).searchParams.get('q'), 'PRD')
    assert.equal(calls.at(-1).searchParams.get('page'), '1')
    fail = true
    await click('刷新')
    assert.match(document.body.textContent, /来源暂时不可用/)
    assert.equal(document.querySelectorAll('.directory-card').length, 1)
    assert.match(document.querySelector('.directory-feedback').textContent, /保留上次结果/)
    fail = false
    await click('重新读取')
    assert.equal(document.querySelectorAll('.directory-card').length, 1)
    app.unmount()
    app = vue.createApp(Directory, { source: 'agentskillshub' })
    app.mount('#app')
    await flush()
    assert.equal(calls.at(-1).searchParams.get('source'), 'agentskillshub')
    assert.equal(calls.at(-1).searchParams.get('category'), '全部')
    assert.match(document.querySelector('h2').textContent, /AgentSkillsHub 目录/)
    assert.match(document.querySelector('.directory-explainer').textContent, /独立 SKILL.md/)
    assert.match(
      document.querySelector('.directory-reading-bar').textContent,
      /按来源仓库 Star 排序/,
    )
    assert.match(document.body.textContent, /Jason Zhu/)
    assert.equal(
      document.querySelector('.directory-header a').href,
      'https://agentskillshub.top/?tab=explore',
    )
    app.unmount()
    const stub = { template: '<div class="stub">站点内容</div>' }
    const Portal = await compile('ResourcePortal', {
      './ResourceLeaderboard.vue': { __esModule: true, default: stub },
      './ResourceDirectory.vue': { __esModule: true, default: stub },
    })
    app = vue.createApp(Portal)
    app.mount('#app')
    await flush()
    assert.equal(document.querySelectorAll('.portal-tabs button').length, 6)
    assert.equal(document.documentElement.classList.contains('ai-resources-active'), true)
    await click('专注阅读')
    assert.equal(document.querySelector('.resource-portal').classList.contains('is-focused'), true)
    await click('退出专注阅读')
    assert.equal(document.querySelector('.resource-portal').classList.contains('is-focused'), false)
    assert.equal(document.querySelector('iframe'), null)
    await click('Vibe Coding 雷达')
    const iframe = document.querySelector('iframe')
    assert.ok(iframe.src.startsWith('https://radar.lyihub.com/skills.html'))
    assert.equal(iframe.getAttribute('referrerpolicy'), 'no-referrer')
    assert.match(document.querySelector('.radar-view').textContent, /打开原站/)
    await click('SkillHub')
    assert.equal(document.querySelector('iframe'), null)
    await click('Linkly AI')
    assert.equal(button('Linkly AI').getAttribute('aria-pressed'), 'true')
    assert.equal(document.querySelector('iframe'), null)
    await click('AgentSkillsHub')
    assert.equal(button('AgentSkillsHub').getAttribute('aria-pressed'), 'true')
    assert.equal(document.querySelector('iframe'), null)
    await click('本站榜单')
    assert.equal(button('本站榜单').getAttribute('aria-pressed'), 'true')
  } finally {
    app?.unmount()
    dom.window.close()
    for (const [key, value] of originals)
      value ? Object.defineProperty(globalThis, key, value) : delete globalThis[key]
  }
})
