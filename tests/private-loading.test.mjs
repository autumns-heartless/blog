import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import vm from 'node:vm'
import * as vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { parse, compileScript } from 'vue/compiler-sfc'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const root = new URL('../', import.meta.url)
const flush = async () => {
  for (let i = 0; i < 12; i++) await Promise.resolve()
}

function clock() {
  let now = 0,
    next = 0
  const timers = new Map()
  return {
    setTimeout(fn, delay = 0) {
      const id = ++next
      timers.set(id, { fn, at: now + delay })
      return id
    },
    clearTimeout(id) {
      timers.delete(id)
    },
    async tick(ms) {
      const until = now + ms
      while (true) {
        const entry = [...timers]
          .filter(([, value]) => value.at <= until)
          .sort((a, b) => a[1].at - b[1].at)[0]
        if (!entry) break
        now = entry[1].at
        timers.delete(entry[0])
        entry[1].fn()
        await flush()
      }
      now = until
      await flush()
    },
    get size() {
      return timers.size
    },
  }
}

async function moduleAt(path, imports, globals = {}) {
  const source = await readFile(new URL(path, root), 'utf8')
  return evaluate(source, path, imports, globals)
}

async function evaluate(source, path, imports, globals = {}) {
  const { code } = await transformWithEsbuild(source, path, {
    loader: 'ts',
    format: 'cjs',
    target: 'es2022',
  })
  const module = { exports: {} }
  vm.runInNewContext(
    code,
    {
      module,
      exports: module.exports,
      require(name) {
        if (Object.hasOwn(imports, name)) return imports[name]
        throw new Error('Unexpected import: ' + name)
      },
      console,
      AbortController,
      DOMException,
      ...globals,
    },
    { filename: path },
  )
  return module.exports
}

async function collectionHarness({
  fetch,
  authenticated = true,
  tokenError,
  endpoint = '/.netlify/functions/favorites',
  permissions,
} = {}) {
  const time = clock()
  const mounted = [],
    unmounted = []
  const events = new Map()
  let foreground = 0
  const session = {
    status: authenticated ? 'authenticated' : 'guest',
    role: authenticated ? 'owner' : 'guest',
    permissions: permissions || (authenticated ? ['favorites:read'] : []),
    error: '',
  }
  const globals = {
    ...time,
    location: { hostname: 'example.test' },
    window: {
      addEventListener(name, fn) {
        events.set(name, fn)
      },
      removeEventListener(name, fn) {
        if (events.get(name) === fn) events.delete(name)
      },
    },
    AbortSignal: {
      timeout(ms) {
        const controller = new AbortController()
        time.setTimeout(() => controller.abort(new DOMException('Timed out', 'TimeoutError')), ms)
        return controller.signal
      },
    },
    fetch: (...args) => fetch(...args, time),
  }
  const { usePrivateCollection } = await moduleAt(
    'docs/.vitepress/theme/composables/usePrivateCollection.ts',
    {
      vue: {
        ...vue,
        onMounted: (fn) => mounted.push(fn),
        onBeforeUnmount: (fn) => unmounted.push(fn),
      },
      './useSiteSession': {
        siteSession: session,
        ensureSession: async () => {
          if (tokenError) throw tokenError
        },
        canAccess: (permission) => session.permissions.includes(permission),
        openSiteLogin() {},
        authFetch: (...args) => fetch(...args, time),
      },
      '../utils/pageReady': {
        beginPageLoad() {
          foreground++
          let done = false
          return () => {
            if (!done) {
              done = true
              foreground--
            }
          }
        },
      },
    },
    globals,
  )
  const page = usePrivateCollection(endpoint, (value) => {
    if (!Array.isArray(value?.favorites)) throw new Error('Invalid collection')
    return value
  })
  return {
    page,
    time,
    mounted,
    unmounted,
    events,
    session,
    get foreground() {
      return foreground
    },
  }
}

const payload = { favorites: [{ name: 'example' }], tip: {} }
function delayedBody(signal, time, delay, value = payload) {
  return new Response(
    new ReadableStream({
      start(controller) {
        const timer = time.setTimeout(() => {
          signal.removeEventListener('abort', abort)
          controller.enqueue(new TextEncoder().encode(JSON.stringify(value)))
          controller.close()
        }, delay)
        function abort() {
          time.clearTimeout(timer)
          controller.error(signal.reason)
        }
        signal.addEventListener('abort', abort, { once: true })
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  )
}

test('收到 200 后正文下载超过 15 秒仍能完成，并显示下载状态', async () => {
  const h = await collectionHarness({
    fetch: (_, options, time) => delayedBody(options.signal, time, 16000),
  })
  const pending = h.page.load()
  await flush()
  await h.time.tick(15001)
  assert.notEqual(h.page.state.value, 'error')
  assert.equal(h.page.state.value, 'loading')
  assert.equal(h.page.slow.value, true)
  await h.time.tick(1000)
  await pending
  assert.equal(h.page.data.value.favorites[0].name, 'example')
  assert.equal(h.foreground, 0)
  assert.equal(h.time.size, 0)
})

test('超过 45 秒中止正文下载，显示超时而不是要求重新登录', async () => {
  let signal
  const h = await collectionHarness({
    fetch: (_, options, time) => {
      signal = options.signal
      return delayedBody(signal, time, 60000)
    },
  })
  const pending = h.page.load()
  await flush()
  await h.time.tick(45001)
  await pending
  assert.equal(signal.aborted, true)
  assert.equal(h.page.state.value, 'error')
  assert.match(h.page.errorMessage.value, /超时/)
  assert.doesNotMatch(h.page.errorMessage.value, /登录/)
  assert.equal(h.foreground, 0)
  assert.equal(h.time.size, 0)
})

test('重试中止旧请求，离开页面中止下载且不让旧响应覆盖新结果', async () => {
  const signals = []
  const h = await collectionHarness({
    fetch: (_, options, time) => {
      signals.push(options.signal)
      return delayedBody(options.signal, time, signals.length === 1 ? 30000 : 10)
    },
  })
  const first = h.page.load()
  await flush()
  const second = h.page.load()
  await flush()
  assert.equal(signals[0].aborted, true)
  await h.time.tick(11)
  await Promise.all([first, second])
  assert.equal(h.page.data.value.favorites[0].name, 'example')
  const third = h.page.load()
  await flush()
  h.unmounted[0]()
  await third
  assert.equal(signals[2].aborted, true)
  assert.equal(h.foreground, 0)
  assert.equal(h.page.data.value, undefined)
})

test('真正失效的登录进入 guest；服务异常和损坏的数据保留为可重试错误', async () => {
  for (const status of [401, 403, 503]) {
    const h = await collectionHarness({ fetch: () => new Response(null, { status }) })
    await h.page.load()
    assert.equal(h.page.state.value, status === 401 ? 'guest' : 'error')
    assert.equal(h.foreground, 0)
    if (status === 403) assert.match(h.page.errorMessage.value, /没有.*权限/)
  }
  const h = await collectionHarness({ fetch: () => Response.json({ wrong: true }) })
  await h.page.load()
  assert.equal(h.page.state.value, 'error')
  assert.match(h.page.errorMessage.value, /数据/)
  const expired = await collectionHarness({ tokenError: { error: 'login_required' } })
  await expired.page.load()
  assert.equal(expired.page.state.value, 'guest')
})

test('收藏首次加载显示骨架和真实阶段，已有数据和登录错误不显示骨架', async () => {
  const { descriptor } = parse(
    await readFile(new URL('docs/favorites/FavoritesAccess.vue', root), 'utf8'),
  )
  const source = compileScript(descriptor, { id: 'access-test', inlineTemplate: true }).content
  const skeletonDescriptor = parse(
    await readFile(new URL('docs/favorites/FavoritesSkeleton.vue', root), 'utf8'),
  ).descriptor
  const skeleton = await evaluate(
    compileScript(skeletonDescriptor, { id: 'skeleton-test', inlineTemplate: true }).content,
    'FavoritesSkeleton.ts',
    { vue },
  )
  for (const state of ['error', 'guest', 'mirror', 'checking', 'loading', 'ready']) {
    const component = await evaluate(source, 'FavoritesAccess.ts', {
      vue,
      './useFavoritesCollection': {
        useFavoritesCollection: () => ({
          data: vue.ref(state === 'ready' ? {} : undefined),
          state: vue.ref(state),
          slow: vue.ref(true),
          refreshing: vue.ref(false),
          errorMessage: vue.ref('数据下载超时，请稍后重试。'),
          signIn() {},
          load() {},
          asset() {},
        }),
      },
      './Favorites.vue': {
        __esModule: true,
        default: { render: () => vue.h('div', '已有收藏内容') },
      },
      './FavoritesSkeleton.vue': skeleton,
      '../.vitepress/theme/utils/auth/auth': { initAuth0() {} },
    })
    const html = await renderToString(vue.createSSRApp(component.default))
    if (state === 'error') {
      assert.match(html, /下载超时/)
      assert.match(html, /重新加载/)
      assert.doesNotMatch(html, /重新登录/)
    } else if (state === 'guest') assert.match(html, /登录后查看/)
    else if (state === 'mirror') assert.match(html, /前往主站登录/)
    else if (state === 'ready') assert.match(html, /已有收藏内容/)
    else {
      assert.match(html, /favorites-skeleton/)
      assert.equal((html.match(/class="skeleton-card"/g) || []).length, 12)
      assert.match(html, /aria-hidden="true"/)
      assert.doesNotMatch(html, /<button|<input|<a /)
      assert.match(html, state === 'loading' ? /收藏数据下载较慢/ : /登录服务响应较慢/)
    }
    if (!['checking', 'loading'].includes(state)) assert.doesNotMatch(html, /favorites-skeleton/)
  }
})

test('Auth0 并发初始化只创建一次客户端，失败后允许重新初始化', async () => {
  let calls = 0,
    release
  const auth = await moduleAt(
    'docs/.vitepress/theme/utils/auth/auth.js',
    {
      '@auth0/auth0-spa-js': {
        createAuth0Client: () => {
          calls++
          return new Promise((resolve) => {
            release = resolve
          })
        },
      },
      './auth_config': { authConfig: { domain: 'example.test', clientId: 'test-client' } },
    },
    { window: { location: { origin: 'https://example.test' } } },
  )
  const first = auth.initAuth0(),
    second = auth.initAuth0()
  await flush()
  assert.equal(calls, 1)
  release({ name: 'client' })
  assert.equal(await first, await second)
  let attempts = 0
  const retry = await moduleAt(
    'docs/.vitepress/theme/utils/auth/auth.js',
    {
      '@auth0/auth0-spa-js': {
        createAuth0Client: async () => {
          if (++attempts === 1) throw new Error('offline')
          return {}
        },
      },
      './auth_config': { authConfig: { domain: 'example.test', clientId: 'test-client' } },
    },
    { window: { location: { origin: 'https://example.test' } } },
  )
  await assert.rejects(retry.initAuth0(), /offline/)
  await retry.initAuth0()
  assert.equal(attempts, 2)
})

test('可选功能等待页面及前台数据加载结束，并吞掉可选功能加载失败', async () => {
  const time = clock(),
    listeners = new Map(),
    warnings = []
  const page = await moduleAt(
    'docs/.vitepress/theme/utils/pageReady.ts',
    {},
    {
      document: { readyState: 'loading' },
      window: { ...time, addEventListener: (name, fn) => listeners.set(name, fn) },
      console: { warn: (...args) => warnings.push(args) },
    },
  )
  const end = page.beginPageLoad()
  let started = 0
  page.afterPageReady(async () => {
    started++
    throw new Error('optional offline')
  })
  listeners.get('load')()
  await time.tick(1000)
  assert.equal(started, 0)
  end()
  end()
  await time.tick(1000)
  assert.equal(started, 1)
  assert.equal(warnings.length, 1)
})

test('统一会话撤销权限立即清正文和下载，旧响应不能恢复内容', async () => {
  let release
  let signal
  const h = await collectionHarness({
    fetch: (_url, init) => {
      signal = init.signal
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () =>
          new Promise((resolve) => {
            release = resolve
          }),
      })
    },
  })
  h.mounted.forEach((fn) => fn())
  await flush()
  assert.equal(h.page.state.value, 'loading')
  h.session.permissions = []
  h.session.status = 'guest'
  h.events.get('site-session-changed')()
  assert.equal(h.page.data.value, undefined)
  assert.equal(signal.aborted, true)
  release(payload)
  await flush()
  assert.equal(h.page.data.value, undefined)
  assert.equal(h.page.state.value, 'guest')
  h.unmounted.forEach((fn) => fn())
  assert.equal(h.foreground, 0)
  assert.equal(h.time.size, 0)
})

test('内容索引使用站内导航权限，权限撤销清空归档数据且不继续请求', async () => {
  let requests = 0
  const h = await collectionHarness({
    endpoint: '/.netlify/functions/content-index',
    permissions: ['site-navigation:read'],
    fetch: (url) => {
      assert.equal(url, '/.netlify/functions/content-index')
      requests++
      return Response.json(payload)
    },
  })
  h.mounted.forEach((fn) => fn())
  await flush()
  assert.ok(h.page.data.value)
  assert.equal(requests, 1)
  h.session.permissions = ['prompts:read']
  h.events.get('site-session-changed')()
  await flush()
  assert.equal(h.page.data.value, undefined)
  assert.match(h.page.errorMessage.value, /没有.*权限/)
  assert.equal(requests, 1)
  h.unmounted.forEach((fn) => fn())
})

test('内容索引开发代理转发Cookie及Authorization并保留查询参数', async () => {
  let received, middleware
  const plugin = await moduleAt(
    'docs/.vitepress/plugins/content-index.ts',
    {
      '../theme/utils/auth/auth_config.js': { authConfig: { domain: 'auth.example.test' } },
      '../../../scripts/content-catalog.mjs': { collectContentCatalog() {} },
      '../../../netlify/functions/lib/content-index-handler.mjs': {
        createContentIndexHandler: () => async (request) => {
          received = request
          return Response.json({ ok: true }, { headers: { 'Cache-Control': 'private, no-store' } })
        },
      },
    },
    { Headers, Request, Response },
  )
  plugin.contentIndexPlugin().configureServer({
    middlewares: {
      use(path, handle) {
        assert.equal(path, '/.netlify/functions/content-index')
        middleware = handle
      },
    },
  })
  const response = {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value
    },
    end(body) {
      this.body = body
    },
  }
  await middleware(
    {
      method: 'GET',
      url: '/?kind=article',
      headers: { cookie: 'blog_session=test-only-cookie', authorization: 'Bearer test-only-token' },
    },
    response,
  )
  assert.equal(received.headers.get('Cookie'), 'blog_session=test-only-cookie')
  assert.equal(received.headers.get('Authorization'), 'Bearer test-only-token')
  assert.equal(new URL(received.url).searchParams.get('kind'), 'article')
  assert.equal(response.statusCode, 200)
  assert.equal(response.headers['cache-control'], 'private, no-store')
  assert.deepEqual(JSON.parse(response.body), { ok: true })
  const config = await readFile(new URL('docs/.vitepress/config.ts', root), 'utf8')
  assert.match(config, /siteAuthPlugin\(\)/)
  assert.match(config, /contentIndexPlugin\(\)/)
})
