import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { runTaskWorktree } from '../scripts/task-worktree.mjs'

function fixture(t) {
  const temp = mkdtempSync(join(tmpdir(), 'blog-worktree-test-'))
  t.after(() => rmSync(temp, { recursive: true, force: true }))
  const repo = join(temp, 'blog')
  const root = join(temp, 'worktrees')
  mkdirSync(repo)
  const git = (args, cwd = repo) => {
    const result = spawnSync('git', args, { cwd, encoding: 'utf8' })
    assert.equal(result.status, 0, result.stderr)
    return result.stdout.trim()
  }
  git(['init', '-b', 'main'])
  git(['config', 'user.name', 'Workflow test'])
  git(['config', 'user.email', 'test@example.invalid'])
  git(['config', 'core.hooksPath', join(temp, 'no-hooks')])
  git(['config', 'core.autocrlf', 'false'])
  writeFileSync(join(repo, '.gitignore'), 'ignored.txt\n')
  writeFileSync(join(repo, 'page.txt'), 'initial\n')
  git(['add', '.'])
  git(['commit', '-m', 'initial'])
  const run = (args, cwd = repo) => runTaskWorktree(args, cwd)
  const start = slug => run(['start', slug, '--root', root])
  const cleanup = slug => run(['cleanup', slug, '--into', 'main', '--confirmed', '--root', root])
  return { temp, repo, root, git, run, start, cleanup }
}

test('两个任务独立，主目录的暂存、未暂存和未跟踪内容保持不变；同一任务可恢复', t => {
  const f = fixture(t)
  writeFileSync(join(f.repo, 'page.txt'), 'staged\n')
  f.git(['add', 'page.txt'])
  writeFileSync(join(f.repo, 'page.txt'), 'unstaged\n')
  writeFileSync(join(f.repo, 'draft.txt'), 'keep\n')
  const before = f.git(['status', '--porcelain'])
  const staged = f.git(['diff', '--cached'])
  const a = f.start('home')
  const b = f.start('navigation')
  assert.equal(readFileSync(join(a.path, 'page.txt'), 'utf8'), 'initial\n')
  writeFileSync(join(a.path, 'page.txt'), 'task a\n')
  assert.equal(readFileSync(join(b.path, 'page.txt'), 'utf8'), 'initial\n')
  assert.equal(f.start('home').state, 'reused')
  assert.equal(readFileSync(join(a.path, 'page.txt'), 'utf8'), 'task a\n')
  assert.equal(f.git(['status', '--porcelain']), before)
  assert.equal(f.git(['diff', '--cached']), staged)
  assert.equal(f.run(['status']).worktrees.length, 3)
})

test('非法名称、未知参数和相对目录不能创建任务', t => {
  const f = fixture(t)
  for (const slug of ['../main', '-f', 'a/b', 'ABC']) assert.throws(() => f.start(slug))
  assert.throws(() => f.run(['start', 'home', '--force']), /不支持/)
  assert.throws(() => f.run(['start', 'home', '--root', 'relative']), /绝对路径/)
  assert.equal(f.run(['status']).worktrees.length, 1)
})

test('显式版本作为固定起点，不复制主目录未提交改动', t => {
  const f = fixture(t)
  const original = f.git(['rev-parse', 'HEAD'])
  writeFileSync(join(f.repo, 'page.txt'), 'new main\n')
  f.git(['commit', '-am', 'new main'])
  const task = f.run(['start', 'old-base', '--base', original, '--root', f.root])
  assert.equal(task.base, original)
  assert.equal(readFileSync(join(task.path, 'page.txt'), 'utf8'), 'initial\n')
})

test('保留同名分支、其他位置的工作区及已存在目录', t => {
  const f = fixture(t)
  f.git(['branch', 'codex/existing'])
  assert.throws(() => f.start('existing'), /同名分支/)
  const outside = join(f.temp, 'outside')
  f.git(['worktree', 'add', '-b', 'codex/outside', outside])
  assert.throws(() => f.start('outside'), /其他位置/)
  mkdirSync(join(f.root, 'occupied', 'blog'), { recursive: true })
  assert.throws(() => f.start('occupied'), /目录已存在/)
  assert.throws(() => f.cleanup('outside'), /不删除/)
  assert.equal(existsSync(outside), true)
})

test('未确认不能清理，不能在目标工作区里删除自己', t => {
  const f = fixture(t)
  const task = f.start('home')
  assert.throws(() => f.run(['cleanup', 'home', '--into', 'main', '--root', f.root]), /用户确认/)
  assert.throws(() => f.run(['cleanup', 'home', '--into', 'main', '--confirmed', '--root', f.root], task.path), /待删除/)
  assert.throws(() => f.run(['cleanup', 'home', '--into', 'codex/home', '--confirmed', '--root', f.root]), /本身/)
  assert.equal(existsSync(task.path), true)
})

test('未完整合并的提交不能清理，合并后才能删除且保留目标提交', t => {
  const f = fixture(t)
  const task = f.start('home')
  writeFileSync(join(task.path, 'page.txt'), 'task\n')
  f.git(['commit', '-am', 'task'], task.path)
  const commit = f.git(['rev-parse', 'HEAD'], task.path)
  assert.throws(() => f.cleanup('home'), /尚未完整合并/)
  f.git(['merge', '--ff-only', task.branch])
  assert.equal(f.cleanup('home').state, 'removed')
  assert.equal(existsSync(task.path), false)
  assert.equal(f.git(['rev-parse', 'HEAD']), commit)
  assert.equal(f.git(['branch', '--list', task.branch]), '')
})

test('未提交、未跟踪和忽略文件分别阻止清理', t => {
  const f = fixture(t)
  for (const [slug, file] of [['modified', 'page.txt'], ['untracked', 'draft.txt'], ['ignored', 'ignored.txt']]) {
    const task = f.start(slug)
    writeFileSync(join(task.path, file), 'must keep\n')
    assert.throws(() => f.cleanup(slug), /忽略文件/)
    assert.equal(readFileSync(join(task.path, file), 'utf8'), 'must keep\n')
  }
})

test('集成锁跨工作区互斥，错误令牌不能释放，持锁时不能清理', t => {
  const f = fixture(t)
  const task = f.start('home')
  const lock = f.run(['lock', 'home'], task.path)
  assert.throws(() => f.run(['lock', 'another']), /持有集成锁/)
  assert.throws(() => f.run(['unlock', 'home', '--token', 'wrong']), /不匹配/)
  assert.throws(() => f.cleanup('home'), /集成锁/)
  assert.equal(f.run(['status']).integrationLock.task, 'home')
  assert.equal(f.run(['unlock', 'home', '--token', lock.token], task.path).state, 'unlocked')
  assert.equal(f.cleanup('home').state, 'removed')
})

test('目录链接不能将创建或清理引向配置根目录外', t => {
  const f = fixture(t)
  const outside = join(f.temp, 'outside')
  mkdirSync(outside)
  mkdirSync(f.root)
  symlinkSync(outside, join(f.root, 'linked'), process.platform === 'win32' ? 'junction' : 'dir')
  assert.throws(() => f.start('linked'), /超出指定根目录/)
  assert.equal(f.run(['status']).worktrees.length, 1)
})

test('明确合并目标可以不同于当前分支，不改变已有追踪配置', t => {
  const f = fixture(t)
  const task = f.start('home')
  writeFileSync(join(task.path, 'page.txt'), 'task\n')
  f.git(['commit', '-am', 'task'], task.path)
  f.git(['branch', 'integration', task.branch])
  const config = f.git(['config', '--local', '--list'])
  assert.equal(f.run(['cleanup', 'home', '--into', 'integration', '--confirmed', '--root', f.root]).state, 'removed')
  assert.equal(f.git(['config', '--local', '--list']), config)
})
