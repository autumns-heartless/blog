import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { software } from '../netlify/functions/software.mjs'
import {
  windowsRows,
  windowsRules,
  platformFrom,
  macRows,
  findSoftware,
} from '../docs/install/platform.js'
import { windowsApps } from '../docs/install/windows-catalog.js'
import { macApps } from '../docs/install/mac-catalog.js'
import { buildPlan } from '../docs/install/plan.js'

test('detect Mac without assuming Intel from browser compatibility identifiers', () => {
  assert.deepEqual(platformFrom({ platform: 'MacIntel' }), { os: 'mac', chip: 'auto' })
  assert.equal(platformFrom({ userAgentData: { platform: 'macOS' }, maxTouchPoints: 10 }).os, 'mac')
  assert.equal(platformFrom({ platform: 'MacIntel', maxTouchPoints: 5 }).os, 'win')
  assert.equal(platformFrom({ platform: 'Win32' }).os, 'win')
  assert.deepEqual(platformFrom({ platform: 'Win32' }, '?os=mac&chip=arm'), {
    os: 'mac',
    chip: 'arm',
  })
  assert.deepEqual(platformFrom({ platform: 'MacIntel' }, '?os=win&chip=bad'), {
    os: 'win',
    chip: 'auto',
  })
})
test('shared plans contain only software sources and no personal storage references', () => {
  const rows = windowsRows(windowsApps)
  const rules = windowsRules(windowsApps)
  assert.equal(new Set(rows.map((a) => a.asset)).size, rows.length)
  assert.ok(rows.length >= 40)
  assert.ok(rows.every((x) => /^https:/.test(x.url || x.page)))
  assert.equal(rules.root, '')
  const plan = buildPlan(
    rows,
    rules,
    rows.map((a) => a.asset),
    '',
    {},
  )
  assert.ok(plan.every((row) => !row.path && !row.suggested))
  assert.ok(plan.filter((x) => x.id).length >= 24)
  assert.equal(
    rows.find((x) => x.key === 'wechat').url,
    'https://qtmyx.netlify.app/.netlify/functions/software?app=wechat',
  )
  for (const file of [
    'SharedCenter.vue',
    'windows-catalog.js',
    'mac-catalog.js',
    'share/index.md',
  ]) {
    const source = readFileSync(new URL('../docs/install/' + file, import.meta.url), 'utf8')
    assert.doesNotMatch(
      source,
      /usePrivateCollection|InstallationPackage|ResourceManager|login-install|setup-2026|\.private\/|\.netlify\/functions\/install|00_SoftWare|github-releases-v1/,
    )
  }
})
test('Mac listing isolates private release links and filters incompatible packages', () => {
  const privateRows = [
    {
      name: 'exe',
      platform: 'win',
      url: 'win.exe',
      asset: 'win.exe',
      mac: { page: 'https://mac.example', brew: 'demo', kind: 'cask' },
    },
    { name: 'DMG', platform: 'mac', chip: 'arm', url: 'tool.dmg', asset: 'tool.dmg' },
    { name: 'notes', platform: 'both', url: 'both.zip', asset: 'both.zip' },
    { name: 'legacy', url: 'old.exe', asset: 'old.exe' },
  ]
  const arm = macRows(macApps, 'arm', privateRows)
  const intel = macRows(macApps, 'intel', privateRows)
  assert.equal(arm.find((r) => r.name === 'exe').backup, undefined)
  assert.equal(arm.find((r) => r.name === 'DMG').backup, 'tool.dmg')
  assert.ok(!intel.some((r) => r.name === 'DMG' || r.name === 'legacy'))
  assert.ok(intel.some((r) => r.backup === 'both.zip'))
  assert.ok(!macRows(macApps, 'auto').some((r) => r.backup || r.personal))
  assert.match(arm.find((r) => r.key === 'vscode').url, /darwin-arm64/)
  assert.match(intel.find((r) => r.key === 'vscode').url, /darwin\/stable/)
  assert.equal(findSoftware(arm, ':alternatives', 'PotPlayer')[0].name, 'IINA')
  assert.match(arm.find((r) => r.key === 'motrix').url, /chip=arm/)
  assert.ok(!macRows(macApps, 'auto').find((r) => r.key === 'motrix').url)
})
test('public redirects separate systems, resolve only reviewed templates and fall back to official pages', async () => {
  const req = (params, method = 'GET') => new Request('https://example.org/?' + params, { method })
  for (const bad of [
    'mac=../../../foo',
    'app=https://example.org',
    'mac=__proto__',
    'mac=motrix&chip=bad',
  ]) {
    assert.equal((await software(req(bad))).status, 404)
  }
  assert.equal((await software(req('mac=wechat', 'POST'))).status, 405)
  const go = async (p) => software(req(p), async (r) => r.file)
  assert.match((await go('mac=wechat')).headers.get('location'), /WeChatMac_#\.dmg/)
  assert.match((await go('app=wechat')).headers.get('location'), /WeChatWin_#\.exe/)
  assert.match((await go('mac=motrix&chip=intel')).headers.get('location'), /x64\.dmg/)
  const r = await software(req('mac=wechat'), async (rule) => rule.page)
  assert.equal(r.headers.get('location'), 'https://mac.weixin.qq.com/')
})
