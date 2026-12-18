import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import * as vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createOptimizationJournalHandler } from '../netlify/functions/lib/optimization-journal-handler.mjs'
import { parseJournal } from '../netlify/lib/optimization-journal-schema.mjs'

const fixture = {
  title: 'Test journal',
  description: 'Private test series',
  updatedAt: '2026-12-17',
  articles: [
    {
      slug: '01-start',
      number: 1,
      title: 'Private title',
      date: '2026-12-17',
      summary: 'Private summary',
      sections: [
        { heading: 'Evidence', paragraphs: ['Private body must not appear before login.'] },
      ],
    },
  ],
}
const request = (auth, method = 'GET') =>
  new Request('https://example.test/.netlify/functions/optimization-journal', {
    method,
    headers: auth ? { Authorization: auth } : {},
  })
const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

test('authenticated navigation includes the series entrance without serializing article content', async () => {
  const { collectSiteNavigation } = await import('../scripts/site-navigation-catalog.mjs')
  const catalog = await collectSiteNavigation()
  const entry = catalog.groups
    .find((group) => group.id === 'everyday')
    .items.find((item) => item.href === '/optimization/')
  assert.deepEqual(entry, { title: '博客进化日志', href: '/optimization/' })
  assert.deepEqual(Object.keys(entry).sort(), ['href', 'title'])
})

async function endpoint(userInfo, data = fixture) {
  const source = await readFile(
    new URL('../netlify/functions/optimization-journal.mjs', import.meta.url),
    'utf8',
  )
  const { code } = await transformWithEsbuild(source, 'optimization-journal.mjs', { format: 'cjs' })
  const module = { exports: {} }
  let reads = 0
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require(name) {
      if (name === '../../.private/optimization-journal/content.mjs') return data
      if (name === '../../docs/.vitepress/theme/utils/auth/auth_config.js')
        return { authConfig: { domain: 'auth.example.test' } }
      if (name === './lib/optimization-journal-handler.mjs')
        return {
          createOptimizationJournalHandler(options) {
            return createOptimizationJournalHandler({
              ...options,
              userInfo,
              loadJournal: async () => {
                reads++
                return options.loadJournal()
              },
            })
          },
        }
      throw new Error('Unexpected import: ' + name)
    },
  })
  return { handler: module.exports.default, reads: () => reads }
}
function noCache(response) {
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store')
  assert.equal(response.headers.get('Netlify-CDN-Cache-Control'), 'no-store')
  assert.equal(response.headers.get('Vary'), 'Cookie, Authorization')
}

test('series endpoint denies anonymous, invalid and rejected identities before reading the series', async () => {
  for (const [authorization, verify] of [
    [
      null,
      () => {
        throw new Error('Must not verify')
      },
    ],
    [
      'invalid',
      () => {
        throw new Error('Must not verify')
      },
    ],
    ['Bearer test', () => new Response(null, { status: 401 })],
    ['Bearer test', () => new Response(null, { status: 403 })],
    ['Bearer test', () => Response.json({})],
    ['Bearer test', () => Response.json({ sub: ' ' })],
  ]) {
    const api = await endpoint(verify)
    const response = await api.handler(request(authorization))
    assert.equal(response.status, 401)
    assert.equal(api.reads(), 0)
    noCache(response)
    assert.doesNotMatch(await response.text(), /Private/)
  }
})

test('any verified account can read the ordered series without email restrictions', async () => {
  const api = await endpoint((url, options) => {
    assert.equal(url, 'https://auth.example.test/userinfo')
    assert.equal(options.headers.Authorization, 'Bearer valid')
    assert.equal(options.redirect, 'error')
    assert.ok(options.signal instanceof AbortSignal)
    return Response.json({ sub: 'reader', email: 'reader@example.test' })
  })
  const response = await api.handler(request('Bearer valid'))
  assert.equal(response.status, 200)
  noCache(response)
  assert.deepEqual(await response.json(), fixture)
  assert.equal(api.reads(), 1)
})

test('upstream errors, malformed content and writes fail closed', async () => {
  for (const [method, verify, data, status] of [
    [
      'POST',
      () => {
        throw new Error('Must not verify')
      },
      fixture,
      405,
    ],
    ['GET', () => new Response(null, { status: 500 }), fixture, 503],
    [
      'GET',
      () => {
        throw new Error('network')
      },
      fixture,
      503,
    ],
    ['GET', () => Response.json({ sub: 'reader' }), { articles: [] }, 503],
  ]) {
    const api = await endpoint(verify, data)
    const response = await api.handler(request('Bearer valid', method))
    assert.equal(response.status, status)
    noCache(response)
    assert.doesNotMatch(await response.text(), /Private/)
  }
})

test('series schema accepts future articles and rejects duplicate links and broken tables', () => {
  assert.equal(parseJournal(fixture), fixture)
  const duplicate = structuredClone(fixture)
  duplicate.articles.push(structuredClone(duplicate.articles[0]))
  assert.throws(() => parseJournal(duplicate))
  for (const patch of [
    { slug: '../private' },
    { number: 0 },
    { date: 'today' },
    { date: '2026-02-30' },
  ]) {
    const data = structuredClone(fixture)
    Object.assign(data.articles[0], patch)
    assert.throws(() => parseJournal(data))
  }
  const badTable = structuredClone(fixture)
  badTable.articles[0].sections[0].table = { headers: ['a', 'b'], rows: [['a']] }
  assert.throws(() => parseJournal(badTable))
})

test('public page contains only the gate and local middleware denies private files', async () => {
  const page = await readFile(new URL('../docs/optimization/index.md', import.meta.url), 'utf8')
  assert.match(page, /noindex, nofollow, noarchive/)
  const component = await readFile(
    new URL('../docs/optimization/OptimizationJournal.vue', import.meta.url),
    'utf8',
  )
  assert.match(component, /data-pagefind-ignore/)
  assert.match(component, /v-if="data"/)
  assert.match(component, /usePrivateCollection/)
  assert.doesNotMatch(component + page, /\.private\/|一次忽快忽慢的刷新/)
  const plugin = await readFile(
    new URL('../docs/.vitepress/plugins/optimization-journal.ts', import.meta.url),
    'utf8',
  )
  assert.match(plugin, /'\*\*\/\.private\/\*\*'/)
  assert.match(plugin, /createOptimizationJournalHandler/)
  const ignore = await readFile(new URL('../.gitignore', import.meta.url), 'utf8')
  assert.match(ignore, /\/\.private\/optimization-journal\//)
})

test('SSR gate never requests private data; login, failure and loading states keep the reader hidden', async () => {
  const { parse, compileScript } = require('vue/compiler-sfc')
  const source = await readFile(
    new URL('../docs/optimization/OptimizationJournal.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(source)
  const compiled = compileScript(descriptor, { id: 'journal-gate', inlineTemplate: true }).content
  const { code } = await transformWithEsbuild(compiled, 'OptimizationJournal.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  for (const state of ['guest', 'error', 'checking', 'loading', 'mirror']) {
    const module = { exports: {} }
    let loads = 0
    vm.runInNewContext(code, {
      module,
      exports: module.exports,
      require(name) {
        if (name === 'vue') return vue
        if (name.endsWith('/usePrivateCollection'))
          return {
            usePrivateCollection(path, parser) {
              assert.equal(path, '/.netlify/functions/optimization-journal')
              assert.equal(parser, parseJournal)
              return {
                data: vue.ref(),
                state: vue.ref(state),
                slow: vue.ref(true),
                errorMessage: vue.ref('Try again'),
                signIn() {},
                load() {
                  loads++
                },
              }
            },
          }
        if (name.endsWith('/optimization-journal-schema.mjs')) return { parseJournal }
        if (name === './JournalReader.vue') return { render: () => vue.h('div', 'PRIVATE READER') }
        throw new Error('Unexpected import: ' + name)
      },
    })
    const html = await renderToString(vue.createSSRApp(module.exports.default))
    assert.equal(loads, 0)
    assert.doesNotMatch(html, /PRIVATE READER|Private body/)
    assert.match(html, /data-pagefind-ignore/)
    if (state === 'guest') assert.match(html, /登录后阅读/)
    if (state === 'error') assert.match(html, /Try again/)
  }
})
