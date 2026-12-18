import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'
import * as vue from 'vue'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const source = await readFile(
  new URL('../docs/.vitepress/theme/components/WordCloud.vue', import.meta.url),
  'utf8',
)
const script = source
  .match(/<script[^>]*>([\s\S]*?)<\/script>/)[1]
  .replace(/^import .*$/gm, '')
  .replace("await import('TagCloud')", 'await loadTagCloud()')
const { code } = await transformWithEsbuild(script, 'WordCloud.ts')
const fixture = [
  { name: 'Vue', value: 4 },
  { name: '<img onerror=alert(1)>', value: 1 },
]

async function harness({ reduced = false, delayed = false, ssr = false, actual = false } = {}) {
  const dom = new JSDOM('<div id="host"></div>')
  const { window } = dom
  const host = window.document.getElementById('host')
  Object.defineProperty(host, 'clientWidth', { configurable: true, value: 320 })
  Object.defineProperty(window.document, 'hidden', { configurable: true, value: false })
  const props = vue.reactive({ dataList: fixture })
  const mounted = []
  const unmounted = []
  const instances = []
  const emitted = []
  const rafs = new Map()
  const canceled = []
  const mediaListeners = new Set()
  let id = 0
  window.requestAnimationFrame = (callback) => {
    rafs.set(++id, callback)
    return id
  }
  window.cancelAnimationFrame = (key) => {
    canceled.push(key)
    rafs.delete(key)
  }
  const media = {
    matches: reduced,
    addEventListener: (_, callback) => mediaListeners.add(callback),
    removeEventListener: (_, callback) => mediaListeners.delete(callback),
  }
  window.matchMedia = () => media
  let resize,
    intersection,
    imports = 0,
    release
  const factory = (element, labels, options) => {
    assert.equal(options.keep, false)
    assert.equal(options.useHTML, false)
    if (actual) {
      const previousWindow = Object.getOwnPropertyDescriptor(globalThis, 'window')
      const previousDocument = Object.getOwnPropertyDescriptor(globalThis, 'document')
      Object.defineProperty(globalThis, 'window', { configurable: true, value: window })
      Object.defineProperty(globalThis, 'document', { configurable: true, value: window.document })
      try {
        const instance = require('TagCloud')(element, labels, options)
        instances.push(instance)
        return instance
      } finally {
        previousWindow
          ? Object.defineProperty(globalThis, 'window', previousWindow)
          : delete globalThis.window
        previousDocument
          ? Object.defineProperty(globalThis, 'document', previousDocument)
          : delete globalThis.document
      }
    }
    const cloud = window.document.createElement('div')
    for (const label of labels) {
      const item = window.document.createElement('span')
      item.className = options.itemClass
      item.textContent = label
      cloud.appendChild(item)
    }
    element.appendChild(cloud)
    const instance = {
      interval: { value: window.requestAnimationFrame(() => {}) },
      pauses: 0,
      resumes: 0,
      destroyed: false,
      pause() {
        this.pauses++
      },
      resume() {
        this.resumes++
      },
      destroy() {
        this.destroyed = true
        cloud.remove()
        this.interval = null
      },
      options,
    }
    instances.push(instance)
    return instance
  }
  const loadTagCloud = () => {
    imports++
    return delayed
      ? new Promise((resolve) => {
          release = () => resolve({ default: factory })
        })
      : Promise.resolve({ default: factory })
  }
  const context = vm.createContext({
    ...vue,
    console,
    ...(ssr ? {} : { window, document: window.document, KeyboardEvent: window.KeyboardEvent }),
    defineProps: () => props,
    defineEmits:
      () =>
      (...args) =>
        emitted.push(args),
    loadTagCloud,
    onMounted: (callback) => mounted.push(callback),
    onBeforeUnmount: (callback) => unmounted.push(callback),
    ResizeObserver: class {
      constructor(callback) {
        resize = this
        this.callback = callback
      }
      observe() {}
      disconnect() {
        this.disconnected = true
      }
    },
    IntersectionObserver: class {
      constructor(callback) {
        intersection = this
        this.callback = callback
      }
      observe() {}
      disconnect() {
        this.disconnected = true
      }
    },
  })
  vm.runInContext(
    `${code}\nglobalThis.api = { host, select, onFocusIn, onFocusOut, toggleMotion, get isStatic() { return staticView.value } };`,
    context,
  )
  context.api.host.value = host
  if (!ssr) mounted.forEach((callback) => callback())
  const settle = async () => {
    await vue.nextTick()
    await new Promise((resolve) => setImmediate(resolve))
    await vue.nextTick()
    // Paint lifecycle work while leaving the library's repeating animation queued.
    for (let step = 0; step < 4; step++) {
      const animationFrames = new Set(instances.map((instance) => instance.interval?.value))
      const lifecycleFrames = [...rafs.entries()].filter(([key]) => !animationFrames.has(key))
      if (!lifecycleFrames.length) break
      for (const [key, callback] of lifecycleFrames) {
        rafs.delete(key)
        await callback()
      }
      await vue.nextTick()
    }
  }
  await settle()
  return {
    api: context.api,
    dom,
    host,
    props,
    media,
    mediaListeners,
    instances,
    emitted,
    rafs,
    canceled,
    get resize() {
      return resize
    },
    get intersection() {
      return intersection
    },
    get imports() {
      return imports
    },
    settle,
    release: () => release?.(),
    event(type, target, key) {
      const event = key
        ? new window.KeyboardEvent(type, { key, cancelable: true })
        : new window.MouseEvent(type)
      Object.defineProperty(event, 'target', { value: target })
      return event
    },
    async motion(matches) {
      media.matches = matches
      mediaListeners.forEach((listener) => listener())
      await settle()
    },
    unmount() {
      unmounted.forEach((callback) => callback())
      dom.window.close()
    },
  }
}

test('interactive cloud exposes safe text with keyboard and click selection', async () => {
  const app = await harness()
  assert.equal(app.instances.length, 1)
  const items = app.host.querySelectorAll('.tag-orbit-item')
  assert.equal(items.length, 2)
  assert.equal(items[0].getAttribute('role'), 'button')
  assert.equal(items[0].tabIndex, 0)
  assert.equal(items[0].getAttribute('aria-label'), 'Vue，4 条内容')
  assert.equal(app.host.querySelector('img'), null)
  app.api.select(app.event('click', items[0]))
  const space = app.event('keydown', items[1], ' ')
  app.api.select(space)
  app.api.select(app.event('keydown', items[0], 'Escape'))
  assert.equal(space.defaultPrevented, true)
  assert.deepEqual(app.emitted, [
    ['select', 'Vue'],
    ['select', '<img onerror=alert(1)>'],
  ])
  app.unmount()
})

test('manual pause, focus, visibility and intersection control motion; teardown cancels RAF', async () => {
  const app = await harness()
  const instance = app.instances[0]
  app.api.toggleMotion()
  assert.equal(instance.pauses, 1)
  app.api.toggleMotion()
  app.host.querySelector('.tag-orbit-item').focus()
  app.api.onFocusIn()
  assert.equal(instance.pauses, 2)
  app.host.querySelector('.tag-orbit-item').blur()
  app.api.onFocusOut({ relatedTarget: null })
  Object.defineProperty(app.dom.window.document, 'hidden', { configurable: true, value: true })
  app.dom.window.document.dispatchEvent(new app.dom.window.Event('visibilitychange'))
  assert.equal(instance.pauses, 3)
  app.intersection.callback([{ isIntersecting: false }])
  assert.equal(instance.pauses, 4)
  Object.defineProperty(app.dom.window.document, 'hidden', { configurable: true, value: false })
  app.intersection.callback([{ isIntersecting: true }])
  assert.equal(instance.resumes, 5)
  const raf = instance.interval.value
  app.unmount()
  assert.equal(instance.destroyed, true)
  assert.ok(app.canceled.includes(raf))
  assert.equal(app.rafs.size, 0)
  assert.equal(app.mediaListeners.size, 0)
  assert.equal(app.resize.disconnected, true)
  assert.equal(app.intersection.disconnected, true)
})

test('reduced motion uses a static cloud, responds to changes and skips imports', async () => {
  const app = await harness({ reduced: true })
  assert.equal(app.api.isStatic, true)
  assert.equal(app.imports, 0)
  await app.motion(false)
  assert.equal(app.api.isStatic, false)
  assert.equal(app.instances.length, 1)
  await app.motion(true)
  assert.equal(app.api.isStatic, true)
  assert.equal(app.instances[0].destroyed, true)
  assert.equal(app.rafs.size, 0)
  app.unmount()
})

test('data changes rebuild once; a late import cannot create a cloud after unmount', async () => {
  const app = await harness()
  app.props.dataList = [{ name: 'New', value: 2 }]
  await app.settle()
  assert.equal(app.instances.length, 2)
  assert.equal(app.instances[0].destroyed, true)
  assert.equal(app.host.querySelector('.tag-orbit-item').textContent, 'New')
  app.unmount()
  const late = await harness({ delayed: true })
  assert.equal(late.imports, 1)
  late.unmount()
  late.release()
  await late.settle()
  assert.equal(late.instances.length, 0)
})

test('resize rebuilds at the new width and releases the previous animation', async () => {
  const app = await harness()
  const original = app.instances[0]
  Object.defineProperty(app.host, 'clientWidth', { configurable: true, value: 260 })
  app.resize.callback()
  const [frame, callback] = [...app.rafs.entries()].at(-1)
  app.rafs.delete(frame)
  callback()
  await app.settle()
  assert.equal(original.destroyed, true)
  assert.equal(app.instances.length, 2)
  assert.equal(app.instances[1].options.radius, 122)
  app.unmount()
  assert.equal(app.rafs.size, 0)
})

test('SSR setup does not access browser globals or import TagCloud', async () => {
  const app = await harness({ ssr: true })
  assert.equal(app.imports, 0)
  assert.equal(app.instances.length, 0)
  app.dom.window.close()
})

test('the installed TagCloud API creates selectable text and its real RAF is released', async () => {
  const app = await harness({ actual: true })
  assert.equal(app.instances.length, 1)
  assert.equal(app.host.querySelectorAll('.tag-orbit-item').length, 2)
  assert.equal(app.host.querySelector('.tag-orbit-item').getAttribute('role'), 'button')
  assert.equal(app.host.querySelector('img'), null)
  assert.equal(app.rafs.size, 1)
  app.unmount()
  assert.equal(app.rafs.size, 0)
  assert.equal(app.host.childElementCount, 0)
})

test('a paused focused cloud stays visible after resize and can resume after its old focus is removed', async () => {
  const app = await harness({ actual: true })
  app.api.toggleMotion()
  const first = app.host.querySelector('.tag-orbit-item')
  first.focus()
  app.api.onFocusIn()
  app.api.select(app.event('keydown', first, 'Enter'))
  assert.equal(app.instances[0].paused, true)
  Object.defineProperty(app.host, 'clientWidth', { configurable: true, value: 260 })
  app.resize.callback()
  await app.settle()
  const rebuilt = app.instances[1]
  assert.equal(rebuilt.paused, true, 'manual pause survives recreation')
  assert.equal(app.dom.window.document.activeElement, app.dom.window.document.body)
  for (const item of app.host.querySelectorAll('.tag-orbit-item')) {
    assert.ok(Number(app.dom.window.getComputedStyle(item).opacity) > 0)
    assert.notEqual(item.style.transform, 'translate3d(-50%, -50%, 0) scale(1)')
  }
  app.api.toggleMotion()
  assert.equal(rebuilt.paused, false, 'removed keyboard focus cannot keep the new cloud paused')
  app.unmount()
  assert.equal(app.rafs.size, 0)
})
