import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import { createRecentPlansHandler } from '../netlify/functions/lib/recent-plans-handler.mjs'

const fixture = { items: ['An idea that must remain private before login.'] }
const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const authModule = '../../docs/.vitepress/theme/utils/auth/auth_config.js'
const factoryModule = './lib/recent-plans-handler.mjs'
const dataModule = '../../.private/inspiration-ocean/content.mjs'
const request = (authorization, method = 'GET') =>
  new Request('https://example.test/.netlify/functions/inspiration-ocean', {
    method,
    headers: authorization ? { Authorization: authorization } : {},
  })

async function configuredEndpoint(userInfo, data = fixture) {
  const source = await readFile(
    new URL('../netlify/functions/inspiration-ocean.mjs', import.meta.url),
    'utf8',
  )
  const { code } = await transformWithEsbuild(source, 'inspiration-ocean.mjs', { format: 'cjs' })
  const module = { exports: {} }
  let reads = 0
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require(name) {
      if (name === dataModule) return data
      if (name === authModule) return { authConfig: { domain: 'auth.example.test' } }
      if (name === factoryModule) {
        return {
          createRecentPlansHandler(options) {
            return createRecentPlansHandler({
              ...options,
              userInfo,
              loadPlans: async () => {
                reads++
                return options.loadPlans()
              },
            })
          },
        }
      }
      throw new Error('Unexpected import: ' + name)
    },
  })
  return { handler: module.exports.default, reads: () => reads }
}

function assertNoCache(response) {
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store')
  assert.equal(response.headers.get('Netlify-CDN-Cache-Control'), 'no-store')
  assert.equal(response.headers.get('Vary'), 'Cookie, Authorization')
}

test('inspiration endpoint denies anonymous, malformed and rejected tokens without loading messages', async () => {
  for (const [authorization, userInfo] of [
    [
      null,
      () => {
        throw new Error('Must not call UserInfo')
      },
    ],
    [
      'invalid',
      () => {
        throw new Error('Must not call UserInfo')
      },
    ],
    ['Bearer valid-shape', () => new Response(null, { status: 401 })],
    ['Bearer valid-shape', () => new Response(null, { status: 403 })],
    ['Bearer valid-shape', () => Response.json({})],
    ['Bearer valid-shape', () => Response.json({ sub: ' ' })],
  ]) {
    const endpoint = await configuredEndpoint(userInfo)
    const response = await endpoint.handler(request(authorization))
    assert.equal(response.status, 401)
    assert.equal(endpoint.reads(), 0)
    assertNoCache(response)
    assert.doesNotMatch(await response.text(), /must remain private/)
  }
})

test('any verified login identity can read messages without an owner-email restriction', async () => {
  for (const identity of [
    { sub: 'reader-one' },
    { sub: 'reader-two', email: 'other@example.test', email_verified: false },
  ]) {
    const endpoint = await configuredEndpoint((url, options) => {
      assert.equal(url, 'https://auth.example.test/userinfo')
      assert.equal(options.headers.Authorization, 'Bearer valid-shape')
      assert.equal(options.redirect, 'error')
      assert.ok(options.signal instanceof AbortSignal)
      return Response.json(identity)
    })
    const response = await endpoint.handler(request('Bearer valid-shape'))
    assert.equal(response.status, 200)
    assert.equal(endpoint.reads(), 1)
    assertNoCache(response)
    assert.deepEqual(await response.json(), fixture)
  }
})

test('unsupported methods and upstream failures do not expose messages', async () => {
  for (const [method, userInfo, status] of [
    [
      'POST',
      () => {
        throw new Error('Must not call UserInfo')
      },
      405,
    ],
    ['GET', () => new Response(null, { status: 500 }), 503],
    [
      'GET',
      () => {
        throw new Error('Network failure')
      },
      503,
    ],
  ]) {
    const endpoint = await configuredEndpoint(userInfo)
    const response = await endpoint.handler(request('Bearer valid-shape', method))
    assert.equal(response.status, status)
    assert.equal(endpoint.reads(), 0)
    assertNoCache(response)
    assert.doesNotMatch(await response.text(), /must remain private/)
  }
})

test('invalid stored message data fails closed', async () => {
  const endpoint = await configuredEndpoint(() => Response.json({ sub: 'reader' }), {
    items: [123],
  })
  const response = await endpoint.handler(request('Bearer valid-shape'))
  assert.equal(response.status, 503)
  assertNoCache(response)
})

test('local middleware mounts the same private endpoint and denies direct private-file requests', async () => {
  const source = await readFile(
    new URL('../docs/.vitepress/plugins/inspiration-ocean.ts', import.meta.url),
    'utf8',
  )
  assert.match(source, /server\.middlewares\.use\('\/\.netlify\/functions\/inspiration-ocean'/)
  assert.match(source, /'\*\*\/\.private\/\*\*'/)
  assert.match(source, /createRecentPlansHandler/)
  assert.match(source, /inspiration-ocean\/content\.mjs/)
  assert.doesNotMatch(source, /email_verified|ownerEmail/)
})
