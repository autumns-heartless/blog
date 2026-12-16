import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { JSDOM } from 'jsdom'

test('真实组件完成分页、笔记恢复与独立正文失败重试，无原站 HTML 执行', async () => {
  const require = createRequire(import.meta.url)
  const { parse, compileScript } = require('vue/compiler-sfc')
  const viteRequire = createRequire(require.resolve('vitepress/package.json'))
  const { transformWithEsbuild } = viteRequire('vite')
  const dom = new JSDOM('<!doctype html><div id="app"></div>', {
    url: 'https://example.test/favorites/',
  })
  const old = {}
  for (const key of [
    'window',
    'document',
    'Element',
    'HTMLElement',
    'SVGElement',
    'localStorage',
    'sessionStorage',
  ]) {
    old[key] = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value: dom.window[key] })
  }
  old.requestAnimationFrame = Object.getOwnPropertyDescriptor(globalThis, 'requestAnimationFrame')
  globalThis.requestAnimationFrame = (callback) => setTimeout(callback, 0)
  dom.window.scrollTo = () => {}
  dom.window.HTMLElement.prototype.scrollIntoView = () => {}
  dom.window.HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  dom.window.HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
  const file = new URL('../docs/favorites/Favorites.vue', import.meta.url)
  const { descriptor } = parse(await readFile(file, 'utf8'))
  const compiled = compileScript(descriptor, { id: 'favorite-ui-test', inlineTemplate: true })
    .content.replace(/import \{ withBase \} from 'vitepress'/, 'const withBase = (value) => value')
    .replace("from './collection'", "from '../../docs/favorites/collection.js'")
  const dir = new URL('../.tmp/favorites-ui-tests/', import.meta.url)
  await mkdir(dir, { recursive: true })
  const moduleFile = new URL('component-' + process.pid + '.mjs', dir)
  let app
  try {
    const { code } = await transformWithEsbuild(compiled, 'Favorites.ts', {
      loader: 'ts',
      target: 'es2022',
    })
    await writeFile(moduleFile, code)
    const { createApp, nextTick } = await import('vue')
    const { default: Favorites } = await import(moduleFile.href)
    const favorites = Array.from({ length: 31 }, (_, index) => ({
      id: 'ui-' + index,
      name: index === 30 ? '末页唯一文章' : '文章' + index,
      date: '2026-12-16',
      category: '技术',
      type: 'article',
      status: '待读',
      tags: [],
      summary: '测试摘要',
      note: '收藏理由',
      links: [],
      ...(index === 30 ? { backup: { ref: 'a'.repeat(64), status: 'saved' } } : {}),
    }))
    let fail = true,
      calls = 0
    const props = {
      favorites,
      tip: { intro: '收藏', command: '保存', description: '测试' },
      loadBackup: async () => {
        calls++
        if (fail) throw new Error('测试读取失败')
        return { status: 'saved', text: '<script>unsafe()</script> 已保存原文' }
      },
    }
    const mount = async () => {
      app = createApp(Favorites, props)
      app.mount(document.querySelector('#app'))
      await settle()
    }
    const settle = async () => {
      await nextTick()
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()
    }
    const click = async (label) => {
      const button = [...document.querySelectorAll('button')].find(
        (el) => el.textContent.trim() === label || el.getAttribute('aria-label') === label,
      )
      assert.ok(button, '找不到按钮：' + label)
      button.click()
      await settle()
    }
    const input = async (selector, value) => {
      const el = document.querySelector(selector)
      assert.ok(el)
      el.value = value
      el.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
      await settle()
    }
    await mount()
    assert.equal(document.querySelectorAll('article').length, 12)
    await click('第 3 页')
    assert.equal(document.querySelectorAll('article').length, 7)
    await input('[aria-label="搜索收藏"]', '末页唯一')
    assert.equal(document.querySelectorAll('article').length, 1)
    assert.equal(document.querySelector('[aria-current="page"]').textContent.trim(), '1')
    await click('阅读备份')
    assert.equal(calls, 1)
    assert.match(document.querySelector('dialog').textContent, /测试读取失败/)
    fail = false
    await click('重试')
    assert.equal(calls, 2)
    assert.match(document.querySelector('.backup-text').textContent, /<script>unsafe\(\)<\/script>/)
    assert.equal(document.querySelectorAll('dialog script').length, 0)
    await click('我的笔记')
    await input('#favorite-notes', '我自己的理解')
    await click('关闭详情并保存笔记')
    app.unmount()
    await mount()
    assert.equal(document.querySelectorAll('article').length, 1)
    await click('查看详情')
    await click('我的笔记')
    assert.equal(document.querySelector('#favorite-notes').value, '我自己的理解')
    await click('关闭详情并保存笔记')
    await click('更多筛选 +')
    await click('加载备份正文用于搜索')
    await input('[aria-label="搜索收藏"]', '已保存原文')
    assert.equal(document.querySelectorAll('article').length, 1)
  } finally {
    app?.unmount()
    dom.window.close()
    await rm(moduleFile, { force: true })
    for (const [key, descriptor] of Object.entries(old)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor)
      else delete globalThis[key]
    }
  }
})
