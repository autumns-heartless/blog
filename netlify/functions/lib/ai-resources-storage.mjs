import { mkdir, open, readFile, rename, stat, unlink, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'
import { getStore } from '@netlify/blobs'

export function createFileCrawlStorage(
  filename = resolve('.cache/ai-resources/top100-state.json'),
) {
  const read = async () => {
    try {
      return JSON.parse(await readFile(filename, 'utf8'))
    } catch (error) {
      if (error.code === 'ENOENT') return null
      throw error
    }
  }
  return {
    read,
    async update(operation) {
      await mkdir(dirname(filename), { recursive: true })
      const lockPath = filename + '.lock'
      let lock
      try {
        lock = await open(lockPath, 'wx')
      } catch (error) {
        if (error.code !== 'EEXIST') throw error
        try {
          if (Date.now() - (await stat(lockPath)).mtimeMs > 120_000) await unlink(lockPath)
        } catch (cleanupError) {
          if (cleanupError.code !== 'ENOENT') throw cleanupError
        }
        return read()
      }
      const temporary = filename + '.' + randomUUID() + '.tmp'
      try {
        const state = await operation(await read())
        await writeFile(temporary, JSON.stringify(state) + '\n', 'utf8')
        await rename(temporary, filename)
        return state
      } finally {
        await lock.close()
        await unlink(lockPath).catch(() => {})
        await unlink(temporary).catch(() => {})
      }
    },
  }
}

export function createBlobCrawlStorage(
  store = () => getStore({ name: 'ai-resource-catalog', consistency: 'strong' }),
) {
  const key = 'top100-state-v2'
  return {
    async read() {
      return store().get(key, { type: 'json', consistency: 'strong' })
    },
    async update(operation) {
      const storage = store()
      const current = await storage.getWithMetadata(key, { type: 'json', consistency: 'strong' })
      if (current?.data?._leaseUntil > Date.now()) return current.data
      const lease = { ...(current?.data || {}), _leaseUntil: Date.now() + 120_000 }
      const claimed = await storage.setJSON(
        key,
        lease,
        current ? { onlyIfMatch: current.etag } : { onlyIfNew: true },
      )
      if (!claimed.modified) return storage.get(key, { type: 'json', consistency: 'strong' })
      try {
        const next = await operation(current?.data || null)
        next._leaseUntil = 0
        const saved = await storage.setJSON(key, next, { onlyIfMatch: claimed.etag })
        return saved.modified ? next : storage.get(key, { type: 'json', consistency: 'strong' })
      } catch (error) {
        await storage.setJSON(
          key,
          { ...(current?.data || {}), _leaseUntil: 0 },
          { onlyIfMatch: claimed.etag },
        )
        throw error
      }
    },
  }
}

let storage
export function getCrawlStorage() {
  storage ||=
    process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT
      ? createBlobCrawlStorage()
      : createFileCrawlStorage()
  return storage
}
