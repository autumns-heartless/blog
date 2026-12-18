import { readFile, readdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { privateArticleRoutes } from './lib/private-article-routes.mjs'

async function files(root) {
  const result = []
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (entry.name === '.vitepress') continue
    const path = join(root, entry.name)
    if (entry.isDirectory()) result.push(...(await files(path)))
    else result.push(path)
  }
  return result
}
const digest = (body) => createHash('sha256').update(body).digest('hex')

export async function checkPrivateBuild(root, outputDirectory = join(root, 'dist')) {
  const { prompts } = await import(
    pathToFileURL(join(root, '.private/personal-prompts/content.mjs')).href
  )
  const { default: bundle } = await import(
    pathToFileURL(join(root, '.private/private-articles/bundle.mjs')).href
  )
  const publicFiles = (await files(join(root, 'docs'))).filter((file) =>
    /\.(?:md|vue|[cm]?[jt]s)$/.test(file),
  )
  const publicSource = (await Promise.all(publicFiles.map((file) => readFile(file, 'utf8')))).join(
    '\n',
  )
  const candidates = new Set(
    prompts
      .flatMap((entry) => [entry.prompt.slice(0, 80), ...entry.explanation])
      .filter((text) => text.length > 24),
  )
  for (const route of privateArticleRoutes) {
    const source = await readFile(join(root, '.private/private-articles/source', route), 'utf8')
    for (const sentence of source.match(/[\u3400-\u9fff，。；：！？、（）“”]{25,}/g) || []) {
      if (!publicSource.includes(sentence)) candidates.add(sentence)
    }
  }
  const needles = [...candidates].flatMap((text) => [
    text,
    JSON.stringify(text).slice(1, -1),
    text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
  ])
  const output = await files(outputDirectory)
  if (!output.length) throw new Error('Public build directory is empty')
  for (const file of output) {
    const body = await readFile(file)
    const asset = bundle.assets[digest(body)]
    if (asset && !asset.publicDecoration)
      throw new Error(`Private asset leaked into public build: ${file}`)
    if (/\.(?:html|js|mjs|css|json|map|xml|txt)$/.test(file)) {
      const text = body.toString('utf8')
      if (needles.some((needle) => text.includes(needle)))
        throw new Error(`Private content leaked into public build: ${file}`)
      if (text.includes('Generated private data. Never serve as a static asset.'))
        throw new Error(`Private module leaked into public build: ${file}`)
    }
  }
  return {
    files: output.length,
    privateSentinels: candidates.size,
    privateAssets: Object.keys(bundle.assets).length,
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  console.log(
    JSON.stringify(
      await checkPrivateBuild(
        root,
        process.argv[2] ? resolve(process.argv[2]) : join(root, 'dist'),
      ),
    ),
  )
}
