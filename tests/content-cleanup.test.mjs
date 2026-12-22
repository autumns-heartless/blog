import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import matter from 'gray-matter'
import { articles } from '../docs/articles/catalog.mjs'

const root = new URL('../', import.meta.url)
const file = (name) => new URL(name, root)
const require = createRequire(import.meta.url)
const viteRequire = createRequire(require.resolve('vitepress/package.json'))
const { build } = createRequire(viteRequire.resolve('vite'))('esbuild')
const efficiencyPages = [
  'moneyprinterturbo',
  'openspec',
  'prompts-chat',
  'rae-api',
  'team-prompts',
  'web-scraping-tools',
]

async function config(name) {
  const { outputFiles } = await build({
    entryPoints: [fileURLToPath(file(`docs/.vitepress/configs/${name}.ts`))],
    bundle: true,
    format: 'esm',
    write: false,
  })
  const code = outputFiles[0].text
  return (await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`))[name]
}

function links(items) {
  return items.flatMap((item) => [...(item.link ? [item.link] : []), ...links(item.items || [])])
}

test('已删除栏目和两篇旧文章不再生成页面，保留指南与六篇工具实践', async () => {
  for (const dir of ['docs/fe', 'docs/pit', 'docs/efficiency/software']) {
    assert.equal(existsSync(file(dir)), false, dir)
  }
  assert.deepEqual(await readdir(file('docs/workflow')), ['ai-build-optimization.md'])
  assert.deepEqual(
    (await readdir(file('docs/efficiency'))).sort(),
    efficiencyPages.map((page) => `${page}.md`),
  )
  assert.ok(existsSync(file('docs/public/guides/ai-build-optimization-v1.md')))
  for (const page of ['online-tools', 'bookmark-scripts']) {
    assert.equal(existsSync(file(`docs/efficiency/${page}.md`)), false)
  }
})

test('导航、侧栏和首页只引用保留内容', async () => {
  const nav = await config('nav')
  const sidebar = await config('sidebar')
  assert.deepEqual(
    nav.map((item) => item.text),
    ['作品集', '笔记', 'AI 实验室', '前沿雷达', '成长', '关于我', '传送门'],
  )
  assert.deepEqual(links(nav), [
    '/works/',
    '/articles/',
    '/tag/',
    '/archiving/',
    '/archiving/2026/12/15/tiaotiao',
    '/archiving/2026/12/18/tiaotiao-short',
    '/ai/',
    '/ai-resources/',
    '/prompts/',
    '/radar/',
    '/growth/',
    '/me/',
    '/portals/',
    '/inspiration/',
  ])
  assert.deepEqual(links(sidebar['/workflow/']), ['/articles/', '/workflow/ai-build-optimization'])
  assert.deepEqual(links(sidebar['/efficiency/']).sort(), [
    '/articles/',
    ...efficiencyPages.map((page) => `/efficiency/${page}`),
  ])
  assert.equal(
    nav.some((item) => ['前端物语', '踩坑记录'].includes(item.text)),
    false,
  )
  assert.equal('/fe/' in sidebar, false)
  assert.equal('/pit/' in sidebar, false)
  const home = await readFile(
    file('docs/.vitepress/theme/components/home-portal/BarebonesHome.vue'),
    'utf8',
  )
  assert.doesNotMatch(home, /前端物语|踩坑记录|其他成员/)
  const homeLinks = Array.from(
    home.matchAll(/(?:withBase\(|href:\s*)'(\/[^']+)'/g),
    (match) => match[1],
  )
  for (const href of ['/works/', '/me/', '/me/resume/', '/articles/', '/portals/'])
    assert.ok(homeLinks.includes(href), href)
  const siteLinks = [...links(nav), ...Object.values(sidebar).flatMap(links), ...homeLinks]
  for (const link of siteLinks) {
    assert.doesNotMatch(link, /^\/(?:fe|pit|efficiency\/software)\//)
    assert.doesNotMatch(link, /\/efficiency\/(online-tools|bookmark-scripts)/)
    if (link.startsWith('/workflow/')) assert.equal(link, '/workflow/ai-build-optimization')
  }
})

test('共生计划两篇均从笔记进入，共享侧栏，保留登录限制与原地址', async () => {
  const entry = (await config('nav')).find((item) => item.text === '笔记')
  const sidebar = await config('sidebar')
  const pages = ['/archiving/2026/12/15/tiaotiao', '/archiving/2026/12/18/tiaotiao-short']
  const active = new RegExp(entry.activeMatch)
  assert.deepEqual(links(entry.items).filter((link) => pages.includes(link)), pages)
  for (const path of pages) {
    assert.match(path, active)
    assert.deepEqual(links(sidebar[path + '.md']), pages)
    const { data, content } = matter(await readFile(file('docs' + path + '.md'), 'utf8'))
    assert.equal(data.layoutClass, 'symbiosis-layout')
    assert.notEqual(data.sidebar, false)
    assert.notEqual(data.aside, false)
    assert.equal(data.outline, false)
    assert.match(content, /<TiaotiaoJournal/)
  }
  assert.doesNotMatch('/archiving-other/', active)
  assert.ok(!Object.keys(sidebar).includes('/archiving/'))
})

test('文章目录按主题保留旧栏目全部文章入口，原地址能够找到页面', async () => {
  const hub = await readFile(file('docs/articles/index.md'), 'utf8')
  assert.match(hub, /import ArticleBookshelf from '\.\/ArticleBookshelf\.vue'/)
  assert.match(hub, /<ArticleBookshelf\s*\/>/)
  const bookshelf = await readFile(file('docs/articles/ArticleBookshelf.vue'), 'utf8')
  assert.match(
    bookshelf,
    /import \{ articles, categories, filterArticles \} from '\.\/catalog\.mjs'/,
  )
  const paths = articles.map((article) => article.url)
  assert.equal(paths.length, 42)
  assert.equal(new Set(paths).size, paths.length)
  assert.ok(paths.includes('/optimization/'))
  for (const pathname of paths) {
    assert.ok(
      existsSync(file(`docs${pathname}.md`)) || existsSync(file(`docs${pathname}/index.md`)),
      pathname,
    )
    assert.doesNotMatch(pathname, /\/efficiency\/(online-tools|bookmark-scripts)/)
  }
  for (const page of efficiencyPages) assert.ok(paths.includes(`/efficiency/${page}`))
  assert.ok(paths.includes('/workflow/ai-build-optimization'))
  const { data } = matter(hub)
  assert.equal(data.sidebar, false)
  assert.equal(data.comment, false)
})

test('照片墙页面、入口及对应照片数据已移除，其他照片组保留', async () => {
  assert.equal(existsSync(file('docs/other/zjl/PhotoWall.md')), false)
  assert.equal(existsSync(file('docs/other/zjl/PhotoWall-index.md')), false)
  const sidebar = await config('sidebar')
  assert.equal('/other/zjl/' in sidebar, false)
  const hub = await readFile(file('docs/articles/index.md'), 'utf8')
  assert.doesNotMatch(hub, /PhotoWall|生活记录/)
  const photos = JSON.parse(await readFile(file('docs/public/baby.json'), 'utf8'))
  assert.equal('zjl' in photos, false)
  assert.ok(Array.isArray(photos.baby) && photos.baby.length > 0)
})
