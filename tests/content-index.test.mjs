import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { createContentIndexHandler } from '../netlify/functions/lib/content-index-handler.mjs'
import {
  validContentIndex,
  filterContent,
  groupTimeline,
} from '../docs/.vitepress/theme/utils/content-index.mjs'
import { collectContentCatalog } from '../scripts/content-catalog.mjs'

function entry(id, date, kind = 'article', tags = []) {
  return {
    id,
    href: id,
    title: id.slice(1),
    date,
    dateSource: date ? 'frontmatter' : 'unknown',
    kind,
    tags,
    category: '测试分类',
    requiresLogin: true,
    bookIds: [],
  }
}
const fixture = {
  entries: [
    entry('/old', '2024-01-02', 'article', ['A&B + 中文']),
    entry('/new', '2026-12-18', 'example'),
    entry('/page', null, 'page'),
  ],
  books: [],
  stats: { total: 3, articles: 1, examples: 1, pages: 1, undated: 1 },
}
const request = (token, method = 'GET') =>
  new Request('https://example.test/.netlify/functions/content-index', {
    method,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })

test('full metadata index only loads after verified identity and is never cacheable', async () => {
  let reads = 0
  const handler = createContentIndexHandler({
    domain: 'auth.example.test',
    userInfo: async () => Response.json({ sub: 'reader' }),
    loadCatalog: async () => {
      reads++
      return fixture
    },
  })
  assert.equal((await handler(request())).status, 401)
  assert.equal((await handler(request('valid', 'POST'))).status, 405)
  assert.equal(reads, 0)
  const response = await handler(request('valid'))
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), fixture)
  assert.match(response.headers.get('cache-control'), /private, no-store/)
  assert.equal(response.headers.get('netlify-cdn-cache-control'), 'no-store')
  assert.equal(response.headers.get('vary'), 'Cookie, Authorization')
  assert.equal(reads, 1)
})

test('identity errors and malformed indexes fail closed without leaking private metadata', async () => {
  for (const [identity, expected] of [
    [{}, 401],
    [null, 503],
  ]) {
    const response = await createContentIndexHandler({
      domain: 'auth.example.test',
      userInfo: async () => {
        if (identity === null) throw new Error('offline')
        return Response.json(identity)
      },
      loadCatalog: async () => {
        throw new Error('must not read')
      },
    })(request('invalid'))
    assert.equal(response.status, expected)
  }
  for (const mutate of [
    (value) => (value.entries[0].href = '//outside.test'),
    (value) => (value.entries[0].href = '/\\outside.test'),
    (value) => (value.entries[0].body = 'PRIVATE BODY'),
    (value) => value.stats.total++,
    (value) => value.entries.push(value.entries[0]),
  ]) {
    const invalid = structuredClone(fixture)
    mutate(invalid)
    assert.equal(validContentIndex(invalid), false)
    const response = await createContentIndexHandler({
      domain: 'auth.example.test',
      userInfo: async () => Response.json({ sub: 'reader' }),
      loadCatalog: async () => invalid,
    })(request('valid'))
    assert.equal(response.status, 503)
    assert.doesNotMatch(await response.text(), /PRIVATE BODY|outside/)
  }
})

test('archive filters search titles and tags, separate years and place missing dates last', () => {
  assert.equal(validContentIndex(fixture), true)
  assert.deepEqual(
    filterContent(fixture.entries).map((item) => item.id),
    ['/new', '/old', '/page'],
  )
  assert.deepEqual(
    filterContent(fixture.entries, { year: '2024', query: '中文', kind: 'article' }).map(
      (item) => item.id,
    ),
    ['/old'],
  )
  assert.equal(filterContent(fixture.entries, { query: 'missing' }).length, 0)
  assert.deepEqual(
    filterContent(fixture.entries, { year: 'undated' }).map((item) => item.id),
    ['/page'],
  )
  assert.deepEqual(
    groupTimeline(fixture.entries).map((group) => group.year),
    ['2026', '2024', 'undated'],
  )
})

test('full blog archive includes archive history, examples and independent pages with no bodies', async () => {
  const catalog = await collectContentCatalog()
  assert.equal(validContentIndex(catalog), true)
  assert.ok(catalog.stats.total > 150)
  assert.ok(catalog.entries.some((item) => item.href.startsWith('/archiving/2025/')))
  assert.ok(
    catalog.entries.some(
      (item) => item.href.startsWith('/relationgraph/') && item.kind === 'example',
    ),
  )
  assert.ok(catalog.entries.some((item) => item.href === '/steam/' && item.kind === 'page'))
  assert.ok(catalog.entries.every((item) => !/恭喜.*登[陆录]成功/.test(item.title)))
})

test('archive renders counts, original links, date origins and guest gate with deployment base', async () => {
  const require = createRequire(import.meta.url)
  const vue = require('vue')
  const { parse, compileScript } = require('vue/compiler-sfc')
  const { renderToString } = require('vue/server-renderer')
  const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
  const source = await readFile(
    new URL('../docs/.vitepress/theme/components/Archive.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(source)
  const script = compileScript(descriptor, {
    id: 'archive-test',
    inlineTemplate: true,
    templateOptions: { ssr: true },
  }).content
  const { code } = await transformWithEsbuild(script, 'Archive.ts', { loader: 'ts', format: 'cjs' })
  for (const data of [fixture, undefined]) {
    const module = { exports: {} }
    vm.runInNewContext(code, {
      module,
      exports: module.exports,
      require: (id) => {
        if (id === 'vue') return vue
        if (id === 'vue/server-renderer') return require(id)
        if (id === 'vitepress') return { withBase: (href) => `/blog${href}` }
        if (id.endsWith('useContentIndex'))
          return {
            useContentIndex: () => ({
              data: vue.ref(data),
              state: vue.ref('guest'),
              errorMessage: vue.ref(''),
              signIn() {},
              load() {},
            }),
          }
        if (id.endsWith('content-index.mjs')) return { filterContent, groupTimeline }
        throw new Error(`Unexpected import ${id}`)
      },
    })
    const html = await renderToString(vue.createSSRApp(module.exports.default))
    if (data) {
      assert.match(html, /显示 3 \/ 3 条记录/)
      assert.match(html, /href="\/blog\/old"/)
      assert.match(html, /href="\/blog\/tag\/\?tag=A%26B%20%2B%20/)
      assert.match(html, /时间未标注/)
      assert.match(html, /2026 年/)
    } else {
      assert.match(html, /登录后查看完整归档/)
      assert.doesNotMatch(html, /href="\/blog\/old"/)
    }
  }
})
