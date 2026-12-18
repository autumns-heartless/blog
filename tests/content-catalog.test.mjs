import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp, mkdir, writeFile, readFile, rm, utimes } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import {
  collectContentCatalog,
  normalizeContentRoute,
  writeContentCatalog,
} from '../scripts/content-catalog.mjs'

async function fixture(files, run) {
  const root = await mkdtemp(join(tmpdir(), 'content-index-'))
  try {
    for (const [name, value] of Object.entries(files)) {
      const file = join(root, 'docs', name)
      await mkdir(dirname(file), { recursive: true })
      await writeFile(file, value)
    }
    await run(root)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
}

test('index contains metadata only, folds reader duplicates and counts collection children', async () => {
  await fixture(
    {
      'index.md': '# 首页',
      'nav/index.md': '# 站内导航',
      'tag/index.md': '# 标签',
      'archiving/index.md': '# 归档',
      'callback.md': '# 登录成功',
      'other/success.md': '# 恭喜您登陆成功',
      'other/vue3/api.md':
        '---\ntitle: Vue 原文\ndate: 2024/09/20\ntags: [Vue, Vue]\n---\nSECRET_BODY',
      'other/vue3/api-index.md':
        '<AuthGuard>\n# 恭喜您登陆成功\n[点击阅读](./api.md)\n</AuthGuard>',
      'relationgraph/index.md':
        '<AuthGuard>\n# 恭喜您登陆成功\n[点击阅读](./overview.md)\n</AuthGuard>',
      'relationgraph/overview.md': '## 概览\nPRIVATE_OVERVIEW',
      'relationgraph/node/example.md': '# 节点示例\nPRIVATE_EXAMPLE',
      'archiving/2025/02/03/log.md': '# 工作记录\nPRIVATE_LOG',
      'favorites/index.md': '# 我的收藏夹',
    },
    async (root) => {
      const catalog = await collectContentCatalog(root, { gitDates: false })
      const item = catalog.entries.find((entry) => entry.href === '/other/vue3/api-index')
      assert.equal(item.title, 'Vue3 Api 盘点')
      assert.equal(item.date, '2024-09-20')
      assert.equal(item.dateSource, 'frontmatter')
      assert.equal(item.requiresLogin, true)
      assert.deepEqual(item.tags, ['Vue'])
      assert.equal(
        catalog.entries.some((entry) => entry.href === '/other/vue3/api'),
        false,
      )
      const graph = catalog.books.find((book) => book.url === '/relationgraph/index')
      assert.equal(graph.count, 2)
      assert.deepEqual(
        new Set(graph.hrefs),
        new Set(['/relationgraph/', '/relationgraph/overview', '/relationgraph/node/example']),
      )
      assert.ok(
        catalog.entries
          .filter((entry) => entry.href.startsWith('/relationgraph/'))
          .every((entry) => entry.requiresLogin),
      )
      assert.equal(
        catalog.entries.find((entry) => entry.href.endsWith('/log')).dateSource,
        'archive-path',
      )
      assert.equal(catalog.entries.find((entry) => entry.href === '/favorites/').date, null)
      assert.doesNotMatch(
        JSON.stringify(catalog),
        /SECRET_BODY|PRIVATE_|恭喜|\/callback|other\/success|nav\/index|tag\/index/,
      )
      assert.equal(catalog.stats.total, catalog.entries.length)
      assert.equal(
        catalog.stats.total,
        catalog.stats.articles + catalog.stats.examples + catalog.stats.pages,
      )
      assert.deepEqual(await writeContentCatalog(root, catalog), catalog)
      const source = await readFile(join(root, '.generated/content-index.mjs'), 'utf8')
      assert.match(source, /^export default /)
      assert.doesNotMatch(source, /SECRET_BODY|PRIVATE_/)
    },
  )
})

test('dates reject invalid calendar values, ignore filesystem checkout time and mark Git dates', async () => {
  await fixture(
    {
      'other/invalid.md': '---\ndate: 2025/02/31\n---\n# 日期待核对',
      'other/valid.md': '---\ndate: 2025-02-28\n---\n# 有日期',
    },
    async (root) => {
      await utimes(
        join(root, 'docs/other/invalid.md'),
        new Date('2035-01-01'),
        new Date('2035-01-01'),
      )
      const first = await collectContentCatalog(root, { gitDates: false })
      assert.equal(first.entries.find((entry) => entry.title === '日期待核对').date, null)
      assert.equal(first.entries.find((entry) => entry.title === '有日期').date, '2025-02-28')
      const git = (args, env) =>
        execFileSync('git', args, { cwd: root, env: { ...process.env, ...env }, stdio: 'ignore' })
      git(['init'])
      git(['add', 'docs'])
      git(
        [
          '-c',
          'user.name=Fixture',
          '-c',
          'user.email=fixture@example.test',
          'commit',
          '-m',
          'fixture',
        ],
        { GIT_AUTHOR_DATE: '2024-02-01T12:00:00Z', GIT_COMMITTER_DATE: '2024-02-01T12:00:00Z' },
      )
      const catalog = await collectContentCatalog(root)
      const unknown = catalog.entries.find((entry) => entry.title === '日期待核对')
      assert.equal(unknown.date, '2024-02-01')
      assert.equal(unknown.dateSource, 'git')
    },
  )
})

test('tracked first-seen dates stay stable in shallow history and explicit dates remain authoritative', async () => {
  await fixture(
    {
      'other/old.md': '# 原有文章',
      'other/explicit.md': '---\ndate: 2024/03/04\n---\n# 有发布日期',
      'archiving/2023/02/01/log.md': '# 日志',
    },
    async (root) => {
      const git = (args, date) =>
        execFileSync('git', args, {
          cwd: root,
          encoding: 'utf8',
          env: {
            ...process.env,
            ...(date ? { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } : {}),
          },
          stdio: ['ignore', 'pipe', 'ignore'],
        }).trim()
      git(['init'])
      git(['add', 'docs'])
      const commit = (message, date) =>
        git(
          [
            '-c',
            'user.name=Fixture',
            '-c',
            'user.email=fixture@example.test',
            'commit',
            '-m',
            message,
          ],
          date,
        )
      commit('first publication', '2020-01-02T12:00:00Z')
      const snapshotPath = join(root, 'scripts/data/content-first-seen.json')
      await mkdir(dirname(snapshotPath), { recursive: true })
      const snapshot = JSON.stringify({
        'docs/other/old.md': '2020-01-02',
        'docs/other/explicit.md': '2018-01-01',
        'docs/archiving/2023/02/01/log.md': '2018-01-01',
      })
      await writeFile(snapshotPath, snapshot)
      await writeFile(join(root, 'docs/other/old.md'), '# 原有文章\n更新内容')
      git(['add', 'docs', 'scripts'])
      commit('new build checkout', '2026-12-19T12:00:00Z')
      await writeFile(join(root, '.git/shallow'), git(['rev-parse', 'HEAD']) + '\n')
      assert.equal(git(['rev-parse', '--is-shallow-repository']), 'true')
      const catalog = await collectContentCatalog(root)
      const old = catalog.entries.find((entry) => entry.href === '/other/old')
      assert.equal(old.date, '2020-01-02')
      assert.equal(old.dateSource, 'git')
      const explicit = catalog.entries.find((entry) => entry.href === '/other/explicit')
      assert.equal(explicit.date, '2024-03-04')
      assert.equal(explicit.dateSource, 'frontmatter')
      const archive = catalog.entries.find((entry) => entry.href.endsWith('/log'))
      assert.equal(archive.date, '2023-02-01')
      assert.equal(archive.dateSource, 'archive-path')
      const noGit = await collectContentCatalog(root, { gitDates: false })
      assert.equal(noGit.entries.find((entry) => entry.href === '/other/old').date, old.date)
      await writeContentCatalog(root, catalog)
      assert.equal(await readFile(snapshotPath, 'utf8'), snapshot)
    },
  )
})

test('real catalog covers collection children and all remaining navigation uses disjoint routes', async () => {
  const catalog = await collectContentCatalog()
  const withoutHistory = await collectContentCatalog(undefined, { gitDates: false })
  assert.deepEqual(
    withoutHistory.entries.map(({ id, date }) => ({ id, date })),
    catalog.entries.map(({ id, date }) => ({ id, date })),
  )
  const graph = catalog.books.find((book) => book.url === '/relationgraph/index')
  assert.equal(graph.hrefs.length, 73)
  assert.equal(graph.count, 72)
  assert.equal(
    catalog.books.find((book) => book.url === '/other/vue2/componentPackage/index').count,
    5,
  )
  assert.ok(catalog.entries.length > 200)
  assert.equal(new Set(catalog.entries.map((entry) => entry.id)).size, catalog.entries.length)
  assert.ok(catalog.entries.some((entry) => entry.href.startsWith('/archiving/')))
  assert.ok(catalog.entries.some((entry) => entry.href.startsWith('/elpis/')))
  assert.ok(catalog.entries.every((entry) => entry.title && !entry.title.includes('登陆成功')))
  assert.equal(
    normalizeContentRoute('/relationgraph/index'),
    normalizeContentRoute('/relationgraph/'),
  )
  const { collectSiteNavigation } = await import('../scripts/site-navigation-catalog.mjs')
  const links = (await collectSiteNavigation()).groups.flatMap((group) =>
    group.items.map((item) => normalizeContentRoute(item.href)),
  )
  const covered = new Set(
    catalog.entries.filter((entry) => entry.bookIds.length).map((entry) => entry.id),
  )
  assert.ok(links.every((href) => !covered.has(href) && !/^\/(?:archiving|tag)(?:\/|$)/.test(href)))
})
