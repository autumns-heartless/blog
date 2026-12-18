import assert from 'node:assert/strict'
import test, { after } from 'node:test'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import { filterPrompts } from '../docs/prompts/prompts.mjs'
import { prompts } from '../.private/personal-prompts/content.mjs'

const require = createRequire(import.meta.url)
const { parse, compileScript, compileStyle } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/prompts/' })
const previous = new Map()
for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
  previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
  Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
}
after(() => {
  dom.window.close()
  for (const [key, value] of previous) {
    if (value) Object.defineProperty(globalThis, key, value)
    else delete globalThis[key]
  }
})
const source = await readFile(new URL('../docs/prompts/PromptLibrary.vue', import.meta.url), 'utf8')
const { descriptor } = parse(source)

test('提示词目录元数据完整、标识唯一，原文包含全部实验条件及淘汰规则', () => {
  assert.equal(new Set(prompts.map((entry) => entry.id)).size, prompts.length)
  for (const entry of prompts) {
    assert.match(entry.id, /^[a-z0-9-]+$/)
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/)
    for (const key of ['title', 'category', 'summary', 'useWhen', 'result', 'prompt'])
      assert.ok(entry[key]?.trim(), key)
    assert.ok(entry.tags.length && entry.explanation.length)
  }
  const original = prompts.find((entry) => entry.id === 'agent-instruction-audit').prompt
  for (const text of [
    '字节大小',
    'linter、编译器检查',
    '中位数得分至少比较小的文本集高出 2 分',
    '各运行 3 次',
    'A：完整的当前指令/技能',
    'B：仅领域相关指令',
    'C：仅最简根目录指令（0 个技能/额外文档）',
    '哪些只是放在系统提示词里',
    '去掉分支名、SHA 和备注',
    '独立的评判模型',
    '而不是新的文字',
  ])
    assert.ok(original.includes(text), text)
  assert.doesNotMatch(original, /&#x20;|\\[.-]/)
})

test('搜索覆盖用途和正文，并与分类、标签交叉筛选，支持后续新增条目', () => {
  const fixture = [
    ...prompts,
    {
      ...prompts[0],
      id: 'writing',
      title: '写文章',
      category: '写作',
      tags: ['文章'],
      prompt: '起草文章',
      explanation: ['清晰表达'],
      useWhen: '写作时',
      result: '草稿',
      summary: '整理想法',
    },
  ]
  assert.equal(
    filterPrompts(fixture, {
      query: '  AGENTS.md  SKILLS  ',
      category: 'AI 编程',
      tag: '上下文精简',
    }).length,
    1,
  )
  assert.equal(filterPrompts(fixture, { query: '盲法消融' }).length, 1)
  assert.equal(filterPrompts(fixture, { query: '清晰表达', category: '写作' })[0].id, 'writing')
  assert.equal(filterPrompts(fixture, { category: '写作', tag: '工程质量' }).length, 0)
})

test('深色主题变量编译到组件本身，移动布局与减少动画规则保留', () => {
  const style = compileStyle({
    source: descriptor.styles[0].content,
    id: 'data-v-prompts',
    scoped: true,
  })
  assert.deepEqual(style.errors, [])
  assert.match(style.code, /\.dark \.prompt-library\s*\{[^}]*--prompt-soft:\s*#202b40/)
  assert.match(style.code, /max-width: 640px/)
  assert.match(style.code, /prefers-reduced-motion/)
})

test('SSR 默认不含私密正文，显式注入数据仍可输出原有展示', async () => {
  const vue = await import('vue')
  const { renderToString } = await import('vue/server-renderer')
  const script = compileScript(descriptor, {
    id: 'prompts-ssr',
    inlineTemplate: true,
    templateOptions: { ssr: true },
  }).content
  const { code } = await transformWithEsbuild(script, 'PromptLibrary.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require: (id) =>
      id === './prompts.mjs'
        ? { filterPrompts }
        : id.includes('useSiteSession')
        ? {
            siteSession: vue.reactive({ revision: 0 }),
            canAccess: () => true,
            ensureSession: async () => {},
            refreshSession: async () => {},
            authFetch: async () => {
              throw Error('fixture must not fetch')
            },
          }
        : id === 'vitepress'
        ? { withBase: (path) => path }
        : require(id),
    setTimeout,
    clearTimeout,
  })
  const publicHtml = await renderToString(vue.createSSRApp(module.exports.default))
  assert.doesNotMatch(publicHtml, /agent-instruction-audit|各运行 3 次|给 AI 的说明书做一次减法/)
  const html = await renderToString(vue.createSSRApp(module.exports.default, { entries: prompts }))
  assert.match(html, /给 AI 的说明书做一次减法/)
  assert.match(html, /它是用来干什么的/)
  assert.match(html, /id="agent-instruction-audit"/)
  assert.match(html, /<details/)
  assert.match(html, /各运行 3 次/)
  assert.doesNotMatch(html, /AuthGuard|登录后阅读/)
})

test('真实组件交互：展开原文、复制全文、失败提示、搜索空态与重置', async () => {
  let app
  let copied = ''
  let reject = false
  Object.defineProperty(dom.window.navigator, 'clipboard', {
    value: {
      writeText: async (value) => {
        if (reject) throw Error('denied')
        copied = value
      },
    },
  })
  try {
    const vue = require('vue')
    const script = compileScript(descriptor, { id: 'prompts-ui', inlineTemplate: true }).content
    const { code } = await transformWithEsbuild(script, 'PromptLibrary.ts', {
      loader: 'ts',
      format: 'cjs',
    })
    const module = { exports: {} }
    vm.runInNewContext(code, {
      module,
      exports: module.exports,
      require: (id) =>
        id === 'vue'
          ? vue
          : id.includes('useSiteSession')
          ? {
              siteSession: vue.reactive({ revision: 0 }),
              canAccess: () => true,
              ensureSession: async () => {},
              refreshSession: async () => {},
              authFetch: async () => {
                throw Error('fixture must not fetch')
              },
            }
          : id === 'vitepress'
          ? { withBase: (path) => path }
          : { prompts, filterPrompts },
      navigator: dom.window.navigator,
      setTimeout,
      clearTimeout,
    })
    app = vue.createApp(module.exports.default, { entries: prompts })
    app.mount('#app')
    const flush = async () => {
      await new Promise((resolve) => setImmediate(resolve))
      await vue.nextTick()
    }
    const el = (selector) => dom.window.document.querySelector(selector)
    el('summary').click()
    assert.equal(el('details').open, true)
    assert.equal(el('pre').textContent, prompts[0].prompt)
    el('.prompt-copy').click()
    await flush()
    assert.equal(copied, prompts[0].prompt)
    assert.match(el('[role="status"]').textContent, /已复制完整提示词/)
    reject = true
    el('.prompt-copy').click()
    await flush()
    assert.match(el('[role="alert"]').textContent, /手动复制/)
    el('input').value = '找不到的提示词'
    el('input').dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await flush()
    assert.equal(el('article'), null)
    assert.match(el('.prompt-empty').textContent, /还没有匹配/)
    el('.prompt-empty button').click()
    await flush()
    assert.ok(el('article'))
    assert.equal(el('input').value, '')
    const tag = [...dom.window.document.querySelectorAll('.prompt-filter-tags button')].find(
      (item) => item.textContent === 'Skills',
    )
    tag.click()
    await flush()
    assert.equal(tag.getAttribute('aria-pressed'), 'true')
    tag.click()
    await flush()
    assert.equal(tag.getAttribute('aria-pressed'), 'false')
  } finally {
    app?.unmount()
  }
})

test('受保护精选加载后可阅读，退出清空且旧响应不能回填', async () => {
  const vue = require('vue')
  const session = vue.reactive({ revision: 0, allowed: true })
  const pending = []
  const script = compileScript(descriptor, { id: 'prompts-session', inlineTemplate: true }).content
  const { code } = await transformWithEsbuild(script, 'PromptLibrary.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  const flush = async () => {
    await new Promise((resolve) => setImmediate(resolve))
    await vue.nextTick()
  }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require: (id) =>
      id === 'vue'
        ? vue
        : id === 'vitepress'
        ? { withBase: (path) => path }
        : id.includes('useSiteSession')
        ? {
            siteSession: session,
            canAccess: () => session.allowed,
            ensureSession: async () => {},
            refreshSession: async () => {},
            authFetch: (url, options) =>
              new Promise((resolve) => pending.push({ url, options, resolve })),
          }
        : { filterPrompts },
    AbortController,
    setTimeout,
    clearTimeout,
    navigator: dom.window.navigator,
  })
  const app = vue.createApp(module.exports.default)
  try {
    app.mount('#app')
    await flush()
    assert.equal(pending.length, 1)
    assert.match(pending[0].url, /personal-prompts$/)
    session.allowed = false
    session.revision++
    assert.equal(pending[0].options.signal.aborted, true)
    pending[0].resolve({ ok: true, status: 200, json: async () => ({ entries: prompts }) })
    await flush()
    assert.equal(dom.window.document.querySelector('article'), null)
    session.allowed = true
    session.revision++
    pending[1].resolve({ ok: true, status: 200, json: async () => ({ entries: prompts }) })
    await flush()
    assert.match(
      dom.window.document.querySelector('article').textContent,
      /给 AI 的说明书做一次减法/,
    )
    session.allowed = false
    session.revision++
    await flush()
    assert.equal(dom.window.document.querySelector('article'), null)
  } finally {
    app.unmount()
  }
})
