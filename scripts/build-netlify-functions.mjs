import { createRequire } from 'node:module'
import { readdir, mkdir, unlink } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join, resolve, delimiter } from 'node:path'
import { writeSiteNavigation } from './site-navigation-catalog.mjs'
import { buildPrivateArticles } from './build-private-articles.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const viteRequire = createRequire(import.meta.resolve('vitepress'))
const { build } = createRequire(viteRequire.resolve('vite'))('esbuild')

// Bundle dependencies before handing functions to the deploy CLI. This also
// works from a worktree whose node_modules is a Windows directory junction.
export async function buildNetlifyFunctions(outdir = join(root, '.tmp/netlify-functions')) {
  await buildPrivateArticles(root)
  await writeSiteNavigation(root)
  const source = join(root, 'netlify/functions')
  const names = (await readdir(source)).filter((name) => name.endsWith('.mjs')).sort()
  await mkdir(outdir, { recursive: true })
  for (const name of await readdir(outdir)) {
    if (name.endsWith('.mjs') && !names.includes(name)) await unlink(join(outdir, name))
  }
  await build({
    entryPoints: names.map((name) => join(source, name)),
    nodePaths: (process.env.NODE_PATH || '').split(delimiter).filter(Boolean),
    outdir,
    outExtension: { '.js': '.mjs' },
    bundle: true,
    platform: 'node',
    target: 'node20',
    format: 'esm',
    sourcemap: false,
    logLevel: 'silent',
    banner: {
      js: "import { createRequire as __nodeCreateRequire } from 'node:module'; const require = __nodeCreateRequire(import.meta.url);",
    },
  })
  return names
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const names = await buildNetlifyFunctions()
  console.log('Bundled %d Netlify functions with their dependencies.', names.length)
}
