import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { buildPlan, createScript, checkPath } from '../docs/install/plan.js'
import { install } from '../netlify/functions/install.mjs'

const template = readFileSync(new URL('../docs/install/setup.ps1.txt', import.meta.url), 'utf8')
const entries = ['a.exe', 'b.exe', 'c.msi', 'd.exe'].map((asset) => ({ asset, name: asset }))
const rules = {
  root: 'D:\\Apps',
  packages: {
    'a.exe': { id: 'Owner.A', folder: '00_First', location: true },
    'b.exe': { id: 'Owner.B', location: true },
    'c.msi': { id: 'Owner.C', folder: '07_Last', location: true },
  },
}
const names = entries.map((a) => a.asset)
const plan = (overrides = {}, selected = names, download = false) =>
  buildPlan(entries, rules, selected, rules.root, overrides, download)
test('只对已有目录预填路径，单选不改变编号，未匹配项留给手动安装', () => {
  assert.deepEqual(
    plan().map((row) => row.path),
    ['D:\\Apps\\00_First', '', 'D:\\Apps\\07_Last', ''],
  )
  assert.equal(plan({}, ['c.msi'])[0].path, 'D:\\Apps\\07_Last')
  assert.equal(plan()[3].manual, true)
  assert.equal(plan({ 'a.exe': '' })[0].path, '')
  assert.equal(plan({ 'b.exe': 'E:\\My Tools\\程序' })[1].path, 'E:\\My Tools\\程序')
})
test('禁止保留名、非本地路径、路径重叠和命令字符', () => {
  for (const path of [
    'D:\\',
    'D:\\..\\folder',
    '\\\\server\\folder',
    'C:\\Windows\\test',
    'D:\\NUL',
    'D:\\a&b',
    'C:\\name.',
    'D:\\folder\\a"b',
  ])
    assert.throws(() => checkPath(path))
  for (const path of ['d:\\apps\\00_first', 'D:\\Apps', 'D:\\Apps\\07_Last\\sub'])
    assert.throws(() => plan({ 'b.exe': path }))
})
test('批量下载不携带安装路径或开发配置，手动项不能单独生成脚本', () => {
  const source = createScript(template, plan({}, names, true), true, { git: true })
  assert.equal(source.charCodeAt(0), 0xfeff)
  assert.equal(source.match(/"kind": "download"/g).length, 3)
  assert.doesNotMatch(source, /00_First|"kind": "git"|__TASKS__/)
  assert.throws(() => createScript(template, plan({}, ['d.exe']), false))
})
test('开发配置限于指定输入类型，脚本保留中文并将引号作为数据处理', () => {
  const jobs = plan()
  jobs[0].name = "test’'中文"
  const script = createScript(template, jobs, false, {
    volta: true,
    node: '20.1.0',
    pnpm: '9.1.0',
    git: true,
    user: '测试',
    email: 'user@example.org',
    code: true,
    extensions: 'a.b a.b',
  })
  assert.match(script, /\\u2019\\u0027中文/)
  assert.match(script, /node@20\.1\.0/)
  assert.equal(script.match(/"kind": "extension"/g).length, 1)
  assert.throws(() => createScript(template, jobs, false, { code: true, extensions: '--force' }))
  assert.throws(() => createScript(template, jobs, false, { volta: true, node: 'latest' }))
  assert.throws(() =>
    createScript(template, jobs, false, { git: true, user: "';", email: 'a@b.org' }),
  )
})
test('装机目录与清单共用登录校验，校验不通过或配置丢失时不泄露路径', async () => {
  const data = JSON.stringify({ entries })
  const plan = JSON.stringify(rules)
  const hash = (text) => createHash('sha256').update(text).digest('hex')
  const storage = new Map([
    [hash(data), data],
    [hash(plan), plan],
  ])
  const run = (init = {}) =>
    install(
      new Request('https://example.invalid/install?plan', init),
      () => ({ get: async (key) => storage.get(key) }),
      async () => Response.json({ sub: 'test' }),
      undefined,
      'missing',
      hash(plan),
      hash(data),
    )
  const guest = await run()
  assert.equal(guest.status, 401)
  assert.equal(await guest.text(), '')
  assert.equal((await run({ method: 'PUT', body: '{}' })).status, 403)
  const auth = { headers: { Authorization: 'Bearer test' } }
  const response = await run(auth)
  assert.match(response.headers.get('cache-control'), /no-store/)
  assert.deepEqual((await response.json()).plan, rules)
  storage.set(hash(plan), '{}')
  assert.deepEqual(await (await run(auth)).json(), { entries })
})
