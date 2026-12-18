import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { JSDOM } from 'jsdom'

test('cover waits for visibility and revokes its object URL on replacement and unmount', async () => {
  const require = createRequire(import.meta.url)
  const { parse, compileScript } = require('vue/compiler-sfc')
  const vite = createRequire(require.resolve('vitepress/package.json'))('vite')
  const dom = new JSDOM('<div id="app"></div>')
  const saved = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement']) {
    saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  let show,
    loads = 0,
    creates = 0,
    destroyed = []
  saved.set(
    'IntersectionObserver',
    Object.getOwnPropertyDescriptor(globalThis, 'IntersectionObserver'),
  )
  globalThis.IntersectionObserver = class {
    constructor(callback) {
      show = callback
    }
    observe() {}
    disconnect() {}
  }
  const originalCreate = URL.createObjectURL,
    originalRevoke = URL.revokeObjectURL
  const source = await readFile(
    new URL('../docs/favorites/FavoriteCover.vue', import.meta.url),
    'utf8',
  )
  const compiled = compileScript(parse(source).descriptor, {
    id: 'cover-test',
    inlineTemplate: true,
  }).content
  const dir = new URL('../.tmp/favorites-ui-tests/', import.meta.url)
  await mkdir(dir, { recursive: true })
  const file = new URL('cover-' + process.pid + '.mjs', dir)
  let app
  try {
    await writeFile(
      file,
      (
        await vite.transformWithEsbuild(compiled, 'cover.ts', { loader: 'ts' })
      ).code,
    )
    const { createApp, h, reactive, nextTick } = await import('vue')
    const component = (await import(file.href)).default
    URL.createObjectURL = () => 'blob:test-' + ++creates
    URL.revokeObjectURL = (value) => destroyed.push(value)
    const props = reactive({
      imageRef: 'a',
      version: 'v',
      load: async () => {
        loads++
        return new Blob(['image'])
      },
    })
    app = createApp({ setup: () => () => h(component, props) })
    app.mount(document.querySelector('#app'))
    const settle = async () => {
      await nextTick()
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()
    }
    await settle()
    assert.equal(loads, 0)
    show([{ isIntersecting: true }])
    await settle()
    assert.equal(loads, 1)
    assert.equal(document.querySelector('img').getAttribute('src'), 'blob:test-1')
    props.imageRef = 'b'
    await settle()
    assert.equal(loads, 2)
    assert.deepEqual(destroyed, ['blob:test-1'])
    app.unmount()
    app = undefined
    assert.deepEqual(destroyed, ['blob:test-1', 'blob:test-2'])
  } finally {
    app?.unmount()
    await rm(file, { force: true })
    URL.createObjectURL = originalCreate
    URL.revokeObjectURL = originalRevoke
    for (const [key, descriptor] of saved) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else delete globalThis[key]
    }
    dom.window.close()
  }
})
