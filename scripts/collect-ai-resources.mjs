import { mkdir, open, readFile, rename, stat, unlink, utimes, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { advanceCrawl, createCrawlState } from '../netlify/functions/lib/ai-resources-top100.mjs'
import { buildCrawlBoard } from '../netlify/functions/ai-resources.mjs'

function parseArgs(args) {
  const options = { budget: 30, reset: false, state: '.cache/ai-resources/top100-state.json' }
  for (let index = 0; index < args.length; index++) {
    const argument = args[index]
    if (argument === '--reset') options.reset = true
    else if (argument === '--snapshot') options.snapshot = true
    else if (argument === '--source') {
      const source = args[++index]
      if (source === 'skillhub') options.sourceKinds = ['skillhub', 'skillhub-taxonomy']
      else if (source === 'agentskillshub')
        options.sourceKinds = ['agentskillshub', 'skill-files', 'repo-details']
      else throw new Error('--source 目前仅支持 skillhub 或 agentskillshub')
    } else if (argument === '--budget') options.budget = Number(args[++index])
    else if (argument === '--state') options.state = args[++index]
    else throw new Error(`不支持的参数：${argument}`)
  }
  if (!Number.isSafeInteger(options.budget) || options.budget < 0 || options.budget > 10000)
    throw new Error('--budget 必须为 0 到 10000 的整数')
  if (!options.state) throw new Error('--state 需要文件路径')
  return options
}

async function saveJson(filename, data) {
  await mkdir(path.dirname(filename), { recursive: true })
  const temporary = `${filename}.tmp`
  await writeFile(temporary, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
  await rename(temporary, filename)
}

async function acquireLock(filename) {
  const lockPath = `${filename}.lock`
  await mkdir(path.dirname(filename), { recursive: true })
  const owner = randomUUID()
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const handle = await open(lockPath, 'wx')
      await handle.writeFile(owner, 'utf8')
      await handle.close()
      const heartbeat = setInterval(async () => {
        try {
          if ((await readFile(lockPath, 'utf8')) === owner) {
            const time = new Date()
            await utimes(lockPath, time, time)
          }
        } catch {
          /* A released or replaced lock must not be recreated. */
        }
      }, 30000)
      heartbeat.unref()
      return async () => {
        clearInterval(heartbeat)
        try {
          if ((await readFile(lockPath, 'utf8')) === owner) await unlink(lockPath)
        } catch (error) {
          if (error.code !== 'ENOENT') throw error
        }
      }
    } catch (error) {
      if (error.code !== 'EEXIST') throw error
      try {
        if (Date.now() - (await stat(lockPath)).mtimeMs > 120000) {
          await unlink(lockPath)
          continue
        }
      } catch (checkError) {
        if (checkError.code === 'ENOENT') continue
        throw checkError
      }
      throw new Error('采集状态正在被其他请求使用，请稍后重试')
    }
  }
  throw new Error('暂时无法获得采集状态锁，请稍后重试')
}

let releaseLock
try {
  const options = parseArgs(process.argv.slice(2))
  const filename = path.resolve(options.state)
  const snapshotPath = path.join(path.dirname(filename), 'catalog.json')
  if (filename.toLowerCase() === snapshotPath.toLowerCase())
    throw new Error('--state 不能使用 catalog.json，以免覆盖断点文件')
  releaseLock = await acquireLock(filename)
  let state
  if (!options.reset) {
    try {
      state = JSON.parse(await readFile(filename, 'utf8'))
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
  state ||= createCrawlState()
  const result = await advanceCrawl(state, {
    requestBudget: options.budget,
    sourceKinds: options.sourceKinds,
  })
  result.state._lastAdvancedAt = Date.now()
  result.state._revision = Number.isSafeInteger(result.state._revision)
    ? result.state._revision + 1
    : 1
  await saveJson(filename, result.state)
  await saveJson(snapshotPath, {
    resources: result.resources,
    coverage: result.coverage,
    fetchedAt: result.state.updatedAt,
  })
  if (options.snapshot) {
    const board = buildCrawlBoard(result.state)
    await writeFile(
      new URL('../netlify/functions/lib/ai-resources-seed.mjs', import.meta.url),
      `// Public leaderboard snapshot. Regenerate with pnpm collect:ai-resources --budget 0 --snapshot.\nexport default ${JSON.stringify(
        board,
      )}\n`,
      'utf8',
    )
    console.log('已更新随代码保存的公开榜单快照。')
  }
  console.log(
    `本轮请求 ${result.requestsUsed} 次；累计 ${result.state.requests} 次；已收录 ${result.coverage.entries} 条，${result.coverage.missingStars} 条待补 Star。`,
  )
  console.log(`断点：${filename}\n快照：${snapshotPath}`)
  console.log('覆盖范围为公开 AI 生态来源；不代表全网完整排名。再次运行同一命令继续采集。')
} catch (error) {
  console.error(`采集未完成：${error.code === 'ENOENT' ? '指定路径不存在' : error.message}`)
  process.exitCode = 1
} finally {
  await releaseLock?.()
}
