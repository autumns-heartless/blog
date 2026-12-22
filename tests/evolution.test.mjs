import assert from 'node:assert/strict'
import { readFile, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import vm from 'node:vm'
import test from 'node:test'
const nodeRequire = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(nodeRequire.resolve('vitepress/package.json'))(
  'vite',
)
import { JSDOM } from 'jsdom'
import matter from 'gray-matter'
import { collectContentCatalog } from '../scripts/content-catalog.mjs'
import {
  collectPublicPages,
  publicRouteKey,
  filterPublicSitemapItems,
} from '../scripts/public-pages.mjs'
import { routePermission, filterNavigation } from '../netlify/lib/site-route-permissions.mjs'
import { headerNavigation } from '../docs/.vitepress/configs/navigation-links.mjs'
import { futureFeatureList } from '../docs/.vitepress/theme/components/evolution/future-features.mjs'
import { engineeringNotes } from '../docs/.vitepress/theme/components/evolution/content.mjs'
import { readings } from '../docs/ai/readings.mjs'
import { preservesExistingTheme } from '../docs/.vitepress/theme/components/evolution/theme-scope.mjs'

test('preserved pages keep their theme through clean URLs, index aliases and base paths', () => {
  for (const path of [
    '/articles/',
    '/articles/index.html',
    '/blog/articles/index.html',
    '/notes/index.html',
    '/inspiration/index.html',
    '/me/',
    '/blog/me/resume/index.html',
    '/me/money',
    '/me/money-index.html',
  ]) {
    assert.equal(preservesExistingTheme(path, undefined, false), true, path)
  }
  for (const layout of ['articles-layout', 'inspiration-layout', 'jiangnan-home-layout'])
    assert.equal(preservesExistingTheme('/unrelated/', layout, false), true)
  assert.equal(preservesExistingTheme('/', 'home-portal-layout', true), true)
  assert.equal(preservesExistingTheme('/', 'home-portal-layout', false), false)
  assert.equal(preservesExistingTheme('/works/', 'evolution-layout', true), false)
})

test('sitemap handles root, index aliases and deployment base without exposing excluded pages', () => {
  assert.equal(publicRouteKey('index.html'), '')
  assert.equal(publicRouteKey('/blog/index.html', 'blog'), '')
  assert.equal(publicRouteKey('/blog/works/index.html', 'blog'), 'works')
  assert.equal(publicRouteKey('/works/'), 'works')
  assert.deepEqual(filterPublicSitemapItems([{url:'index.html'}, {url:'works/'}], [{href:'/'},{href:'/works/'}], 'blog').map(x=>x.url), ['blog/index.html', 'blog/works/'])
  const items = [
    'blog/index.html',
    'blog/works/index.html',
    'blog/hub/index.html',
    'blog/growth/skills/index.html',
  ].map((url) => ({ url }))
  assert.deepEqual(
    filterPublicSitemapItems(items, [{ href: '/' }, { href: '/works/' }], 'blog').map((x) => x.url),
    items.slice(0, 2).map((x) => x.url),
  )
})

test('V1 navigation exposes seven sections and preserves old content paths', () => {
  assert.deepEqual(
    headerNavigation.map((x) => x.text),
    ['作品集', '笔记', 'AI 实验室', '前沿雷达', '成长', '关于我', '传送门'],
  )
  const links = headerNavigation.flatMap((x) => x.items || [x]).map((x) => x.link)
  for (const link of [
    '/articles/',
    '/tag/',
    '/archiving/',
    '/ai-resources/',
    '/prompts/',
    '/inspiration/',
  ])
    assert.ok(links.includes(link), link)
})

test('all future modules have separate, existing placeholder pages', async () => {
  assert.equal(futureFeatureList.length, 9)
  assert.equal(new Set(futureFeatureList.map((x) => x.href)).size, 9)
  for (const item of futureFeatureList) {
    const file = resolve('docs', item.href.slice(1), 'index.md')
    const source = await readFile(file, 'utf8')
    assert.match(source, /featureStage: planned/)
    assert.match(source, /contentKind: page/)
    assert.match(source, new RegExp(`feature="${item.id}"`))
    if (item.ownerOnly) assert.match(source, /<OwnerArea>/)
  }
})

test('personal workbench and future routes are owner-only in navigation permissions', () => {
  const items = futureFeatureList
    .filter((x) => x.ownerOnly)
    .map((x) => ({ href: x.href, title: x.title }))
  items.unshift({ href: '/hub/', title: '工作台' })
  items.forEach((x) => assert.equal(routePermission(x.href), 'access:manage'))
  const guest = filterNavigation({ groups: [{ items }] }, { role: 'guest', permissions: [] })
  const friend = filterNavigation(
    { groups: [{ items }] },
    { role: 'friend', permissions: ['private-articles:read'] },
  )
  assert.equal(guest.groups.length, 0)
  assert.equal(friend.groups.length, 0)
  assert.equal(
    filterNavigation({ groups: [{ items }] }, { role: 'owner', permissions: [] }).groups[0].items
      .length,
    items.length,
  )
})

test('new function pages never count as articles or leak into public feeds', async () => {
  const catalog = await collectContentCatalog(resolve('.'), { gitDates: false })
  for (const entry of catalog.entries.filter((x) =>
    /^\/(works|about|ai|growth|radar|hub|notes|portals)(\/|$)/.test(x.href),
  ))
    assert.equal(entry.kind, 'page', entry.href)
  const pages = await collectPublicPages(resolve('.'))
  assert.ok(pages.some((x) => x.href === '/works/'))
  assert.ok(pages.some((x) => x.href === '/growth/'))
  assert.ok(!pages.some((x) => /^\/hub\//.test(x.href)))
  assert.ok(!pages.some((x) => futureFeatureList.some((f) => f.href === x.href)))
})

test('drafts, protected pages and unimplemented modules stay out of public metadata', async () => {
  const root = await mkdtemp(join(tmpdir(), 'blog-v1-'))
  try {
    const fixtures = {
      'works/index.md': '---\ntitle: Works\ncontentKind: page\n---\n# Works',
      'public.md': '---\ntitle: Public\ndate: 2026-12-22\n---\n# Public',
      'draft.md': '---\ntitle: DRAFT_PRIVATE\nstatus: draft\n---\nSECRET',
      'secret.md': '---\ntitle: Protected\n---\n<OwnerArea>PRIVATE</OwnerArea>',
      'growth/skills/index.md':
        '---\ntitle: Future\ncontentKind: page\nfeatureStage: planned\n---\n# Planned',
    }
    for (const [file, body] of Object.entries(fixtures)) {
      const target = join(root, 'docs', file)
      await mkdir(dirname(target), { recursive: true })
      await writeFile(target, body)
    }
    const pages = await collectPublicPages(root)
    assert.deepEqual(pages.map((x) => x.title).sort(), ['Public', 'Works'])
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('four preserved experiences have unchanged source files', async () => {
  const files = execFileSync(
    'git',
    [
      'ls-files',
      'docs/articles',
      'docs/inspiration',
      'docs/.vitepress/theme/components/jiangnan-home',
      'docs/.vitepress/theme/components/work-report',
      'docs/.vitepress/theme/components/home-portal/HomePortal.vue',
      'docs/.vitepress/theme/components/home-portal/HomeRevealOverlay.vue',
      'docs/.vitepress/theme/styles/jiangnan-home.scss',
      'docs/me/money.md',
      'docs/me/money-index.md',
    ],
    { encoding: 'utf8' },
  )
    .trim()
    .split('\n')
  for (const file of files)
    assert.equal(
      (await readFile(file, 'utf8')).replaceAll('\r\n', '\n'),
      execFileSync('git', ['show', `HEAD:${file}`], { encoding: 'utf8' }).replaceAll('\r\n', '\n'),
      file,
    )
})

test('lab and radar cite published articles with matching titles and publication dates', async () => {
  const pages = await collectPublicPages(resolve('.'))
  for (const source of Object.values(readings)) {
    const article = pages.find((page) => page.href === source.href)
    assert.equal(article?.kind, 'article', source.href)
    // The bookshelf can use a shorter title than the linked article.
    const { data } = matter(await readFile(resolve('docs', source.href.slice(1) + '.md'), 'utf8'))
    assert.equal(data.title, source.title, source.href)
    assert.equal(article.date, source.published, source.href)
    assert.ok(source.checkedOn >= article.date, source.href)
  }
})

test('engineering notes have their own route and evidence outside the portfolio', async () => {
  const pages = await collectPublicPages(resolve('.'))
  for (const work of engineeringNotes) {
    assert.ok(pages.some((page) => page.href === `/notes/${work.slug}`))
    assert.ok(!pages.some((page) => page.href === `/works/${work.slug}`))
    assert.equal(work.sections.length, 6)
    const file = work.source.endsWith('/')
      ? `${work.source.slice(1)}index.md`
      : `${work.source.slice(1)}.md`
    assert.ok(await readFile(resolve('docs', file), 'utf8'))
  }
})

test('owner area does not mount its child for guest or friend, and clears on exit', async () => {
  const dom = new JSDOM('<body></body>', { url: 'http://localhost/' })
  for (const key of ['window', 'document', 'Element', 'SVGElement', 'HTMLElement', 'Node'])
    globalThis[key] = key === 'window' ? dom.window : dom.window[key]
  const vue = await import('vue')
  const { parse, compileScript } = await import('vue/compiler-sfc')
  const source = await readFile('docs/.vitepress/theme/components/evolution/OwnerArea.vue', 'utf8')
  const script = compileScript(parse(source, { filename: 'OwnerArea.vue' }).descriptor, {
    id: 'owner-test',
    inlineTemplate: true,
  })
  const { code } = await transformWithEsbuild(script.content, 'OwnerArea.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const session = vue.reactive({ status: 'guest', role: 'guest' })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require(id) {
      if (id === 'vue') return vue
      if (id.endsWith('useSiteSession'))
        return { siteSession: session, ensureSession: async () => {} }
      if (id.endsWith('SiteAccessGate.vue'))
        return { __esModule: true, default: { render: () => vue.h('div', '需要站主权限') } }
      throw Error(id)
    },
  })
  let mounts = 0
  const child = {
    setup() {
      mounts++
      return () => vue.h('span', 'private future area')
    },
  }
  const app = vue.createApp({ render: () => vue.h(module.exports.default, {}, () => vue.h(child)) })
  const host = document.createElement('div')
  document.body.append(host)
  app.mount(host)
  assert.equal(mounts, 0)
  session.status = 'authenticated'
  session.role = 'friend'
  await vue.nextTick()
  assert.equal(mounts, 0)
  session.role = 'owner'
  await vue.nextTick()
  assert.equal(mounts, 1)
  session.role = 'guest'
  session.status = 'guest'
  await vue.nextTick()
  assert.ok(!host.textContent.includes('private future'))
  app.unmount()
  dom.window.close()
})
