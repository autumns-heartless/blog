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

function rows(names, fields) {
  const assets = names.map((name, i) => ({
    name,
    id: i + 1,
    releaseId: 1,
    bytes: 100,
    date: '2026-12-15',
    title: '示例',
    tag: 'v1',
    sha256: 'f'.repeat(64),
    fields,
  }))
  return mergeExtras({ entries: [], plan: { packages: {} } }, { body: JSON.stringify({ assets }) })
    .entries
}
test('双平台元数据在同一条发布中按真实附件类型分发', () => {
  const result = releaseFields({
    ...input,
    platform: 'both',
    chip: 'arm',
    macHome: 'https://example.org/mac',
    brew: 'demo-app',
    kind: 'cask',
  })
  const fields = Object.fromEntries(
    result.body.split('\n').map((line) => line.toLowerCase().split('：')),
  )
  const [mac, win] = rows(['App.DMG', 'App.MSI'], fields)
  assert.equal(win.platform, 'win')
  assert.equal(win.installable, true)
  assert.equal(win.official.page, 'https://example.org/')
  assert.equal(win.mac, undefined)
  assert.equal(mac.platform, 'mac')
  assert.equal(mac.chip, 'arm')
  assert.equal(mac.installable, undefined)
  assert.equal(mac.official, undefined)
  assert.deepEqual(mac.mac, { page: 'https://example.org/mac', kind: 'cask', brew: 'demo-app' })
  const [exe] = rows(['demo.exe'], fields)
  assert.equal(exe.platform, 'win')
  assert.deepEqual(exe.mac, mac.mac)
})
test('历史 ZIP 保持 Windows，可指定通用或 Mac，Mac 不生成 WinGet 或解压脚本', () => {
  const fields = {
    平台: 'macOS',
    芯片: 'Intel',
    安装方式: '解压',
    安装目录: input.folder,
    homebrew: 'python@3.12',
    包类型: 'formula',
  }
  const [mac] = rows(['archive.zip'], fields)
  assert.equal(mac.platform, 'mac')
  assert.equal(mac.chip, 'intel')
  assert.equal(mac.unpackPath, undefined)
  assert.deepEqual(mac.mac, { kind: 'formula', brew: 'python@3.12' })
  assert.equal(rows(['archive.zip'], {})[0].platform, 'win')
  assert.equal(rows(['demo.json'], { 平台: '通用' })[0].platform, 'both')
  assert.equal(
    rows(['test.pkg'], { 平台: 'Windows', winget: 'Demo.App' })[0].installable,
    undefined,
  )
})
test('无效的 Mac 官网和危险包名不进入安装计划', () => {
  for (const brew of ['demo;open', 'demo/bad', '..', 'a..b', '--force', '$(whoami)']) {
    assert.throws(() => releaseFields({ ...input, brew }))
    assert.equal(
      rows(['test.pkg'], { homebrew: brew, mac官网: 'javascript:alert(0)' })[0].mac,
      undefined,
    )
  }
  assert.throws(() => releaseFields({ ...input, macHome: 'http://example.org' }))
  const [first, second] = rows(['one.dmg', 'two.pkg'], { homebrew: 'demo' })
  assert.equal(first.mac, undefined)
  assert.equal(second.mac, undefined)
})
