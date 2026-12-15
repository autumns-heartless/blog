import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash, generateKeyPairSync, sign } from 'node:crypto'
import { sync } from '../netlify/functions/install-sync.mjs'
import { mergeExtras } from '../netlify/lib/install-extras.mjs'
import { buildPlan } from '../docs/install/plan.js'
const endpoint = 'https://qtmyx.netlify.app/.netlify/functions/install-sync'
const repo = 'autumns-heartless/InstallationPackage'
const file = {
  id: 10,
  name: 'my tool.zip',
  title: '[工具] 示例',
  date: '2026-01-01T10:00:00Z',
  tag: 'v1',
  releaseId: 20,
  bytes: 12,
  sha256: 'a'.repeat(64),
  fields: { winget: 'Example.App', 安装目录: 'D:\\Tools\\Example' },
}
const body = JSON.stringify({ assets: [file] })
const base = () => ({ plan: { packages: {}, root: 'D:\\Tools' }, entries: [] })
test('新增项支持分类、包名和目录，不同版本同名附件互不覆盖', () => {
  const cat = mergeExtras(base(), {
    body: JSON.stringify({ assets: [file, { ...file, id: 11, releaseId: 21, tag: 'v2' }] }),
  })
  const [a, b] = cat.entries
  assert.notEqual(a.asset, b.asset)
  assert.equal(a.category, '工具')
  assert.equal(a.name, '示例')
  assert.match(a.url, /v1\/my%20tool.zip$/)
  assert.equal(b.installable, undefined)
  const selection = buildPlan([a], cat.plan, [a.asset], cat.plan.root, {})
  assert.equal(selection[0].path, 'D:\\Tools\\Example')
})
test('多附件不重复生成计划，字段不能指向脚本或更换下载站点', () => {
  const assets = [
    file,
    { ...file, id: 11, name: 'demo.txt', fields: { 官网: 'javascript:alert(1)' } },
  ]
  const cat = mergeExtras(base(), { body: JSON.stringify({ assets }) })
  assert.equal(cat.entries.length, 2)
  assert.equal(cat.entries[1].official, undefined)
  assert.equal(cat.entries[0].installable, undefined)
  assert.match(cat.entries[1].name, /demo.txt/)
  assert.throws(() => mergeExtras(base(), { body: JSON.stringify({ assets: [file, file] }) }))
})
test('仅接受指定私库工作流发出的绑定清单内容的签名，旧版本不能覆盖新版本', async () => {
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
  const read = async () =>
    Response.json({ keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'test' }] })
  const now = Math.floor(Date.now() / 1000)
  const claims = {
    iss: 'https://token.actions.githubusercontent.com',
    aud: endpoint + '#' + createHash('sha256').update(body).digest('hex'),
    repository: repo,
    repository_id: '1497472120',
    repository_visibility: 'private',
    ref: 'refs/heads/main',
    workflow_ref: repo + '/.github/workflows/sync.yml@refs/heads/main',
    event_name: 'push',
    run_id: '11',
    run_attempt: '1',
    nbf: now - 30,
    iat: now,
    exp: now + 60,
  }
  const encode = (d) => Buffer.from(JSON.stringify(d)).toString('base64url')
  let saved
  const db = () => ({
    getWithMetadata: async () => saved && { data: JSON.parse(saved), etag: 'test' },
    set: async (_, value) => {
      saved = value
      return { modified: true }
    },
    get: async () => saved,
  })
  const send = (change = {}, text = body) => {
    const message = encode({ kid: 'test', alg: 'RS256' }) + '.' + encode({ ...claims, ...change })
    const token =
      message + '.' + sign('RSA-SHA256', Buffer.from(message), privateKey).toString('base64url')
    return sync(
      new Request(endpoint, {
        method: 'POST',
        body: text,
        headers: { Authorization: 'Bearer ' + token },
      }),
      db,
      read,
    )
  }
  assert.equal((await send({ repository: 'elsewhere' })).status, 403)
  assert.equal((await send({ exp: 1 })).status, 403)
  assert.equal((await send({}, body + ' ')).status, 403)
  assert.equal((await send()).status, 200)
  assert.equal((await send()).status, 200)
  assert.equal((await send({ run_id: '10' })).status, 409)
  assert.equal((await send({ run_id: '12' })).status, 200)
  const tagged = { run_id: '13', event_name: 'release', ref: 'refs/tags/v1' }
  assert.equal(
    (await send({ ...tagged, workflow_ref: repo + '/.github/workflows/sync.yml@refs/heads/other' }))
      .status,
    403,
  )
  assert.equal((await send(tagged)).status, 200)
  assert.equal(
    (await send({ ...tagged, workflow_ref: repo + '/.github/workflows/sync.yml@refs/tags/v1' }))
      .status,
    200,
  )
  assert.equal(JSON.parse(saved).body, body)
})
