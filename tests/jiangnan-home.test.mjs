import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import test from 'node:test'

const require = createRequire(import.meta.url)
const vue = require('vue')
const { renderToString } = require('vue/server-renderer')
const { parse, compileScript } = require('vue/compiler-sfc')
const { transformWithEsbuild } = createRequire(require.resolve('vitepress/package.json'))('vite')

const homeDir = new URL('../docs/.vitepress/theme/components/jiangnan-home/', import.meta.url)
const portalDir = new URL('../docs/.vitepress/theme/components/home-portal/', import.meta.url)
const themeDir = new URL('../docs/.vitepress/theme/', import.meta.url)
const pluginsDir = new URL('../docs/.vitepress/plugins/', import.meta.url)

async function compileSfc(fileUrl, idName, imports) {
  const source = await readFile(fileUrl, 'utf8')
  const { descriptor } = parse(source)
  const script = compileScript(descriptor, {
    id: `ssr-${idName}`,
    inlineTemplate: true,
    templateOptions: { ssr: true },
  }).content
  const { code } = await transformWithEsbuild(script, `${idName}.ts`, {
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
      throw new Error(`Unexpected SSR import in ${idName}: ${id}`)
    },
  })
  return { component: module.exports.default, source }
}

test('Jiangnan homepage WebP desktop and mobile assets exist and stay within size budget', async () => {
  const scenesSource = await readFile(new URL('scenes.ts', homeDir), 'utf8')
  const imports = [...scenesSource.matchAll(/from\s+'(\.\/assets\/[^']+\.webp)'/g)].map((m) => m[1])
  assert.equal(imports.length, 6, 'Expected 3 desktop + 3 mobile WebP scene assets')
  for (const relPath of imports) {
    const info = await stat(new URL(relPath, homeDir))
    const budget = relPath.includes('-mobile.webp') ? 65_000 : 140_000
    assert.ok(
      info.size > 5_000 && info.size < budget,
      `${relPath} size ${info.size} exceeded budget ${budget}`,
    )
  }
})

test('JiangnanHome SSR emits inline LQIP and high-priority hero img without browser globals', async () => {
  const scenesRaw = await readFile(new URL('scenes.ts', homeDir), 'utf8')
  const scenesCode = (
    await transformWithEsbuild(scenesRaw, 'scenes.ts', {
      loader: 'ts',
      format: 'cjs',
    })
  ).code
  const scenesModule = { exports: {} }
  vm.runInNewContext(scenesCode, {
    module: scenesModule,
    exports: scenesModule.exports,
    require(id) {
      if (id.endsWith('.webp')) return `/assets/${id.split('/').pop()}`
      throw new Error(`Unexpected import in scenes.ts: ${id}`)
    },
  })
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
  const imageCacheStub = {
    loadSceneImage: async () => {
      throw new Error('Should not load images during SSR')
    },
    registerLoadedImage: () => {},
  }

  const { component: TitleComp, source: titleSource } = await compileSfc(
    new URL('WaterShaderTitle.vue', homeDir),
    'WaterShaderTitle',
    {
      './scenes': scenes,
      './imageCache': imageCacheStub,
      './useRainTransition': transitionStub,
    },
  )
  const { component: HaloComp, source: haloSource } = await compileSfc(
    new URL('TeaHaloOrbit.vue', homeDir),
    'TeaHaloOrbit',
    {
      vitepress: vitepressStub,
      './useRainTransition': transitionStub,
    },
  )
  const { component: BackdropComp, source: backdropSource } = await compileSfc(
    new URL('RainBackdropCanvas.vue', homeDir),
    'RainBackdropCanvas',
    {
      './scenes': scenes,
      './imageCache': imageCacheStub,
      './useRainTransition': transitionStub,
    },
  )
  const { component: RippleComp, source: rippleSource } = await compileSfc(
    new URL('WaterRippleOverlay.vue', homeDir),
    'WaterRippleOverlay',
    {
      './useRainTransition': transitionStub,
    },
  )
  const { component: RainLayerComp, source: rainLayerSource } = await compileSfc(
    new URL('AmbientRainLayer.vue', homeDir),
    'AmbientRainLayer',
    {
      './useRainTransition': transitionStub,
    },
  )
  const { component: HomeComp, source: homeSource } = await compileSfc(
    new URL('JiangnanHome.vue', homeDir),
    'JiangnanHome',
    {
      vitepress: vitepressStub,
      './RainBackdropCanvas.vue': BackdropComp,
      './AmbientRainLayer.vue': RainLayerComp,
      './WaterRippleOverlay.vue': RippleComp,
      './WaterShaderTitle.vue': TitleComp,
      './TeaHaloOrbit.vue': HaloComp,
      './scenes': scenes,
      './useRainTransition': transitionStub,
    },
  )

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
  // P0: SSR emits inline LQIP and high-priority responsive hero <img> immediately in initial HTML
  assert.match(html, /data:image\/webp;base64,/)
  assert.match(html, /fetchpriority="high"/)
  assert.match(html, /scene-pavilion-mobile\.webp 768w/)
  assert.doesNotMatch(html, /jn-scene-pill/)

  // P1 + Plan B contracts
  assert.match(homeSource, /SCENE_HOLD_MS/)
  assert.match(homeSource, /clearRotationTimer/)
  assert.match(backdropSource, /scheduleNextScenePreload/)
  assert.match(backdropSource, /registerLoadedImage/)
  assert.match(titleSource, /scheduleShaderInit/)
  assert.match(titleSource, /loadSceneImage/)
  assert.match(rippleSource, /ensureWebGL/)
  assert.match(rainLayerSource, /is-visible/)
  assert.match(haloSource, /prefers-reduced-motion/)

  const visitorSource = await readFile(new URL('components/MNavVisitor.vue', themeDir), 'utf8')
  assert.match(visitorSource, /afterPageReady/)
  assert.match(visitorSource, /fetchpriority="low"/)

  const themeIndexSource = await readFile(new URL('index.ts', themeDir), 'utf8')
  assert.match(themeIndexSource, /home-portal-layout/)
  assert.doesNotMatch(themeIndexSource, /BabyPulm/)
})

test('HomePortal SSR renders barebones homepage for guests without leaking Jiangnan assets', async () => {
  const vitepressStub = {
    withBase: (p) => p,
  }
  const sessionStub = {
    siteSession: vue.reactive({ status: 'guest', role: 'guest' }),
    openSiteLogin: () => {},
  }
  const { component: CasePreview } = await compileSfc(
    new URL('components/evolution/CasePreview.vue', themeDir),
    'CasePreview',
    { vitepress: vitepressStub },
  )
  const homeContent = await import('../docs/.vitepress/theme/components/evolution/content.mjs')
  const { component: BareComp } = await compileSfc(
    new URL('BarebonesHome.vue', portalDir),
    'BarebonesHome',
    {
      vitepress: vitepressStub,
      '../../composables/useSiteSession': sessionStub,
      '../evolution/CasePreview.vue': CasePreview,
      '../evolution/content.mjs': homeContent,
    },
  )
  const { component: OverlayComp, source: overlaySource } = await compileSfc(
    new URL('HomeRevealOverlay.vue', portalDir),
    'HomeRevealOverlay',
    {},
  )
  const { component: PortalComp, source: portalSource } = await compileSfc(
    new URL('HomePortal.vue', portalDir),
    'HomePortal',
    {
      '../../composables/useSiteSession': sessionStub,
      './BarebonesHome.vue': BareComp,
      './HomeRevealOverlay.vue': OverlayComp,
    },
  )

  const app = vue.createSSRApp(PortalComp)
  const errors = []
  app.config.errorHandler = (error) => errors.push(error)
  const html = await renderToString(app)

  assert.deepEqual(errors, [])
  assert.match(html, /data-home-mode="barebones"/)
  assert.match(html, /登录，回到自己的烟雨茶室/)
  assert.match(html, /把每一次深坑/)
  assert.match(html, /\/works\//)
  assert.doesNotMatch(html, /scene-pavilion/)
  assert.doesNotMatch(html, /jn-backdrop/)
  assert.doesNotMatch(html, /portal-review-dock/)

  assert.match(portalSource, /import\('\.\.\/jiangnan-home\/JiangnanHome\.vue'\)/)
  assert.match(portalSource, /pickRandomRevealVariant/)
  assert.doesNotMatch(portalSource, /portal-review-dock/)
  assert.doesNotMatch(portalSource, /localDemoAuthed/)
  assert.match(overlaySource, /variant === 'water'/)
  assert.match(overlaySource, /wakeup-lid/)
  assert.doesNotMatch(overlaySource, /tech-dial/)
  assert.doesNotMatch(overlaySource, /door-stage/)
})

test('optimizeHead strips eager Inter font preload while preserving deferPagefind', async () => {
  const deferRaw = await readFile(new URL('defer-pagefind.ts', pluginsDir), 'utf8')
  const deferCode = (await transformWithEsbuild(deferRaw, 'defer-pagefind.ts', { loader: 'ts', format: 'cjs' })).code
  const deferMod = { exports: {} }
  vm.runInNewContext(deferCode, { module: deferMod, exports: deferMod.exports })

  const optRaw = await readFile(new URL('optimize-head.ts', pluginsDir), 'utf8')
  const optCode = (await transformWithEsbuild(optRaw, 'optimize-head.ts', { loader: 'ts', format: 'cjs' })).code
  const optMod = { exports: {} }
  vm.runInNewContext(optCode, {
    module: optMod,
    exports: optMod.exports,
    require(id) {
      if (id === './defer-pagefind') return deferMod.exports
      throw new Error(`Unexpected import: ${id}`)
    },
  })

  const sample =
    '<head><link rel="preload" href="/assets/inter-roman-latin.Di8DUHzh.woff2" as="font" type="font/woff2" crossorigin=""><link rel="preload stylesheet" href="/assets/style.abc.css" as="style"></head>'
  const out = optMod.exports.optimizeHead(sample)
  assert.doesNotMatch(out, /inter-roman-latin/)
  assert.match(out, /style\.abc\.css/)
})
