import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve, relative, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import matter from 'gray-matter'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const groups = [
  ['everyday', '常用页面'],
  ['ai-engineering', 'AI 与工程实践'],
  ['frontend', '前端与组件'],
  ['tools', '工具与部署'],
  ['graph', '图谱与交互示例'],
  ['archive', '归档文章'],
  ['personal', '个人与其他'],
]
const labels = {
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
  'tag/index.md': '文章标签',
  'archiving/index.md': '文章归档',
  'me/index.md': '关于我',
  'me/money-index.md': '工作述职',
  'me/resume/index.md': '个人简历',
  'other/index.md': '友情链接',
  'firework/index.md': '烟花',
  'test-index.md': '功能测试',
  'other/homeApp/index.md': '装修之家电选择',
  'other/pcInstall/pcinstall-index.md': '电脑软件与插件',
  'other/pcInstall/company-index.md': '工作资料与 Office 预览',
}
const everyday = new Set([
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
  'tag/index.md',
  'archiving/index.md',
])
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(
    entries
      .filter((e) => !e.name.startsWith('.') && e.name !== 'public')
      .map((e) =>
        e.isDirectory()
          ? walk(resolve(directory, e.name))
          : e.name.endsWith('.md')
          ? [resolve(directory, e.name)]
          : [],
      ),
  )
  return nested.flat()
}
function groupOf(file) {
  if (everyday.has(file)) return 'everyday'
  if (/^(workflow|efficiency|elpis)\//.test(file) || file.startsWith('other/deepseek/'))
    return 'ai-engineering'
  if (/^other\/(vue2|vue3|vben|css)\//.test(file)) return 'frontend'
  if (/^other\/(codeInspector|deploy|tjq|soft|vscode|pcInstall|performance|jwc)\//.test(file))
    return 'tools'
  if (file.startsWith('relationgraph/')) return 'graph'
  if (file.startsWith('archiving/')) return 'archive'
  return 'personal'
}
export async function collectSiteNavigation(root = projectRoot) {
  const docs = resolve(root, 'docs')
  const files = (await walk(docs)).map((file) => relative(docs, file).replaceAll('\\', '/')).sort()
  const names = new Set(files)
  const result = groups.map(([id, title]) => ({ id, title, items: [] }))
  for (const file of files) {
    if (
      ['index.md', 'callback.md', '404.md', 'wine/index.md', 'other/jwc/index.md'].includes(file) ||
      file.startsWith('nav/') ||
      file.startsWith('other/openSource/')
    )
      continue
    // Existing -index pages are the intended login/reader entrances for these articles.
    if (names.has(file.replace(/\.md$/, '-index.md'))) continue
    const { data, content } = matter(await readFile(resolve(docs, file), 'utf8'))
    const heading = content.match(/^#\s+(.+)$/m)?.[1]
    const fallback = file.replace(/(?:\/index)?\.md$/, '').replaceAll('/', ' · ')
    const title = String(labels[file] || data.title || heading || fallback)
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]*>/g, '')
      .replace(/[*`]/g, '')
      .trim()
    const href = '/' + file.replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')
    result.find((group) => group.id === groupOf(file)).items.push({ title, href })
  }
  for (const group of result)
    group.items.sort((a, b) => {
      const priority = Object.values(labels)
      const ai = priority.indexOf(a.title),
        bi = priority.indexOf(b.title)
      if (ai !== bi && (ai !== -1 || bi !== -1))
        return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi)
      return a.title.localeCompare(b.title, 'zh-CN')
    })
  return { groups: result.filter((group) => group.items.length) }
}
export async function writeSiteNavigation(root = projectRoot) {
  const catalog = await collectSiteNavigation(root)
  const destination = resolve(root, '.generated/site-navigation.mjs')
  await mkdir(dirname(destination), { recursive: true })
  await writeFile(destination, 'export default ' + JSON.stringify(catalog, null, 2) + '\n')
  return catalog
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const result = await writeSiteNavigation()
  console.log(
    `Prepared ${result.groups.reduce(
      (sum, group) => sum + group.items.length,
      0,
    )} authenticated navigation entries.`,
  )
}
