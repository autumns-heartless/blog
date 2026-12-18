import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile, access } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { articles } from '../docs/articles/catalog.mjs'
import { presentSiteEntry } from '../docs/nav/site-entry-presentation.mjs'
import { headerNavigation } from '../docs/.vitepress/configs/navigation-links.mjs'
import { collectContentCatalog, normalizeContentRoute } from '../scripts/content-catalog.mjs'
import { collectSiteNavigation, writeSiteNavigation } from '../scripts/site-navigation-catalog.mjs'
import { createSiteNavigationHandler } from '../netlify/functions/lib/site-navigation-handler.mjs'

const catalog = {
  groups: [
    {
      id: 'everyday',
      title: '常用页面',
      items: [
        { title: '我的收藏夹', href: '/favorites/' },
        { title: '近期规划', href: '/todoList/recent' },
      ],
    },
  ],
}
const request = (token, method = 'GET') =>
  new Request('https://example.test/.netlify/functions/site-navigation', {
    method,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })

test('站内目录在匿名、无效身份和非 GET 请求下不读取任何条目', async () => {
  let reads = 0
  const cases = [
    [
      request(),
      async () => {
        throw new Error('must not check identity')
      },
      401,
    ],
    [request('invalid'), async () => new Response(null, { status: 401 }), 401],
    [request('invalid'), async () => new Response(null, { status: 403 }), 401],
    [request('invalid'), async () => Response.json({}), 401],
    [request('invalid'), async () => Response.json({ sub: '   ' }), 401],
    [
      request('invalid'),
      async () => {
        throw new Error('offline')
      },
      503,
    ],
    [request('invalid'), async () => new Response(null, { status: 500 }), 503],
    [request('valid', 'POST'), async () => Response.json({ sub: 'reader' }), 405],
  ]
  for (const [req, userInfo, status] of cases) {
    const handler = createSiteNavigationHandler({
      domain: 'auth.example.test',
      userInfo,
      loadCatalog: async () => {
        reads++
        return catalog
      },
    })
    const result = await handler(req)
    assert.equal(result.status, status)
    assert.match(result.headers.get('cache-control'), /private, no-store/)
    assert.equal(result.headers.get('netlify-cdn-cache-control'), 'no-store')
    assert.equal(result.headers.get('vary'), 'Cookie, Authorization')
    assert.doesNotMatch(await result.text(), /我的收藏夹|近期规划|\/favorites\//)
  }
  assert.equal(reads, 0)
})

test('目录只在 Auth0 确认身份后返回，并拒绝外部跳转条目', async () => {
  const userInfo = async (url, options) => {
    assert.equal(url, 'https://auth.example.test/userinfo')
    assert.equal(options.headers.Authorization, 'Bearer valid')
    assert.equal(options.redirect, 'error')
    assert.ok(options.signal)
    return Response.json({ sub: 'any-authenticated-reader' })
  }
  const handler = createSiteNavigationHandler({
    domain: 'auth.example.test',
    userInfo,
    loadCatalog: async () => catalog,
  })
  const result = await handler(request('valid'))
  assert.equal(result.status, 200)
  assert.deepEqual(await result.json(), catalog)
  for (const href of [
    'https://example.test/',
    '//example.test/',
    'javascript:alert(1)',
    '/has space',
  ]) {
    const invalid = {
      groups: [{ id: 'invalid', title: 'invalid', items: [{ title: 'bad', href }] }],
    }
    const reject = createSiteNavigationHandler({
      domain: 'auth.example.test',
      userInfo,
      loadCatalog: async () => invalid,
    })
    assert.equal((await reject(request('valid'))).status, 503)
  }
})

test('目录生成保留真实入口、优先登录包装页，仅输出标题与路径', async () => {
  const root = await mkdtemp(join(tmpdir(), 'site-navigation-'))
  try {
    const fixtures = {
      'index.md': '# 首页',
      'callback.md': '# 认证回调',
      'nav/index.md': '# 站内导航',
      'other/openSource/index.md': '# 已删除分类',
      '.vitepress/hidden.md': '# 主题文件',
      'public/hidden.md': '# 静态文件',
      'favorites/index.md': '# 收藏',
      'todoList/recent.md': '# 计划',
      'other/example.md': '# 原文\nDO_NOT_COPY_PRIVATE_BODY',
      'other/example-index.md': '---\ntitle: 登录阅读入口\n---\nDO_NOT_COPY_WRAPPER_BODY',
      'other/plain.md': '# [示例标题](https://example.test/)\nDO_NOT_COPY_ARTICLE_BODY',
      'archiving/2026/12/17/article.md': '---\ntitle: 归档条目\n---\nDO_NOT_COPY_ARCHIVE_BODY',
      'elpis/front-build/blocks/hmr.md': '# 热更新',
      'prompts/index.md': '# 提示词',
      'optimization/index.md': '# 博客进化日志',
      'other/deploy/index.md': '# 部署文章的 index 路由',
      'other/vue3/api.md': '# Vue 原文',
      'other/vue3/api-index.md': '# Vue 阅读入口',
    }
    for (const [file, body] of Object.entries(fixtures)) {
      const target = join(root, 'docs', file)
      await mkdir(resolve(target, '..'), { recursive: true })
      await writeFile(target, body)
    }
    const generated = await collectSiteNavigation(root)
    const items = generated.groups.flatMap((group) => group.items)
    assert.deepEqual(
      new Set(items.map((item) => item.href)),
      new Set(['/favorites/', '/todoList/recent', '/other/example-index', '/other/plain']),
    )
    assert.equal(items.find((item) => item.href === '/other/plain').title, '示例标题')
    assert.equal(items.find((item) => item.href === '/other/example-index').title, '登录阅读入口')
    assert.doesNotMatch(
      JSON.stringify(generated),
      /DO_NOT_COPY|认证回调|主题文件|静态文件|已删除分类/,
    )
    for (const item of items) assert.deepEqual(Object.keys(item).sort(), ['href', 'title'])
    assert.deepEqual(await writeSiteNavigation(root), generated)
    const module = await readFile(join(root, '.generated/site-navigation.mjs'), 'utf8')
    assert.match(module, /^export default /)
    assert.doesNotMatch(module, /DO_NOT_COPY/)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('实际站内目录排除文章栏目已有入口，保留其余页面且链接有效', async () => {
  const generated = await collectSiteNavigation()
  const items = generated.groups.flatMap((group) => group.items)
  const links = new Set(items.map((item) => item.href))
  assert.equal(links.size, items.length)
  const normalize = (url) => url.replace(/\/index$/, '/').replace(/\/$/, '')
  const navigationRoutes = new Set([...links].map(normalize))
  for (const article of articles)
    assert.ok(!navigationRoutes.has(normalize(article.url)), `Duplicate article: ${article.url}`)
  assert.ok(generated.groups.every((group) => group.items.length > 0))
  for (const required of [
    '/favorites/',
    '/install/',
    '/install/share/',
    '/steam/',
    '/todoList/',
    '/todoList/recent',
    '/me/money-index',
    '/me/resume/',
    '/other/',
    '/firework/',
    '/test-index',
    '/other/homeApp/',
  ])
    assert.ok(links.has(required), 'Missing remaining page: ' + required)
  const content = await collectContentCatalog()
  for (const entry of content.entries.filter((entry) => entry.bookIds.length))
    assert.ok(
      !navigationRoutes.has(normalizeContentRoute(entry.href)),
      'Collection duplicate: ' + entry.href,
    )
  const checkHeader = (entries) =>
    entries.forEach((entry) => {
      if (entry.link)
        assert.ok(
          !navigationRoutes.has(normalizeContentRoute(entry.link)),
          'Header duplicate: ' + entry.link,
        )
      if (entry.items) checkHeader(entry.items)
    })
  checkHeader(headerNavigation)
  for (const removed of [
    '/tag/',
    '/archiving/',
    '/relationgraph/',
    '/elpis/',
    '/prompts/explore/',
    '/ai-resources/data-sources',
    '/access/',
    '/other/pcInstall/nodeInstall',
    '/other/performance/optimization',
  ])
    assert.ok(!links.has(removed), 'Duplicate: ' + removed)
  assert.deepEqual(
    generated.groups.map((group) => group.id),
    ['site'],
  )
  const docs = new URL('../docs/', import.meta.url)
  for (const href of links) {
    assert.doesNotMatch(href, /openSource|^\/nav\/|^\/callback$/)
    const path = href.endsWith('/') ? `${href.slice(1)}index.md` : `${href.slice(1)}.md`
    await access(new URL(path, docs))
  }
})

const require = createRequire(import.meta.url)
const vue = require('vue')
const { renderToString } = require('vue/server-renderer')
const { parse, compileScript } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

async function renderNavigation(value, { state = 'guest', query = '' } = {}) {
  const source = await readFile(new URL('../docs/nav/SiteNavigation.vue', import.meta.url), 'utf8')
  const { descriptor } = parse(source)
  const script = compileScript(descriptor, {
    id: 'site-navigation',
    inlineTemplate: true,
    templateOptions: { ssr: true },
  }).content
  const { code } = await transformWithEsbuild(script, 'SiteNavigation.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require: (id) => {
      if (id === 'vue')
        return { ...vue, ref: (initial) => vue.ref(initial === '' ? query : initial) }
      if (id === 'vue/server-renderer') return require('vue/server-renderer')
      if (id.endsWith('usePrivateCollection'))
        return {
          usePrivateCollection: (endpoint, parse) => {
            assert.equal(endpoint, '/.netlify/functions/site-navigation')
            return {
              data: vue.ref(value ? parse(value) : undefined),
              state: vue.ref(state),
              errorMessage: vue.ref(''),
              signIn() {},
              load() {},
            }
          },
        }
      if (id === './site-entry-presentation.mjs') return { presentSiteEntry }
      if (id === './data')
        return {
          NAV_DATA: [
            {
              title: '关注博客',
              items: [{ title: '示例博客', link: 'https://example.test/blog' }],
            },
          ],
        }
      throw new Error(`Unexpected import: ${id}`)
    },
  })
  const app = vue.createSSRApp(module.exports.default)
  app.component('MNavLinks', {
    props: ['title', 'items'],
    setup: (props) => () =>
      vue.h('section', [
        vue.h('h2', { id: props.title }, props.title),
        ...props.items.map((item) => vue.h('a', { href: item.link }, item.title)),
      ]),
  })
  const errors = []
  app.config.errorHandler = (error) => errors.push(error)
  app.config.warnHandler = (warning) => errors.push(warning)
  const html = await renderToString(app)
  assert.deepEqual(errors, [])
  return html
}

test('匿名导航只渲染关注博客，不显示登录提示或站内私有目录', async () => {
  const html = await renderNavigation()
  assert.match(html, /关注博客|示例博客/)
  assert.doesNotMatch(html, /登录|navigation-access|<button/)
  assert.doesNotMatch(
    html,
    /常用页面|近期规划|我的收藏夹|href="\/favorites\/"|navigation-search|site-everyday/,
  )
})

test('登录导航平铺站内卡片，搜索只留下匹配入口，关注博客始终保留', async () => {
  const html = await renderNavigation(catalog)
  assert.match(html, /href="\/favorites\/"/)
  assert.match(html, /href="\/todoList\/recent"/)
  assert.match(html, /id="站内入口"/)
  assert.doesNotMatch(html, /<details|<summary|常用页面|个人与其他|工具与部署/)
  assert.match(html, /查找站内入口/)
  assert.match(html, /data-pagefind-ignore/)
  const filtered = await renderNavigation(catalog, { query: '近期' })
  assert.match(filtered, /href="\/todoList\/recent"/)
  assert.doesNotMatch(filtered, /href="\/favorites\/"/)
  assert.match(filtered, /示例博客/)
})

test('去重后的真实目录同步更新入口数量、分类和搜索结果', async () => {
  const catalog = await collectSiteNavigation()
  const count = catalog.groups.reduce((sum, group) => sum + group.items.length, 0)
  const html = await renderNavigation(catalog)
  const document = new JSDOM(html).window.document
  assert.match(html, new RegExp(`${count} 个入口`))
  assert.doesNotMatch(html, /href="\/prompts\/"|href="\/optimization\/"|href="\/other\/deepseek\/"/)
  assert.equal(document.querySelectorAll('.navigation-entries a').length, count)
  assert.ok(document.querySelector('.site-navigation-toc a[href="#站内入口"]'))
  assert.doesNotMatch(html, /<details|<summary|常用页面|个人与其他|工具与部署/)
  const filtered = await renderNavigation(catalog, { query: 'Vue3 Api' })
  assert.match(filtered, /没有找到对应页面/)
  assert.doesNotMatch(filtered, /href="#站内入口"/)
  assert.match(filtered, /href="#关注博客"/)
})
