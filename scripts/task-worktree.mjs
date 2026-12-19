import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, realpathSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'
import { pathToFileURL } from 'node:url'

const help = `博客任务工作区（不会提交、推送、合并或部署）
  node scripts/task-worktree.mjs start <任务名> [--base <版本>] [--root <绝对目录>]
  node scripts/task-worktree.mjs status
  node scripts/task-worktree.mjs lock <任务名>
  node scripts/task-worktree.mjs unlock <任务名> --token <令牌>
  node scripts/task-worktree.mjs cleanup <任务名> --into <已合并的分支> --confirmed [--root <绝对目录>]
任务名只用小写英文、数字和短横线；同一任务复用已有工作区。`

function git(cwd, args, allowFailure = false) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_OPTIONAL_LOCKS: '0' } })
  if (result.error) throw result.error
  if (result.status !== 0 && !allowFailure) throw new Error(result.stderr.trim() || `Git 执行失败：${args[0]}`)
  return { status: result.status, output: result.stdout.trim() }
}

function parse(argv) {
  const [command, ...rest] = argv
  const options = {}
  const positional = []
  const allowed = { start: ['base', 'root'], status: [], lock: [], unlock: ['token'], cleanup: ['into', 'confirmed', 'root'] }
  if (!allowed[command]) throw new Error(help)
  for (let i = 0; i < rest.length; i++) {
    const arg = rest[i]
    if (!arg.startsWith('--')) { positional.push(arg); continue }
    const key = arg.slice(2)
    if (!allowed[command].includes(key) || key in options) throw new Error(`不支持或重复的参数：${arg}`)
    if (key === 'confirmed') { options[key] = true; continue }
    const value = rest[++i]
    if (!value || value.startsWith('-')) throw new Error(`参数缺少值：${arg}`)
    options[key] = value
  }
  if (positional.length !== (command === 'status' ? 0 : 1)) throw new Error(help)
  const slug = positional[0]
  if (slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error('任务名只用小写英文、数字和短横线')
  return { command, slug, options }
}

function worktrees(cwd) {
  return git(cwd, ['worktree', 'list', '--porcelain']).output.split(/\r?\n\r?\n/).map(block => {
    const entry = {}
    for (const line of block.split(/\r?\n/)) {
      const index = line.indexOf(' ')
      entry[index < 0 ? line : line.slice(0, index)] = index < 0 ? true : line.slice(index + 1)
    }
    return entry
  }).filter(entry => entry.worktree)
}

function samePath(left, right) {
  const normalize = value => {
    const path = existsSync(value) ? realpathSync.native(value) : resolve(value)
    return process.platform === 'win32' ? path.toLowerCase() : path
  }
  return normalize(left) === normalize(right)
}

function assertWithinRoot(root, target) {
  if (!existsSync(root)) return
  const resolvedRoot = realpathSync.native(root)
  const candidate = existsSync(target) ? target : dirname(target)
  if (!existsSync(candidate)) return
  const part = relative(resolvedRoot, realpathSync.native(candidate))
  if (part === '..' || part.startsWith(`..${process.platform === 'win32' ? '\\' : '/'}`) || isAbsolute(part)) {
    throw new Error('工作区实际路径超出指定根目录，拒绝操作链接指向的其他目录')
  }
}

function resolveCommit(cwd, ref) {
  if (!ref || ref.startsWith('-')) throw new Error('版本不能为空或以短横线开头')
  return git(cwd, ['rev-parse', '--verify', `${ref}^{commit}`]).output
}

export function runTaskWorktree(argv, cwd = process.cwd()) {
  const { command, slug, options } = parse(argv)
  const repo = git(cwd, ['rev-parse', '--show-toplevel']).output
  const common = git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).output
  const entries = worktrees(repo)
  const lockPath = join(common, 'codex-integration.lock')
  const ownerPath = join(lockPath, 'owner.json')

  if (command === 'status') {
    return { worktrees: entries.map(entry => ({
      path: entry.worktree, branch: entry.branch || '(detached)', commit: entry.HEAD,
      changes: git(entry.worktree, ['status', '--porcelain', '--untracked-files=all']).output,
    })), integrationLock: existsSync(lockPath) ? (existsSync(ownerPath) ? JSON.parse(readFileSync(ownerPath, 'utf8')) : { state: 'busy' }) : null }
  }

  if (command === 'lock') {
    try { mkdirSync(lockPath) } catch (error) {
      if (error.code === 'EEXIST') throw new Error('已有任务持有集成锁；不得并行合并或发布，也不得按超时自动抢锁')
      throw error
    }
    const owner = { task: slug, token: randomUUID(), worktree: repo, createdAt: new Date().toISOString() }
    writeFileSync(ownerPath, `${JSON.stringify(owner, null, 2)}\n`, { flag: 'wx' })
    return { state: 'locked', ...owner }
  }

  if (command === 'unlock') {
    if (!options.token) throw new Error('解锁必须提供持锁时返回的 --token')
    const owner = JSON.parse(readFileSync(ownerPath, 'utf8'))
    if (owner.task !== slug || owner.token !== options.token) throw new Error('任务或令牌不匹配，拒绝解除他人的集成锁')
    unlinkSync(ownerPath)
    rmdirSync(lockPath)
    return { state: 'unlocked', task: slug }
  }

  const root = options.root || process.env.BLOG_WORKTREE_ROOT || join(process.env.CODEX_HOME || join(homedir(), '.codex'), 'worktrees')
  if (!isAbsolute(root)) throw new Error('工作区根目录必须为绝对路径')
  const target = join(root, slug, basename(entries[0].worktree))
  assertWithinRoot(root, target)
  const branch = `codex/${slug}`
  const ref = `refs/heads/${branch}`
  const attached = entries.find(entry => entry.branch === ref)

  if (command === 'start') {
    if (attached) {
      if (!samePath(attached.worktree, target)) throw new Error(`同名任务已在其他位置，先核对并复用：${attached.worktree}`)
      return { state: 'reused', task: slug, branch, path: target, commit: attached.HEAD }
    }
    if (git(repo, ['show-ref', '--verify', '--quiet', ref], true).status === 0) throw new Error('同名分支已存在且未挂载；先核对已有成果，不重建或覆盖')
    if (existsSync(target)) throw new Error('目标目录已存在，拒绝覆盖')
    const base = resolveCommit(repo, options.base || 'HEAD')
    mkdirSync(join(root, slug), { recursive: true })
    git(repo, ['worktree', 'add', '-b', branch, target, base])
    return { state: 'created', task: slug, branch, path: target, base, note: '仅包含起始提交；主工作区未提交文件、依赖及私有数据不会自动带入。请将工作区关联到当前对话。' }
  }

  if (!options.confirmed || !options.into) throw new Error('清理须在用户确认后提供 --confirmed 和 --into <已合并的分支>')
  if (existsSync(lockPath)) throw new Error('集成锁尚未释放，拒绝清理')
  if (!attached || !samePath(attached.worktree, target)) throw new Error('未找到当前根目录内的任务工作区；不删除其他位置或未挂载分支')
  if (samePath(repo, target)) throw new Error('不能在待删除的工作区内执行清理，请回到主工作区')
  if (options.into === branch || options.into === ref) throw new Error('合并目标不能是任务分支本身')
  const targetRef = options.into.startsWith('refs/heads/') ? options.into : `refs/heads/${options.into}`
  const mergedInto = resolveCommit(repo, targetRef)
  const taskCommit = resolveCommit(repo, ref)
  if (git(repo, ['merge-base', '--is-ancestor', taskCommit, mergedInto], true).status !== 0) throw new Error('任务提交尚未完整合并，拒绝清理（squash 合并请单独核对）')
  const dirty = git(target, ['status', '--porcelain', '--untracked-files=all', '--ignored']).output
  if (dirty) throw new Error('工作区有未提交、未跟踪或忽略文件；先核对并保留，包括私有数据和依赖，拒绝清理')
  if (resolveCommit(repo, ref) !== taskCommit || resolveCommit(repo, targetRef) !== mergedInto) throw new Error('检查期间版本已变化，请重新核对')
  git(repo, ['worktree', 'remove', target])
  // 临时指定已验证的合并目标，让 branch -d 复核合并和占用情况；不写入追踪配置。
  git(repo, ['-c', `branch.${branch}.remote=.`, '-c', `branch.${branch}.merge=${targetRef}`, 'branch', '-d', branch])
  return { state: 'removed', task: slug, branch, path: target, mergedInto, note: '仅清理本地工作区和分支；提交仍由合并目标保留。' }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { console.log(JSON.stringify(runTaskWorktree(process.argv.slice(2)), null, 2)) }
  catch (error) { console.error(error.message); process.exitCode = 1 }
}
