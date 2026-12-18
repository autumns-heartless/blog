import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import vm from 'node:vm'
import * as vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { compileStyle, parse } from 'vue/compiler-sfc'

const { transformWithEsbuild } = createRequire(import.meta.resolve('vitepress'))('vite')

const source = readFileSync(
  new URL('../docs/.vitepress/theme/components/Tag.vue', import.meta.url),
  'utf8',
)
const { code: script } = await transformWithEsbuild(
  source.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1].replace(/^import .*$/gm, ''),
  'Tag.ts',
)
const articles = [
  { title: 'older', path: 'older', date: '2024/01/01', tags: ['项目依赖', 'Git'] },
  { title: 'newer', path: 'newer', date: '2025/01/01', tags: ['项目依赖'] },
  { title: 'symbols', path: 'symbols', date: '2025/02/01', tags: ['A&B + C#中文', '%47it'] },
].map((entry) => ({
  ...entry,
  id: entry.path,
  href: '/' + entry.path,
  category: '示例',
  dateSource: 'frontmatter',
}))

function mount(
  href = 'http://localhost/blog/tag/',
  { ssr = false, payload = { entries: articles }, state = 'loading' } = {},
) {
  let url = new URL(href)
  const writes = []
  const listeners = new Map()
  const mounted = []
  const unmounted = []
  const originalHook = () => {
    router.hookCalls++
  }
  const router = { onAfterRouteChange: originalHook, hookCalls: 0 }
  const data = vue.shallowRef(payload)
  let signIns = 0
  let loads = 0
  const window = {
    get location() {
      return url
    },
    history: {
      state: { scrollPosition: 123 },
      pushState(state, _, next) {
        writes.push({ state, url: next })
        url = new URL(next, url)
      },
    },
    addEventListener(name, fn) {
      listeners.set(name, fn)
    },
    removeEventListener(name, fn) {
      if (listeners.get(name) === fn) listeners.delete(name)
    },
  }
  const context = vm.createContext({
    ...vue,
    URL,
    URLSearchParams,
    useContentIndex: () => ({
      data,
      state: vue.ref(state),
      slow: vue.ref(false),
      errorMessage: vue.ref('fixture error'),
      signIn: () => signIns++,
      load: () => loads++,
    }),
    withBase: (path) => '/blog' + path,
    ...(ssr ? {} : { window }),
    useRouter: () => router,
    onMounted: (fn) => mounted.push(fn),
    onBeforeUnmount: (fn) => unmounted.push(fn),
  })
  vm.runInContext(
    `${script}\nglobalThis.component = {
    get selected() { return selectTag.value },
    get grouped() { return tags.value },
    get invalid() { return typeof invalidTag !== 'undefined' && invalidTag.value },
    get list() { return typeof selectedArticles !== 'undefined' ? selectedArticles.value : (tags.value[selectTag.value] || []) },
    toggleTag, displayDate,
    bindings: { tags, selectTag, selectedArticles, invalidTag, dataList, toggleTag, displayDate, data, state, slow, errorMessage, signIn, load, tagQuery, tagList, visibleTags, taggedCount, withBase }
  }`,
    context,
  )
  if (!ssr) mounted.forEach((fn) => fn())
  return {
    component: context.component,
    writes,
    listeners,
    router,
    originalHook,
    get signIns() {
      return signIns
    },
    get loads() {
      return loads
    },
    async setData(value) {
      data.value = value
      await vue.nextTick()
    },
    get url() {
      return url
    },
    async navigate(next) {
      url = new URL(next, url)
      await router.onAfterRouteChange?.(url.href)
    },
    pop(next) {
      url = new URL(next, url)
      listeners.get('popstate')?.()
    },
    unmount() {
      unmounted.forEach((fn) => fn())
    },
  }
}

test('direct default-tag link selects it instead of toggling it off', () => {
  const app = mount('http://localhost/blog/tag/?tag=项目依赖')
  assert.equal(app.component.selected, '项目依赖')
  assert.equal(app.writes.length, 0)
})

test('large tag catalogs keep the cloud readable and all rare tags searchable', () => {
  const entries = Array.from({ length: 80 }, (_, index) => ({
    id: `entry-${index}`,
    href: `/entry-${index}`,
    title: `内容 ${index}`,
    date: null,
    tags: [`topic${String(index).padStart(2, '0')}`, '共同主题'],
  }))
  const app = mount(undefined, { payload: { entries } })
  const bindings = app.component.bindings
  assert.equal(bindings.dataList.value.length, 36)
  assert.equal(bindings.dataList.value[0].name, '共同主题')
  assert.equal(bindings.visibleTags.value.length, 81)
  bindings.tagQuery.value = 'topic79'
  assert.equal(bindings.visibleTags.value.length, 1)
  app.component.toggleTag('topic79')
  assert.equal(app.component.list[0].href, '/entry-79')
})

test('absent tag defaults without changing the address; empty and whitespace clear selection', () => {
  const app = mount()
  assert.equal(app.component.selected, '项目依赖')
  assert.equal(app.url.href, 'http://localhost/blog/tag/')
  assert.equal(app.writes.length, 0)
  for (const query of ['tag=', 'tag', 'tag=%20+%20']) {
    const empty = mount(`http://localhost/blog/tag/?${query}`)
    assert.equal(empty.component.selected, null, query)
    assert.equal(empty.component.invalid, false, query)
    assert.equal(empty.component.list.length, 0)
  }
})

test('only the first tag is decoded once, trimmed, and matched exactly', () => {
  for (const [query, expected] of [
    ['tag=%20Git%20&tag=项目依赖', 'Git'],
    ['tag=&tag=Git', null],
    ['tag=A%26B+%2B+C%23%E4%B8%AD%E6%96%87', 'A&B + C#中文'],
    ['tag=%2547it', '%47it'],
    ['%74ag=Git&tag=项目依赖', 'Git'],
  ])
    assert.equal(mount(`http://localhost/blog/tag/?${query}`).component.selected, expected, query)
})

test('unknown, prototype names, case mismatches, and malformed encoding are recoverable', () => {
  for (const tag of [
    'missing',
    'constructor',
    'toString',
    '__proto__',
    'git',
    '%',
    '%E4%B8',
    '%GG',
  ]) {
    const app = mount(`http://localhost/blog/tag/?tag=${tag}`)
    assert.equal(app.component.selected, null, tag)
    assert.equal(app.component.invalid, true, tag)
    assert.equal(app.component.list.length, 0)
    app.component.toggleTag('Git')
    assert.equal(app.component.selected, 'Git')
    assert.equal(app.component.invalid, false)
    assert.equal(app.writes.length, 1)
  }
})

test('each selection writes once, keeps path/prefix/other duplicates/hash, and removes duplicate tags', () => {
  const app = mount('http://localhost/blog/tag/?x=one%20two&tag=Git&x=2&%74ag=项目依赖#section')
  app.component.toggleTag('项目依赖')
  assert.equal(app.writes.length, 1)
  assert.equal(app.url.pathname, '/blog/tag/')
  assert.equal(app.url.search, '?x=one%20two&x=2&tag=%E9%A1%B9%E7%9B%AE%E4%BE%9D%E8%B5%96')
  assert.equal(app.url.hash, '#section')
  assert.deepEqual(app.writes[0].state, { scrollPosition: 123 })
  app.component.toggleTag('项目依赖')
  assert.equal(app.component.selected, null)
  assert.equal(app.url.search, '?x=one%20two&x=2&tag=')
  assert.equal(app.writes.length, 2)
})

test('same-page router navigation, refresh, and back/forward restore without writing', async () => {
  const app = mount()
  await app.navigate('?tag=Git')
  assert.equal(app.component.selected, 'Git')
  assert.equal(app.router.hookCalls, 1)
  await app.navigate('?tag=missing')
  assert.equal(app.component.invalid, true)
  app.pop('?tag=')
  assert.equal(app.component.selected, null)
  assert.equal(app.component.invalid, false)
  app.pop('?tag=项目依赖')
  assert.equal(app.component.selected, '项目依赖')
  assert.equal(mount(app.url.href).component.selected, '项目依赖')
  assert.equal(app.writes.length, 0)
  app.unmount()
  assert.equal(app.listeners.size, 0)
  assert.equal(app.router.onAfterRouteChange, app.originalHook)
})

test('SSR setup does not access browser APIs', () => {
  assert.equal(mount(undefined, { ssr: true }).component.selected, '项目依赖')
})

test('selected list is the counted group in descending date order', () => {
  const app = mount()
  assert.deepEqual(
    Array.from(app.component.list, (article) => article.title),
    ['newer', 'older'],
  )
  assert.equal(app.component.list.length, app.component.grouped['项目依赖'].length)
  assert.equal(app.component.list[0].href, '/newer')
})

test('rendered buttons and live status match selected, empty, and invalid states', async () => {
  const render = vue.compile(source.match(/<template>([\s\S]*)<\/template>/)[1])
  for (const [query, expected] of [
    ['', '已选标签：项目依赖，共 2 条内容'],
    ['?tag=', '请选择上方标签查看内容'],
    ['?tag=constructor', '链接中的标签无效，请重新选择上方标签'],
  ]) {
    const app = mount(`http://localhost/blog/tag/${query}`)
    const component = vue.createSSRApp({ setup: () => app.component.bindings, render })
    component.component('WordCloud', { render: () => null })
    component.component('ArticleMetadata', { render: () => null })
    const html = await renderToString(component)
    assert.ok(html.includes(expected), query)
    assert.match(html, /role="status"[^>]*aria-live="polite"/)
    assert.equal((html.match(/<button /g) ?? []).length, 4)
    assert.equal((html.match(/aria-pressed="true"/g) ?? []).length, query ? 0 : 1)
  }
})

test('tag links encode reserved characters and use the deployment base', () => {
  const metadata = readFileSync(
    new URL('../docs/.vitepress/theme/components/ArchiveMetaData.vue', import.meta.url),
    'utf8',
  )
  const expression = metadata.match(/:href="(withBase[^"]+)"/)[1]
  const context = vm.createContext({
    withBase: (path) => `/blog${path}`,
    tag: 'A&B + C#中文',
    encodeURIComponent,
  })
  const href = vm.runInContext(expression, context)
  assert.equal(href, '/blog/tag/?tag=A%26B%20%2B%20C%23%E4%B8%AD%E6%96%87')
  assert.equal(new URL(href, 'http://localhost').searchParams.get('tag'), context.tag)
  assert.match(metadata, /target="_self"/)
})

test('selected colors stay scoped and both themes use readable tokens', () => {
  const { descriptor } = parse(source)
  const { code, errors } = compileStyle({
    source: descriptor.styles[0].content,
    filename: 'Tag.vue',
    id: 'data-v-tag-test',
    scoped: true,
  })
  assert.deepEqual(errors, [])
  assert.match(code, /\.tag-item\[aria-pressed='true'\]\[data-v-tag-test\]/)
  assert.match(code, /\.dark \.tag-index\[data-v-tag-test\]/)
  assert.match(code, /color: var\(--vp-c-bg\)/)
})

test('loading a private catalog restores the URL selection without emitting history writes', async () => {
  const app = mount('http://localhost/blog/tag/?tag=Git', { payload: null })
  assert.equal(app.component.list.length, 0)
  await app.setData({ entries: articles })
  assert.equal(app.component.selected, 'Git')
  assert.equal(app.component.list.length, 1)
  assert.equal(app.writes.length, 0)
  app.unmount()
})

test('missing dates and repeated tags are handled without losing valid entries', async () => {
  const app = mount(undefined, {
    payload: {
      entries: [
        ...articles,
        {
          ...articles[0],
          id: 'no-date',
          href: '/no-date',
          date: null,
          tags: ['项目依赖', '项目依赖'],
        },
      ],
    },
  })
  assert.equal(app.component.list.length, 3)
  assert.equal(app.component.displayDate(app.component.list[2]), '时间未标注')
  assert.equal(
    app.component.displayDate({ date: '2026-12-19', dateSource: 'git' }),
    '2026-12-19 收录',
  )
  app.unmount()
})

test('private states render login and retry without leaking index entries', async () => {
  const render = vue.compile(source.match(/<template>([\s\S]*)<\/template>/)[1])
  for (const [state, text] of [
    ['guest', '登录后浏览完整标签'],
    ['error', '暂时无法加载标签'],
    ['loading', '正在整理标签'],
  ]) {
    const app = mount(undefined, { payload: null, state })
    const component = vue.createSSRApp({ setup: () => app.component.bindings, render })
    component.component('WordCloud', { render: () => null })
    const html = await renderToString(component)
    assert.ok(html.includes(text))
    assert.ok(!html.includes('href="/blog/older"'))
    assert.ok(!html.includes('互动标签云'))
    app.unmount()
  }
})

test('result links keep the deployment base and normal anchor behavior', async () => {
  const app = mount()
  const render = vue.compile(source.match(/<template>([\s\S]*)<\/template>/)[1])
  const component = vue.createSSRApp({ setup: () => app.component.bindings, render })
  component.component('WordCloud', { render: () => null })
  const html = await renderToString(component)
  assert.match(html, /href="\/blog\/newer"/)
  assert.match(html, /href="\/blog\/older"/)
  assert.match(html, /href="\/blog\/archiving\/"/)
  assert.ok(!html.includes('https://qtmyx.netlify.app/older'))
  app.unmount()
})
