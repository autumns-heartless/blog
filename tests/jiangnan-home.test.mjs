import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import test from 'node:test'

const require = createRequire(import.meta.url)
const vue = require('vue')
const { renderToString } = require('vue/server-renderer')
const { parse, compileScript } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

const homeDir = new URL('../docs/.vitepress/theme/components/jiangnan-home/', import.meta.url)

async function compileSfc(fileName, imports) {
  const source = await readFile(new URL(fileName, homeDir), 'utf8')
  const { descriptor } = parse(source)
  const script = compileScript(descriptor, {
    id: `ssr-${fileName}`,
    inlineTemplate: true,
    templateOptions: { ssr: true },
  }).content
  const { code } = await transformWithEsbuild(script, `${fileName}.ts`, {
    loader: 'ts',
    format: 'cjs',
  })
  const module = { exports: {} }
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    require(id) {
      if (id === 'vue') return vue
      if (id === 'vue/server-renderer') return require('vue/server-renderer')
      if (Object.hasOwn(imports, id)) return imports[id]
      throw new Error(`Unexpected SSR import in ${fileName}: ${id}`)
    },
  })
  return { component: module.exports.default, source }
}

test('Jiangnan homepage backdrop scene images all exist in docs/public', async () => {
  const scenesSource = await readFile(new URL('scenes.ts', homeDir), 'utf8')
  const matches = [...scenesSource.matchAll(/image:\s*'([^']+)'/g)]
  assert.ok(matches.length >= 3, 'Expected at least 3 Jiangnan scenes')
  for (const [, imagePath] of matches) {
    const publicPath = new URL(`../docs/public${imagePath}`, import.meta.url)
    await access(publicPath)
  }
})

test('WaterShaderTitle, TeaHaloOrbit and JiangnanHome render cleanly during SSR without browser globals or three import', async () => {
  const scenesCode = (
    await transformWithEsbuild(await readFile(new URL('scenes.ts', homeDir), 'utf8'), 'scenes.ts', {
      loader: 'ts',
      format: 'cjs',
    })
  ).code
  const scenesModule = { exports: {} }
  vm.runInNewContext(scenesCode, { module: scenesModule, exports: scenesModule.exports })
  const scenes = scenesModule.exports

  const vitepressStub = {
    withBase: (p) => p,
    useRouter: () => ({ go: async () => {} }),
  }
  const transitionStub = {
    prefersReducedMotion: () => true,
    supportsViewTransition: () => false,
    navigateWithRainTransition: async () => {},
  }

  const { component: TitleComp, source: titleSource } = await compileSfc('WaterShaderTitle.vue', {
    vitepress: vitepressStub,
    './useRainTransition': transitionStub,
  })
  const { component: HaloComp, source: haloSource } = await compileSfc('TeaHaloOrbit.vue', {
    vitepress: vitepressStub,
    './useRainTransition': transitionStub,
  })
  const { component: BackdropComp, source: backdropSource } = await compileSfc(
    'RainBackdropCanvas.vue',
    {
      vitepress: vitepressStub,
      './useRainTransition': transitionStub,
    },
  )
  const { component: RippleComp, source: rippleSource } = await compileSfc(
    'WaterRippleOverlay.vue',
    {
      './useRainTransition': transitionStub,
    },
  )
  const { component: RainLayerComp, source: rainLayerSource } = await compileSfc(
    'AmbientRainLayer.vue',
    {
      './useRainTransition': transitionStub,
    },
  )
  const { component: HomeComp, source: homeSource } = await compileSfc('JiangnanHome.vue', {
    vitepress: vitepressStub,
    './RainBackdropCanvas.vue': BackdropComp,
    './AmbientRainLayer.vue': RainLayerComp,
    './WaterRippleOverlay.vue': RippleComp,
    './WaterShaderTitle.vue': TitleComp,
    './TeaHaloOrbit.vue': HaloComp,
    './scenes': scenes,
    './useRainTransition': transitionStub,
  })

  const app = vue.createSSRApp(HomeComp)
  app.component('ClientOnly', { setup: () => () => null })
  const errors = []
  const warnings = []
  app.config.errorHandler = (error) => errors.push(error)
  app.config.warnHandler = (warning) => warnings.push(warning)

  const html = await renderToString(app)
  assert.deepEqual(errors, [])
  assert.deepEqual(warnings, [])
  assert.match(html, /秋天没有心/)
  assert.match(html, /烟雨煮茶，静听流年/)
  assert.match(html, /雨窗新录/)
  assert.match(html, /今日茶席/)
  assert.match(html, /AI 构建优化实践指南/)
  // Automatic scene rotation replaces manual scene switcher buttons
  assert.doesNotMatch(html, /jn-scene-pill/)
  assert.match(homeSource, /SCENE_HOLD_MS/)
  assert.match(homeSource, /SCENE_TRANSITION_MS/)
  assert.match(homeSource, /clearRotationTimer/)
  assert.match(backdropSource, /data-effect/)
  assert.match(backdropSource, /plus-lighter/)
  assert.match(rainLayerSource, /visibilitychange/)
  assert.match(rainLayerSource, /ellipse/)

  // Verify lifecycle pause & resource cleanup safeguards exist
  assert.match(titleSource, /visibilitychange/)
  assert.match(titleSource, /deleteProgram/)
  assert.match(titleSource, /FRAGMENT_SHADER/)
  assert.match(backdropSource, /visibilitychange/)
  assert.match(backdropSource, /deleteTexture/)
  assert.match(rippleSource, /visibilitychange/)
  assert.match(haloSource, /prefers-reduced-motion/)
})
