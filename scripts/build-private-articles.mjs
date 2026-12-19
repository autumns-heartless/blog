import { readFile, writeFile, mkdir, readdir, stat, unlink } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { privateArticleRoutes } from './lib/private-article-routes.mjs'
import { restoreWorkReportImages, restoreWorkReportArticle } from './lib/work-report-images.mjs'
import { workReportLayout, workReportTraining } from './lib/work-report-layout.mjs'

const rootDefault = fileURLToPath(new URL('../', import.meta.url))
const digest = (data) => createHash('sha256').update(data).digest('hex')
const mime = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.ico': 'image/x-icon',
  '.zip': 'application/zip',
}

async function files(directory) {
  const result = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) result.push(...(await files(path)))
    else result.push(path)
  }
  return result
}

/** Compiles only the fixed migrated articles. Outputs never enter docs/ or dist/. */
export async function buildPrivateArticles(root = rootDefault) {
  const require = createRequire(import.meta.resolve('vitepress'))
  const projectRequire = createRequire(join(root, 'package.json'))
  const vite = await import(pathToFileURL(require.resolve('vite')).href)
  const build = vite.build || vite.default.build
  const { default: vue } = await import(pathToFileURL(require.resolve('@vitejs/plugin-vue')).href)
  const { createMarkdownRenderer, resolveConfig } = await import('vitepress')
  const privateRoot = join(root, '.private/private-articles')
  const sourceRoot = join(privateRoot, 'source')
  const site = await resolveConfig(join(root, 'docs'), 'build', 'production')
  const md = await createMarkdownRenderer(join(root, 'docs'), { ...site.markdown, cache: false })
  const preview = site.vite?.plugins
    ?.flat(Infinity)
    .find((plugin) => plugin?.name === 'vite:markdown-preview')
  if (preview?.configResolved)
    await preview.configResolved({ root, plugins: [{ name: 'vitepress' }, { name: 'vite:vue' }] })
  const manifest = JSON.parse(await readFile(join(privateRoot, 'migration.json'), 'utf8'))
  const assets = {}
  const assetPaths = new Map()
  const external = new Set()
  const articles = {}
  async function protectAsset(url, route) {
    if (/^https?:\/\//i.test(url)) {
      external.add(url)
      return url
    }
    if (/^(?:#|data:|mailto:|javascript:)/i.test(url)) return url
    let pathname
    try {
      pathname = decodeURIComponent(url.split(/[?#]/)[0])
    } catch {
      throw new Error(`Invalid asset URL in ${route}`)
    }
    if (!mime[extname(pathname).toLowerCase()]) return url
    const candidates = pathname.startsWith('/')
      ? [join(privateRoot, 'assets', pathname), join(root, 'docs/public', pathname)]
      : [
          resolve(dirname(join(sourceRoot, route)), pathname),
          resolve(dirname(join(root, 'docs', route)), pathname),
        ]
    let assetPath, bytes
    for (const path of candidates) {
      try {
        bytes = await readFile(path)
        assetPath = path
        break
      } catch (error) {
        if (error.code !== 'ENOENT') throw error
      }
    }
    if (!assetPath) throw new Error(`Missing local private asset: ${route}: ${pathname}`)
    const id = digest(bytes)
    assets[id] = {
      contentType: mime[extname(pathname).toLowerCase()],
      bytes: bytes.length,
      sha256: id,
    }
    await mkdir(join(privateRoot, 'upload-assets'), { recursive: true })
    await writeFile(join(privateRoot, 'upload-assets', id), bytes)
    assetPaths.set(assetPath, { id, pathname })
    return `/.netlify/functions/private-article-asset?id=${id}`
  }
  const dependencyTransforms = new Map()
  for (const dependency of manifest.dependencies.filter(
    (path) => path.endsWith('.ts') || path === 'me/Swiper.vue',
  )) {
    let source = await readFile(join(sourceRoot, dependency), 'utf8')
    if (dependency === 'me/Swiper.vue') {
      source = await restoreWorkReportImages(source, (url) => protectAsset(url, dependency))
    }
    for (const match of [...source.matchAll(/\b(?:icon|src|link)\s*:\s*(['"])([^'"]+)\1/g)]) {
      const replacement = await protectAsset(match[2], dependency)
      source = source.split(match[1] + match[2] + match[1]).join(match[1] + replacement + match[1])
    }
    dependencyTransforms.set(join(sourceRoot, dependency).replaceAll('\\', '/'), source)
  }
  for (const route of privateArticleRoutes) {
    const source = await readFile(join(sourceRoot, route), 'utf8')
    const record = manifest.originals.find((item) => item.route === route)
    if (!record || digest(Buffer.from(source)) !== record.sha256)
      throw new Error(`Private source changed without migration review: ${route}`)
    const env = { path: join(root, 'docs', route), relativePath: route, cleanUrls: true }
    const renderedSource = preview?.load
      ? await preview.load(join(sourceRoot, route).replaceAll('\\', '/'))
      : source
    let html = md.render(typeof renderedSource === 'string' ? renderedSource : source, env)
    if (route === 'me/money.md') {
      html = restoreWorkReportArticle(html)
      const gallery = await readFile(join(sourceRoot, 'me/Swiper.vue'), 'utf8')
      html = workReportLayout(html, await workReportTraining(gallery, protectAsset))
    }
    const urls = [...html.matchAll(/(?<![:\w-])(?:src|href|poster)="([^"]+)"/g)].map(
      (match) => match[1],
    )
    for (const url of new Set(urls)) {
      const protectedUrl = await protectAsset(url, route)
      html = html.split(`="${url}"`).join(`="${protectedUrl}"`)
    }
    const sfc = [
      ...(route === 'me/money.md' ? [] : env.sfcBlocks?.scripts || []).map((item) => item.content),
      `<template><div class="private-article-body">${html}</div></template>`,
      ...(route === 'me/money.md' ? [] : env.sfcBlocks?.styles || []).map((item) => item.content),
    ].join('\n')
    const result = await build({
      configFile: false,
      root,
      publicDir: false,
      logLevel: 'error',
      plugins: [
        {
          name: 'private-markdown',
          enforce: 'pre',
          resolveId(id) {
            if (
              id === 'vue' ||
              id === 'vitepress' ||
              id.startsWith('.') ||
              id.startsWith('/') ||
              /^[A-Z]:/i.test(id)
            )
              return
            try {
              return projectRequire.resolve(id)
            } catch {
              return
            }
          },
          transform(code, id) {
            if (dependencyTransforms.has(id)) return dependencyTransforms.get(id)
            if (id === join(sourceRoot, route).replaceAll('\\', '/')) return sfc
          },
        },
        ...(preview ? [preview] : []),
        vue({
          include: [/\.vue$/, /\.md$/],
          template: { transformAssetUrls: { includeAbsolute: false } },
        }),
      ],
      define: { 'process.env.NODE_ENV': '"production"' },
      build: {
        write: false,
        minify: true,
        emptyOutDir: false,
        sourcemap: false,
        cssCodeSplit: false,
        lib: { entry: join(sourceRoot, route), name: '__PrivateArticle', formats: ['iife'] },
        rollupOptions: {
          external: ['vue', 'vitepress'],
          output: {
            inlineDynamicImports: true,
            globals: {
              vue: '__BLOG_PRIVATE_ARTICLES__.Vue',
              vitepress: '__BLOG_PRIVATE_ARTICLES__.Vitepress',
            },
          },
        },
      },
    })
    const outputs = (Array.isArray(result) ? result : [result]).flatMap((item) => item.output)
    const js = outputs
      .filter((item) => item.type === 'chunk')
      .map((item) => item.code)
      .join('\n')
    const css = outputs
      .filter((item) => item.type === 'asset' && item.fileName.endsWith('.css'))
      .map((item) => String(item.source))
      .join('\n')
    if (outputs.some((item) => item.type === 'asset' && !item.fileName.endsWith('.css')))
      throw new Error(`Unmapped compiled asset: ${route}`)
    articles[route] = { js, css, sha256: digest(js) }
  }
  // Move local assets out of public only after all articles compile. Preserve bytes
  // under a path that the next build can resolve, and fail on shared private files.
  const publicSources = (await files(join(root, 'docs'))).filter((path) =>
    /\.(?:md|vue|[cm]?[jt]s)$/.test(path),
  )
  const sources = await Promise.all(
    publicSources.map(async (path) => ({ path, text: await readFile(path, 'utf8') })),
  )
  const moved = []
  for (const [path, { id, pathname }] of assetPaths) {
    const docsRoot = join(root, 'docs').replaceAll('\\', '/') + '/'
    const publicRoot = join(root, 'docs/public').replaceAll('\\', '/') + '/'
    if (!path.replaceAll('\\', '/').startsWith(docsRoot)) continue
    const shared = sources.some(
      (item) => item.text.includes(pathname) || item.text.includes(encodeURI(pathname)),
    )
    if (shared) {
      // Decorative shared assets are public by design; document this explicitly.
      if (/\/(?:download\.svg|favicon\.ico)$/.test(pathname)) {
        assets[id].publicDecoration = true
        continue
      }
      throw new Error(`Private asset also referenced by public source: ${pathname}`)
    }
    const target = path.replaceAll('\\', '/').startsWith(publicRoot)
      ? join(privateRoot, 'assets', pathname)
      : join(sourceRoot, relative(join(root, 'docs'), path))
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, await readFile(path))
    await unlink(path)
    moved.push(pathname)
  }
  await writeFile(
    join(privateRoot, 'bundle.mjs'),
    `// Generated private data. Never serve as a static asset.\nexport default ${JSON.stringify({
      articles,
      assets,
    })}\n`,
  )
  await writeFile(
    join(privateRoot, 'asset-upload.json'),
    JSON.stringify(
      {
        store: 'private-article-assets',
        assets: Object.entries(assets).map(([id, item]) => ({
          id,
          ...item,
          path: `upload-assets/${id}`,
        })),
      },
      null,
      2,
    ) + '\n',
  )
  await writeFile(
    join(privateRoot, 'build-report.json'),
    JSON.stringify(
      {
        articles: Object.keys(articles).length,
        assets: Object.keys(assets).length,
        moved,
        external: [...external],
        bytes: Object.values(articles).reduce(
          (sum, item) => sum + Buffer.byteLength(item.js) + Buffer.byteLength(item.css),
          0,
        ),
      },
      null,
      2,
    ) + '\n',
  )
  return { articles: Object.keys(articles).length, assets: Object.keys(assets).length }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  console.log(JSON.stringify(await buildPrivateArticles()))
