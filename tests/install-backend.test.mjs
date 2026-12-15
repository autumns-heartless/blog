import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { backendTools, backendPlan, backendRoot, backendScript } from '../docs/install/backend.js'

const template = readFileSync(new URL('../docs/install/backend.ps1.txt', import.meta.url), 'utf8')
const all = backendTools.map((item) => item.key)
const generate = (ids, install = false, base = backendRoot) =>
  backendScript(template, ids, base, install)
const rows = (script) => JSON.parse(script.match(/\$tools = @\('([^']+)' \| ConvertFrom-Json\)/)[1])

test('后端组件使用独立目录；顺序稳定，单选、去重和自定义根目录有效', () => {
  const result = backendPlan(['maven', 'jdk', 'maven'], 'E:\\开发 工具\\')
  assert.deepEqual(
    result.map((row) => row.path),
    ['E:\\开发 工具\\java\\temurin-8', 'E:\\开发 工具\\maven\\apache-maven-3.9.12'],
  )
  assert.equal(new Set(backendPlan(all, backendRoot).map((item) => item.path)).size, 6)
  assert.equal(rows(generate(['python'])).length, 1)
  assert.throws(() => generate([]))
  for (const bad of [
    'C:\\Windows',
    'D:\\abc\\..',
    'D:\\Test;Write-Host',
    "D:\\A'B",
    'D:\\A\nB',
    '\\\\server\\tmp',
    'D:\\CON',
    'D:\\$env:home',
  ]) {
    assert.throws(() => generate(['python'], true, bad))
  }
})

test('仅检查模式不包含写操作、安装、联网、数据库客户端或密码', () => {
  const check = generate(all)
  assert.equal(check.charCodeAt(0), 0xfeff)
  assert.equal(rows(check).length, 6)
  assert.deepEqual(
    rows(check).flatMap((x) => x.ports ?? []),
    [3306, 6379, 15432, 5432],
  )
  assert.match(check, /GetActiveTcpListeners/)
  assert.match(check, /Win32_Service/)
  assert.doesNotMatch(
    check,
    /winget\.exe|SetEnvironmentVariable|Invoke-WebRequest|Start-Process|Read-Host|Remove-Item|New-Item|Expand-Archive|password|mysql\.exe|psql\.exe|uv\.exe/i,
  )
})

test('安装仅按选择处理，下载校验和交互向导不能触发静默建库', () => {
  const install = generate(['mysql', 'jdk', 'postgres'], true)
  assert.deepEqual(
    rows(install).map((row) => row.id),
    ['EclipseAdoptium.Temurin.8.JDK', 'Oracle.MySQL', 'PostgreSQL.PostgreSQL.16'],
  )
  assert.doesNotMatch(
    install,
    /__JDK__|__TOOLS__|password|initdb|--initialize|--unattended|Start-Service|Stop-Service|Set-Service|--accept-package-agreements/i,
  )
  assert.match(install, /-Algorithm SHA512/)
  assert.match(install, /Get-AuthenticodeSignature/)
  assert.match(install, /-cne 'OPEN'/)
  assert.match(install, /-cne 'YES'/)
  assert.ok(install.indexOf('if ($Preview') < install.indexOf('Read-Host'))
  assert.match(install, /if \(\$tool.ports\) \{ Start-BackendWizard \$tool; continue \}/)
})

test(
  'Windows PowerShell 可解析所有脚本，模拟已安装和预览场景不会触发交互',
  { skip: process.platform !== 'win32' },
  () => {
    for (const install of [false, true]) {
      const script = generate(['jdk'], install, 'C:\\Backend Tools').trim()
      const cmd = [
        "$ErrorActionPreference = 'Stop'",
        "function Read-Host { throw 'unexpected prompt' }",
        'function Get-Command { return $null }',
        'function Test-Path { return $false }',
        "function winget.exe { throw 'unexpected winget' }",
        '& {',
        script,
        '} -Preview',
        'function Test-Path { return $true }',
        "function Get-Item { return [pscustomobject]@{VersionInfo=@{ProductVersion='mock-8'}} }",
        '& {',
        script,
        '}',
      ].join('\n')
      const p = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', cmd], {
        encoding: 'utf8',
        timeout: 20000,
      })
      assert.equal(p.status, 0, p.stderr)
      assert.match(p.stdout, /mock-8/)
      assert.doesNotMatch(p.stdout, /unexpected/)
    }
  },
)
