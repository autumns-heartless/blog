import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import test from 'node:test'

const require = createRequire(import.meta.url)
const vue = require('vue')
const { renderToString } = require('vue/server-renderer')
const { parse, compileScript } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

for (const name of ['BackTop', 'Firework', 'Confetti']) {
  test(`${name} renders on the server without browser globals or side effects`, async () => {
    const source = await readFile(
      new URL(`../docs/.vitepress/theme/components/${name}.vue`, import.meta.url),
      'utf8',
    )
    const { descriptor } = parse(source)
    const script = compileScript(descriptor, {
      id: `ssr-${name}`,
      inlineTemplate: true,
      templateOptions: { ssr: true },
    }).content
    const { code } = await transformWithEsbuild(script, `${name}.ts`, {
      loader: 'ts',
      format: 'cjs',
    })
    let confettiCalls = 0
    const module = { exports: {} }
    vm.runInNewContext(code, {
      module,
      exports: module.exports,
      require: (id) => {
        if (id === 'vue') return vue
        if (id === 'vue/server-renderer') return require('vue/server-renderer')
        if (id === 'vitepress') {
          return {
            useData: () => ({
              isDark: vue.ref(false),
              theme: vue.ref({ website: { showFirework: true } }),
            }),
          }
        }
        if (id === '../utils') return { throttle: (fn) => fn }
        if (id === '../utils/functions') return { getRandomInt: () => 0 }
        if (id === 'canvas-confetti')
          return () => {
            confettiCalls++
          }
        throw new Error(`Unexpected import: ${id}`)
      },
    })
    const app = vue.createSSRApp(module.exports.default)
    const errors = []
    const warnings = []
    app.config.errorHandler = (error) => errors.push(error)
    app.config.warnHandler = (warning) => warnings.push(warning)
    const html = await renderToString(app)
    assert.deepEqual(errors, [])
    assert.deepEqual(warnings, [])
    assert.equal(confettiCalls, 0)
    assert.equal(typeof html, 'string')
    if (name === 'Firework') {
      assert.match(html, /id="mainCanvas"/)
      assert.match(html, /title="开启炮竹声"/)
    }
  })
}

test('Office preview components only mount in the browser', async () => {
  const shell = await readFile(
    new URL('../docs/other/pcInstall/company.md', import.meta.url),
    'utf8',
  )
  assert.match(shell, /<PrivateArticle article="other\/pcInstall\/company.md"/)
  assert.doesNotMatch(shell, /VueOffice|\/excel\//)
  const source = await readFile(
    new URL('../.private/private-articles/source/other/pcInstall/company.md', import.meta.url),
    'utf8',
  )
  const views = [...source.matchAll(/<VueOffice(?:Excel|Docx)\b[^>]*\/>/g)]
  assert.equal(views.length, 5)
  for (const [view] of views) assert.ok(source.includes(`<ClientOnly>${view}</ClientOnly>`))
})

test('DeepSeek PDF keeps its layout and never imports the browser PDF package during SSR', async () => {
  const markdown = await readFile(
    new URL('../docs/other/deepseek/index.md', import.meta.url),
    'utf8',
  )
  assert.match(markdown, /defineAsyncComponent\(\(\) => import\('@vue-office\/pdf'\)\)/)
  assert.doesNotMatch(markdown, /import VueOfficePdf from/)
  const script = markdown.match(/<script setup>([\s\S]*?)<\/script>/)?.[1]
  const preview = markdown.match(/<ClientOnly>([\s\S]*?)<\/ClientOnly>/)?.[0]
  assert.ok(script)
  assert.ok(preview)
  assert.match(preview, /src="\/pdf\/DeepSeek R1 本地部署.pdf"/)
  assert.match(preview, /style="height: 100vh"/)
  assert.match(preview, /class="w-\[calc\(100%_-_40px\)\] ml-\[40px\] my-\[30px\]"/)
  assert.match(markdown, /mix-blend-mode: difference/)
  const { descriptor } = parse(
    '<script setup>' + script + '</script><template>' + preview + '</template>',
  )
  const compiled = compileScript(descriptor, {
    id: 'deepseek-pdf',
    inlineTemplate: true,
    templateOptions: { ssr: true },
  }).content
  const { code } = await transformWithEsbuild(compiled, 'DeepSeekPdf.ts', {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  let pdfImports = 0
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require(id) {
      if (id === 'vue') return vue
      if (id === 'vue/server-renderer') return require(id)
      if (id === '@vue-office/pdf') {
        pdfImports++
        throw new Error('Browser PDF must not load during SSR')
      }
      throw new Error('Unexpected import: ' + id)
    },
  })
  const app = vue.createSSRApp(module.exports.default)
  // VitePress ClientOnly does not invoke its default slot on the server.
  app.component('ClientOnly', { setup: () => () => null })
  const errors = []
  app.config.errorHandler = (error) => errors.push(error)
  await renderToString(app)
  assert.equal(pdfImports, 0)
  assert.deepEqual(errors, [])
})
