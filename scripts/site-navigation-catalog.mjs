import { mkdir, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  collectContentCatalog,
  writeContentCatalog,
  normalizeContentRoute,
} from './content-catalog.mjs'
import {
  headerNavigation,
  headerContentPrefixes,
  symbiosis,
} from '../docs/.vitepress/configs/navigation-links.mjs'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const headerRoutes = new Set()
// The signed-in header exposes this utility outside the main navigation list.
headerRoutes.add('/access')
function collectHeaderRoutes(items) {
  for (const item of items) {
    if (item.link) headerRoutes.add(normalizeContentRoute(item.link))
    if (item.items) collectHeaderRoutes(item.items)
  }
}
collectHeaderRoutes(headerNavigation)
collectHeaderRoutes(symbiosis.items)

function navigationFromCatalog(catalog) {
  const items = catalog.entries
    .filter((entry) => {
      const route = normalizeContentRoute(entry.href)
      return (
        !entry.bookIds.length &&
        route !== '/' &&
        !headerRoutes.has(route) &&
        !/^\/(?:archiving|tag|nav)(?:\/|$)/.test(route) &&
        !headerContentPrefixes.some((prefix) => entry.href.startsWith(prefix))
      )
    })
    .map(({ title, href }) => ({ title, href }))
  const priority = [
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
    '/access/',
  ]
  items.sort((a, b) => {
    const ai = priority.indexOf(a.href),
      bi = priority.indexOf(b.href)
    return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi) || a.title.localeCompare(b.title, 'zh-CN')
  })
  return { groups: items.length ? [{ id: 'site', title: '站内入口', items }] : [] }
}
export async function collectSiteNavigation(root = projectRoot) {
  return navigationFromCatalog(await collectContentCatalog(root))
}
export async function writeSiteNavigation(root = projectRoot) {
  const catalog = navigationFromCatalog(await writeContentCatalog(root))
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
