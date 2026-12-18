import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import * as vue from 'vue'
import { defaultFilters } from '../docs/favorites/collection.js'
const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const flush = async () => {
  for (let i = 0; i < 20; i++) await Promise.resolve()
}
const version = 'a'.repeat(64)
const payload = (name) => ({
  schemaVersion: 2,
  version,
  tip: {},
  favorites: [{ id: name }],
  pagination: { page: 1, pages: 1, total: 1, pageSize: 12 },
  facets: {},
})
async function harness() {
  let options,
    listCalls = 0,
    handleList = async () => payload('first')
  const mounted = [],
    unmounted = [],
    events = new Map()
  const client = {
    list(...args) {
      listCalls++
      return handleList(...args)
    },
    cover: async () => {
      options.onInvalidation('account')
      return new Blob(['x'])
    },
    detail: async () => ({}),
    backup: async () => ({}),
    dispose() {},
  }
  const session = {
    status: 'authenticated',
    role: 'owner',
    permissions: ['favorites:read'],
    revision: 1,
    error: '',
  }
  const imports = {
    vue: {
      ...vue,
      onMounted: (fn) => mounted.push(fn),
      onBeforeUnmount: (fn) => unmounted.push(fn),
    },
    '../.vitepress/theme/composables/useSiteSession': {
      siteSession: session,
      ensureSession: async () => {},
      canAccess: (permission) => session.permissions.includes(permission),
      openSiteLogin() {},
      authFetch() {},
    },
    '../.vitepress/theme/utils/pageReady': { beginPageLoad: () => () => {} },
    './collection.js': { defaultFilters },
    './favorites-client.js': {
      clearFavoritesCache() {},
      favoritesQuery: (value) => JSON.stringify(value),
      createFavoritesClient(value) {
        options = value
        return client
      },
    },
  }
  const source = await readFile(
    new URL('../docs/favorites/useFavoritesCollection.ts', import.meta.url),
    'utf8',
  )
  const { code } = await transformWithEsbuild(source, 'useFavoritesCollection.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require: (name) => imports[name],
    AbortController,
    DOMException,
    setTimeout,
    clearTimeout,
    queueMicrotask,
    location: { hostname: 'example.test' },
    window: {
      addEventListener: (n, fn) => events.set(n, fn),
      removeEventListener: (n) => events.delete(n),
    },
    sessionStorage: { getItem: () => null },
    console,
  })
  const page = module.exports.useFavoritesCollection()
  return {
    page,
    mounted,
    unmounted,
    events,
    options,
    session,
    setList: (value) => {
      handleList = value
    },
    get calls() {
      return listCalls
    },
  }
}

test('account invalidation discovered by a cover request reloads the cleared page', async () => {
  const h = await harness()
  await h.page.load()
  assert.equal(h.page.data.value.favorites[0].id, 'first')
  h.setList(async () => payload('next-account'))
  await h.page.asset('cover', 'b'.repeat(64), version)
  await flush()
  assert.equal(h.calls, 2)
  assert.equal(h.page.data.value.favorites[0].id, 'next-account')
  assert.equal(h.page.state.value, 'ready')
})

test('latest list request wins and a failed refresh retains the current page', async () => {
  const h = await harness()
  let release
  h.setList(
    () =>
      new Promise((resolve) => {
        release = resolve
      }),
  )
  const first = h.page.load({ page: 1 })
  await flush()
  h.setList(async () => payload('page-two'))
  await h.page.load({ page: 2 })
  release(payload('page-one'))
  await first
  assert.equal(h.page.data.value.favorites[0].id, 'page-two')
  h.setList(async () => {
    throw new Error('offline')
  })
  await h.page.load({ page: 3 })
  assert.equal(h.page.data.value.favorites[0].id, 'page-two')
  assert.match(h.page.errorMessage.value, /保留上次/)
})

test('session events clear rendered private data before retrying authentication', async () => {
  const h = await harness()
  h.mounted.forEach((fn) => fn())
  await flush()
  assert.ok(h.page.data.value)
  h.events.get('pagehide')()
  assert.equal(h.page.data.value, undefined)
  h.unmounted.forEach((fn) => fn())
  assert.equal(h.events.size, 0)
})

test('会话变更清空收藏并取消晚到列表，密友无收藏权限不重新取数', async () => {
  const h = await harness()
  h.mounted.forEach((fn) => fn())
  await flush()
  const credentials = await h.options.getCredentials()
  assert.equal(credentials.cookie, true)
  assert.equal(credentials.token, undefined)
  let release, signal
  h.setList((_query, options) => {
    signal = options.signal
    return new Promise((resolve) => {
      release = resolve
    })
  })
  const pending = h.page.load(undefined, true)
  await flush()
  h.session.role = 'friend'
  h.session.permissions = []
  h.session.revision++
  h.events.get('site-session-changed')()
  assert.equal(signal.aborted, true)
  assert.equal(h.page.data.value, undefined)
  release(payload('stale'))
  await pending
  await flush()
  assert.equal(h.page.data.value, undefined)
  assert.match(h.page.errorMessage.value, /没有收藏/)
  assert.equal(await h.options.getCredentials(), null)
  h.unmounted.forEach((fn) => fn())
})
