import { test } from 'node:test'
import assert from 'node:assert/strict'
import { macApps } from '../docs/install/mac-catalog.js'
import { software } from '../netlify/functions/software.mjs'
import { resolveLatest } from '../netlify/lib/install-sources.mjs'

test('Mac 公开目录只包含公开软件字段、HTTPS 来源和独立的 Homebrew 包', () => {
  const keys = new Set(),
    tokens = new Set()
  const allowed = new Set(
    'key name category page url arm intel file armFile intelFile brew kind arch common note alternativeFor'.split(
      ' ',
    ),
  )
  for (const app of macApps) {
    assert.ok(Object.keys(app).every((k) => allowed.has(k)))
    assert.match(app.key, /^[a-z0-9-]+$/)
    assert.ok(app.name && app.category && app.page)
    assert.ok(!keys.has(app.key))
    keys.add(app.key)
    for (const field of ['page', 'url', 'arm', 'intel']) {
      if (!app[field]) continue
      const url = new URL(app[field])
      assert.equal(url.protocol, 'https:')
      assert.ok(!url.username && !url.password)
      assert.doesNotMatch(url.pathname, /\.(?:msi|exe)$/i)
    }
    if (app.brew) {
      assert.ok(['formula', 'cask'].includes(app.kind))
      assert.match(app.brew, /^[a-z0-9-]+(?:@[a-z0-9-]+)?$/)
      assert.ok(!tokens.has(app.brew))
      tokens.add(app.brew)
    }
    if (app.arch) assert.ok(['arm', 'intel'].includes(app.arch) && !app.common)
    if (app.armFile || app.intelFile)
      assert.ok(app.armFile && app.intelFile && app.armFile !== app.intelFile)
  }
  for (const key of ['wechat', 'chrome', 'vscode', 'git', 'finalshell', 'wechat-devtools'])
    assert.ok(keys.has(key))
  const replacements = new Map(
    macApps.filter((a) => a.alternativeFor).map((a) => [a.alternativeFor, a.name]),
  )
  for (const [name, expected] of Object.entries({
    PotPlayer: 'IINA',
    Listary: 'Raycast',
    ShareX: 'Shottr',
    ScreenToGif: 'Kap',
    '7-Zip': 'Keka',
  }))
    assert.equal(replacements.get(name), expected)
})
test('版本模板只选对应芯片的 DMG，官网更新失败时回退到软件页面', async () => {
  for (const app of macApps)
    for (const [prop, chip] of [
      ['armFile', 'arm'],
      ['intelFile', 'intel'],
      ['file', ''],
    ]) {
      const pattern = app[prop]
      if (!pattern) continue
      const page = new URL(app.page)
      const github = page.host === 'github.com'
      const repo = page.pathname.replace('/releases/latest', '')
      const download = github ? repo + '/releases/download/v1.2.3/' : ''
      const expected = download + pattern.replaceAll('#', '1.2.3')
      const other = chip === 'arm' ? app.intelFile : app.armFile
      const html = [other, pattern]
        .filter(Boolean)
        .map((t) => '<a href="' + download + t.replaceAll('#', '1.2.3') + '">link</a>')
        .join(' ')
      const req = new Request('https://example.org/?mac=' + app.key + (chip ? '&chip=' + chip : ''))
      const res = await software(req, (rule) =>
        resolveLatest(rule, async (address) => {
          if (github && address === app.page)
            return Response.redirect(page.origin + repo + '/releases/tag/v1.2.3')
          return new Response(html)
        }),
      )
      assert.equal(res.status, 302)
      assert.equal(res.headers.get('Location'), new URL(expected, page).href)
      assert.equal(
        await resolveLatest(
          { ...app, file: pattern },
          async () => new Response('', { status: 502 }),
        ),
        app.page,
      )
    }
})
