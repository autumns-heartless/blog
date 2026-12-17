import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import vm from 'node:vm'
import * as vue from 'vue'
import { createPinia, setActivePinia } from 'pinia'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const root = new URL('../', import.meta.url)

async function evaluate(path, imports = {}, globals = {}, transform = (value) => value) {
  const source = transform(await readFile(new URL(path, root), 'utf8'))
  const { code } = await transformWithEsbuild(source, path, {
    loader: 'ts',
    format: 'cjs',
    target: 'es2022',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    console,
    ...globals,
    require(name) {
      if (Object.hasOwn(imports, name)) return imports[name]
      throw new Error('Unexpected import: ' + name)
    },
  })
  return module.exports
}

test('音乐状态可在无 Audio 的服务端创建，媒体元素只在播放时创建一次', async () => {
  const { usePlayerStore } = await evaluate('docs/.vitepress/store/player.ts', {
    pinia: { defineStore: (await import('pinia')).defineStore },
    vue,
    '../theme/utils/functions': { getRandomInt: () => 0 },
    'vue3-toastify': { toast() {} },
  })
  setActivePinia(createPinia())
  const server = usePlayerStore()
  assert.equal(server.isPause, true)
  assert.equal(server.audio, null)

  let created = 0
  class Audio {
    constructor() {
      created++
      this.events = new Map()
      this.currentTime = 0
    }
    addEventListener(name, fn) {
      this.events.set(name, fn)
    }
    pause() {}
    play() {
      return Promise.resolve()
    }
  }
  const clientModule = await evaluate(
    'docs/.vitepress/store/player.ts',
    {
      pinia: { defineStore: (await import('pinia')).defineStore },
      vue,
      '../theme/utils/functions': { getRandomInt: () => 0 },
      'vue3-toastify': { toast() {} },
    },
    {
      Audio,
      setTimeout: (fn) => {
        fn()
        return 1
      },
      clearTimeout() {},
    },
  )
  setActivePinia(createPinia())
  const client = clientModule.usePlayerStore()
  assert.equal(created, 0)
  await client.play({ id: 1, title: 'fixture', url: '/audio/fixture.mp3' })
  assert.equal(created, 1)
  assert.equal(client.audio.preload, 'none')
  const listener = client.audio.events.get('timeupdate')
  client.interval()
  client.interval()
  assert.equal(client.audio.events.get('timeupdate'), listener)
  client.clearPlayList()
  assert.equal(client.audio.currentTime, 0)
  client.audio.play = () =>
    Promise.reject(Object.assign(new Error('paused'), { name: 'AbortError' }))
  await client.startAudio(client.audio)
  assert.equal(client.isPlaying, false)
  assert.equal(client.isPause, true)
})

test('文章音乐不预取音频和歌词，不创建循环定时器，卸载会取消歌词请求', async () => {
  const source = await readFile(
    new URL('docs/.vitepress/theme/components/AutoPlaymusic.vue', root),
    'utf8',
  )
  assert.match(source, /preload="none"/)
  assert.match(source, /@timeupdate="checkLyrics"/)
  assert.doesNotMatch(source, /setInterval\(/)
  const script = source.match(/<script>([\s\S]*?)<\/script>/)[1]
  const { code } = await transformWithEsbuild(script, 'music.js', { format: 'cjs' })
  const module = { exports: {} }
  let signal,
    requests = 0
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    AbortController,
    console,
    fetch: async (_, options) => {
      requests++
      signal = options.signal
      return new Promise((resolve, reject) =>
        signal.addEventListener('abort', () => reject({ name: 'AbortError' })),
      )
    },
  })
  const component = module.exports.default
  const instance = {
    ...component.data(),
    $refs: { musicPlayer: { pause() {}, play: async () => {} } },
  }
  for (const [name, method] of Object.entries(component.methods))
    instance[name] = method.bind(instance)
  component.mounted?.call(instance)
  assert.equal(requests, 0)
  const pending = instance.loadLyrics('/audio/fixture.lrc')
  assert.equal(requests, 1)
  component.beforeUnmount.call(instance)
  assert.equal(signal.aborted, true)
  await pending
})

test('只替换搜索插件的预加载脚本，保留其他 head 内容并兼容子路径', async () => {
  const { deferPagefind } = await evaluate('docs/.vitepress/plugins/defer-pagefind.ts')
  const html = `<head><script>window.keep = true</script><script>import('/blog/pagefind/pagefind.js')
  .then((module) => { window.__pagefind__ = module; module.init() })
  .catch(() => {})</script></head><main>fixture</main>`
  const result = deferPagefind(html)
  assert.match(result, /src="\/blog\/js\/pagefind-lazy.js"/)
  assert.match(result, /window.keep = true/)
  assert.doesNotMatch(result, /module.init\(\)/)
  assert.equal(deferPagefind('<main>no search</main>'), '<main>no search</main>')
  const minified =
    '<script>import("/pagefind/pagefind.js").then(i=>{window.__pagefind__=i,i.init()}).catch(()=>{});</script>'
  assert.match(deferPagefind(minified), /src="\/js\/pagefind-lazy.js"/)
})

test('搜索引擎在第一次交互才下载，输入会等待下载完成，失败后可重试', async () => {
  let source = await readFile(new URL('docs/public/js/pagefind-lazy.js', root), 'utf8')
  source = source
    .replace('import.meta.url', "'https://example.test/blog/js/pagefind-lazy.js'")
    .replace(/import\(moduleUrl\)/g, 'loadFixture(moduleUrl)')
  const handlers = new Map()
  let loads = 0,
    fail = true
  const window = {}
  const document = { addEventListener: (name, fn) => handlers.set(name, fn) }
  const searchModule = {
    init() {},
    search: async (text) => text,
    debouncedSearch: async (text) => ({ results: [text] }),
  }
  vm.runInNewContext(source, {
    window,
    document,
    URL,
    console: { warn() {} },
    loadFixture: async (url) => {
      assert.equal(String(url), 'https://example.test/blog/pagefind/pagefind.js')
      loads++
      if (fail) throw new Error('offline')
      return searchModule
    },
  })
  assert.equal(loads, 0)
  assert.ok(window.__pagefind__.search)
  assert.equal(await window.__pagefind__.debouncedSearch('first'), null)
  fail = false
  const [a, b] = await Promise.all([
    window.__pagefind__.debouncedSearch('next'),
    window.__pagefind__.search('text'),
  ])
  assert.equal(loads, 2)
  assert.equal(a.results[0], 'next')
  assert.equal(b, 'text')
  assert.equal(window.__pagefind__, searchModule)
})
