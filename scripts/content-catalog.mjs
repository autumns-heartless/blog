import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { dirname, posix, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'
import { articles } from '../docs/articles/catalog.mjs'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const labels = {
  'index.md': '首页',
  'articles/index.md': '全部文章',
  'favorites/index.md': '我的收藏夹',
  'install/index.md': '装机中心',
  'install/share/index.md': '共享装机中心',
  'steam/index.md': 'Steam 榜单',
  'ai-resources/index.md': 'AI 工具榜',
  'prompts/index.md': '提示词',
  'prompts/explore/index.md': '提示词广场',
  'inspiration/index.md': '灵感海洋',
  'optimization/index.md': '博客进化日志',
  'todoList/index.md': '26 周学习清单',
  'todoList/recent.md': '近期规划',
  'me/index.md': '关于我',
  'me/money-index.md': '工作述职',
  'me/resume/index.md': '个人简历',
  'other/index.md': '友情链接',
  'firework/index.md': '烟花',
  'test-index.md': '功能测试',
  'other/homeApp/index.md': '装修之家电选择',
  'other/pcInstall/pcinstall-index.md': '电脑软件与插件',
  'other/pcInstall/company-index.md': '工作资料与 Office 预览',
  'other/pcInstall/nodeInstall.md': 'Node.js 开发环境：nvm 与 Volta',
  'elpis/dsl/index.md': 'Elpis DSL 配置设计',
  'elpis/dsl/index1.md': 'Elpis Schema 与 DSL 实践',
  'elpis/dynamic-components/index.md': 'Elpis 动态组件设计',
  'elpis/dynamic-components/index2.md': 'Elpis 动态组件进阶',
  'elpis/elpis-core/index.md': 'Elpis Core 服务端架构',
  'elpis/front-build/index.md': 'Elpis 前端构建体系',
  'elpis/front-build/blocks/splitChunks.md': 'Webpack 代码分割与 splitChunks',
}
const functionPages = new Set([
  'index.md',
  'articles/index.md',
  'favorites/index.md',
  'install/index.md',
  'install/share/index.md',
  'steam/index.md',
  'ai-resources/index.md',
  'prompts/index.md',
  'prompts/explore/index.md',
  'inspiration/index.md',
  'optimization/index.md',
  'todoList/index.md',
  'todoList/recent.md',
  'me/index.md',
  'me/money-index.md',
  'me/resume/index.md',
  'other/index.md',
  'firework/index.md',
  'test-index.md',
  'other/homeApp/index.md',
])
const loginHeading = /^(?:恭喜.*(?:登[录陆]).*成功|登[录陆]成功|认证回调)$/
const privateFeatures =
  /^(?:favorites|inspiration|optimization)(?:\/|$)|^todoList\/recent\.md$|^archiving\/2026\/12\/(?:15\/tiaotiao|18\/tiaotiao-short)\.md$/

export const normalizeContentRoute = (route) =>
  route
    .split(/[?#]/, 1)[0]
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/')
    .replace(/\/$/, '') || '/'
const routeOf = (file) => '/' + file.replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')
const fileOf = (url) => {
  const route = url.split(/[?#]/, 1)[0]
  return route.slice(1) + (route.endsWith('/') ? 'index.md' : '.md')
}
const cleanTitle = (title) =>
  String(title || '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/[*`]/g, '')
    .trim()
const plainBody = (body) => body.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')

async function walk(directory) {
  const nested = await Promise.all(
    (await readdir(directory, { withFileTypes: true }))
      .filter((entry) => !entry.name.startsWith('.') && entry.name !== 'public')
      .map((entry) =>
        entry.isDirectory()
          ? walk(resolve(directory, entry.name))
          : entry.name.endsWith('.md')
          ? [resolve(directory, entry.name)]
          : [],
      ),
  )
  return nested.flat()
}

function normalizedDate(value) {
  if (value instanceof Date)
    return Number.isNaN(value.valueOf()) ? null : value.toISOString().slice(0, 10)
  const match = String(value || '').match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})(?:$|[ T])/)
  if (!match) return null
  const [, year, month, day] = match.map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  )
    return null
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function gitDates(root) {
  const dates = new Map()
  try {
    const output = execFileSync(
      'git',
      [
        '-c',
        'core.quotepath=false',
        'log',
        '--no-renames',
        '--format=@@%aI',
        '--name-only',
        '--diff-filter=A',
        '--',
        'docs',
      ],
      {
        cwd: root,
        encoding: 'utf8',
        maxBuffer: 8 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    )
    let date = null
    for (const line of output.split(/\r?\n/)) {
      if (line.startsWith('@@')) date = normalizedDate(line.slice(2))
      else if (line.startsWith('docs/') && date) dates.set(line.slice(5), date)
    }
  } catch {
    /* New checkouts and fixtures can have no Git history. */
  }
  return dates
}

async function firstSeenDates(root) {
  let snapshot
  try {
    snapshot = JSON.parse(
      await readFile(resolve(root, 'scripts/data/content-first-seen.json'), 'utf8'),
    )
  } catch (error) {
    if (error.code === 'ENOENT') return new Map()
    throw error
  }
  const dates = new Map()
  for (const [file, value] of Object.entries(snapshot)) {
    const date = normalizedDate(value)
    if (file.startsWith('docs/') && file.endsWith('.md') && date) dates.set(file.slice(5), date)
  }
  return dates
}

function categoryOf(file, book) {
  if (file.startsWith('archiving/')) return '历史记录'
  if (file.startsWith('relationgraph/')) return '图谱与数据'
  if (/^other\/(vue2|vue3|vben)\//.test(file)) return 'Vue 与组件'
  if (file.startsWith('other/css/')) return 'CSS 与前端技巧'
  if (/^(workflow|efficiency|elpis)\//.test(file) || file.startsWith('other/deepseek/'))
    return 'AI 与工程实践'
  if (/^other\/(codeInspector|deploy|tjq|soft|vscode|pcInstall|performance|jwc)\//.test(file))
    return '工具与部署'
  if (/^(me|todoList)\//.test(file)) return '个人与计划'
  return book?.category === 'data'
    ? '图谱与数据'
    : functionPages.has(file)
    ? '功能页面'
    : '其他内容'
}

/** Collect only publishable metadata; never read .private or copy Markdown bodies. */
export async function collectContentCatalog(root = projectRoot, options = {}) {
  const docs = resolve(root, 'docs')
  const files = (await walk(docs)).map((file) => relative(docs, file).replaceAll('\\', '/')).sort()
  const pages = new Map()
  for (const file of files) {
    if (
      ['callback.md', '404.md', 'wine/index.md', 'other/jwc/index.md'].includes(file) ||
      /^(?:nav|tag)\//.test(file) ||
      file === 'archiving/index.md' ||
      file.startsWith('other/openSource/')
    )
      continue
    const { data, content } = matter(await readFile(resolve(docs, file), 'utf8'))
    if (data.status === 'draft') continue
    const body = plainBody(content)
    const heading = cleanTitle(body.match(/^#{1,2}\s+(.+)$/m)?.[1])
    pages.set(file, {
      file,
      data,
      heading,
      body,
      protected:
        data.privateArticle === true ||
        /<(?:AuthGuard|PrivateArticle|OwnerArea)(?:\s|\/?>)/.test(body) ||
        privateFeatures.test(file),
    })
  }
  const aliases = new Map()
  const includedSources = new Map()
  for (const file of pages.keys()) {
    const wrapper = file.replace(/\.md$/, '-index.md')
    if (pages.has(wrapper)) aliases.set(file, wrapper)
  }
  // A page made entirely of one Markdown include is a reading wrapper, not a second article.
  for (const page of pages.values()) {
    const include = page.body.trim().match(/^<!--\s*@include:\s*([^#\s]+\.md)\s*-->$/)
    if (!include || /^(?:https?:|\/)/.test(include[1])) continue
    const source = posix.normalize(posix.join(posix.dirname(page.file), include[1]))
    if (source !== page.file && pages.has(source) && !aliases.has(source)) {
      aliases.set(source, page.file)
      includedSources.set(page.file, source)
    }
  }
  // Some reading shells are named explicitly rather than foo-index.md.
  for (const page of pages.values()) {
    if (!page.protected || !loginHeading.test(page.heading)) continue
    const target = page.body.match(/\[[^\]]+\]\(([^)#?]+\.md)(?:[?#][^)]*)?\)/)?.[1]
    if (target && !/^(?:https?:|\/\/)/.test(target))
      page.target = posix.normalize(posix.join(dirname(page.file).replaceAll('\\', '/'), target))
  }
  const bookForFile = new Map(
    articles.map((book) => [aliases.get(fileOf(book.url)) || fileOf(book.url), book]),
  )
  const collections = articles.flatMap((book) => {
    const file = fileOf(book.url)
    return file.endsWith('/index.md') && !functionPages.has(file) && book.collection !== false
      ? [{ book, prefix: file.slice(0, -'index.md'.length) }]
      : []
  })
  // Tracked first-seen dates keep existing records stable in shallow CI clones.
  // A build only reads the snapshot; it never updates historical dates.
  const snapshot = await firstSeenDates(root)
  const history = options.gitDates === false ? new Map() : gitDates(root)
  const entries = []
  for (const page of pages.values()) {
    if (aliases.has(page.file)) continue
    const rawFile = page.file.replace(/-index\.md$/, '.md')
    const underlying = includedSources.has(page.file)
      ? pages.get(includedSources.get(page.file))
      : rawFile !== page.file
      ? pages.get(rawFile)
      : undefined
    const target = page.target ? pages.get(page.target) : undefined
    const metadata = underlying || (loginHeading.test(page.heading) ? target : null) || page
    const book = bookForFile.get(page.file)
    const title = cleanTitle(
      labels[page.file] ||
        book?.title ||
        page.data.title ||
        metadata.data.title ||
        metadata.heading,
    )
    if (!title || loginHeading.test(title)) continue
    const fallback = page.file.replace(/(?:\/index)?\.md$/, '').replaceAll('/', ' · ')
    const directDate = normalizedDate(metadata.data.date) || normalizedDate(page.data.date)
    const pathDate = normalizedDate(
      page.file
        .match(/^archiving\/(\d{4})\/(\d{1,2})\/(\d{1,2})\//)
        ?.slice(1)
        .join('/'),
    )
    const historyDate =
      snapshot.get(underlying?.file || page.file) ||
      snapshot.get(page.file) ||
      history.get(underlying?.file || page.file) ||
      history.get(page.file)
    const date = directDate || pathDate || historyDate || null
    const bookIds = new Set(book ? [book.id] : [])
    for (const collection of collections)
      if (page.file.startsWith(collection.prefix)) bookIds.add(collection.book.id)
    const requiresLogin =
      page.protected ||
      !!underlying?.protected ||
      collections.some(
        ({ prefix }) => page.file.startsWith(prefix) && pages.get(prefix + 'index.md')?.protected,
      )
    const collectionShell = loginHeading.test(page.heading) && !underlying
    const kind =
      page.data.contentKind || book?.contentKind ||
      (collectionShell || functionPages.has(page.file)
        ? 'page'
        : page.file.startsWith('relationgraph/')
        ? 'example'
        : 'article')
    const tags = Array.isArray(metadata.data.tags)
      ? [
          ...new Set(
            metadata.data.tags
              .filter((tag) => typeof tag === 'string' && tag.trim())
              .map((tag) => tag.trim()),
          ),
        ]
      : []
    const href = routeOf(page.file)
    entries.push({
      id: normalizeContentRoute(href),
      href,
      title: title || fallback,
      date,
      dateSource: directDate
        ? 'frontmatter'
        : pathDate
        ? 'archive-path'
        : historyDate
        ? 'git'
        : 'unknown',
      tags,
      category: categoryOf(page.file, book),
      kind,
      requiresLogin,
      bookIds: [...bookIds],
    })
  }
  const books = articles.map((book) => {
    const covered = entries.filter((entry) => entry.bookIds.includes(book.id))
    return {
      id: book.id,
      url: book.url,
      title: book.title,
      count: covered.filter((entry) => entry.kind !== 'page').length,
      hrefs: covered.map((entry) => entry.href),
    }
  })
  return {
    entries,
    books,
    stats: {
      total: entries.length,
      articles: entries.filter((entry) => entry.kind === 'article').length,
      examples: entries.filter((entry) => entry.kind === 'example').length,
      pages: entries.filter((entry) => entry.kind === 'page').length,
      undated: entries.filter((entry) => !entry.date).length,
    },
  }
}

export async function writeContentCatalog(root = projectRoot, catalog) {
  const result = catalog || (await collectContentCatalog(root))
  const destination = resolve(root, '.generated/content-index.mjs')
  await mkdir(dirname(destination), { recursive: true })
  await writeFile(destination, 'export default ' + JSON.stringify(result, null, 2) + '\n')
  return result
}
