import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')
const { JSDOM } = require('jsdom')
const dom = new JSDOM('<div id="app"></div>')
for (const key of ['window', 'document', 'Element', 'HTMLElement', 'SVGElement']) {
  globalThis[key] = dom.window[key]
}
const vue = require('vue')
const { parse, compileScript } = require('vue/compiler-sfc')

test('navigation headings exist when VitePress first reads a newly mounted page', async () => {
  const componentSource = await readFile(
    new URL('../docs/.vitepress/theme/components/MNavLinks.vue', import.meta.url),
    'utf8',
  )
  const { descriptor } = parse(componentSource)
  const compiled = compileScript(descriptor, { id: 'navigation-outline', inlineTemplate: true })
  const { code } = await transformWithEsbuild(compiled.content, 'MNavLinks.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require: (id) => {
      if (id === 'vue') return vue
      if (id === '@mdit-vue/shared') return { slugify: (title) => title }
      if (id === './MNavLink.vue') return { render: () => null }
      throw new Error(`Unexpected component import: ${id}`)
    },
  })
  const MNavLinks = module.exports.default
  const themeSource = await readFile(
    new URL('../docs/.vitepress/theme/index.ts', import.meta.url),
    'utf8',
  )
  const registration = themeSource.match(
    /enhanceApp\(\{ app, router \}: EnhanceAppContext\) \{([^]*?app\.use\(pinia\))/,
  )?.[1]
  assert.ok(registration, 'Theme component registration is available')
  const firstOutline = []
  const app = vue.createApp({
    setup() {
      // VitePress reads the page headings at the content update lifecycle.
      // Async child resolution afterwards does not trigger that page update again.
      vue.onMounted(() => {
        firstOutline.push(...document.querySelectorAll('#app h2'))
      })
      return () => vue.h(vue.resolveComponent('MNavLinks'), { title: '关注博客', items: [] })
    },
  })
  const stub = { render: () => null }
  vm.runInNewContext(registration.replaceAll('import(', 'loadComponent('), {
    app,
    router: {},
    MNavLinks,
    defineAsyncComponent: vue.defineAsyncComponent,
    createMediumZoomProvider: () => {},
    pinia: { install() {} },
    process,
    AuthGuard: stub,
    BackTop: stub,
    ArticleMetadata: stub,
    loadComponent: async (path) => (path.endsWith('/MNavLinks.vue') ? MNavLinks : stub),
  })
  try {
    app.mount('#app')
    await vue.nextTick()
    assert.equal(firstOutline.length, 1, 'The first outline scan must include the category heading')
    assert.equal(firstOutline[0].textContent.trim(), '关注博客')
    assert.equal(firstOutline[0].id, '关注博客')
  } finally {
    app.unmount()
    dom.window.close()
  }
})
