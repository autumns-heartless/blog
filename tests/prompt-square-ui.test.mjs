import assert from 'node:assert/strict'
import test, { after } from 'node:test'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'

const require = createRequire(import.meta.url)
const { parse, compileScript, compileStyle } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/prompts/explore/' })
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

const vue = require('vue')
const source = await readFile(new URL('../docs/prompts/PromptSquare.vue', import.meta.url), 'utf8')
const { descriptor } = parse(source)
const fixture = Array.from({ length: 25 }, (_, index) => ({
  id: `fixture-${index}`,
  title: index === 0 ? '最后一个标题' : `示例${String(index).padStart(2, '0')}`,
  category: index % 2 ? '写作表达' : '设计创意',
  tags: [index % 3 ? '整理' : '规划', `标签${index + 1}`],
  date: '2026-12-18',
  summary: index === 24 ? '搜索尾部专有词' : '把需求转成清晰结果',
  explanation: ['把复杂需求拆清楚。'],
  useWhen: '准备项目时',
  result: '完整方案',
  inputs: ['项目目标'],
  prompt: `请完成第 ${index} 项任务。\n\n输入：[项目目标]\n保留 <literal> 原文，不执行 HTML。`,
  originalPrompt: `Please finish task ${index}. Keep <literal> intact.`,
  source: {
    title: `Source ${index}`,
    url: `https://prompts.chat/prompts/fixture-${index}`,
    author: 'Example author',
    votes: 25 - index,
  },
}))

// Isolate component behavior from the source catalog. Catalog tests cover its
// real search implementation; this stub exposes the same public contract.
const externalPrompts = fixture
const externalPromptCategories = ['设计创意', '写作表达']
function filterExternalPrompts(entries, { query, category, tag }) {
  return entries.filter(
    (entry) =>
      (!query || `${entry.title} ${entry.summary}`.includes(query)) &&
      (!category || entry.category === category) &&
      (!tag || entry.tags.includes(tag)),
  )
}

async function makeComponent(ssr = false) {
  const script = compileScript(descriptor, {
    id: 'prompt-square-test',
    inlineTemplate: true,
    templateOptions: { ssr },
  }).content
  const { code } = await transformWithEsbuild(script, 'PromptSquare.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  const context = {
    module,
    exports: module.exports,
    require: (id) => {
      if (id === './external-prompts.mjs')
        return { externalPrompts, filterExternalPrompts, externalPromptCategories }
      if (id === 'vitepress') return { withBase: (path) => `/blog${path}` }
      return require(id)
    },
    setTimeout,
    clearTimeout,
  }
  if (!ssr)
    Object.assign(context, {
      window: dom.window,
      document: dom.window.document,
      navigator: dom.window.navigator,
    })
  vm.runInNewContext(code, context)
  return module.exports.default
}

const flush = async () => {
  await new Promise((resolve) => setImmediate(resolve))
  await vue.nextTick()
}
const el = (selector) => dom.window.document.querySelector(selector)
const all = (selector) => [...dom.window.document.querySelectorAll(selector)]
const input = async (selector, value, event = 'input') => {
  el(selector).value = value
  el(selector).dispatchEvent(new dom.window.Event(event, { bubbles: true }))
  await flush()
}

test('广场 SSR 独立于精选，按 12 条输出且正文转义，支持站点子路径', async () => {
  const { renderToString } = require('vue/server-renderer')
  const html = await renderToString(
    vue.createSSRApp(await makeComponent(true), { entries: fixture }),
  )
  const page = new JSDOM(html).window.document
  assert.equal(page.querySelectorAll('article').length, 12)
  assert.match(page.querySelector('h1').textContent, /提示词广场/)
  assert.match(html, /不会自动加入收藏/)
  assert.equal(page.querySelector('.square-libraries a').getAttribute('href'), '/blog/prompts/')
  assert.equal(
    page.querySelector('[aria-current="page"]').getAttribute('href'),
    '/blog/prompts/explore/',
  )
  assert.ok(
    page.querySelector('.square-source a').getAttribute('href').startsWith('https://prompts.chat/'),
  )
  assert.match(page.querySelector('.square-original pre').textContent, /Keep <literal> intact/)
  assert.match(page.querySelector('.square-source time').textContent, /收录于 2026-12-18/)
  assert.equal(page.querySelector('literal'), null)
  assert.doesNotMatch(html, /登录后阅读|agent-instruction-audit/)
})

test('组件实际交互：更多、组合筛选、空态清除与标题排序', async () => {
  const app = vue.createApp(await makeComponent(), { entries: fixture })
  app.mount('#app')
  try {
    await flush()
    assert.equal(all('article').length, 12)
    assert.equal(el('article').id, 'fixture-0')
    el('.square-load button').click()
    await flush()
    assert.equal(all('article').length, 24)
    await input('input[type="search"]', '尾部专有词')
    assert.equal(all('article').length, 1)
    assert.equal(el('article').id, 'fixture-24')
    await input('select[aria-label="按分类筛选"]', '写作表达', 'change')
    assert.equal(all('article').length, 0)
    assert.match(el('.square-empty').textContent, /没有找到匹配/)
    el('.square-empty button').click()
    await flush()
    assert.equal(all('article').length, 12)
    assert.equal(el('input').value, '')
    const tag = all('.square-tags button').find((button) => button.textContent === '规划')
    tag.click()
    await flush()
    assert.equal(tag.getAttribute('aria-pressed'), 'true')
    assert.ok(all('article').every((article) => Number(article.id.split('-')[1]) % 3 === 0))
    tag.click()
    await flush()
    await input('select[aria-label="排序方式"]', 'title', 'change')
    assert.equal(
      el('article').id,
      [...fixture].sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))[0].id,
    )
  } finally {
    app.unmount()
  }
})

test('展开中文与英文，复制始终使用完整中文，拒绝剪贴板时给出手动操作', async () => {
  let copied = ''
  let reject = false
  Object.defineProperty(dom.window.navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: async (value) => {
        if (reject) throw Error('denied')
        copied = value
      },
    },
  })
  const app = vue.createApp(await makeComponent(), { entries: fixture })
  app.mount('#app')
  try {
    await flush()
    el('.square-detail > summary').click()
    assert.equal(el('.square-detail').open, true)
    assert.equal(el('.square-prompt > pre').textContent, fixture[0].prompt)
    el('.square-original summary').click()
    assert.equal(el('.square-original').open, true)
    assert.equal(el('.square-original pre').textContent, fixture[0].originalPrompt)
    el('.square-copy').click()
    await flush()
    assert.equal(copied, fixture[0].prompt)
    assert.match(el('.square-feedback').textContent, /已复制完整中文/)
    reject = true
    el('.square-copy').click()
    await flush()
    assert.match(el('[role="alert"]').textContent, /手动复制/)
    assert.equal(all('.square-feedback').length, 1)
  } finally {
    app.unmount()
  }
})

test('尾部条目直达链接会自动加载并展开，不被默认分页隐藏', async () => {
  dom.window.history.replaceState(null, '', '#fixture-24')
  const app = vue.createApp(await makeComponent(), { entries: fixture })
  app.mount('#app')
  try {
    await flush()
    assert.equal(all('article').length, 25)
    assert.equal(el('#fixture-24 .square-detail').open, true)
    assert.equal(el('.square-load'), null)
  } finally {
    app.unmount()
    dom.window.history.replaceState(null, '', '/prompts/explore/')
  }
})

test('标签默认最多显示 12 个，展开选择尾部标签后收起仍保留当前选项', async () => {
  const app = vue.createApp(await makeComponent(), { entries: fixture })
  app.mount('#app')
  try {
    await flush()
    assert.equal(all('.square-tag-option').length, 12)
    assert.equal(el('.square-tags-toggle').getAttribute('aria-expanded'), 'false')
    el('.square-tags-toggle').click()
    await flush()
    assert.equal(all('.square-tag-option').length, 27)
    assert.equal(el('.square-tags-toggle').getAttribute('aria-expanded'), 'true')
    all('.square-tag-option')
      .find((button) => button.textContent === '标签25')
      .click()
    await flush()
    assert.equal(el('article').id, 'fixture-24')
    el('.square-tags-toggle').click()
    await flush()
    assert.equal(all('.square-tag-option').length, 12)
    const selected = el('.square-tag-option[aria-pressed="true"]')
    assert.equal(selected.textContent, '标签25')
    assert.equal(el('.square-tags-toggle').getAttribute('aria-expanded'), 'false')
  } finally {
    app.unmount()
  }
})

test('深色变量作用于广场，窄屏正文单列，保留键盘焦点与减少动画', () => {
  const style = compileStyle({
    source: descriptor.styles[0].content,
    id: 'data-v-square',
    scoped: true,
  })
  assert.deepEqual(style.errors, [])
  assert.match(style.code, /\.dark \.prompt-square\s*\{[^}]*--square-accent:\s*#9abaff/)
  assert.match(style.code, /max-width: 640px/)
  assert.match(style.code, /grid-template-columns: 1fr;/)
  assert.match(style.code, /focus-visible/)
  assert.match(style.code, /prefers-reduced-motion/)
})
