import test from 'node:test'
import assert from 'node:assert/strict'
import { buildCatalog, filterEntries, fileSize } from '../docs/install/catalog.js'
import install from '../netlify/functions/install.mjs'

const tag = 'setup-2026-12-15'
const sample = (asset, source, encrypted = false) => ({
  source,
  asset,
  encrypted,
  bytes: 1572864,
  sha256: '1'.repeat(64),
  fileCount: encrypted ? 5 : 1,
  url:
    'https://github.com/autumns-heartless/InstallationPackage/releases/download/' +
    tag +
    '/' +
    asset,
})
const items = [
  sample('00-Tool.exe', '00_安装包/00_开发工具/00_示例安装包.exe'),
  sample('00-Tool-x64.msi', '00_安装包/01_系统工具/00_示例二.msi'),
  sample('Profile.7z', '01_开发资源/01_插件及配置', true),
]
const catalog = (files = items) => buildCatalog({ tag, date: '2026-12-15', items: files })
test('保留同编号文件，正确区分目录备份和单个安装包', () => {
  const { entries } = catalog()
  assert.deepEqual(
    entries.map((x) => x.category),
    ['开发工具', '系统工具', '开发资源'],
  )
  assert.equal(entries[2].encrypted, true)
  assert.equal(entries[2].name, '插件及配置')
  assert.equal(fileSize(entries[2].bytes), '1.5 MiB')
  assert.deepEqual(filterEntries(entries, '', '  TOOL   示例二 '), [entries[1]])
  assert.equal(filterEntries(entries, '系统工具', '插件').length, 0)
  assert.equal(filterEntries(entries, '', '').length, 3)
})
test('拒绝不属于指定发布的地址、无效摘要及重复附件', () => {
  for (const change of [
    { url: 'https://example.org/file' },
    { sha256: 'x' },
    { bytes: 0 },
    { asset: '../file.exe' },
  ])
    assert.throws(() => catalog([{ ...items[0], ...change }]))
  assert.throws(() => catalog([...items, items[0]]))
})
test('匿名请求不返回清单，拒绝任意内容发布', async () => {
  const url = 'https://example.invalid/.netlify/functions/install'
  const res = await install(new Request(url))
  assert.equal(res.status, 401)
  assert.equal(await res.text(), '')
  assert.match(res.headers.get('Cache-Control'), /private, no-store/)
  assert.equal((await install(new Request(url, { method: 'PUT', body: '{}' }))).status, 403)
})
