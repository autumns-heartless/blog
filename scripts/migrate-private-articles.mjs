import { readFile, writeFile, mkdir, rename, access } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { privateArticleRoutes } from './lib/private-article-routes.mjs'

const defaultRoot = fileURLToPath(new URL('../', import.meta.url))
export async function migratePrivateArticles(root = defaultRoot) {
  const privateRoot = join(root, '.private/private-articles')
  const manifestPath = join(privateRoot, 'migration.json')
  try {
    await access(manifestPath)
    throw new Error('Migration already exists; do not overwrite private sources')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  const originals = []
  const dependencies = [
    'me/Swiper.vue',
    'me/Font.vue',
    'me/images/playVideo.svg',
    'other/pcInstall/data.ts',
  ]
  // Read every source first: a missing input must not cause a partial migration.
  for (const route of privateArticleRoutes) {
    const source = await readFile(join(root, 'docs', route))
    originals.push({ route, source })
  }
  for (const route of dependencies) await access(join(root, 'docs', route))
  for (const { route, source } of originals) {
    const target = join(privateRoot, 'source', route)
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, source, { flag: 'wx' })
  }
  for (const route of dependencies) {
    const target = join(privateRoot, 'source', route)
    await mkdir(dirname(target), { recursive: true })
    await rename(join(root, 'docs', route), target)
  }
  for (const { route, source } of originals) {
    const component = relative(
      dirname(join(root, 'docs', route)),
      join(root, 'docs/.vitepress/theme/components/PrivateArticle.vue'),
    ).replaceAll('\\', '/')
    const rawMetadata =
      source.toString('utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || 'title: 私密文章'
    const indentation = Math.min(
      ...rawMetadata
        .split('\n')
        .filter((line) => line.trim())
        .map((line) => line.match(/^ */)[0].length),
    )
    const metadata = rawMetadata
      .split('\n')
      .map((line) => line.slice(indentation))
      .join('\n')
    await writeFile(
      join(root, 'docs', route),
      `---\n${metadata}\nprivateArticle: true\n---\n\n<script setup>\nimport PrivateArticle from '${
        component.startsWith('.') ? component : './' + component
      }'\n</script>\n\n<PrivateArticle article="${route}" />\n`,
    )
  }
  await writeFile(
    manifestPath,
    JSON.stringify(
      {
        version: 1,
        originals: originals.map(({ route, source }) => ({
          route,
          sha256: createHash('sha256').update(source).digest('hex'),
          bytes: source.length,
        })),
        dependencies,
      },
      null,
      2,
    ) + '\n',
  )
  return { articles: originals.length, dependencies: dependencies.length }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  console.log(JSON.stringify(await migratePrivateArticles()))
}
