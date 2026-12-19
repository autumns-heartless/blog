import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import { test } from 'node:test'
import * as vue from 'vue'
import * as favoritesClient from '../docs/favorites/favorites-client.js'
import * as collection from '../docs/favorites/collection.js'
import { parse, compileScript, compileTemplate } from 'vue/compiler-sfc'
const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const sourcePath = new URL(
  '../docs/.vitepress/theme/composables/useSiteSession.ts',
  import.meta.url,
)
const source = await readFile(sourcePath, 'utf8')
const { code } = await transformWithEsbuild(source, 'useSiteSession.ts', {
  loader: 'ts',
  format: 'cjs',
  target: 'es2022',
})
const guest = { authenticated: false, role: 'guest', permissions: [] }
const friend = {
  authenticated: true,
  role: 'friend',
  permissions: ['prompts:read'],
  displayName: '密友',
}
const owner = {
  authenticated: true,
  role: 'owner',
  permissions: ['prompts:read', 'favorites:read', 'access:manage'],
}
const deferred = () => {
  let resolve
  const promise = new Promise((done) => {
    resolve = done
  })
  return { promise, resolve }
}
const response = (value) => ({ ok: true, status: 200, json: async () => value })
async function harness(options = {}) {
  const events = new Map(),
    calls = [],
    storage = [],
    clears = []
  let ownerLogouts = 0
  const window = {
    location: { origin: 'https://blog.example' },
    addEventListener(name, fn) {
      events.set(name, fn)
    },
    dispatchEvent(event) {
      events.get(event.type)?.(event)
    },
  }
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    Event,
    DOMException,
    AbortController,
    URL,
    Request,
    setTimeout,
    clearTimeout,
    window,
    localStorage: { setItem: (...args) => storage.push(args) },
    fetch: async (url, init) => {
      calls.push({ url, init })
      return options.fetch ? options.fetch(url, init) : response(guest)
    },
    require(name) {
      if (name === 'vue') return vue
      if (name.includes('utils/auth'))
        return {
          initAuth0: async () => ({
            isAuthenticated: async () => options.authenticated || false,
            getTokenSilently: async () => 'mock-only-token',
          }),
          loginOwner: async () => {},
          logoutOwner: async () => {
            ownerLogouts++
          },
        }
      if (name.includes('favorites-client')) return { clearFavoritesCache: () => clears.push(true) }
      throw new Error(name)
    },
  })
  return {
    ...module.exports,
    calls,
    events,
    storage,
    clears,
    get ownerLogouts() {
      return ownerLogouts
    },
  }
}

test('simultaneous consumers initialize one cookie session and share permissions', async () => {
  const wait = deferred()
  const h = await harness({ fetch: () => wait.promise })
  const a = h.ensureSession(),
    b = h.ensureSession()
  assert.equal(a, b)
  assert.equal(h.calls.length, 1)
  wait.resolve(response(friend))
  await a
  assert.equal(h.siteSession.role, 'friend')
  assert.equal(h.canAccess('prompts:read'), true)
  assert.equal(h.canAccess('favorites:read'), false)
  await h.ensureSession()
  assert.equal(h.calls.length, 1)
  assert.equal(h.calls[0].init.credentials, 'same-origin')
})
test('friend login sends password only to server and notifies private consumers', async () => {
  const h = await harness({ fetch: () => response(friend) })
  h.openSiteLogin()
  await h.signInFriend('fixture-secret-only')
  assert.equal(h.siteLogin.open, false)
  assert.equal(h.siteSession.status, 'authenticated')
  assert.equal(h.siteSession.revision, 1)
  assert.equal(h.clears.length, 1)
  assert.deepEqual(JSON.parse(h.calls[0].init.body), {
    method: 'friend',
    password: 'fixture-secret-only',
  })
  assert.equal(JSON.stringify(h.storage).includes('fixture-secret-only'), false)
})
test('verified Auth0 identity is exchanged for server session', async () => {
  const h = await harness({
    authenticated: true,
    fetch: (_url, init) => response(init.method === 'POST' ? owner : guest),
  })
  await h.ensureSession()
  assert.equal(h.siteSession.role, 'owner')
  assert.equal(h.calls.length, 2)
  assert.equal(h.calls[1].init.headers.Authorization, 'Bearer mock-only-token')
  assert.deepEqual(JSON.parse(h.calls[1].init.body), { method: 'auth0' })
})
test('logout hides private state immediately and stale initialization cannot revive it', async () => {
  const wait = deferred()
  const h = await harness({
    fetch: (_url, init) => (init.method === 'DELETE' ? response(guest) : wait.promise),
  })
  const initializing = h.ensureSession()
  await h.signOut()
  assert.equal(h.siteSession.status, 'guest')
  wait.resolve(response(owner))
  await initializing
  assert.equal(h.siteSession.role, 'guest')
  await h.ensureSession()
  assert.equal(h.calls.length, 2)
})
test('session change aborts pending protected requests and clears private caches', async () => {
  let protectedRequest
  const h = await harness({
    fetch: (url, init) => {
      if (url === '/private')
        return new Promise((_resolve, reject) => {
          protectedRequest = init.signal
          init.signal.addEventListener('abort', () =>
            reject(new DOMException('cancelled', 'AbortError')),
          )
        })
      return response(init.method === 'POST' ? friend : owner)
    },
  })
  await h.ensureSession()
  const reading = h.authFetch('/private')
  await Promise.resolve()
  await Promise.resolve()
  await h.signInFriend('fixture-secret-only')
  await assert.rejects(reading, { name: 'AbortError' })
  assert.equal(protectedRequest.aborted, true)
  assert.equal(h.canAccess('favorites:read'), false)
  assert.ok(h.clears.length >= 2)
})
test('failed initialization can retry and rejects cross-origin protected requests', async () => {
  let failed = true
  const h = await harness({
    fetch: () => {
      if (failed) throw new Error('offline')
      return response(friend)
    },
  })
  await h.ensureSession()
  assert.equal(h.siteSession.status, 'error')
  failed = false
  await h.refreshSession()
  assert.equal(h.siteSession.role, 'friend')
  await assert.rejects(h.authFetch('https://elsewhere.example/private'), /本站地址/)
})
test('owner logout clears Auth0 and server cookie', async () => {
  const h = await harness({
    fetch: (_url, init) => response(init.method === 'DELETE' ? guest : owner),
  })
  await h.ensureSession()
  await h.signOut()
  assert.equal(h.ownerLogouts, 1)
  assert.equal(h.calls.at(-1).init.method, 'DELETE')
})
test('all changed Vue components parse and compile with one shared dialog host', async () => {
  const components = [
    'SiteLoginDialog',
    'SiteLoginButton',
    'SiteAccessGate',
    'AccessSettings',
    'AuthGuard',
    'MLayout',
    'TiaotiaoJournal',
  ]
  for (const name of components) {
    const filename = name + '.vue'
    const text = await readFile(
      new URL('../docs/.vitepress/theme/components/' + filename, import.meta.url),
      'utf8',
    )
    const parsed = parse(text, { filename })
    assert.deepEqual(parsed.errors, [], filename)
    const script = compileScript(parsed.descriptor, { id: name })
    const template = compileTemplate({
      source: parsed.descriptor.template.content,
      filename,
      id: name,
      compilerOptions: { bindingMetadata: script.bindings },
    })
    assert.deepEqual(template.errors, [], filename)
  }
  const layout = await readFile(
    new URL('../docs/.vitepress/theme/components/MLayout.vue', import.meta.url),
    'utf8',
  )
  assert.equal((layout.match(/<SiteLoginDialog/g) || []).length, 1)
  assert.equal((layout.match(/<SiteLoginButton/g) || []).length, 2)
})

async function consumerHarness(
  path,
  { component = false, fetchResult, permission = true, props = {} } = {},
) {
  const mounted = [],
    unmounted = [],
    events = new Map(),
    calls = [],
    clearCalls = []
  let allowed = permission
  const session = { role: 'owner', status: 'authenticated', error: '', revision: 1 }
  const imports = {
    vue: {
      ...vue,
      onMounted: (fn) => mounted.push(fn),
      onBeforeUnmount: (fn) => unmounted.push(fn),
    },
  }
  const sessionApi = {
    siteSession: session,
    ensureSession: async () => {},
    canAccess: () => allowed,
    openSiteLogin: () => {},
    authFetch: async (url, init) => {
      calls.push({ url, init })
      return fetchResult(url, init)
    },
  }
  const text = await readFile(new URL('../' + path, import.meta.url), 'utf8')
  let input = text
  if (component)
    input = compileScript(parse(text, { filename: path }).descriptor, { id: 'consumer' }).content
  const { code } = await transformWithEsbuild(input, path, {
    loader: 'ts',
    format: 'cjs',
    target: 'es2022',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    AbortController,
    DOMException,
    setTimeout,
    clearTimeout,
    queueMicrotask,
    location: { hostname: 'blog.example', hash: '' },
    sessionStorage: { getItem: () => null },
    window: {
      addEventListener(name, fn) {
        if (!events.has(name)) events.set(name, new Set())
        events.get(name).add(fn)
      },
      removeEventListener(name, fn) {
        events.get(name)?.delete(fn)
      },
    },
    require(name) {
      if (imports[name]) return imports[name]
      if (name.endsWith('useSiteSession')) return sessionApi
      if (name.endsWith('favorites-client.js')) return favoritesClient
      if (name.endsWith('collection.js')) return collection
      if (name.endsWith('pageReady')) return { beginPageLoad: () => () => {} }
      if (name.endsWith('.vue')) return { default: {} }
      if (name.endsWith('progress-stages.mjs')) return { groupStages() {} }
      throw new Error('Unexpected import: ' + name)
    },
  })
  const page = component
    ? module.exports.default.setup(props, { expose() {} })
    : path.endsWith('useFavoritesCollection.ts')
    ? module.exports.useFavoritesCollection()
    : module.exports.usePrivateCollection('/.netlify/functions/install', (value) => value)
  for (const mount of mounted) mount()
  const flush = async () => {
    for (let i = 0; i < 16; i++) await Promise.resolve()
  }
  const invalidate = () => {
    allowed = false
    session.role = 'friend'
    session.revision++
    for (const fn of events.get('site-session-changed') || []) fn(new Event('site-session-changed'))
  }
  const dispose = () => {
    for (const fn of unmounted) fn()
  }
  return { page, calls, flush, invalidate, dispose, clearCalls }
}

test('private collection clears loaded data on permission change and cannot restore a late body', async () => {
  const waiting = deferred()
  let count = 0
  const h = await consumerHarness('docs/.vitepress/theme/composables/usePrivateCollection.ts', {
    fetchResult: () => ({
      ok: true,
      status: 200,
      json: () => (++count === 1 ? Promise.resolve({ private: 'fixture' }) : waiting.promise),
    }),
  })
  await h.flush()
  assert.equal(h.page.data.value.private, 'fixture')
  const loading = h.page.load()
  await h.flush()
  const signal = h.calls.at(-1).init.signal
  h.invalidate()
  assert.equal(h.page.data.value, undefined)
  assert.equal(signal.aborted, true)
  waiting.resolve({ private: 'stale' })
  await loading
  await h.flush()
  assert.equal(h.page.data.value, undefined)
  assert.match(h.page.errorMessage.value, /没有/)
  h.dispose()
})

for (const path of ['docs/todoList/RecentPlans.vue', 'docs/inspiration/InspirationOcean.vue']) {
  test(path + ' removes items and rejects stale responses after logout or downgrade', async () => {
    const waiting = deferred()
    let count = 0
    const h = await consumerHarness(path, {
      component: true,
      fetchResult: () => ({
        ok: true,
        status: 200,
        json: () =>
          ++count === 1 ? Promise.resolve({ items: ['private fixture'] }) : waiting.promise,
      }),
    })
    await h.flush()
    assert.equal(h.page.items.value.length, 1)
    const loading = h.page.load()
    await h.flush()
    h.invalidate()
    assert.equal(h.page.items.value.length, 0)
    waiting.resolve({ items: ['stale fixture'] })
    await loading
    await h.flush()
    assert.equal(h.page.items.value.length, 0)
    assert.equal(h.page.state.value, 'forbidden')
    assert.equal(h.calls.at(-1).init.signal.aborted, true)
    h.dispose()
  })
}
test('journal clears transcript and chapters so its reader is unmounted on permission loss', async () => {
  const waiting = deferred()
  let count = 0
  const h = await consumerHarness('docs/.vitepress/theme/components/TiaotiaoJournal.vue', {
    component: true,
    props: { progress: false },
    fetchResult: () => ({
      ok: true,
      status: 200,
      text: () =>
        ++count === 1 ? Promise.resolve('<h2 id="part-1">1　Fixture</h2>') : waiting.promise,
    }),
  })
  await h.flush()
  assert.equal(h.page.state.value, 'reading')
  assert.equal(h.page.chapters.value.length, 1)
  const loading = h.page.load()
  await h.flush()
  h.invalidate()
  assert.equal(h.page.body.value, '')
  assert.equal(h.page.chapters.value.length, 0)
  waiting.resolve('<h2 id="part-1">1　Stale</h2>')
  await loading
  await h.flush()
  assert.equal(h.page.body.value, '')
  assert.equal(h.page.state.value, 'forbidden')
  assert.equal(h.calls.at(-1).init.signal.aborted, true)
  h.dispose()
})

test('logout notification never reloads a still-live cookie while server deletion is pending', async () => {
  const h = await harness({ fetch: () => response(owner) })
  await h.ensureSession()
  h.events.get('storage')({
    key: 'blog:session:changed',
    newValue: JSON.stringify({ action: 'logout' }),
  })
  assert.equal(h.siteSession.status, 'guest')
  await h.ensureSession()
  assert.equal(h.calls.length, 1)
})

test('favorites hook uses cookie credentials and discards private cached results on permission loss', async () => {
  const waiting = deferred()
  const body = {
    schemaVersion: 2,
    version: 'a'.repeat(64),
    favorites: [{ id: 'fixture' }],
    tip: {},
    pagination: { pageSize: 12 },
    facets: {},
  }
  let count = 0
  const h = await consumerHarness('docs/favorites/useFavoritesCollection.ts', {
    fetchResult: () => ({
      ok: true,
      status: 200,
      json: () => (++count === 1 ? Promise.resolve(body) : waiting.promise),
    }),
  })
  await h.flush()
  await h.flush()
  assert.equal(h.page.data.value.favorites.length, 1)
  assert.equal(h.calls[0].init.credentials, 'same-origin')
  assert.equal(h.calls[0].init.headers.Authorization, undefined)
  const loading = h.page.load(undefined, true)
  await h.flush()
  h.invalidate()
  assert.equal(h.page.data.value, undefined)
  waiting.resolve(body)
  await loading
  await h.flush()
  assert.equal(h.page.data.value, undefined)
  assert.match(h.page.errorMessage.value, /没有/)
  h.dispose()
})

test('explicit Auth0 callback upgrades an existing friend cookie to owner', async () => {
  const h = await harness({
    authenticated: true,
    fetch: (_url, init) => response(init.method === 'POST' ? owner : friend),
  })
  await h.ensureSession()
  assert.equal(h.siteSession.role, 'friend')
  assert.equal(h.calls.length, 1)
  await h.refreshSession({ forceAuth0: true })
  assert.equal(h.siteSession.role, 'owner')
  assert.equal(h.calls.at(-1).init.headers.Authorization, 'Bearer mock-only-token')
  assert.deepEqual(JSON.parse(h.calls.at(-1).init.body), { method: 'auth0' })
})

test('403 clears private state and rechecks server permissions without silent Auth0 elevation', async () => {
  let revoked = false
  const h = await harness({
    authenticated: true,
    fetch: (url) => {
      if (url === '/restricted') return { ok: false, status: 403 }
      return response(revoked ? friend : owner)
    },
  })
  await h.ensureSession()
  const revision = h.siteSession.revision
  revoked = true
  const result = await h.authFetch('/restricted')
  assert.equal(result.status, 403)
  assert.equal(h.siteSession.role, 'friend')
  assert.equal(h.canAccess('favorites:read'), false)
  assert.ok(h.siteSession.revision > revision)
  assert.equal(h.calls.filter((call) => call.init.method === 'POST').length, 0)
  const count = h.calls.length
  await h.authFetch('/restricted')
  assert.equal(h.calls.length, count + 1, 'repeated denied response must not start a refresh loop')
})
