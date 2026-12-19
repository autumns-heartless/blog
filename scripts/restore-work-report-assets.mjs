import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { getWorkReportImageEntries } from './lib/work-report-images.mjs'

const rootDefault = fileURLToPath(new URL('../', import.meta.url))
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex')

// The caller checks out the user-supplied DrawBoard repository. No credentials,
// private article text, or downloaded images are written to public site assets.
export async function restoreWorkReportAssets(archive, root = rootDefault) {
  const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
    cwd: archive,
    encoding: 'utf8',
  }).trim()
  const privateRoot = join(root, '.private/private-articles')
  const source = await readFile(join(privateRoot, 'source/me/Swiper.vue'), 'utf8')
  const entries = getWorkReportImageEntries(source)
  const pending = []
  for (const entry of entries) {
    const bytes = await readFile(join(archive, 'money', entry.fileName))
    if (bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
      throw new Error(`Backup is not a PNG: ${entry.fileName}`)
    }
    const path = join(privateRoot, 'assets/work-report', entry.fileName)
    try {
      if (hash(await readFile(path)) !== hash(bytes))
        throw new Error(`Existing private asset differs: ${entry.fileName}`)
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
    pending.push({ ...entry, bytes, path, sha256: hash(bytes) })
  }
  await mkdir(join(privateRoot, 'assets/work-report'), { recursive: true })
  for (const item of pending) await writeFile(item.path, item.bytes)
  const provenance = {
    repository: 'https://github.com/autumns-heartless/DrawBoard',
    commit,
    assets: pending.map(({ key, fileName, sha256 }) => ({
      key,
      path: `money/${fileName}`,
      sha256,
    })),
  }
  await writeFile(
    join(privateRoot, 'work-report-backups.json'),
    `${JSON.stringify(provenance, null, 2)}\n`,
  )
  return { restored: pending.length, commit }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2])
    throw new Error('Usage: node scripts/restore-work-report-assets.mjs <DrawBoard checkout>')
  console.log(JSON.stringify(await restoreWorkReportAssets(resolve(process.argv[2]))))
}
