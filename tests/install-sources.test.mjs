import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { addSources, makeSources, resolveLatest } from '../netlify/lib/install-sources.mjs'
import { install } from '../netlify/functions/install.mjs'

const entry = {
  asset: 'example.exe',
  sha256: 'a'.repeat(64),
  url: 'https://example.invalid/private',
}
const page = 'https://example.org/download/'
const rule = { page, file: 'https://cdn.example.org/Win_#.exe' }
const map = makeSources([entry], { [entry.asset]: rule })
const record = map[entry.asset]
const body = JSON.stringify(map)
const pin = createHash('sha256').update(body).digest('hex')
const home = 'https://example.invalid/.netlify/functions/install'

test('把官方入口和原备份分开，不改动个人配置或未匹配项', () => {
  const backup = { asset: 'profile.7z' }
  const release = { asset: 'tool.msi', url: 'backup' }
  const site = { asset: 'other.exe' }
  const values = addSources(
    { entries: [{ ...entry }, backup, release, site] },
    {
      ...map,
      [release.asset]: { url: 'https://example.org/file.msi' },
      [site.asset]: { page },
    },
  ).entries
  assert.equal(values[0].url, entry.url)
  assert.equal(values[0].official.url, '/.netlify/functions/install?latest=' + record.id)
  assert.equal(backup.official, undefined)
  assert.equal(release.official.url, 'https://example.org/file.msi')
  assert.equal(site.official.page, page)
  assert.throws(() => makeSources([backup], { [backup.asset]: rule }))
  assert.throws(() => makeSources([entry], { [entry.asset]: { url: 'javascript:void(0)' } }))
})

test('只匹配官网当前安装包，拒绝其他域名、架构及非安装程序，失效回官网', async () => {
  for (const version of ['4.1', '4.2.1']) {
    const expected = 'https://cdn.example.org/Win_' + version + '.exe'
    const html = '<a href="https://other.invalid/Win_6.exe"></a><a href="' + expected + '"></a>'
    assert.equal(await resolveLatest(rule, async () => new Response(html)), expected)
  }
  for (const text of [
    '<a href="https://cdn.example.org/Win_1.exe.bak">',
    '"https://cdn.example.org/Win_x86.exe"',
    '',
  ]) {
    assert.equal(await resolveLatest(rule, async () => new Response(text)), page)
  }
  assert.equal(
    await resolveLatest(rule, async () => {
      throw Error()
    }),
    page,
  )
  const url = 'https://cdn.example.org/Win_4.exe'
  assert.equal(
    await resolveLatest({ ...rule, field: 'data.download' }, async () =>
      Response.json({ data: { download: url } }),
    ),
    url,
  )
})

test('只从指定仓库及最新正式版本选取匹配的 Windows 安装包', async () => {
  const root = 'https://github.com/owner/tool/releases/'
  const rule = { page: root + 'latest', file: 'Tool-#-x64.msi' }
  const read = async (url) =>
    url === rule.page
      ? Response.redirect(root + 'tag/v1.4')
      : new Response(
          [
            '/owner/tool/releases/download/v1.2/Tool-1.2-x64.msi',
            '/owner/other/releases/download/v1.4/Tool-1.4-x64.msi',
            '/owner/tool/releases/download/v1.4/Tool-1.4-arm64.msi',
            '/owner/tool/releases/download/v1.4/Tool-1.4-x64.msi',
          ]
            .map((path) => '<a href="' + path + '">')
            .join(''),
        )
  assert.equal(await resolveLatest(rule, read), root + 'download/v1.4/Tool-1.4-x64.msi')
  assert.equal(
    await resolveLatest(rule, async () => Response.redirect('https://example.invalid/')),
    rule.page,
  )
})

test('官方跳转只读指定版本，匿名请求不返回清单，官方规则不能任意写入', async () => {
  const store = () => ({ get: async (key) => (key === pin ? body : null) })
  const run = (query, init) =>
    install(new Request(home + query, init), store, undefined, async (item) => item.page, pin)
  assert.equal((await run('?sources')).status, 401)
  assert.equal((await run('?sources', { method: 'PUT', body: '{}' })).status, 403)
  assert.equal((await run('?latest=https://example.invalid')).status, 404)
  assert.equal((await run('?latest=' + '0'.repeat(64))).status, 404)
  const response = await run('?latest=' + record.id)
  assert.equal(response.status, 302)
  assert.equal(response.headers.get('location'), page)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.equal(await response.text(), '')
})
