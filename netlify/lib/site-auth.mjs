import { createHash, randomBytes, scrypt as deriveKey, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { getStore } from '@netlify/blobs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'

const scrypt = promisify(deriveKey)
const DAY = 86400000
const WINDOW = 15 * 60 * 1000
const COOKIE = 'blog_session'
const SETTINGS = 'settings'
const BODY_LIMIT = 8192
const RESOURCES = [
  ['prompts:read', '提示词广场'],
  ['favorites:read', '个人收藏'],
  ['inspiration:read', '灵感海洋'],
  ['recent-plans:read', '近期规划'],
  ['journals:read', '私密日志'],
  ['optimization:read', '博客进化日志'],
  ['site-navigation:read', '站内导航'],
  ['install:read', '软件安装'],
  ['private-articles:read', '私密文章'],
].map(([key, label]) => Object.freeze({ key, label }))
const RESOURCE_KEYS = RESOURCES.map(({ key }) => key)
const OWNER_PERMISSIONS = [...RESOURCE_KEYS, 'access:manage']
const digest = (value) => createHash('sha256').update(value).digest('hex')
const opaque = () => randomBytes(32).toString('base64url')
const guest = () => ({ authenticated: false, role: 'guest', permissions: [] })
const isObject = (value) => value && typeof value === 'object' && !Array.isArray(value)
const hasOnly = (value, keys) => Object.keys(value).every((key) => keys.includes(key))
const validPassword = (value) =>
  typeof value === 'string' && value.length >= 6 && value.length <= 128

function reply(status, body, extra = {}) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'CDN-Cache-Control': 'no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      Vary: 'Cookie, Authorization',
      'X-Content-Type-Options': 'nosniff',
      ...extra,
    },
  })
}

function cookieToken(request) {
  const matches = (request.headers.get('cookie') || '')
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part.startsWith(`${COOKIE}=`))
  if (matches.length !== 1) return null
  const token = matches[0].slice(COOKIE.length + 1)
  return /^[A-Za-z0-9_-]{43}$/.test(token) ? token : null
}

function cookie(request, token, expiresAt, now) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : ''
  const maxAge = token ? Math.max(0, Math.floor((expiresAt - now) / 1000)) : 0
  return `${COOKIE}=${
    token || ''
  }; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}; Expires=${new Date(
    token ? expiresAt : 0,
  ).toUTCString()}${secure}`
}

function sameOrigin(request) {
  return request.headers.get('origin') === new URL(request.url).origin
}

async function jsonBody(request) {
  if (!/^application\/json(?:\s*;|\s*$)/i.test(request.headers.get('content-type') || ''))
    throw Object.assign(new Error(), { status: 415 })
  const size = request.headers.get('content-length')
  if (size && (!/^\d+$/.test(size) || Number(size) > BODY_LIMIT))
    throw Object.assign(new Error(), { status: 413 })
  const reader = request.body?.getReader()
  if (!reader) throw Object.assign(new Error(), { status: 400 })
  const chunks = []
  let length = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      length += value.byteLength
      if (length > BODY_LIMIT) {
        await reader.cancel()
        throw Object.assign(new Error(), { status: 413 })
      }
      chunks.push(value)
    }
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (!isObject(body)) throw new Error()
    return body
  } catch (error) {
    if (error.status) throw error
    throw Object.assign(new Error(), { status: 400 })
  } finally {
    reader.releaseLock()
  }
}

async function passwordHash(password) {
  const salt = randomBytes(32).toString('hex')
  const key = await scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 })
  return { algorithm: 'scrypt', salt, hash: key.toString('hex') }
}

function validHash(value) {
  return (
    isObject(value) &&
    value.algorithm === 'scrypt' &&
    /^[a-f0-9]{64}$/.test(value.salt) &&
    /^[a-f0-9]{128}$/.test(value.hash)
  )
}

async function passwordMatches(password, stored) {
  if (!validHash(stored)) return false
  const key = await scrypt(password, stored.salt, 64, { N: 16384, r: 8, p: 1 })
  return timingSafeEqual(key, Buffer.from(stored.hash, 'hex'))
}

function validateSettings(value) {
  if (
    !isObject(value) ||
    value.version !== 1 ||
    !Array.isArray(value.friendPermissions) ||
    value.friendPermissions.some((key) => !RESOURCE_KEYS.includes(key)) ||
    !Number.isInteger(value.sessionDays) ||
    value.sessionDays < 1 ||
    value.sessionDays > 30 ||
    typeof value.friendEpoch !== 'string' ||
    !/^[A-Za-z0-9_-]{43}$/.test(value.friendEpoch) ||
    (value.passwordHash !== null && !validHash(value.passwordHash))
  )
    throw new Error('invalid_settings')
  return value
}

/** Dependencies are request-local or persistent storage; no role/permission cache is trusted. */
export function createSiteAuth({
  openStore: openRawStore = (fetchBlob) =>
    getStore({ name: 'site-access', consistency: 'strong', fetch: fetchBlob }),
  storageFetch = fetch,
  userInfo = fetch,
  domain = authConfig.domain,
  now = Date.now,
  initialPassword = () => process.env.SITE_FRIEND_PASSWORD,
} = {}) {
  // Blobs 10.x reports every conditional-write response except 412 as modified,
  // including 403/5xx. Validate the transport before trusting its write result.
  const checkedStorageFetch = async (input, init = {}) => {
    const response = await storageFetch(input, {
      ...init,
      signal: init.signal || AbortSignal.timeout(8000),
    })
    const method = String(init.method || 'GET').toUpperCase()
    const accepted =
      method === 'PUT'
        ? [200, 412]
        : method === 'DELETE'
        ? [200, 204, 404]
        : ['GET', 'HEAD'].includes(method)
        ? [200, 304, 404]
        : [200]
    if (!accepted.includes(response.status)) throw new Error('storage_request_failed')
    return response
  }
  const openStore = () => openRawStore(checkedStorageFetch)
  async function setJSON(store, key, data, conditions) {
    const result = await store.setJSON(key, data, conditions)
    if (result?.modified === false) return result
    if (result?.modified !== true || typeof result.etag !== 'string' || !result.etag.trim())
      throw new Error('storage_write_unconfirmed')
    return result
  }

  async function readSettings(store) {
    for (let attempt = 0; attempt < 12; attempt++) {
      const current = await store.getWithMetadata(SETTINGS, { type: 'json' })
      if (current) {
        if (typeof current.etag !== 'string' || !current.etag.trim())
          throw new Error('storage_version_missing')
        return { ...current, data: validateSettings(current.data) }
      }
      const password = typeof initialPassword === 'function' ? initialPassword() : initialPassword
      // A missing secret disables friend login. Existing settings never re-read the environment.
      if (password !== undefined && password !== '' && !validPassword(password))
        throw new Error('invalid_initial_configuration')
      const data = {
        version: 1,
        friendPermissions: ['prompts:read'],
        sessionDays: 7,
        passwordHash: password ? await passwordHash(password) : null,
        friendEpoch: opaque(),
      }
      const result = await setJSON(store, SETTINGS, data, { onlyIfNew: true })
      if (result.modified) return { data, etag: result.etag }
    }
    throw new Error('settings_conflict')
  }

  async function bearerAccess(request, options) {
    const authorization = request.headers.get('authorization')
    if (!authorization) return { status: 401, ...guest() }
    if (!/^Bearer [^\s]+$/i.test(authorization)) return { status: 401, ...guest() }
    try {
      const result = await (options.userInfo || userInfo)(
        `https://${options.domain || domain}/userinfo`,
        {
          headers: { Authorization: authorization },
          redirect: 'error',
          signal: AbortSignal.timeout(8000),
        },
      )
      if ([401, 403].includes(result.status)) return { status: 401, ...guest() }
      if (!result.ok) return { status: 503, ...guest() }
      const identity = await result.json()
      if (typeof identity?.sub !== 'string' || !identity.sub.trim())
        return { status: 401, ...guest() }
      return {
        status: 200,
        authenticated: true,
        role: 'owner',
        permissions: [...OWNER_PERMISSIONS],
        subject: identity.sub,
        displayName: typeof identity.name === 'string' ? identity.name.slice(0, 120) : '站主',
      }
    } catch {
      return { status: 503, ...guest() }
    }
  }

  async function cookieAccess(request) {
    const token = cookieToken(request)
    if (!token) return { status: 401, ...guest() }
    try {
      const store = await openStore()
      const record = await store.get(`sessions/${digest(token)}`, { type: 'json' })
      if (
        !isObject(record) ||
        !['friend', 'owner'].includes(record.role) ||
        typeof record.subject !== 'string' ||
        !record.subject ||
        !Number.isFinite(record.expiresAt) ||
        record.expiresAt <= now()
      )
        return { status: 401, ...guest() }
      let permissions = [...OWNER_PERMISSIONS]
      if (record.role === 'friend') {
        const { data: settings } = await readSettings(store)
        if (!settings.passwordHash || record.friendEpoch !== settings.friendEpoch)
          return { status: 401, ...guest() }
        permissions = [...settings.friendPermissions]
      }
      return {
        status: 200,
        authenticated: true,
        role: record.role,
        permissions,
        subject: record.subject,
        expiresAt: record.expiresAt,
        displayName:
          typeof record.displayName === 'string'
            ? record.displayName.slice(0, 120)
            : record.role === 'owner'
            ? '站主'
            : '密友',
      }
    } catch {
      return { status: 503, ...guest() }
    }
  }

  async function getRequestAccess(request, options = {}) {
    const bearer = await bearerAccess(request, options)
    const access = bearer.status === 200 ? bearer : await cookieAccess(request)
    if (access.status !== 200) {
      return { status: bearer.status === 503 || access.status === 503 ? 503 : 401, ...guest() }
    }
    if (Object.hasOwn(options, 'resource') && !access.permissions.includes(options.resource))
      return { ...access, status: 403 }
    return access
  }

  const authorizeSiteRequest = async (request, resource, options = {}) =>
    (await getRequestAccess(request, { ...options, resource })).status

  function publicSession(access) {
    if (access.status !== 200) return guest()
    const result = { authenticated: true, role: access.role, permissions: access.permissions }
    if (access.expiresAt) result.expiresAt = access.expiresAt
    if (access.displayName) result.displayName = access.displayName
    return result
  }

  async function rateLimit(store, ip) {
    const key = `rate/${digest(typeof ip === 'string' && ip ? ip : 'unknown')}`
    for (let attempt = 0; attempt < 12; attempt++) {
      const current = await store.getWithMetadata(key, { type: 'json' })
      if (current && (typeof current.etag !== 'string' || !current.etag.trim()))
        throw new Error('storage_version_missing')
      const timestamp = now()
      const old = current?.data
      if (old && (!Number.isFinite(old.until) || !Number.isInteger(old.count) || old.count < 0))
        throw new Error('invalid_rate_record')
      const data = old && old.until > timestamp ? old : { until: timestamp + WINDOW, count: 0 }
      if (data.count >= 8) return Math.max(1, Math.ceil((data.until - timestamp) / 1000))
      const saved = await setJSON(
        store,
        key,
        { ...data, count: data.count + 1 },
        current ? { onlyIfMatch: current.etag } : { onlyIfNew: true },
      )
      if (saved.modified) return 0
    }
    throw new Error('rate_conflict')
  }

  async function issueSession(request, store, settings, identity) {
    const token = opaque()
    const expiresAt = now() + settings.sessionDays * DAY
    const record = {
      role: identity.role,
      subject: identity.subject,
      displayName: identity.displayName,
      expiresAt,
      ...(identity.role === 'friend' ? { friendEpoch: settings.friendEpoch } : {}),
    }
    const saved = await setJSON(store, `sessions/${digest(token)}`, record, { onlyIfNew: true })
    if (!saved.modified) throw new Error('session_conflict')
    // Rotation revokes the previous browser token after the replacement is durably stored.
    const previous = cookieToken(request)
    if (previous) await store.delete(`sessions/${digest(previous)}`)
    const permissions =
      identity.role === 'owner' ? [...OWNER_PERMISSIONS] : [...settings.friendPermissions]
    return reply(200, publicSession({ status: 200, ...record, permissions }), {
      'Set-Cookie': cookie(request, token, expiresAt, now()),
    })
  }

  async function sessionHandler(request, context = {}) {
    if (!['GET', 'POST', 'DELETE'].includes(request.method))
      return reply(405, { error: 'method_not_allowed' })
    if (request.method === 'GET') {
      const access = await getRequestAccess(request)
      return access.status === 503
        ? reply(503, { error: 'temporarily_unavailable' })
        : reply(200, publicSession(access))
    }
    if (!sameOrigin(request)) return reply(403, { error: 'origin_not_allowed' })
    try {
      if (request.method === 'DELETE') {
        const token = cookieToken(request)
        if (token) await (await openStore()).delete(`sessions/${digest(token)}`)
        return reply(200, guest(), { 'Set-Cookie': cookie(request, null, 0, now()) })
      }
      const body = await jsonBody(request)
      if (
        !['friend', 'auth0'].includes(body.method) ||
        !hasOnly(body, body.method === 'friend' ? ['method', 'password'] : ['method'])
      )
        return reply(400, { error: 'invalid_request' })
      let identity
      let store
      let settings
      if (body.method === 'auth0') {
        const access = await bearerAccess(request, {})
        if (access.status !== 200)
          return reply(access.status, {
            error: access.status === 503 ? 'temporarily_unavailable' : 'login_required',
          })
        identity = access
        store = await openStore()
        settings = (await readSettings(store)).data
      } else {
        store = await openStore()
        const retry = await rateLimit(store, context.ip)
        if (retry) return reply(429, { error: 'try_later' }, { 'Retry-After': String(retry) })
        settings = (await readSettings(store)).data
        if (
          !validPassword(body.password) ||
          !(await passwordMatches(body.password, settings.passwordHash))
        )
          return reply(401, { error: 'login_failed' })
        identity = { role: 'friend', subject: `friend:${opaque()}`, displayName: '密友' }
      }
      return await issueSession(request, store, settings, identity)
    } catch (error) {
      return reply([400, 413, 415].includes(error.status) ? error.status : 503, {
        error: error.status ? 'invalid_request' : 'temporarily_unavailable',
      })
    }
  }

  function publicSettings(settings) {
    return {
      resources: RESOURCES.map((resource) => ({ ...resource })),
      friendPermissions: [...settings.friendPermissions],
      sessionDays: settings.sessionDays,
      friendConfigured: Boolean(settings.passwordHash),
      auth0Mode: 'all-authenticated',
    }
  }

  async function accessHandler(request) {
    if (!['GET', 'PUT'].includes(request.method)) return reply(405, { error: 'method_not_allowed' })
    if (request.method === 'PUT' && !sameOrigin(request))
      return reply(403, { error: 'origin_not_allowed' })
    const access = await getRequestAccess(request, { resource: 'access:manage' })
    if (access.status !== 200)
      return reply(access.status, {
        error: access.status === 503 ? 'temporarily_unavailable' : 'access_denied',
      })
    try {
      const store = await openStore()
      if (request.method === 'GET')
        return reply(200, publicSettings((await readSettings(store)).data))
      const body = await jsonBody(request)
      if (
        !hasOnly(body, ['friendPermissions', 'sessionDays', 'password', 'revokeFriends']) ||
        ('friendPermissions' in body &&
          (!Array.isArray(body.friendPermissions) ||
            body.friendPermissions.some((key) => !RESOURCE_KEYS.includes(key)))) ||
        ('sessionDays' in body &&
          (!Number.isInteger(body.sessionDays) || body.sessionDays < 1 || body.sessionDays > 30)) ||
        ('password' in body && !validPassword(body.password)) ||
        ('revokeFriends' in body && typeof body.revokeFriends !== 'boolean')
      )
        return reply(400, { error: 'invalid_request' })
      const changedHash = 'password' in body ? await passwordHash(body.password) : null
      for (let attempt = 0; attempt < 12; attempt++) {
        const current = await readSettings(store)
        const next = {
          ...current.data,
          ...('friendPermissions' in body
            ? {
                friendPermissions: RESOURCE_KEYS.filter((key) =>
                  body.friendPermissions.includes(key),
                ),
              }
            : {}),
          ...('sessionDays' in body ? { sessionDays: body.sessionDays } : {}),
          ...(changedHash ? { passwordHash: changedHash } : {}),
          ...(changedHash || body.revokeFriends ? { friendEpoch: opaque() } : {}),
        }
        const saved = await setJSON(store, SETTINGS, next, { onlyIfMatch: current.etag })
        if (saved.modified) return reply(200, publicSettings(next))
      }
      return reply(503, { error: 'temporarily_unavailable' })
    } catch (error) {
      return reply([400, 413, 415].includes(error.status) ? error.status : 503, {
        error: error.status ? 'invalid_request' : 'temporarily_unavailable',
      })
    }
  }

  return { getRequestAccess, authorizeSiteRequest, sessionHandler, accessHandler }
}

const defaultAuth = createSiteAuth()
export const getRequestAccess = (request, options) => defaultAuth.getRequestAccess(request, options)
export const authorizeSiteRequest = (request, resource, options) =>
  defaultAuth.authorizeSiteRequest(request, resource, options)
export const createSiteSessionHandler = (options) => createSiteAuth(options).sessionHandler
export const createSiteAccessHandler = (options) => createSiteAuth(options).accessHandler
