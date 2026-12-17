import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

test('reader supports deep links, previous/next, browser navigation, unknown articles and escaped content', async () => {
  const dom = new JSDOM('<div id="app"></div>', {
    url: 'https://example.test/optimization/#02-next',
  })
  const old = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    old.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  dom.window.HTMLElement.prototype.scrollIntoView = function () {}
  const vue = await import('vue')
  const { parse, compileScript } = require('vue/compiler-sfc')
  const source = await readFile(
    new URL('../docs/optimization/JournalReader.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(source)
  const script = compileScript(descriptor, { id: 'journal-test', inlineTemplate: true }).content
  const { code } = await transformWithEsbuild(script, 'JournalReader.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    window: dom.window,
    document: dom.window.document,
    require: (name) => {
      assert.equal(name, 'vue')
      return vue
    },
  })
  const journal = {
    title: 'Series',
    description: 'Journey',
    updatedAt: '2026-12-17',
    articles: [
      {
        number: 2,
        slug: '02-next',
        title: 'Second',
        date: '2026-12-17',
        summary: 'Next',
        sections: [
          {
            heading: 'Evidence',
            paragraphs: ['<img src=x onerror=alert(1)>'],
            table: { headers: ['Metric', 'Value'], rows: [['JS', '10']] },
          },
        ],
      },
      {
        number: 1,
        slug: '01-start',
        title: 'First',
        date: '2026-12-17',
        summary: 'Start',
        sections: [
          {
            heading: 'Start here',
            paragraphs: ['First private body'],
            bullets: ['Fact'],
            code: { language: 'js', text: '<script>alert(1)</script>' },
          },
        ],
      },
    ],
  }
  const app = vue.createApp(module.exports.default, { journal })
  const flush = async () => {
    await vue.nextTick()
    await Promise.resolve()
    await vue.nextTick()
  }
  const click = async (label) => {
    const el = [...document.querySelectorAll('button,a')].find((e) => e.textContent.includes(label))
    assert.ok(el, label)
    el.click()
    await flush()
  }
  try {
    app.mount('#app')
    await flush()
    assert.equal(document.querySelector('.article-heading').textContent, 'Second')
    assert.equal(document.querySelector('a[aria-current]').getAttribute('href'), '#02-next')
    assert.equal(document.querySelectorAll('.journal-section img').length, 0)
    assert.match(document.querySelector('.journal-section').textContent, /<img/)
    assert.equal(document.querySelectorAll('table td').length, 2)
    await click('上一篇')
    assert.equal(dom.window.location.hash, '#01-start')
    assert.equal(document.querySelector('.article-heading').textContent, 'First')
    assert.equal(document.querySelectorAll('script').length, 0)
    assert.match(document.querySelector('pre').textContent, /<script>/)
    await click('下一篇')
    assert.equal(document.querySelector('.article-heading').textContent, 'Second')
    dom.window.history.replaceState(null, '', '#01-start')
    dom.window.dispatchEvent(new dom.window.PopStateEvent('popstate'))
    await flush()
    assert.equal(document.querySelector('.article-heading').textContent, 'First')
    dom.window.history.replaceState(null, '', '#not-published')
    dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'))
    await flush()
    assert.match(document.querySelector('.missing-article').textContent, /尚未发布/)
    await click('从第一篇开始')
    assert.equal(document.querySelector('.article-heading').textContent, 'First')
  } finally {
    app.unmount()
    dom.window.close()
    for (const [key, value] of old)
      value ? Object.defineProperty(globalThis, key, value) : delete globalThis[key]
  }
})
