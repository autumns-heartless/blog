import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import {
  createSiteAuth,
  createSiteSessionHandler,
  createSiteAccessHandler,
  getRequestAccess,
  authorizeSiteRequest,
} from '../netlify/lib/site-auth.mjs'

const ORIGIN = 'https://blog.example'
const SECRET = 'test-only-friend-password'
const OWNER = 'Bearer valid-owner-token'
const hash = (value) => createHash('sha256').update(value).digest('hex')
const copy = (value) => structuredClone(value)

function memoryStore() {
  const entries = new Map()
  let revision = 0
  let conflicts = 0
  let fail = false
  const store = {
    entries,
    conflict(count = 1) {
      conflicts = count
    },
    fail(value = true) {
      fail = value
    },
    async getWithMetadata(key) {
      if (fail) throw new Error('storage unavailable with sensitive internals')
      return entries.has(key) ? copy(entries.get(key)) : null
    },
    async get(key) {
      return (await store.getWithMetadata(key))?.data ?? null
    },
    async setJSON(key, data, options = {}) {
      if (fail) throw new Error('storage unavailable with sensitive internals')
      if (conflicts) {
        conflicts--
        return { modified: false }
      }
      const prior = entries.get(key)
      if (
        (options.onlyIfNew && prior) ||
        (options.onlyIfMatch && prior?.etag !== options.onlyIfMatch)
      )
        return { modified: false }
      const etag = String(++revision)
      entries.set(key, { data: copy(data), etag })
      return { modified: true, etag }
    },
    async delete(key) {
      if (fail) throw new Error('storage unavailable with sensitive internals')
      entries.delete(key)
    },
  }
  return store
}

// Exercise the installed SDK over an in-memory HTTP transport, including its
// real conditional-write response handling. No request leaves this process.
function sdkMemoryStore() {
  const entries = new Map()
  const faults = new Map()
  const omitEtags = new Set()
  const requests = []
  let revision = 0
  const transport = async (input, init = {}) => {
    const url = new URL(String(input))
    const key = decodeURIComponent(url.pathname.split('/').filter(Boolean).slice(2).join('/'))
    const method = String(init.method || 'GET').toUpperCase()
    const headers = new Headers(init.headers)
    requests.push({
      method,
      key,
      host: url.host,
      match: headers.get('if-match'),
      newOnly: headers.get('if-none-match'),
    })
    const operation = `${method}:${key}`
    const fault = faults.get(operation) || faults.get(`${method}:*`)
    if (fault) return new Response(null, { status: fault, headers: { ETag: '"error-page"' } })
    const prior = entries.get(key)
    if (method === 'GET') {
      if (!prior) return new Response(null, { status: 404 })
      return Response.json(prior.data, {
        headers: omitEtags.has(operation) ? {} : { ETag: prior.etag },
      })
    }
    if (method === 'PUT') {
      if (
        (headers.get('if-none-match') === '*' && prior) ||
        (headers.has('if-match') && headers.get('if-match') !== prior?.etag)
      )
        return new Response(null, { status: 412 })
      const etag = `"${++revision}"`
      entries.set(key, { data: JSON.parse(init.body), etag })
      return new Response(null, {
        status: 200,
        headers: omitEtags.has(operation) ? {} : { ETag: etag },
      })
    }
    if (method === 'DELETE') {
      entries.delete(key)
      return new Response(null, { status: 204 })
    }
    throw new Error('Unexpected fixture method')
  }
  const openStore = (checkedFetch = transport) =>
    getStore({
      name: 'site-access',
      siteID: 'site-auth-fixture',
      token: 'synthetic-test-token',
      edgeURL: 'https://eventual.blobs.invalid',
      uncachedEdgeURL: 'https://strong.blobs.invalid',
      consistency: 'strong',
      fetch: checkedFetch,
    })
  return { entries, faults, omitEtags, requests, transport, openStore }
}

function request(
  method = 'GET',
  body,
  { path = 'site-session', headers = {}, origin = ORIGIN, url = ORIGIN } = {},
) {
  return new Request(`${url}/.netlify/functions/${path}`, {
    method,
    headers: {
      ...(method !== 'GET' ? { Origin: origin } : {}),
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    ...(body !== undefined ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}),
  })
}

function fixture(options = {}) {
  const store = options.store || memoryStore()
  let time = 1900000000000
  const calls = []
  const userInfo = async (url, init) => {
    calls.push({ url, init })
    if (init.headers.Authorization === OWNER)
      return Response.json({ sub: 'auth0|owner', name: 'Owner' })
    return new Response(null, { status: 401 })
  }
  const config = {
    openStore: () => store,
    initialPassword: SECRET,
    now: () => time,
    userInfo,
    domain: 'tenant.example',
    ...options,
  }
  const auth = createSiteAuth(config)
  const friend = (password = SECRET, headers = {}, ip = '192.0.2.10') =>
    auth.sessionHandler(request('POST', { method: 'friend', password }, { headers }), { ip })
  const owner = () =>
    auth.sessionHandler(request('POST', { method: 'auth0' }, { headers: { Authorization: OWNER } }))
  const manage = (body, headers = {}) =>
    auth.accessHandler(
      request(body === undefined ? 'GET' : 'PUT', body, {
        path: 'site-access',
        headers: { Authorization: OWNER, ...headers },
      }),
    )
  return {
    store,
    auth,
    calls,
    config,
    friend,
    owner,
    manage,
    advance: (delta) => {
      time += delta
    },
    now: () => time,
  }
}

const cookieOf = (response) => response.headers.get('set-cookie').split(';')[0]
const withCookie = (cookie, options = {}) =>
  request('GET', undefined, { headers: { Cookie: cookie, ...options } })

function assertPrivate(response) {
  assert.equal(response.headers.get('cache-control'), 'private, no-store')
  assert.equal(response.headers.get('cdn-cache-control'), 'no-store')
  assert.equal(response.headers.get('netlify-cdn-cache-control'), 'no-store')
  assert.equal(response.headers.get('vary'), 'Cookie, Authorization')
}

test('public constructors retain the contracted exports and handler shape', () => {
  for (const fn of [
    createSiteAuth,
    createSiteSessionHandler,
    createSiteAccessHandler,
    getRequestAccess,
    authorizeSiteRequest,
  ])
    assert.equal(typeof fn, 'function')
  const f = fixture()
  assert.equal(typeof createSiteSessionHandler(f.config), 'function')
  assert.equal(typeof createSiteAccessHandler(f.config), 'function')
})

test('anonymous session is guest; protected endpoints and unknown resources deny access', async () => {
  const f = fixture()
  const response = await f.auth.sessionHandler(request())
  assertPrivate(response)
  assert.deepEqual(await response.json(), { authenticated: false, role: 'guest', permissions: [] })
  assert.equal(await f.auth.authorizeSiteRequest(request(), 'prompts:read'), 401)
  assert.equal(
    (await f.auth.accessHandler(request('GET', undefined, { path: 'site-access' }))).status,
    401,
  )
  assert.equal(
    await f.auth.authorizeSiteRequest(
      request('GET', undefined, { headers: { Authorization: OWNER } }),
      'misspelled:resource',
    ),
    403,
  )
  for (const resource of ['', undefined, null]) {
    assert.equal(
      await f.auth.authorizeSiteRequest(
        request('GET', undefined, { headers: { Authorization: OWNER } }),
        resource,
      ),
      403,
    )
  }
})

test('friend receives an opaque secure cookie; storage holds salted scrypt and only a token hash', async () => {
  const f = fixture()
  const response = await f.friend()
  assert.equal(response.status, 200)
  assertPrivate(response)
  const cookie = cookieOf(response)
  const token = cookie.split('=')[1]
  assert.match(token, /^[A-Za-z0-9_-]{43}$/)
  assert.match(
    response.headers.get('set-cookie'),
    /Path=\/; HttpOnly; SameSite=Lax; Max-Age=604800;/,
  )
  assert.match(response.headers.get('set-cookie'), /; Secure$/)
  const body = await response.json()
  assert.deepEqual(body.permissions, ['prompts:read'])
  assert.equal(body.role, 'friend')
  assert.equal(body.expiresAt, f.now() + 7 * 86400000)
  assert.equal((await f.auth.sessionHandler(withCookie(cookie))).status, 200)
  assert.equal(await f.auth.authorizeSiteRequest(withCookie(cookie), 'prompts:read'), 200)
  assert.equal(await f.auth.authorizeSiteRequest(withCookie(cookie), 'favorites:read'), 403)
  const settings = await f.store.get('settings')
  assert.equal(settings.passwordHash.algorithm, 'scrypt')
  assert.equal(settings.passwordHash.salt.length, 64)
  assert.equal(settings.passwordHash.hash.length, 128)
  assert(f.store.entries.has(`sessions/${hash(token)}`))
  const persisted = JSON.stringify([...f.store.entries])
  assert(!persisted.includes(SECRET))
  assert(!persisted.includes(token))
  assert(!JSON.stringify(body).includes('subject'))
})

test('password salts differ; absent configuration disables friends and never creates a default secret', async () => {
  const a = fixture()
  const b = fixture()
  await a.manage()
  await b.manage()
  assert.notEqual(
    (await a.store.get('settings')).passwordHash.salt,
    (await b.store.get('settings')).passwordHash.salt,
  )
  const empty = fixture({ initialPassword: undefined })
  // Explicit function prevents the default environment initializer from being selected.
  empty.config.initialPassword = () => undefined
  const auth = createSiteAuth(empty.config)
  assert.equal(
    (
      await auth.sessionHandler(request('POST', { method: 'friend', password: SECRET }), {
        ip: '1',
      })
    ).status,
    401,
  )
  const result = await auth.accessHandler(
    request('GET', undefined, { headers: { Authorization: OWNER } }),
  )
  assert.equal((await result.json()).friendConfigured, false)
  assert.equal((await empty.store.get('settings')).passwordHash, null)
})

test('environment initializer is used once; later instances cannot restore a rotated password', async () => {
  const f = fixture()
  await f.friend()
  assert.equal((await f.manage({ password: 'changed-test-password' })).status, 200)
  const restarted = fixture({ store: f.store, initialPassword: SECRET })
  assert.equal((await restarted.friend(SECRET)).status, 401)
  assert.equal((await restarted.friend('changed-test-password')).status, 200)
})

test('all validated Auth0 users are owners, including legacy Bearer requests', async () => {
  const f = fixture()
  const access = await f.auth.getRequestAccess(
    request('GET', undefined, { headers: { Authorization: OWNER } }),
  )
  assert.equal(access.role, 'owner')
  assert.equal(access.subject, 'auth0|owner')
  assert.equal(access.permissions.length, 10)
  assert(access.permissions.includes('access:manage'))
  assert.equal(f.calls[0].url, 'https://tenant.example/userinfo')
  assert.equal(f.calls[0].init.redirect, 'error')
  const response = await f.owner()
  assert.equal(response.status, 200)
  assert.equal((await f.auth.sessionHandler(withCookie(cookieOf(response)))).status, 200)
  const browser = await f.auth.getRequestAccess(withCookie(cookieOf(response)))
  assert.equal(browser.role, 'owner')
  assert.equal(
    await f.auth.authorizeSiteRequest(withCookie(cookieOf(response)), 'private-articles:read'),
    200,
  )
})

test('per-call legacy dependencies remain injectable without a signature change', async () => {
  const f = fixture({
    userInfo: () => {
      throw new Error('wrong fetch')
    },
  })
  const access = await f.auth.getRequestAccess(
    request('GET', undefined, { headers: { Authorization: OWNER } }),
    {
      domain: 'override.example',
      userInfo: async (url) => {
        assert.equal(url, 'https://override.example/userinfo')
        return Response.json({ sub: 'different-verified-user' })
      },
      resource: 'access:manage',
    },
  )
  assert.equal(access.status, 200)
})

test('invalid or failed Bearer cannot elevate, nor downgrade a valid Cookie; valid Bearer can upgrade friend access', async () => {
  const f = fixture()
  const friendCookie = cookieOf(await f.friend())
  const ownerCookie = cookieOf(await f.owner())
  for (const authorization of ['Basic spoof', 'Bearer invalid', 'Bearer token extra']) {
    assert.equal(
      (
        await f.auth.getRequestAccess(
          request('GET', undefined, { headers: { Authorization: authorization } }),
        )
      ).status,
      401,
    )
    assert.equal(
      (await f.auth.getRequestAccess(withCookie(ownerCookie, { Authorization: authorization })))
        .role,
      'owner',
    )
  }
  assert.equal(
    (await f.auth.getRequestAccess(withCookie(friendCookie, { Authorization: OWNER }))).role,
    'owner',
  )
  const down = createSiteAuth({
    ...f.config,
    userInfo: async () => {
      throw new Error('network')
    },
  })
  assert.equal(
    (await down.getRequestAccess(withCookie(friendCookie, { Authorization: 'Bearer old' }))).role,
    'friend',
  )
  assert.equal(
    (await down.getRequestAccess(request('GET', undefined, { headers: { Authorization: OWNER } })))
      .status,
    503,
  )
})

test('Auth0 exchange explicitly requires Bearer even when an owner cookie exists; malformed identity fails closed', async () => {
  const f = fixture()
  const cookie = cookieOf(await f.owner())
  assert.equal(
    (
      await f.auth.sessionHandler(
        request('POST', { method: 'auth0' }, { headers: { Cookie: cookie } }),
      )
    ).status,
    401,
  )
  for (const identity of [{}, { sub: '' }, { sub: ' ' }, { sub: 123 }, null]) {
    const auth = createSiteAuth({ ...f.config, userInfo: async () => Response.json(identity) })
    assert.equal(
      (
        await auth.sessionHandler(
          request('POST', { method: 'auth0' }, { headers: { Authorization: OWNER } }),
        )
      ).status,
      401,
    )
  }
  const auth = createSiteAuth({
    ...f.config,
    userInfo: async () => new Response(null, { status: 500 }),
  })
  assert.equal(
    (await auth.getRequestAccess(request('GET', undefined, { headers: { Authorization: OWNER } })))
      .status,
    503,
  )
})

test('session expiry, fabricated tokens, duplicate cookies and invalid records are rejected', async () => {
  const f = fixture()
  const cookie = cookieOf(await f.friend())
  for (const invalid of [
    'blog_session=role:owner',
    'blog_session=' + 'a'.repeat(43),
    `${cookie}; ${cookie}`,
    'blog_session=%61'.repeat(43),
  ]) {
    assert.equal((await f.auth.getRequestAccess(withCookie(invalid))).status, 401)
  }
  const key = `sessions/${hash(cookie.split('=')[1])}`
  const original = await f.store.get(key)
  await f.store.setJSON(key, { ...original, role: 'admin' })
  assert.equal((await f.auth.getRequestAccess(withCookie(cookie))).status, 401)
  await f.store.setJSON(key, original)
  f.advance(7 * 86400000)
  assert.equal((await f.auth.getRequestAccess(withCookie(cookie))).status, 401)
})

test('permission updates take effect for existing cookies and owner-only management cannot be delegated', async () => {
  const f = fixture()
  const cookie = cookieOf(await f.friend())
  const response = await f.manage({
    friendPermissions: ['favorites:read', 'favorites:read'],
    sessionDays: 2,
  })
  assert.equal(response.status, 200)
  const settings = await response.json()
  assert.deepEqual(settings.friendPermissions, ['favorites:read'])
  assert.equal(settings.resources.length, 9)
  assert.equal(settings.auth0Mode, 'all-authenticated')
  assert.equal(settings.friendConfigured, true)
  assert(!JSON.stringify(settings).match(/passwordHash|salt|friendEpoch/))
  assert.equal(await f.auth.authorizeSiteRequest(withCookie(cookie), 'prompts:read'), 403)
  assert.equal(await f.auth.authorizeSiteRequest(withCookie(cookie), 'favorites:read'), 200)
  assert.equal(await f.auth.authorizeSiteRequest(withCookie(cookie), 'access:manage'), 403)
  assert.equal(
    (
      await f.auth.accessHandler(
        request('PUT', { friendPermissions: ['prompts:read'] }, { headers: { Cookie: cookie } }),
      )
    ).status,
    403,
  )
  const fresh = await f.friend()
  assert.equal((await fresh.json()).expiresAt, f.now() + 2 * 86400000)
})

test('password changes and explicit revocation invalidate friends but retain owner sessions', async () => {
  const f = fixture()
  const owner = cookieOf(await f.owner())
  const friend = cookieOf(await f.friend())
  await f.manage({ password: 'new-friend-secret' })
  assert.equal((await f.auth.getRequestAccess(withCookie(friend))).status, 401)
  assert.equal((await f.auth.getRequestAccess(withCookie(owner))).status, 200)
  const second = cookieOf(await f.friend('new-friend-secret'))
  await f.manage({ revokeFriends: true })
  assert.equal((await f.auth.getRequestAccess(withCookie(second))).status, 401)
  assert.equal((await f.auth.getRequestAccess(withCookie(owner))).status, 200)
})

test('logout revokes the durable token; login rotates an existing token; HTTP cookie omits Secure locally', async () => {
  const f = fixture()
  const first = cookieOf(await f.friend())
  const replacement = await f.friend(SECRET, { Cookie: first })
  assert.notEqual(cookieOf(replacement), first)
  assert.equal((await f.auth.getRequestAccess(withCookie(first))).status, 401)
  const current = cookieOf(replacement)
  const response = await f.auth.sessionHandler(
    request('DELETE', undefined, { headers: { Cookie: current } }),
  )
  assert.equal(response.status, 200)
  assert.match(response.headers.get('set-cookie'), /Max-Age=0;/)
  assert.equal((await f.auth.getRequestAccess(withCookie(current))).status, 401)
  const local = await f.auth.sessionHandler(
    request(
      'POST',
      { method: 'friend', password: SECRET },
      { url: 'http://localhost:8372', origin: 'http://localhost:8372' },
    ),
    { ip: 'local' },
  )
  assert.equal(local.status, 200)
  assert(!local.headers.get('set-cookie').includes('Secure'))
})

test('every mutating route rejects cross-origin, absent, null, deceptive-port and suffix origins', async () => {
  const f = fixture()
  for (const origin of [
    '',
    'null',
    'https://evil.example',
    `${ORIGIN}:444`,
    `${ORIGIN}.evil.example`,
    `${ORIGIN}/`,
  ]) {
    const headers = { Authorization: OWNER }
    assert.equal(
      (
        await f.auth.sessionHandler(
          request('POST', { method: 'friend', password: SECRET }, { origin, headers }),
        )
      ).status,
      403,
    )
    assert.equal(
      (await f.auth.sessionHandler(request('DELETE', undefined, { origin, headers }))).status,
      403,
    )
    assert.equal((await f.auth.accessHandler(request('PUT', {}, { origin, headers }))).status, 403)
  }
  assert.equal(f.store.entries.size, 0)
})

test('small JSON-only mutations reject injected roles, invalid permissions, invalid lifetimes and malformed values', async () => {
  const f = fixture()
  for (const body of [
    { method: 'friend', password: SECRET, role: 'owner' },
    { method: 'auth0', role: 'owner' },
    { method: 'owner' },
    {},
    [],
    null,
  ]) {
    assert.equal(
      (await f.auth.sessionHandler(request('POST', body, { headers: { Authorization: OWNER } })))
        .status,
      400,
    )
  }
  for (const body of [
    { friendPermissions: ['access:manage'] },
    { friendPermissions: ['unknown'] },
    { friendPermissions: {} },
    { sessionDays: 0 },
    { sessionDays: 31 },
    { sessionDays: 1.5 },
    { sessionDays: '7' },
    { password: 'short' },
    { password: 'x'.repeat(129) },
    { password: null },
    { revokeFriends: 'yes' },
    { role: 'owner' },
    { auth0Mode: 'whitelist' },
  ])
    assert.equal((await f.manage(body)).status, 400)
  assert.equal((await f.auth.sessionHandler(request('POST', '{bad'))).status, 400)
  assert.equal(
    (
      await f.auth.sessionHandler(
        request('POST', '{}', { headers: { 'Content-Type': 'text/plain' } }),
      )
    ).status,
    415,
  )
  assert.equal((await f.auth.sessionHandler(request('POST', ' '.repeat(9000)))).status, 413)
  assert.equal(
    (await f.auth.sessionHandler(request('POST', '{}', { headers: { 'Content-Length': '99999' } })))
      .status,
    413,
  )
  assert.equal((await f.auth.sessionHandler(request('PATCH', {}))).status, 405)
  assert.equal((await f.auth.accessHandler(request('DELETE'))).status, 405)
})

test('failed passwords return generic errors; shared durable limiter survives new instances and ignores spoofed forwarding', async () => {
  const f = fixture()
  for (let count = 0; count < 8; count++) {
    const response = await f.friend('incorrect-password', {
      'X-Forwarded-For': `203.0.113.${count}`,
    })
    assert.equal(response.status, 401)
    assert.deepEqual(await response.json(), { error: 'login_failed' })
  }
  const restarted = fixture({ store: f.store })
  const limited = await restarted.friend()
  assert.equal(limited.status, 429)
  assert.equal(limited.headers.get('retry-after'), '900')
  assert.equal((await f.friend(SECRET, {}, '192.0.2.11')).status, 200)
  f.advance(15 * 60000)
  assert.equal((await f.friend()).status, 200)
})

test('concurrent attempts cannot bypass the 8-attempt window', async () => {
  const f = fixture()
  const responses = await Promise.all(Array.from({ length: 12 }, () => f.friend('bad-password')))
  assert.equal(responses.filter((item) => item.status === 401).length, 8)
  assert.equal(responses.filter((item) => item.status === 429).length, 4)
  const rate = [...f.store.entries.entries()].find(([key]) => key.startsWith('rate/'))[1].data
  assert.equal(rate.count, 8)
})

test('CAS retries preserve independent concurrent settings edits and fail closed on persistent conflict', async () => {
  const f = fixture()
  await f.manage()
  f.store.conflict(2)
  const results = await Promise.all([
    f.manage({ friendPermissions: ['favorites:read'] }),
    f.manage({ sessionDays: 3 }),
  ])
  assert(results.every((response) => response.status === 200))
  const state = await f.store.get('settings')
  assert.equal(state.sessionDays, 3)
  assert.deepEqual(state.friendPermissions, ['favorites:read'])
  f.store.conflict(99)
  assert.equal((await f.manage({ sessionDays: 4 })).status, 503)
  assert.equal((await f.store.get('settings')).sessionDays, 3)
})

test('CAS initialization converges on one salted password and epoch', async () => {
  const f = fixture()
  const results = await Promise.all([f.manage(), f.manage(), f.manage()])
  assert(results.every((result) => result.status === 200))
  assert.equal([...f.store.entries.keys()].filter((key) => key === 'settings').length, 1)
  assert.equal((await f.friend()).status, 200)
})

test('storage errors and malformed stored configuration fail closed without secrets in responses', async () => {
  const f = fixture()
  const cookie = cookieOf(await f.friend())
  f.store.fail()
  const get = await f.auth.sessionHandler(withCookie(cookie))
  assert.equal(get.status, 503)
  assertPrivate(get)
  assert.deepEqual(await get.json(), { error: 'temporarily_unavailable' })
  assert.equal((await f.friend()).status, 503)
  // Auth0 remains backward compatible even when the session store is down.
  assert.equal(
    (
      await f.auth.getRequestAccess(
        request('GET', undefined, { headers: { Authorization: OWNER } }),
      )
    ).status,
    200,
  )
  f.store.fail(false)
  await f.store.setJSON('settings', { passwordHash: SECRET })
  assert.equal((await f.auth.getRequestAccess(withCookie(cookie))).status, 503)
  assert.equal((await f.manage()).status, 503)
})

test('installed Blobs SDK supports strong reads, atomic creation and ETag compare-and-swap', async () => {
  const sdk = sdkMemoryStore()
  const store = sdk.openStore()
  assert.equal(await store.getWithMetadata('settings', { type: 'json' }), null)
  const first = await store.setJSON('settings', { version: 1 }, { onlyIfNew: true })
  assert.equal(first.modified, true)
  assert(first.etag)
  assert.equal((await store.setJSON('settings', {}, { onlyIfNew: true })).modified, false)
  assert.equal((await store.setJSON('settings', {}, { onlyIfMatch: 'stale' })).modified, false)
  const current = await store.getWithMetadata('settings', { type: 'json' })
  assert.equal(current.etag, first.etag)
  assert.deepEqual(current.data, { version: 1 })
  assert.equal(
    (await store.setJSON('settings', { version: 2 }, { onlyIfMatch: current.etag })).modified,
    true,
  )
  assert(sdk.requests.every((entry) => entry.host === 'strong.blobs.invalid'))
  assert(sdk.requests.some((entry) => entry.newOnly === '*'))
  assert(sdk.requests.some((entry) => entry.match === first.etag))
})

test('real SDK false success cannot acknowledge failed revocation or permission changes', async () => {
  const sdk = sdkMemoryStore()
  const f = fixture({
    store: sdk.openStore(),
    openStore: sdk.openStore,
    storageFetch: sdk.transport,
  })
  const friend = cookieOf(await f.friend())
  sdk.faults.set('PUT:settings', 403)
  // Confirm the real SDK behavior that the authentication adapter must defend against.
  const raw = await sdk
    .openStore()
    .setJSON('settings', {}, { onlyIfMatch: sdk.entries.get('settings').etag })
  assert.equal(raw.modified, true)
  assert.equal(raw.etag, '"error-page"')
  const response = await f.manage({ revokeFriends: true, friendPermissions: [] })
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), { error: 'temporarily_unavailable' })
  // Failed revocation is reported as failed; no claim of a revoked durable session.
  assert.equal((await f.auth.getRequestAccess(withCookie(friend))).status, 200)
  assert.deepEqual(sdk.entries.get('settings').data.friendPermissions, ['prompts:read'])
})

test('real SDK rejected rate/session writes cannot issue a successful login', async () => {
  const sdk = sdkMemoryStore()
  const f = fixture({
    store: sdk.openStore(),
    openStore: sdk.openStore,
    storageFetch: sdk.transport,
  })
  await f.manage()
  const rateKey = `rate/${hash('192.0.2.10')}`
  sdk.faults.set(`PUT:${rateKey}`, 403)
  let response = await f.friend()
  assert.equal(response.status, 503)
  assert.equal(response.headers.get('set-cookie'), null)
  assert.equal([...sdk.entries.keys()].filter((key) => key.startsWith('sessions/')).length, 0)
  sdk.faults.clear()
  const transport = async (input, init) => {
    if (
      String(init.method).toUpperCase() === 'PUT' &&
      new URL(String(input)).pathname.includes('/sessions/')
    )
      return new Response(null, { status: 403, headers: { ETag: '"error-page"' } })
    return sdk.transport(input, init)
  }
  const auth = createSiteAuth({ ...f.config, storageFetch: transport })
  response = await auth.sessionHandler(request('POST', { method: 'friend', password: SECRET }), {
    ip: '192.0.2.10',
  })
  assert.equal(response.status, 503)
  assert.equal(response.headers.get('set-cookie'), null)
})

test('real SDK failed delete does not report successful logout, and failed reads do not grant access', async () => {
  const sdk = sdkMemoryStore()
  const f = fixture({
    store: sdk.openStore(),
    openStore: sdk.openStore,
    storageFetch: sdk.transport,
  })
  const cookie = cookieOf(await f.friend())
  const key = `sessions/${hash(cookie.split('=')[1])}`
  sdk.faults.set(`DELETE:${key}`, 403)
  assert.equal(
    (await f.auth.sessionHandler(request('DELETE', undefined, { headers: { Cookie: cookie } })))
      .status,
    503,
  )
  assert(sdk.entries.has(key))
  sdk.faults.clear()
  sdk.faults.set(`GET:${key}`, 403)
  assert.equal((await f.auth.getRequestAccess(withCookie(cookie))).status, 503)
})

test('missing SDK ETags never downgrade atomic writes to unconditional writes', async () => {
  const sdk = sdkMemoryStore()
  const f = fixture({
    store: sdk.openStore(),
    openStore: sdk.openStore,
    storageFetch: sdk.transport,
  })
  await f.manage()
  sdk.omitEtags.add('GET:settings')
  let calls = sdk.requests.length
  assert.equal((await f.manage({ revokeFriends: true })).status, 503)
  assert(!sdk.requests.slice(calls).some((entry) => entry.method === 'PUT'))
  sdk.omitEtags.clear()
  sdk.omitEtags.add('PUT:settings')
  assert.equal((await f.manage({ sessionDays: 2 })).status, 503)
  sdk.omitEtags.clear()
  await f.friend('incorrect-password')
  sdk.omitEtags.add(`GET:rate/${hash('192.0.2.10')}`)
  calls = sdk.requests.length
  assert.equal((await f.friend()).status, 503)
  assert(!sdk.requests.slice(calls).some((entry) => entry.method === 'PUT'))
})

test('unconfigured first initialization stays disabled until an owner supplies a password', async () => {
  const f = fixture({ initialPassword: () => undefined })
  assert.equal((await f.manage()).status, 200)
  const later = fixture({ store: f.store, initialPassword: SECRET })
  assert.equal((await later.friend()).status, 401)
  assert.equal((await later.manage({ password: SECRET })).status, 200)
  assert.equal((await later.friend()).status, 200)
})

test('already started access may finish, but the first request after revocation is denied', async () => {
  const f = fixture()
  const cookie = cookieOf(await f.friend())
  const snapshot = await f.auth.getRequestAccess(withCookie(cookie))
  await f.manage({ revokeFriends: true })
  assert.equal(snapshot.status, 200)
  assert.equal((await f.auth.getRequestAccess(withCookie(cookie))).status, 401)
})
