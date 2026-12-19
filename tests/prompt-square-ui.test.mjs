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
const session = vue.reactive({
  status: 'authenticated',
  role: 'friend',
  revision: 1,
  permissions: ['prompts:read'],
})
const source = await readFile(new URL('../docs/prompts/PromptSquare.vue', import.meta.url), 'utf8')
const { descriptor } = parse(source)
const fixtures = Array.from({ length: 25 }, (_, index) => ({
  id: `fixture-${index}`,
  title: index === 24 ? 'Untranslated prompt' : `中文示例${index}`,
  category: index % 2 ? '写作' : '编程',
  tags: ['示例'],
  date: '2026-12-18',
  summary: '用途说明',
  type: index === 24 ? 'IMAGE' : 'TEXT',
  translationStatus: index === 24 ? 'pending' : 'translated',
  prompt: `请完成第 ${index} 项任务。\n保留 <literal> 文字。`,
  originalPrompt: `Please finish task ${index}. Keep <literal> intact.`,
  explanation: ['整理完整的需求。'],
  useWhen: '开始任务前',
  result: '完整报告',
  inputs: ['目标'],
  source: {
    title: `Source ${index}`,
    url: `https://prompts.chat/prompts/fixture-${index}`,
    author: 'Author',
    votes: 25 - index,
  },
}))
const metadata = {
  lastSyncedAt: '2026-12-18T09:00:00.000Z',
  total: 25,
  translated: 24,
  pending: 1,
  status: 'ready',
  translationConfigured: false,
}
const summaries = fixtures.map(
  ({ prompt, originalPrompt, explanation, useWhen, result, inputs, ...entry }) => entry,
)
const requests = []
const json = (value, status = 200) =>
  Promise.resolve(
    new Response(JSON.stringify(value), {
      status,
      headers: { 'content-type': 'application/json' },
    }),
  )
function defaultFetch(raw) {
  const url = new URL(raw, 'https://example.test')
  const id = url.searchParams.get('id')
  if (id) return json({ entry: fixtures.find((e) => e.id === id), sync: metadata })
  let matches = summaries
  const q = url.searchParams.get('q')
  if (q) matches = matches.filter((e) => e.title.includes(q))
  const category = url.searchParams.get('category')
  if (category) matches = matches.filter((e) => e.category === category)
  const type = url.searchParams.get('type')
  if (type) matches = matches.filter((e) => e.type === type)
  const translated = url.searchParams.get('translated')
  if (translated) matches = matches.filter((e) => e.translationStatus === translated)
  const page = Number(url.searchParams.get('page') || 1)
  const pageSize = Number(url.searchParams.get('pageSize') || 12)
  return json({
    entries: matches.slice((page - 1) * pageSize, page * pageSize),
    total: matches.length,
    page,
    pageSize,
    totalPages: Math.ceil(matches.length / pageSize),
    categories: [
      { value: '编程', label: '编程', count: 13 },
      { value: '写作', label: '写作', count: 12 },
    ],
    types: [
      { value: 'TEXT', label: '文本', count: 24 },
      { value: 'IMAGE', label: '图片', count: 1 },
    ],
    sync: metadata,
  })
}
let fetchHandler = defaultFetch
let clipboard = ''
let denyCopy = false
Object.defineProperty(dom.window.navigator, 'clipboard', {
  configurable: true,
  value: {
    writeText: async (value) => {
      if (denyCopy) throw Error('denied')
      clipboard = value
    },
  },
})
async function component(ssr = false) {
  const script = compileScript(descriptor, {
    id: 'square-api',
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
    require: (id) =>
      id === 'vitepress'
        ? { withBase: (path) => `/blog${path}` }
        : id.includes('useSiteSession')
        ? {
            siteSession: session,
            ensureSession: async () => {},
            canAccess: (permission) => session.permissions.includes(permission),
            authFetch: (...args) => {
              requests.push(args)
              return fetchHandler(...args)
            },
          }
        : require(id),
    setTimeout,
    clearTimeout,
    URL,
    URLSearchParams,
    AbortController,
    fetch: (...args) => {
      requests.push(args)
      return fetchHandler(...args)
    },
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
  for (let i = 0; i < 4; i++) {
    await new Promise((resolve) => setImmediate(resolve))
    await vue.nextTick()
  }
}
const waitQuery = async () => {
  await new Promise((resolve) => setTimeout(resolve, 330))
  await flush()
}
const el = (selector) => dom.window.document.querySelector(selector)
const all = (selector) => [...dom.window.document.querySelectorAll(selector)]
async function mount(handler = defaultFetch, hash = '') {
  requests.length = 0
  fetchHandler = handler
  clipboard = ''
  denyCopy = false
  dom.window.history.replaceState(null, '', '/prompts/explore/' + hash)
  el('#app').innerHTML = ''
  session.status = 'authenticated'
  session.role = 'friend'
  session.permissions = ['prompts:read']
  session.revision++
  const content = await component()
  const app = vue.createApp({
    setup: () => () =>
      session.permissions.includes('prompts:read')
        ? vue.h(content)
        : vue.h('p', '请登录后查看此内容。'),
  })
  app.mount('#app')
  await flush()
  return app
}
async function input(selector, value, event = 'input') {
  el(selector).value = value
  el(selector).dispatchEvent(new dom.window.Event(event, { bubbles: true }))
  await flush()
}
async function expand(selector = '.square-detail') {
  el(selector).open = true
  el(selector).dispatchEvent(new dom.window.Event('toggle'))
  await flush()
}

test('SSR 只输出加载入口，不请求接口或打包提示词全文', async () => {
  requests.length = 0
  const { renderToString } = require('vue/server-renderer')
  const html = await renderToString(vue.createSSRApp(await component(true)))
  assert.equal(requests.length, 0)
  assert.doesNotMatch(source, /external-prompts|prompts-chat\.mjs/)
  assert.doesNotMatch(html, /中文示例|Please finish|Source 0/)
  assert.match(html, /正在查找提示词/)
  assert.match(html, /\/blog\/prompts\//)
})

test('列表仅取一页，加载更多向接口请求下一页，筛选使用服务端参数', async () => {
  const app = await mount()
  try {
    assert.equal(all('article').length, 12)
    assert.equal(requests.length, 1)
    assert.equal(new URL(requests[0][0], 'https://example.test').searchParams.get('pageSize'), '12')
    assert.equal(all('.square-full-text').length, 0)
    el('.square-load button').click()
    await flush()
    assert.equal(all('article').length, 24)
    assert.equal(new URL(requests[1][0], 'https://example.test').searchParams.get('page'), '2')
    await input('select[aria-label="内容类型"]', 'IMAGE', 'change')
    assert.equal(all('article').length, 1)
    assert.match(el('article').textContent, /待翻译/)
    const check = el('input[type="checkbox"]')
    check.checked = true
    check.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
    await flush()
    assert.equal(
      new URL(requests.at(-1)[0], 'https://example.test').searchParams.get('translated'),
      'translated',
    )
    assert.equal(all('article').length, 0)
    assert.match(el('.square-empty').textContent, /没有找到/)
    el('.square-empty button').click()
    await flush()
    assert.equal(all('article').length, 12)
  } finally {
    app.unmount()
  }
})

test('正文只在展开或复制时读取，中文复制完整并缓存，原文安全转义', async () => {
  const app = await mount()
  try {
    assert.equal(requests.filter(([url]) => url.includes('?id=')).length, 0)
    await expand()
    assert.equal(requests.filter(([url]) => url.includes('?id=')).length, 1)
    assert.equal(el('.square-full-text').textContent, fixtures[0].prompt)
    assert.equal(el('literal'), null)
    el('.square-original summary').click()
    await flush()
    assert.equal(el('.square-original pre').textContent, fixtures[0].originalPrompt)
    el('.square-copy').click()
    await flush()
    assert.equal(clipboard, fixtures[0].prompt)
    assert.equal(requests.filter(([url]) => url.includes('?id=')).length, 1)
    assert.match(el('.square-feedback').textContent, /已复制完整中文/)
    denyCopy = true
    el('.square-copy').click()
    await flush()
    assert.match(el('.square-error').textContent, /手动复制/)
  } finally {
    app.unmount()
  }
})

test('待翻译条目复制原文，深链接可打开列表以外的条目', async () => {
  const app = await mount(defaultFetch, '#fixture-24')
  try {
    const entry = el('#fixture-24')
    assert.ok(entry)
    assert.equal(entry.querySelector('details').open, true)
    assert.equal(entry.querySelector('.square-full-text').textContent, fixtures[24].originalPrompt)
    assert.match(entry.textContent, /待翻译/)
    entry.querySelector('.square-copy').click()
    await flush()
    assert.equal(clipboard, fixtures[24].originalPrompt)
    assert.match(entry.querySelector('[role="status"]').textContent, /尚未翻译/)
  } finally {
    app.unmount()
  }
})

test('输入期间隐藏旧筛选结果，较慢的旧请求不能覆盖新结果', async () => {
  let releaseOld
  const app = await mount((url, options) => {
    const q = new URL(url, 'https://example.test').searchParams.get('q')
    if (q === '旧')
      return new Promise((resolve) => {
        releaseOld = resolve
      })
    if (q === '中文示例2') return defaultFetch(url, options)
    return defaultFetch(url, options)
  })
  try {
    await input('input[type="search"]', '旧')
    assert.equal(all('article').length, 0)
    await waitQuery()
    assert.ok(releaseOld)
    await input('input[type="search"]', '中文示例2')
    await waitQuery()
    const before = all('article h3').map((e) => e.textContent)
    assert.ok(before.every((text) => text.includes('中文示例2')))
    releaseOld(
      new Response(
        JSON.stringify({
          entries: [summaries[0]],
          total: 1,
          page: 1,
          totalPages: 1,
          categories: [],
          types: [],
          sync: metadata,
        }),
      ),
    )
    await flush()
    assert.deepEqual(
      all('article h3').map((e) => e.textContent),
      before,
    )
  } finally {
    app.unmount()
  }
})

test('首次失败、下一页失败和正文失败均可重试，已加载页不丢失', async () => {
  let listFails = true,
    moreFails = true,
    detailFails = true
  const app = await mount((url, options) => {
    const params = new URL(url, 'https://example.test').searchParams
    if (params.get('id') && detailFails) return json({}, 503)
    if (params.get('page') === '2' && moreFails) return json({}, 503)
    if (!params.get('id') && listFails) return json({}, 503)
    return defaultFetch(url, options)
  })
  try {
    assert.match(el('.square-state[role="alert"]').textContent, /暂时无法加载/)
    listFails = false
    el('.square-state button').click()
    await flush()
    assert.equal(all('article').length, 12)
    el('.square-load button').click()
    await flush()
    assert.equal(all('article').length, 12)
    assert.match(el('.square-load').textContent, /重试下一页/)
    moreFails = false
    el('.square-load button').click()
    await flush()
    assert.equal(all('article').length, 24)
    await expand()
    assert.match(el('.square-detail-state').textContent, /重试/)
    detailFails = false
    el('.square-detail-state button').click()
    await flush()
    assert.equal(el('.square-full-text').textContent, fixtures[0].prompt)
  } finally {
    app.unmount()
  }
})

test('显示完整同步时间和翻译状态，CSS 保留明暗主题、手机单列和键盘焦点', async () => {
  const app = await mount()
  try {
    assert.match(el('.square-sync').textContent, /2026/)
    assert.match(el('.square-sync').textContent, /1 条待翻译/)
    assert.match(el('.square-catalog-heading').textContent, /25 条公开资源/)
    const style = compileStyle({
      source: descriptor.styles[0].content,
      id: 'data-v-square',
      scoped: true,
    })
    assert.deepEqual(style.errors, [])
    assert.match(style.code, /\.dark \.prompt-square\s*\{/)
    assert.match(style.code, /max-width: 640px/)
    assert.match(style.code, /grid-template-columns: 1fr;/)
    assert.match(style.code, /focus-visible/)
    assert.match(style.code, /prefers-reduced-motion/)
  } finally {
    app.unmount()
  }
})

test('页面权限门在退出时卸载广场，晚到正文不会恢复且请求被取消', async () => {
  let release, signal
  const app = await mount((url, options) => {
    if (new URL(url, 'https://example.test').searchParams.has('id')) {
      signal = options.signal
      return new Promise((resolve) => {
        release = resolve
      })
    }
    return defaultFetch(url, options)
  })
  try {
    await expand()
    assert.ok(release)
    session.permissions = []
    session.status = 'guest'
    session.revision++
    await flush()
    assert.equal(signal.aborted, true)
    assert.equal(all('article').length, 0)
    release(new Response(JSON.stringify({ entry: fixtures[0], sync: metadata })))
    await flush()
    assert.equal(all('.square-full-text').length, 0)
    assert.doesNotMatch(el('#app').textContent, /请完成第 0 项任务/)
  } finally {
    app.unmount()
  }
})
