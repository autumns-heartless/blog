import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import matter from 'gray-matter'
import { collectContentCatalog } from './content-catalog.mjs'
import { routePermission } from '../netlify/lib/site-route-permissions.mjs'

export function publicRouteKey(url, basePath = '') {
  let path = url.replace(/^\//, '')
  if (basePath && path.startsWith(`${basePath}/`)) path = path.slice(basePath.length + 1)
  return path
    .replace(/\.html$/, '')
    .replace(/\/$/, '')
    .replace(/(^|\/)index$/, '')
}

export function filterPublicSitemapItems(items, pages, basePath = '') {
  const allowed = new Set(pages.map((page) => publicRouteKey(page.href)))
  return items.filter((item) => allowed.has(publicRouteKey(item.url, basePath))).map(item => {
    if (!basePath) return item
    const path = item.url.replace(/^\//, '')
    return { ...item, url: path.startsWith(`${basePath}/`) ? path : `${basePath}/${path}` }
  })
}

// Public outputs reuse the catalog's private/wrapper classification; no private
// directory or private body is copied into an RSS or sitemap entry.
export async function collectPublicPages(root) {
  const catalog = await collectContentCatalog(root)
  const result = []
  for (const entry of catalog.entries) {
    if (entry.requiresLogin || routePermission(entry.href)) continue
    const relative = entry.href.endsWith('/')
      ? `${entry.href.slice(1)}index.md`
      : `${entry.href.slice(1)}.md`
    const { data } = matter(await readFile(resolve(root, 'docs', relative), 'utf8'))
    if (data.status === 'draft' || data.featureStage === 'planned' || data.robots === 'noindex')
      continue
    result.push({
      ...entry,
      description: typeof data.description === 'string' ? data.description : '',
      author: typeof data.author === 'string' ? data.author : '',
      reprinted: data.reprinted === true,
    })
  }
  return result
}
