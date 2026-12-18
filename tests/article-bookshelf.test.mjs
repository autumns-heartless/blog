import test from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import { articles, categories, filterArticles } from '../docs/articles/catalog.mjs'
import bookStatsLoader from '../docs/articles/book-stats.data.mjs'
import { collectContentCatalog } from '../scripts/content-catalog.mjs'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const { parse, compileScript } = require('vue/compiler-sfc')
const catalog = await collectContentCatalog()
const bookStats = await bookStatsLoader.load()

test('public bookshelf totals include nested articles without exposing their metadata', () => {
  const content = catalog.entries.filter((entry) => entry.kind !== 'page' && entry.bookIds.length)
  assert.ok(bookStats.total > articles.length)
  assert.equal(bookStats.total, content.length)
  assert.deepEqual(Object.keys(bookStats).sort(), ['books', 'categories', 'total'])
  for (const book of bookStats.books) {
    assert.deepEqual(Object.keys(book).sort(), ['count', 'id'])
    assert.equal(book.count, content.filter((entry) => entry.bookIds.includes(book.id)).length)
  }
  const graph = articles.find((book) => book.url === '/relationgraph/index')
  assert.ok(bookStats.books.find((book) => book.id === graph.id).count >= 70)
  assert.doesNotMatch(JSON.stringify(bookStats), /href|title|\/relationgraph\//)
})

test('article catalog keeps unique local routes and all six existing topics', async () => {
  assert.equal(articles.length, 42)
  assert.equal(new Set(articles.map((book) => book.url)).size, articles.length)
  assert.deepEqual(
    categories.map((group) => filterArticles(group.id).length),
    [7, 14, 1, 5, 13, 2],
  )
  for (const book of articles) {
    assert.ok(book.url.startsWith('/') && !book.url.startsWith('//'))
    const path = book.url.endsWith('/') ? `${book.url}index.md` : `${book.url}.md`
    await access(new URL(`../docs${path}`, import.meta.url))
    assert.ok(book.title && book.coverTitle.length)
  }
  assert.equal(filterArticles('', '  deepSEEK  ')[0].title, 'DeepSeek R1 本地部署')
  assert.equal(filterArticles('vue', 'deepseek').length, 0)
  assert.equal(filterArticles('', 'no-matching-book-123').length, 0)
})

test('Elpis includes every chapter and tools are assigned to reading entries', () => {
  const elpis = catalog.books.find((book) => book.url === '/elpis/index')
  const chapters = catalog.entries.filter((entry) => entry.href.startsWith('/elpis/'))
  assert.equal(chapters.length, 10)
  assert.equal(elpis.count, chapters.length)
  assert.deepEqual(new Set(elpis.hrefs), new Set(chapters.map((entry) => entry.href)))
  assert.equal(new Set(chapters.map((entry) => entry.title)).size, chapters.length)
  for (const href of [
    '/other/pcInstall/pcinstall-index',
    '/other/pcInstall/company-index',
    '/other/pcInstall/',
    '/other/pcInstall/vscode-setting-json',
    '/other/pcInstall/nodeInstall',
    '/other/performance/optimization',
  ]) {
    const entry = catalog.entries.find((entry) => entry.href === href)
    assert.equal(entry.kind, 'article', href)
    assert.equal(entry.bookIds.length, 1, href)
  }
  const inspector = catalog.books.find((book) => book.url === '/other/codeInspector/index')
  assert.ok(!inspector.hrefs.includes('/other/pcInstall/nodeInstall'))
  assert.ok(!elpis.hrefs.includes('/elpis/front-build/FrontendBuildStudyGuide'))
  assert.ok(elpis.hrefs.includes('/elpis/front-build/'))
})

test('bookshelf filtering, views, dialog, base paths and lifecycle work together', async () => {
  const dom = new JSDOM('<div id="app"></div>', { url: 'https://example.test/test-blog/articles/' })
  const originals = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    originals.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  const media = []
  dom.window.matchMedia = (query) => {
    const listeners = new Set()
    const entry = {
      media: query,
      matches: false,
      addEventListener: (_, listener) => listeners.add(listener),
      removeEventListener: (_, listener) => listeners.delete(listener),
      listeners,
    }
    media.push(entry)
    return entry
  }
  dom.window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  dom.window.HTMLDialogElement.prototype.close = function () {
    this.open = false
    this.dispatchEvent(new dom.window.Event('close'))
  }
  const vue = await import('vue')
  const contentIndex = vue.shallowRef(catalog)
  const contentState = vue.ref('loading')
  let signIns = 0
  let retries = 0
  let app
  const compile = async (filename, dependencies) => {
    const source = await readFile(new URL(`../docs/articles/${filename}`, import.meta.url), 'utf8')
    const { descriptor } = parse(source)
    const script = compileScript(descriptor, { id: filename, inlineTemplate: true }).content
    const { code } = await transformWithEsbuild(script, filename.replace('.vue', '.ts'), {
      loader: 'ts',
      format: 'cjs',
    })
    const module = { exports: {} }
    vm.runInNewContext(code, {
      module,
      exports: module.exports,
      require: (id) => {
        if (id === 'vue') return vue
        if (Object.hasOwn(dependencies, id)) return dependencies[id]
        throw new Error(`Unexpected import: ${id}`)
      },
      window: dom.window,
      document: dom.window.document,
      console,
    })
    return module.exports.default
  }
  const flush = async () => {
    await vue.nextTick()
    await vue.nextTick()
  }
  const click = async (selector) => {
    const element = document.querySelector(selector)
    assert.ok(element, selector)
    element.click()
    await flush()
  }
  try {
    const Book = await compile('ArticleBook.vue', {})
    const Shelf = await compile('ArticleBookshelf.vue', {
      './ArticleBook.vue': { __esModule: true, default: Book },
      './catalog.mjs': { articles, categories, filterArticles },
      './book-stats.data.mjs': { data: bookStats },
      '../.vitepress/theme/composables/useContentIndex': {
        useContentIndex: () => ({
          data: contentIndex,
          state: contentState,
          errorMessage: vue.ref('目录网络异常'),
          signIn: () => signIns++,
          load: () => retries++,
        }),
      },
      './bookshelf.css': {},
      vitepress: { withBase: (path) => `/test-blog${path}` },
    })
    app = vue.createApp(Shelf)
    app.mount('#app')
    await flush()
    assert.equal(document.querySelectorAll('[data-book-id]').length, articles.length)
    assert.match(document.querySelector('.intro-stats').textContent, /42\s*个合集入口/)
    assert.ok(document.querySelector('.intro-stats').textContent.includes(String(bookStats.total)))
    assert.match(document.querySelector('.shelf-caption').textContent, /篇文章 \/ 示例/)
    await click('[data-category="vue"]')
    assert.equal(document.querySelectorAll('[data-book-id]').length, 14)
    const input = document.querySelector('input[type="search"]')
    input.value = 'deepseek'
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    await flush()
    assert.equal(document.querySelectorAll('[data-book-id]').length, 0)
    await click('.empty button')
    assert.equal(input.value, '')
    assert.equal(document.querySelectorAll('[data-book-id]').length, articles.length)
    await click('[aria-label="目录视图"]')
    assert.ok(document.querySelector('.library.index-view'))
    await click('[aria-label="书架视图"]')
    assert.equal(document.querySelector('.library.index-view'), null)

    const first = document.querySelector('[data-book-id="0"]')
    document.body.style.overflow = 'clip'
    first.focus()
    await click('[data-book-id="0"]')
    assert.equal(document.querySelector('dialog').open, true)
    assert.equal(document.querySelector('#book-detail-title').textContent, articles[0].title)
    assert.equal(document.querySelector('.read-link').getAttribute('href'), '/test-blog/prompts/')
    assert.equal(document.body.style.overflow, 'hidden')
    await click('.back-link')
    assert.equal(document.querySelector('dialog').open, false)
    assert.equal(document.body.style.overflow, 'clip')
    assert.equal(document.activeElement, first)
    await click(`[data-book-id="${articles.find((book) => book.url === '/optimization/').id}"]`)
    assert.match(document.querySelector('.detail-note').textContent, /需要登录/)
    await click('.close-dialog')

    const graph = articles.find((book) => book.url === '/relationgraph/index')
    const graphContents = catalog.entries.filter(
      (entry) => entry.kind !== 'page' && entry.bookIds.includes(graph.id),
    )
    await click(`[data-book-id="${graph.id}"]`)
    assert.equal(document.querySelectorAll('.contents-list a').length, graphContents.length)
    assert.match(
      document.querySelector('#book-contents-heading').textContent,
      new RegExp(String(graphContents.length)),
    )
    assert.deepEqual(
      [...document.querySelectorAll('.contents-list a')].map((link) => link.getAttribute('href')),
      graphContents.map((entry) => `/test-blog${entry.href}`),
    )
    assert.doesNotMatch(
      document.querySelector('.contents-list').textContent,
      /恭喜.*登[陆录].*成功/,
    )
    contentIndex.value = undefined
    contentState.value = 'guest'
    await flush()
    assert.equal(document.querySelector('.contents-list'), null)
    await click('.contents-action')
    assert.equal(signIns, 1)
    contentState.value = 'error'
    await flush()
    assert.match(document.querySelector('.contents-status').textContent, /目录网络异常/)
    await click('.contents-action')
    assert.equal(retries, 1)
    contentState.value = 'loading'
    await flush()
    assert.match(document.querySelector('.contents-status').textContent, /正在加载目录/)
    contentIndex.value = { ...catalog, entries: [] }
    await flush()
    assert.match(document.querySelector('.contents-list').textContent, /暂未收录子目录/)
    contentIndex.value = catalog
    await click('.close-dialog')

    const originalShelves = document.querySelectorAll('.rack').length
    media[1].matches = true
    for (const listener of media[1].listeners) listener()
    await flush()
    assert.ok(document.querySelectorAll('.rack').length > originalShelves)
    assert.equal(document.querySelectorAll('[data-book-id]').length, articles.length)
    await click('[data-book-id="0"]')
    app.unmount()
    app = null
    assert.equal(document.body.style.overflow, 'clip')
    assert.ok(media.every((entry) => entry.listeners.size === 0))
  } finally {
    app?.unmount()
    dom.window.close()
    for (const [key, descriptor] of originals)
      descriptor ? Object.defineProperty(globalThis, key, descriptor) : delete globalThis[key]
  }
})
