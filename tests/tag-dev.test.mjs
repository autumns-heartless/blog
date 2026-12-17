import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import vm from 'node:vm'
import http from 'node:http'

const { transformWithEsbuild } = createRequire(import.meta.resolve('vitepress'))('vite')
const filename = new URL('../docs/.vitepress/plugins/tag-query.ts', import.meta.url)
const source = readFileSync(filename, 'utf8')
const { code } = await transformWithEsbuild(
  source.replace(/^import .*$/gm, '').replace('export function', 'function'),
  'tag-query.ts',
)
const context = vm.createContext({ URLSearchParams })
vm.runInContext(`${code};globalThis.plugin=tagQueryPlugin`, context)

function middleware(base = '/') {
  const plugin = context.plugin()
  assert.equal(plugin.enforce, 'pre')
  assert.equal(plugin.apply, 'serve')
  plugin.configResolved({ base })
  let handler
  plugin.configureServer({
    middlewares: {
      use(fn) {
        handler = fn
      },
    },
  })
  return handler
}

function request(handler, url, options = {}) {
  const req = { url, originalUrl: url, method: 'GET', headers: { accept: 'text/html' }, ...options }
  let nextCalls = 0
  handler(req, {}, () => nextCalls++)
  assert.equal(nextCalls, 1)
  return req
}

test('tag HTML navigation removes only malformed query internally before VitePress decoding', () => {
  for (const base of ['/', '/blog/']) {
    for (const value of ['%', '%GG', '%E4%B8']) {
      const req = request(middleware(base), `${base}tag/?tag=${value}`)
      assert.equal(req.url, `${base}tag/`)
      assert.equal(req.originalUrl, `${base}tag/`)
      assert.doesNotThrow(() => decodeURI(req.url))
    }
  }
})

test('normal queries, other pages, modules, and non-HTML requests pass through unchanged', () => {
  const handler = middleware('/blog/')
  for (const [url, options] of [
    ['/blog/tag/?tag=%E9%A1%B9%E7%9B%AE%E4%BE%9D%E8%B5%96', {}],
    ['/blog/tag/?tag=', {}],
    ['/blog/tag/?tag=vue3&tag=Codex&x=1&x=2', {}],
    ['/tag/?tag=%GG', {}],
    ['/blog/other/?tag=%GG', {}],
    ['/blog/tag/child?tag=%GG', {}],
    ['/blog/tag/index.md?tag=%GG', {}],
    ['/blog/@vite/client?x=%GG', {}],
    ['/blog/tag/?import&tag=%GG', {}],
    ['/blog/tag/?raw&tag=%GG', {}],
    ['/blog/tag/?tag=%GG', { headers: { accept: 'text/html', 'sec-fetch-dest': 'script' } }],
    ['/blog/tag/?tag=%GG', { headers: { accept: 'text/html', upgrade: 'websocket' } }],
    ['/blog/tag/?tag=%GG', { headers: { accept: '*/*' } }],
    ['/blog/tag/?tag=%GG', { headers: { accept: 'application/javascript' } }],
    ['/blog/tag/?tag=%GG', { method: 'POST' }],
  ]) {
    const req = request(handler, url, options)
    assert.equal(req.url, url)
    assert.equal(req.originalUrl, url)
  }
})

test('tag query guard is registered in the site configuration', () => {
  const config = readFileSync(new URL('../docs/.vitepress/config.ts', import.meta.url), 'utf8')
  assert.match(config, /import \{ tagQueryPlugin \} from '\.\/plugins\/tag-query'/)
  assert.match(config, /tagQueryPlugin\(\)/)
})

test('raw malformed HTML requests reach the downstream decoder without redirecting', async (t) => {
  const handler = middleware('/blog/')
  const server = http.createServer((req, res) => {
    req.originalUrl = req.url
    handler(req, res, () => {
      try {
        decodeURI(req.url)
        res.end('<html>Tag</html>')
      } catch {
        res.statusCode = 500
        res.end('URI malformed')
      }
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => new Promise((resolve) => server.close(resolve)))
  for (const value of ['%', '%GG', '%E4%B8']) {
    const response = await new Promise((resolve, reject) => {
      http.get({ host: '127.0.0.1', port: server.address().port, path: `/blog/tag/?tag=${value}`, headers: { Accept: 'text/html' } }, (res) => {
        res.resume()
        res.on('end', () => resolve(res))
      }).on('error', reject)
    })
    assert.equal(response.statusCode, 200)
    assert.equal(response.headers.location, undefined)
  }
})
