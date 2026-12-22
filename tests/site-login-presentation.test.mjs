import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const dom = new JSDOM('<!doctype html><body></body>', { url: 'http://localhost/' })
for (const key of ['window', 'document', 'Element', 'SVGElement', 'HTMLElement', 'Node']) globalThis[key] = key === 'window' ? dom.window : dom.window[key]
const vue = await import('vue')
const { parse, compileScript } = await import('vue/compiler-sfc')
async function mount(name, role = 'owner', options = {}) {
  const session = vue.reactive({ status: role === 'guest' ? 'guest' : 'authenticated', role, error: '' })
  const route = vue.reactive({ path: '/prompts/' })
  const calls = []
  const loginModes = []
  const filename = name + '.vue'
  const input = await readFile(new URL('../docs/.vitepress/theme/components/' + filename, import.meta.url), 'utf8')
  const script = compileScript(parse(input, { filename }).descriptor, { id: name, inlineTemplate: true })
  const { code } = await transformWithEsbuild(script.content, filename, { loader: 'ts', format: 'cjs' })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module, exports: module.exports, document,
    require(id) {
      if (id === 'vue') return vue
      if (id === 'vitepress') return { useRoute: () => route, withBase: value => value }
      if (id.endsWith('useSiteSession')) return {
        siteSession: session,
        canAccess: () => session.role === 'owner',
        ensureSession: async () => {},
        refreshSession: () => calls.push('refresh'),
        openSiteLogin: (mode) => { calls.push('login'); loginModes.push(mode) },
        signOut: async () => { calls.push('logout'); session.status = 'guest'; session.role = 'guest' },
      }
      throw Error(id)
    },
  })
  const host = document.createElement('div')
  document.body.append(host)
  const app = vue.createApp({ render: () => vue.h(module.exports.default, options.props || {}, options.slots) })
  app.mount(host)
  return { host, route, calls, loginModes, session, dispose() { app.unmount(); host.remove() } }
}

test('account disclosure closes on Escape, outside click, focus leaving and route change', async () => {
  const h = await mount('SiteLoginButton')
  const detail = h.host.querySelector('details')
  const trigger = h.host.querySelector('summary')
  detail.open = true
  trigger.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  assert.equal(detail.open, false)
  assert.equal(document.activeElement, trigger)
  detail.open = true
  document.body.dispatchEvent(new dom.window.Event('pointerdown', { bubbles: true }))
  assert.equal(detail.open, false)
  detail.open = true
  trigger.dispatchEvent(new dom.window.FocusEvent('focusout', { bubbles: true, relatedTarget: h.host.querySelector('a') }))
  assert.equal(detail.open, true, 'focus moving into actions keeps disclosure open')
  trigger.dispatchEvent(new dom.window.FocusEvent('focusout', { bubbles: true, relatedTarget: document.body }))
  assert.equal(detail.open, false)
  detail.open = true
  h.route.path = '/access/'
  await vue.nextTick()
  assert.equal(detail.open, false)
  h.dispose()
})
test('owner and friend actions retain role boundaries and logout', async () => {
  const owner = await mount('SiteLoginButton')
  assert.ok(owner.host.querySelector('a[href="/access/"]'))
  assert.ok(owner.host.querySelector('a[href="/hub/"]'))
  owner.host.querySelector('button').click()
  await vue.nextTick()
  assert.deepEqual(owner.calls, ['logout'])
  assert.equal(owner.host.querySelector('details'), null)
  owner.dispose()
  const friend = await mount('SiteLoginButton', 'friend', { props: { mobile: true } })
  assert.equal(friend.host.querySelector('a'), null)
  assert.ok(friend.host.querySelector('.site-account--mobile'))
  friend.dispose()
})
test('access card never mounts protected content before authorization', async () => {
  let mounted = 0
  const child = { setup() { mounted++; return () => vue.h('span', 'protected fixture') } }
  const h = await mount('SiteAccessGate', 'guest', { props: { permission: 'prompts:read' }, slots: { default: () => vue.h(child) } })
  assert.equal(mounted, 0)
  assert.ok(h.host.querySelector('.access-card'))
  h.host.querySelector('button').click()
  assert.deepEqual(h.calls, ['login'])
  h.session.role = 'owner'
  await vue.nextTick()
  assert.equal(mounted, 1)
  assert.equal(h.host.querySelector('.access-card'), null)
  h.session.role = 'friend'
  await vue.nextTick()
  assert.equal(h.host.textContent.includes('protected fixture'), false)
  h.dispose()
})

test('owner-only entry explains the boundary and opens the existing Auth0 tab', async () => {
  const h = await mount('SiteAccessGate', 'guest', { props: { permission: 'access:manage' } })
  assert.match(h.host.textContent, /仅对站主开放/)
  h.host.querySelector('button').click()
  assert.deepEqual(h.loginModes, ['auth0'])
  h.session.status = 'authenticated'
  h.session.role = 'friend'
  await vue.nextTick()
  assert.match(h.host.textContent, /仅供站主使用/)
  h.dispose()
})
