import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import { JSDOM } from 'jsdom'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

test('progress dialog follows numbered rows, crosses groups, and clears on close and logout', async (t) => {
  const dom = new JSDOM('<main></main><div class="progress"><table><tbody></tbody></table></div>')
  const { window } = dom
  const { document } = window
  const old = new Map()
  for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement', 'navigator']) {
    old.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, value: window[key] })
  }
  t.after(() => {
    window.close()
    for (const [key, value] of old) {
      if (value) Object.defineProperty(globalThis, key, value)
      else delete globalThis[key]
    }
  })
  window.HTMLElement.prototype.scrollIntoView = function () {}
  window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  window.HTMLDialogElement.prototype.close = function () {
    this.open = false
    this.dispatchEvent(new window.Event('close'))
  }
  const vue = await import('vue')
  const { parse, compileScript } = require('vue/compiler-sfc')
  const source = await readFile(
    new URL('../docs/.vitepress/theme/components/ProgressDialog.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(source)
  const compiled = compileScript(descriptor, { id: 'progress-test', inlineTemplate: true }).content
  const { code } = await transformWithEsbuild(compiled, 'ProgressDialog.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    window,
    document,
    Element: window.Element,
    require: (name) => {
      assert.equal(name, 'vue')
      return vue
    },
  })
  const app = vue.createApp(module.exports.default, { transcriptPath: '/journal' })
  const reader = app.mount('main')
  const grid = document.querySelector('.progress')
  grid.addEventListener('click', reader.open)
  const tbody = grid.querySelector('tbody')
  for (const [i, id] of ['01', '01.1', '02'].entries()) {
    const row = tbody.insertRow()
    row.dataset.detail = JSON.stringify({
      why: 'why',
      what: '<img src=x>',
      result: 'result',
      chapter: i + 1,
      quote: 'excerpt ' + id,
      speaker: 'reader',
    })
    row.insertCell().innerHTML = '<button>' + id + '</button>'
    row.insertCell().textContent = 'title ' + id
    row.insertCell().textContent = i === 2 ? 'pending' : 'done'
  }
  const extra = tbody.insertRow().insertCell()
  const dialog = document.querySelector('dialog')
  const tick = async () => {
    await vue.nextTick()
    await vue.nextTick()
  }
  extra.click()
  await tick()
  assert.equal(dialog.open, false)
  tbody.rows[0].cells[1].click()
  await tick()
  assert.ok(dialog.open)
  assert.equal(dialog.querySelector('h2').textContent, 'title 01')
  assert.equal(dialog.querySelectorAll('nav button').length, 2)
  assert.equal(dialog.querySelector('footer button').disabled, true)
  assert.equal(dialog.querySelector('img'), null)
  assert.ok(dialog.textContent.includes('<img src=x>'))
  dialog.querySelectorAll('nav button')[1].click()
  await tick()
  assert.equal(dialog.querySelector('a').getAttribute('href'), '/journal#part-2')
  dialog.querySelector('.detail').scrollTop = 120
  dialog.querySelector('.next').click()
  await tick()
  assert.equal(dialog.querySelector('.detail').scrollTop, 0)
  assert.equal(dialog.querySelector('header span').textContent, 'pending')
  assert.equal(dialog.querySelectorAll('nav button').length, 1)
  assert.equal(dialog.querySelector('.next').disabled, true)
  dialog.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowLeft' }))
  await tick()
  assert.match(dialog.textContent, /excerpt 01\.1/)
  dialog.querySelector('.dismiss').click()
  await tick()
  assert.equal(dialog.textContent.trim(), '')
  assert.equal(document.activeElement, tbody.querySelector('button'))
  tbody.rows[2].cells[2].click()
  await tick()
  assert.ok(dialog.open)
  app.unmount()
  assert.equal(document.querySelector('dialog'), null)
  assert.doesNotMatch(document.body.textContent, /excerpt/)
})
