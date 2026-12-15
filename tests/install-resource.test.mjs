import test from 'node:test'
import assert from 'node:assert/strict'
import { releaseFields, unpackScript } from '../docs/install/resource.js'
import { mergeExtras } from '../netlify/lib/install-extras.mjs'

const input = {
  title: '自定义工具',
  category: '后端环境',
  home: 'https://example.org',
  note: '开发时使用',
  method: 'WinGet',
  winget: 'Demo.App',
  folder: 'D:\\Tools\\Demo',
}
test('维护表单可生成单行元数据，切换手动时不会保留自动安装规则', () => {
  const release = releaseFields(input)
  assert.equal(release.title, '[后端环境] 自定义工具')
  assert.match(release.body, /WinGet：Demo.App/)
  assert.doesNotMatch(releaseFields({ ...input, method: '手动' }).body, /WinGet|目录/)
  for (const invalid of [
    { title: '' },
    { note: '备注\n安装方式：解压' },
    { winget: 'invalid' },
    { folder: 'C:\\Windows\\Demo' },
    { home: 'http://example.com' },
  ])
    assert.throws(() => releaseFields({ ...input, ...invalid }))
})
test('解压脚本只针对带散列及合法目录的单 ZIP 附件，展示名称不影响下载', () => {
  const sha = 'a'.repeat(64)
  const item = {
    title: '工具',
    name: 'app.zip',
    label: '原始名称.zip',
    date: '2026-12-15',
    id: 1,
    releaseId: 9,
    tag: 'v1',
    bytes: 1,
    sha256: sha,
    fields: { 安装方式: '解压', 安装目录: input.folder },
  }
  const [entry] = mergeExtras({ entries: [] }, { body: JSON.stringify({ assets: [item] }) }).entries
  assert.equal(entry.original, item.label)
  assert.match(entry.url, /app\.zip$/)
  assert.equal(entry.unpackPath, input.folder)
  const script = unpackScript(entry.unpackPath, entry.sha256)
  for (const check of ['Get-FileHash', 'StartsWith', 'Test-Path', 'YES', 'ExtractToDirectory'])
    assert.ok(script.includes(check))
  assert.throws(() => unpackScript(input.folder, ''))
  assert.throws(() => unpackScript("D:\\folder' + $bad", sha))
})
