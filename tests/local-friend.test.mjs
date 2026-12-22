import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { randomBytes } from 'node:crypto'
import { createSiteAuth } from '../netlify/lib/site-auth.mjs'
import { createLocalStorage } from '../scripts/local-friend-store.mjs'

test('local friend sign-in uses the real auth handler, preserves permissions and revokes on logout', async (t) => {
  const server = createServer()
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const origin = 'http://127.0.0.1:' + server.address().port
  const store = createLocalStorage(origin)
  server.on('request', store)
  const password = randomBytes(18).toString('hex')
  const auth = createSiteAuth({ initialPassword: password })
  const req = (method, cookie = '', body) =>
    new Request(origin + '/.netlify/functions/site-session', {
      method,
      headers: { origin, cookie, 'content-type': 'application/json' },
      body,
    })
  const login = (value) =>
    auth.sessionHandler(req('POST', '', JSON.stringify({ method: 'friend', password: value })))
  assert.equal((await login('')).status, 401)
  const response = await login(password)
  assert.equal(response.status, 200)
  const cookie = response.headers.get('set-cookie').split(';')[0]
  const who = async () => (await auth.sessionHandler(req('GET', cookie))).json()
  assert.equal((await who()).role, 'friend')
  assert.equal(await auth.authorizeSiteRequest(req('GET', cookie), 'prompts:read'), 200)
  assert.equal((await auth.accessHandler(req('GET', cookie))).status, 403)
  assert.equal((await auth.sessionHandler(req('DELETE', cookie))).status, 200)
  assert.equal((await who()).role, 'guest')
  assert.equal((await fetch(origin + '/local-blog/site:site-access/settings')).status, 404)
})
