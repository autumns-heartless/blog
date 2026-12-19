import { cp, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const root = dirname(require.resolve('pdfjs-dist/package.json'))
const target = new URL('../docs/public/pdfjs/', import.meta.url)
await mkdir(target, { recursive: true })
for (const directory of ['cmaps', 'standard_fonts', 'wasm']) {
  await cp(join(root, directory), new URL(directory, target), { recursive: true })
}
