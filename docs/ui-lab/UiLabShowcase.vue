<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { LAB_AURA_PRESETS, LAB_CATALOG } from './lab-catalog'
import UiLabMissingEffects from './UiLabMissingEffects.vue'
import UiLabRulesVault from './UiLabRulesVault.vue'

// Ambient aura switcher (夏夏 16 种浮光 UI)
const auraId = ref<(typeof LAB_AURA_PRESETS)[number]['id']>('gold')
const activeAura = computed(
  () => LAB_AURA_PRESETS.find((p) => p.id === auraId.value) || LAB_AURA_PRESETS[0],
)

// Sticky sub-nav + scroll-shrinking header state (BeiYu 北煜)
const activeAct = ref<'act-1' | 'act-2' | 'act-3' | 'act-4' | 'act-extra' | 'act-5' | 'act-6'>(
  'act-1',
)
const isRibbonCompact = ref(false)

function jumpToAct(id: typeof activeAct.value) {
  activeAct.value = id
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function handleScroll() {
  const y = window.scrollY
  if (!isRibbonCompact.value && y >= 240) isRibbonCompact.value = true
  else if (isRibbonCompact.value && y <= 180) isRibbonCompact.value = false
  const ids: Array<typeof activeAct.value> = [
    'act-1',
    'act-2',
    'act-3',
    'act-4',
    'act-extra',
    'act-5',
    'act-6',
  ]
  let current: typeof activeAct.value = 'act-1'
  for (const id of ids) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= 180) {
      current = id
    }
  }
  activeAct.value = current
}

// 03. 3D Tilt + Specular Glare
const tiltStyle = ref<Record<string, string>>({})
function onTiltMove(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  const rx = (0.5 - y) * 11
  const ry = (x - 0.5) * 11
  tiltStyle.value = {
    transform: `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
    '--gx': `${(x * 100).toFixed(1)}%`,
    '--gy': `${(y * 100).toFixed(1)}%`,
  }
}
function onTiltLeave() {
  tiltStyle.value = { transform: 'rotateX(0deg) rotateY(0deg)' }
}

// 06. Multi-layer Parallax
const px = ref(0)
const py = ref(0)
function onParallaxMove(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  px.value = ((e.clientX - r.left) / r.width - 0.5) * 2
  py.value = ((e.clientY - r.top) / r.height - 0.5) * 2
}
function onParallaxLeave() {
  px.value = 0
  py.value = 0
}

// 07. Linked Bento focus
const bentoFocus = ref<'design' | 'motion' | 'perf' | null>(null)

// 08. Arc Focus Carousel
const arcSlides = [
  { tag: '01', title: '江南烟雨茶室', sub: '水墨沉浸首屏' },
  { tag: '02', title: '药水河工程案', sub: '地图巡检离线架构' },
  { tag: '03', title: '宣纸黑漆鎏金', sub: '昼夜统一视觉体系' },
  { tag: '04', title: '灵感漂流海洋', sub: '月光深海与标本柜' },
  { tag: '05', title: '黑胶动态岛', sub: '全站跨页不断播' },
]
const arcIndex = ref(2)
function stepArc(dir: number) {
  arcIndex.value = (arcIndex.value + dir + arcSlides.length) % arcSlides.length
}
function arcOffset(idx: number) {
  const n = arcSlides.length
  let diff = idx - arcIndex.value
  if (diff > n / 2) diff -= n
  if (diff < -n / 2) diff += n
  return diff
}

// 09. Card Stack Shuffle
const stackCards = [
  { id: '01', title: '先立视觉规范，再写动效', desc: '告别盲目堆特效和廉价紫蓝渐变。' },
  { id: '02', title: '名字叫对了，AI 才做得对', desc: '把“滑过去好看点”换成“鼠标追踪聚光灯”。' },
  { id: '03', title: '克制本身就是高级感', desc: '一页只亮一个主角，其余安静退后。' },
]
const stackTop = ref(0)
const stackFlying = ref(false)
let stackTimer = 0
function nextStack() {
  if (stackFlying.value) return
  stackFlying.value = true
  window.clearTimeout(stackTimer)
  stackTimer = window.setTimeout(() => {
    stackTop.value = (stackTop.value + 1) % stackCards.length
    stackFlying.value = false
  }, 220)
}
function stackDepth(idx: number) {
  return (idx - stackTop.value + stackCards.length) % stackCards.length
}

// 10. Clip-path Curtain Reveal
const curtainClosed = ref(false)
let curtainTimer = 0
function replayCurtain() {
  curtainClosed.value = true
  window.clearTimeout(curtainTimer)
  curtainTimer = window.setTimeout(() => {
    curtainClosed.value = false
  }, 60)
}

// 11. Horizontal Rail
const railRef = ref<HTMLElement | null>(null)
function scrollRail(dir: number) {
  railRef.value?.scrollBy({ left: dir * 240, behavior: 'smooth' })
}

// 13. Sticky Step Narrative
const narrativeSteps = [
  {
    step: '01',
    title: '定义结构与目标',
    desc: '先确定读者打开页面要完成什么任务，不因“能做”硬堆功能。',
    metric: '信息动线',
    badge: '结构优先',
  },
  {
    step: '02',
    title: '固化昼夜色彩与字阶',
    desc: '用宣纸鎏金与黑漆鎏金两套 Token 锁死层次与对比度。',
    metric: '对比度 AA+',
    badge: '规范打底',
  },
  {
    step: '03',
    title: '用准确动效补齐手感',
    desc: '用弹簧曲线、状态融合和柔滑过渡让眼睛自然跟上每一步变化。',
    metric: '180–260ms',
    badge: '克制收尾',
  },
]
const activeNarrative = ref(0)

// 14. Dynamic Island Staggered Morph
const islandOpen = ref(false)

// 15. Liquid Gooey Morph
const liquidOpen = ref(false)

// 16. Jelly Bounce + In-place Status Morph
const morphState = ref<'idle' | 'working' | 'done'>('idle')
const jellyPop = ref(false)
let morphTimer = 0
function runMorphAction() {
  if (morphState.value === 'working') return
  jellyPop.value = false
  requestAnimationFrame(() => {
    jellyPop.value = true
  })
  morphState.value = 'working'
  window.clearTimeout(morphTimer)
  morphTimer = window.setTimeout(() => {
    morphState.value = 'done'
    morphTimer = window.setTimeout(() => {
      morphState.value = 'idle'
    }, 1700)
  }, 620)
}

// 17. Spring Slider + Number Roll
const sliderTier = ref<0 | 1 | 2>(1)
const tierValues = [18, 23, 6439]
const tierLabels = ['参考源数', '实装动效', '博客访客']
const rolledNumber = ref(tierValues[1])
let rollRaf = 0
function selectTier(idx: 0 | 1 | 2) {
  sliderTier.value = idx
  const start = rolledNumber.value
  const target = tierValues[idx]
  const t0 = performance.now()
  window.cancelAnimationFrame(rollRaf)
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / 480)
    const ease = 1 - Math.pow(1 - p, 3)
    rolledNumber.value = Math.round(start + (target - start) * ease)
    if (p < 1) rollRaf = window.requestAnimationFrame(tick)
  }
  rollRaf = window.requestAnimationFrame(tick)
}

// 18. 3D Spatial Fold
const foldOpen = ref(false)

// 19. Particle Dissolve & Reform
const dissolved = ref(false)
const particles = Array.from({ length: 22 }, (_, i) => {
  const angle = (i / 22) * Math.PI * 2 + (i % 3) * 0.18
  const dist = 48 + (i % 5) * 18
  return {
    dx: `${Math.round(Math.cos(angle) * dist)}px`,
    dy: `${Math.round(Math.sin(angle) * dist)}px`,
    delay: `${(i % 6) * 28}ms`,
    size: `${4 + (i % 3) * 2}px`,
  }
})

// 20. Expanding Search Capsule
const searchOpen = ref(false)
const searchDemoText = ref('')
const searchInputRef = ref<HTMLInputElement | null>(null)
function toggleSearchDemo() {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    setTimeout(() => searchInputRef.value?.focus(), 140)
  }
}

// 22. Smooth Route Transition Preview
const routeMode = ref<'smooth' | 'instant'>('smooth')
const routeView = ref(0)
const routeAnimating = ref<'idle' | 'out' | 'in'>('idle')
const routePages = [
  { title: '作品集 · Works', desc: '聚焦展示真实工程项目与离线巡检架构。' },
  { title: '前沿雷达 · Radar', desc: '持续追踪 AI 编程与前端工具链变化。' },
  { title: '交互灵感馆 · UI Lab', desc: '把 18 个高审美灵感沉淀成活体组件库。' },
]
let routeTimer = 0
function switchRoutePreview(next: number) {
  if (next === routeView.value) return
  window.clearTimeout(routeTimer)
  if (routeMode.value === 'instant') {
    routeView.value = next
    routeAnimating.value = 'idle'
    return
  }
  routeAnimating.value = 'out'
  routeTimer = window.setTimeout(() => {
    routeView.value = next
    routeAnimating.value = 'in'
    routeTimer = window.setTimeout(() => {
      routeAnimating.value = 'idle'
    }, 240)
  }, 150)
}

// Act 5: Searchable Term Dictionary + One-click Copy
const dictQuery = ref('')
const copiedId = ref('')
let copiedTimer = 0
const filteredCatalog = computed(() => {
  const q = dictQuery.value.trim().toLowerCase()
  if (!q) return LAB_CATALOG
  return LAB_CATALOG.filter((item) =>
    [item.num, item.name, item.en, item.source, item.actLabel, item.where, item.tip]
      .join(' ')
      .toLowerCase()
      .includes(q),
  )
})
async function copyTerm(item: (typeof LAB_CATALOG)[number]) {
  const text = `${item.name}（${item.en}）`
  try {
    await navigator.clipboard?.writeText(text)
  } catch {
    // fallback ignored
  }
  copiedId.value = item.id
  window.clearTimeout(copiedTimer)
  copiedTimer = window.setTimeout(() => {
    copiedId.value = ''
  }, 1500)
}

// 24. Nested Radius & Translucent Border comparator (Leo 9 details)
const nestOuter = ref(24)
const nestPad = ref(10)
const nestTranslucent = ref(true)
const nestInner = computed(() => Math.max(4, nestOuter.value - nestPad.value))

// 25. Before/After Split Comparison Slider (Leo 10 effects)
const splitPct = ref(52)

// 26. Image Accordion Gallery (Leo 10 effects)
const accordionItems = [
  {
    id: 'a1',
    num: '01',
    title: '宣纸鎏金',
    sub: '暖纸低饱和基底',
    tone: 'linear-gradient(145deg,#f8f5ef,#e7dcc7)',
    darkText: true,
  },
  {
    id: 'a2',
    num: '02',
    title: '黑漆鎏金',
    sub: '温润炭漆微光层',
    tone: 'linear-gradient(145deg,#1a1714,#0a0908)',
    darkText: false,
  },
  {
    id: 'a3',
    num: '03',
    title: '江南烟雨',
    sub: '黛瓦青绿茶室境',
    tone: 'linear-gradient(145deg,#183a3e,#0b191c)',
    darkText: false,
  },
  {
    id: 'a4',
    num: '04',
    title: '深海漂流',
    sub: '月光蓝绿玻璃瓶',
    tone: 'linear-gradient(145deg,#123c54,#050d1a)',
    darkText: false,
  },
  {
    id: 'a5',
    num: '05',
    title: '胡桃展柜',
    sub: '暖光实木标本架',
    tone: 'linear-gradient(145deg,#47301e,#1a1009)',
    darkText: false,
  },
]
const activeAccordion = ref(1)

// 27. Spiral Depth Gallery (Leo 10 effects)
const spiralSlides = [
  { tag: 'S1', title: '聚光灯卡片', sub: '1px 细边框精准亮起' },
  { tag: 'S2', title: '黑胶动态岛', sub: '先宽后高 80ms 错峰' },
  { tag: 'S3', title: '遮罩帷幕展开', sub: '画卷般从左向右揭开' },
  { tag: 'S4', title: '深海呼吸水光', sub: '顶栏取色与微泡上浮' },
  { tag: 'S5', title: '宣纸黑漆双韵', sub: '60-30-10 黄金比例' },
]
const spiralIndex = ref(0)
function stepSpiral(dir: number) {
  spiralIndex.value = (spiralIndex.value + dir + spiralSlides.length) % spiralSlides.length
}
function spiralDepth(idx: number) {
  return (idx - spiralIndex.value + spiralSlides.length) % spiralSlides.length
}

// 28. Magnetic Venom Button (Leo 10 effects)
const magX = ref(0)
const magY = ref(0)
const magBurst = ref(false)
let magTimer = 0
function onMagMove(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  const dx = e.clientX - (r.left + r.width / 2)
  const dy = e.clientY - (r.top + r.height / 2)
  magX.value = Math.max(-22, Math.min(22, dx * 0.32))
  magY.value = Math.max(-14, Math.min(14, dy * 0.32))
}
function onMagLeave() {
  magX.value = 0
  magY.value = 0
}
function triggerMagPulse() {
  magBurst.value = false
  requestAnimationFrame(() => {
    magBurst.value = true
  })
  window.clearTimeout(magTimer)
  magTimer = window.setTimeout(() => {
    magBurst.value = false
  }, 420)
}

// 29. ASCII Kinetic Wave Art (Leo 10 effects)
const asciiPlaying = ref(true)
const asciiPhase = ref(0)
let asciiTimer = 0
const ASCII_RAMP = ' ·:-=+*#%✦'
const asciiLines = computed(() => {
  const rows = 7
  const cols = 34
  const p = asciiPhase.value
  const lines: string[] = []
  for (let y = 0; y < rows; y++) {
    let row = ''
    for (let x = 0; x < cols; x++) {
      const v =
        (Math.sin(x * 0.32 + p) +
          Math.cos(y * 0.65 - p * 0.8) +
          Math.sin((x + y) * 0.22 + p * 0.6)) /
        3
      const idx = Math.min(
        ASCII_RAMP.length - 1,
        Math.max(0, Math.floor(((v + 1) / 2) * ASCII_RAMP.length)),
      )
      row += ASCII_RAMP[idx]
    }
    lines.push(row)
  }
  return lines
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
  if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    asciiTimer = window.setInterval(() => {
      if (asciiPlaying.value) asciiPhase.value += 0.22
    }, 110)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.clearTimeout(stackTimer)
  window.clearTimeout(curtainTimer)
  window.clearTimeout(morphTimer)
  window.clearTimeout(routeTimer)
  window.clearTimeout(copiedTimer)
  window.clearTimeout(magTimer)
  window.clearInterval(asciiTimer)
  window.cancelAnimationFrame(rollRaf)
})
</script>

<template>
  <div
    class="lab-root"
    :style="{
      '--lab-aura-color': activeAura.color,
      '--lab-aura-glow': activeAura.glow,
    }"
  >
    <!-- Hidden SVG gooey filter for 15. Liquid Morph -->
    <svg class="lab-svg-defs" aria-hidden="true">
      <defs>
        <filter id="lab-gooey">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>

    <!-- Floating ambient glow controlled by Aura Switcher -->
    <div class="lab-aura-backdrop" aria-hidden="true"></div>

    <!-- Sticky Exhibition Ribbon (Shrinks smoothly on scroll + Elastic Underline + Edge Fade) -->
    <nav
      class="lab-ribbon"
      :class="{ 'is-compact': isRibbonCompact }"
      aria-label="交互灵感馆展厅导航"
    >
      <div class="ribbon-title-slot">
        <span class="ribbon-dot"></span>
        <strong>{{ isRibbonCompact ? '交互灵感馆 · 46 项全收录' : '全源实景展厅' }}</strong>
      </div>

      <div class="ribbon-tabs-mask">
        <div class="ribbon-tabs" data-elastic-tabs="underline" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="activeAct === 'act-1'"
            @click="jumpToAct('act-1')"
          >
            01 卡片工艺
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeAct === 'act-2'"
            @click="jumpToAct('act-2')"
          >
            02 空间画廊
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeAct === 'act-3'"
            @click="jumpToAct('act-3')"
          >
            03 苹果微交互
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeAct === 'act-4'"
            @click="jumpToAct('act-4')"
          >
            04 导航与氛围
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeAct === 'act-extra'"
            @click="jumpToAct('act-extra')"
          >
            05 全源补全
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeAct === 'act-5'"
            @click="jumpToAct('act-5')"
          >
            06 点菜词典
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeAct === 'act-6'"
            @click="jumpToAct('act-6')"
          >
            07 改前改后与色卡
          </button>
        </div>
      </div>

      <!-- Ambient Aura Switcher (夏夏 16 种浮光 UI) -->
      <div class="aura-switcher" role="group" aria-label="切换浮光氛围色">
        <span class="aura-label">浮光</span>
        <button
          v-for="preset in LAB_AURA_PRESETS"
          :key="preset.id"
          type="button"
          class="aura-dot-btn"
          :class="{ 'is-active': auraId === preset.id }"
          :title="`切换${preset.label}氛围光`"
          :aria-label="`切换${preset.label}氛围光`"
          :aria-pressed="auraId === preset.id"
          @click="auraId = preset.id"
        >
          <i :style="{ backgroundColor: preset.color }"></i>
        </button>
      </div>
    </nav>

    <!-- ==================== ACT 1: CARD CRAFT (7 DEMOS) ==================== -->
    <section id="act-1" class="lab-act">
      <header class="act-head">
        <span class="act-num">ACT 01</span>
        <h2>空间与卡片工艺</h2>
        <p>把阿帅实验室、夏夏与 Elpis 的卡片材质和光影全部融合到博客的双主题体系里。</p>
      </header>

      <div class="lab-grid">
        <!-- 01 Spotlight -->
        <article class="exhibit-card" data-spotlight data-reveal>
          <div class="exhibit-meta">
            <span>01 · 鼠标追踪聚光灯</span>
            <em>已全站落地</em>
          </div>
          <div class="stage">
            <div class="inner-spot-card" data-spotlight>
              <h4>沿着这张卡四周移动光标</h4>
              <p>柔光斑随光标实时漫游，1px 描边只在光斑靠近处精准亮起。</p>
            </div>
          </div>
        </article>

        <!-- 02 Border Beam -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>02 · 动态流光边框</span>
            <em>作品集主卡已用</em>
          </div>
          <div class="stage">
            <div class="beam-frame">
              <div class="beam-core">
                <h4>一页只亮一个主角</h4>
                <p>细微鎏金光束沿圆角边框匀速巡游，用于标记重点推荐项。</p>
              </div>
            </div>
          </div>
        </article>

        <!-- 03 3D Tilt + Specular Glare -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>03 · 3D 立体倾斜 + 镜面高光</span>
            <em>作品集已克制落地</em>
          </div>
          <div class="stage stage-persp">
            <div
              class="tilt-surface"
              :style="tiltStyle"
              @pointermove="onTiltMove"
              @pointerleave="onTiltLeave"
            >
              <span class="tilt-sheen" aria-hidden="true"></span>
              <h4>鼠标移到四角感受景深</h4>
              <p>克制在 5° 以内的俯仰 + 顺光反光，大图封面用着刚刚好。</p>
            </div>
          </div>
        </article>

        <!-- 04 Sibling Focus Dimming -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>04 · 科技悬停对比聚焦</span>
            <em>作品集 / 关于我已用</em>
          </div>
          <div class="stage">
            <div class="dim-trio">
              <div class="dim-box">
                <strong>架构</strong>
                <span>悬停聚焦</span>
              </div>
              <div class="dim-box">
                <strong>动效</strong>
                <span>其余压暗</span>
              </div>
              <div class="dim-box">
                <strong>性能</strong>
                <span>零多余装饰</span>
              </div>
            </div>
          </div>
        </article>

        <!-- 05 Hover Reveal Drawer -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>05 · 悬停内容展开</span>
            <em>展厅实装</em>
          </div>
          <div class="stage">
            <div class="drawer-card">
              <h4>把鼠标放上来展开隐藏细节</h4>
              <span class="drawer-sub">平时保持极简留白，不塞满文字</span>
              <div class="drawer-body">
                <div>
                  <div class="drawer-chips">
                    <span>Vue 3</span>
                    <span>VitePress</span>
                    <span>TypeScript</span>
                    <span>SCSS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- 06 Multi-Layer Parallax -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>06 · 多层景深视差</span>
            <em>展厅实装</em>
          </div>
          <div class="stage">
            <div
              class="parallax-stage"
              @pointermove="onParallaxMove"
              @pointerleave="onParallaxLeave"
            >
              <div
                class="p-layer p-grid"
                :style="{ transform: `translate3d(${px * -8}px, ${py * -6}px, 0)` }"
              ></div>
              <div
                class="p-layer p-orb"
                :style="{ transform: `translate3d(${px * 12}px, ${py * 9}px, 0)` }"
              >
                秋
              </div>
              <div
                class="p-layer p-copy"
                :style="{ transform: `translate3d(${px * 20}px, ${py * 14}px, 0)` }"
              >
                <strong>三层错速位移</strong>
                <span>背景 / 徽章 / 文案分层漂浮</span>
              </div>
            </div>
          </div>
        </article>

        <!-- 07 Interactive Linked Bento (Full Width) -->
        <article class="exhibit-card exhibit-wide" data-reveal>
          <div class="exhibit-meta">
            <span>07 · Bento 联动聚焦网格</span>
            <em>关于我已落地</em>
          </div>
          <div class="stage">
            <div class="mini-bento">
              <div
                class="mb-cell mb-main"
                :class="{ 'is-linked': bentoFocus !== null }"
                @pointerenter="bentoFocus = 'design'"
                @pointerleave="bentoFocus = null"
              >
                <small>联动核心</small>
                <h4>悬停任意一块，关联模块同步呼应</h4>
                <p>
                  {{
                    bentoFocus === 'motion'
                      ? '当前联动：苹果物理弹簧曲线 + 220ms 轻柔过渡'
                      : bentoFocus === 'perf'
                      ? '当前联动：纯 GPU Transform/Opacity，移动端自动降级'
                      : '将大小不一的功能区拼成便当盒，信息主次一眼分明。'
                  }}
                </p>
              </div>
              <div
                class="mb-cell"
                :class="{ 'is-active': bentoFocus === 'motion' }"
                @pointerenter="bentoFocus = 'motion'"
                @pointerleave="bentoFocus = null"
              >
                <small>节奏</small>
                <strong>220ms</strong>
                <span>丝滑不拖沓</span>
              </div>
              <div
                class="mb-cell"
                :class="{ 'is-active': bentoFocus === 'perf' }"
                @pointerenter="bentoFocus = 'perf'"
                @pointerleave="bentoFocus = null"
              >
                <small>底线</small>
                <strong>60fps</strong>
                <span>减弱动画兼容</span>
              </div>
            </div>
          </div>
        </article>

        <!-- 24 Nested Radius & Translucent Border Lab -->
        <article class="exhibit-card exhibit-wide" data-reveal>
          <div class="exhibit-meta">
            <span>24 · 嵌套圆角与透明描边实验室 (Nested Radius)</span>
            <div class="meta-controls">
              <label class="nest-range-label">
                内边距 {{ nestPad }}px
                <input v-model.number="nestPad" type="range" min="4" max="20" step="2" />
              </label>
              <button
                type="button"
                class="lab-mini-btn"
                :class="{ 'is-on': nestTranslucent }"
                @click="nestTranslucent = !nestTranslucent"
              >
                {{ nestTranslucent ? '透明细描边：开' : '生硬实线边' }}
              </button>
            </div>
          </div>
          <div class="stage">
            <div class="nest-compare">
              <div
                class="nest-outer"
                :class="{ 'is-solid': !nestTranslucent }"
                :style="{ borderRadius: `${nestOuter}px`, padding: `${nestPad}px` }"
              >
                <div class="nest-inner" :style="{ borderRadius: `${nestOuter}px` }">
                  <strong>错误：内外同圆角 ({{ nestOuter }}px)</strong>
                  <span>四角拐弯厚度不一致，肉眼隐隐发别扭</span>
                </div>
              </div>
              <div
                class="nest-outer is-good"
                :class="{ 'is-solid': !nestTranslucent }"
                :style="{ borderRadius: `${nestOuter}px`, padding: `${nestPad}px` }"
              >
                <div class="nest-inner" :style="{ borderRadius: `${nestInner}px` }">
                  <strong>
                    正确：内圆角 = {{ nestOuter }} − {{ nestPad }} = {{ nestInner }}px
                  </strong>
                  <span>同心弧线自然贴合，细节质感立刻拉开</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- ==================== ACT 2: GALLERIES & NARRATIVE (6 DEMOS) ==================== -->
    <section id="act-2" class="lab-act">
      <header class="act-head">
        <span class="act-num">ACT 02</span>
        <h2>空间画廊与滚动叙事</h2>
        <p>夏夏 6 种卡片动效与 Leo 9 种整站动效的精华：让画廊、长文复盘与技术栈壁纸活起来。</p>
      </header>

      <div class="lab-grid">
        <!-- 08 Arc Focus Carousel -->
        <article class="exhibit-card exhibit-wide" data-reveal>
          <div class="exhibit-meta">
            <span>08 · 弧形焦点轮播 (Arc Carousel)</span>
            <div class="meta-controls">
              <button type="button" class="lab-mini-btn" @click="stepArc(-1)">← 上一张</button>
              <button type="button" class="lab-mini-btn" @click="stepArc(1)">下一张 →</button>
            </div>
          </div>
          <div class="stage stage-arc">
            <div class="arc-track">
              <button
                v-for="(slide, idx) in arcSlides"
                :key="slide.tag"
                type="button"
                class="arc-card"
                :class="{ 'is-center': arcOffset(idx) === 0 }"
                :style="{
                  transform: `translate3d(${arcOffset(idx) * 148}px, ${
                    Math.abs(arcOffset(idx)) * 18
                  }px, 0) rotate(${arcOffset(idx) * 7}deg) scale(${
                    arcOffset(idx) === 0 ? 1.04 : 0.88
                  })`,
                  opacity: Math.abs(arcOffset(idx)) > 2 ? 0 : 1 - Math.abs(arcOffset(idx)) * 0.24,
                  zIndex: 10 - Math.abs(arcOffset(idx)),
                }"
                @click="arcIndex = idx"
              >
                <small>#{{ slide.tag }}</small>
                <h4>{{ slide.title }}</h4>
                <span>{{ slide.sub }}</span>
              </button>
            </div>
          </div>
        </article>

        <!-- 09 Card Stack Shuffle -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>09 · 层叠洗牌换卡</span>
            <em>关于我已落地</em>
          </div>
          <div class="stage">
            <div
              class="lab-stack"
              role="button"
              tabindex="0"
              aria-label="点击洗牌"
              @click="nextStack"
              @keydown.enter.prevent="nextStack"
            >
              <div
                v-for="(c, idx) in stackCards"
                :key="c.id"
                class="lab-stack-card"
                :class="{ 'is-flying': stackFlying && stackDepth(idx) === 0 }"
                :data-depth="stackDepth(idx)"
              >
                <small>第 {{ c.id }} 张 · 点我洗牌</small>
                <h4>{{ c.title }}</h4>
                <p>{{ c.desc }}</p>
              </div>
            </div>
          </div>
        </article>

        <!-- 10 Clip-path Curtain Reveal -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>10 · 遮罩帷幕展开 (Clip-path)</span>
            <button type="button" class="lab-mini-btn" @click="replayCurtain">重播揭幕</button>
          </div>
          <div class="stage">
            <div class="curtain-box" :class="{ 'is-closed': curtainClosed }">
              <strong>像展开画卷一样揭幕大图</strong>
              <span>已应用到作品详情页首屏主封面</span>
            </div>
          </div>
        </article>

        <!-- 11 Horizontal Rail + Edge Fade -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>11 · 横向轨道 + 边缘渐隐</span>
            <div class="meta-controls">
              <button type="button" class="lab-mini-btn" @click="scrollRail(-1)">←</button>
              <button type="button" class="lab-mini-btn" @click="scrollRail(1)">→</button>
            </div>
          </div>
          <div class="stage">
            <div ref="railRef" class="h-rail">
              <div v-for="n in 6" :key="n" class="h-rail-item">
                <small>STEP 0{{ n }}</small>
                <strong>可横向滑行卡片</strong>
                <span>左右透明渐隐暗示可滚动</span>
              </div>
            </div>
          </div>
        </article>

        <!-- 12 Dual-Row Marquee -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>12 · 双向无缝跑马灯</span>
            <em>关于我已落地</em>
          </div>
          <div class="stage stage-col">
            <div class="lab-marquee">
              <div class="lab-m-track m-left">
                <span
                  v-for="(t, idx) in [
                    'Vue 3',
                    'TypeScript',
                    'VitePress',
                    'SCSS',
                    'Netlify',
                    'Vue 3',
                    'TypeScript',
                    'VitePress',
                    'SCSS',
                    'Netlify',
                  ]"
                  :key="`a-${idx}`"
                >
                  {{ t }}
                </span>
              </div>
            </div>
            <div class="lab-marquee">
              <div class="lab-m-track m-right">
                <span
                  v-for="(t, idx) in [
                    'Spotlight',
                    'Border Beam',
                    'Dynamic Island',
                    'Clip-path',
                    'Spring Curve',
                    'Spotlight',
                    'Border Beam',
                    'Dynamic Island',
                    'Clip-path',
                    'Spring Curve',
                  ]"
                  :key="`b-${idx}`"
                >
                  {{ t }}
                </span>
              </div>
            </div>
          </div>
        </article>

        <!-- 13 Sticky Step Narrative -->
        <article class="exhibit-card exhibit-wide" data-reveal>
          <div class="exhibit-meta">
            <span>13 · 交互式步骤叙事 (Step Narrative)</span>
            <em>点击左侧步骤看右侧舞台演变</em>
          </div>
          <div class="stage">
            <div class="narrative-split">
              <div class="narrative-steps">
                <button
                  v-for="(s, idx) in narrativeSteps"
                  :key="s.step"
                  type="button"
                  class="n-step-btn"
                  :class="{ 'is-active': activeNarrative === idx }"
                  @click="activeNarrative = idx"
                >
                  <small>{{ s.step }}</small>
                  <div>
                    <strong>{{ s.title }}</strong>
                    <p>{{ s.desc }}</p>
                  </div>
                </button>
              </div>
              <div class="narrative-visual">
                <span class="nv-badge">{{ narrativeSteps[activeNarrative].badge }}</span>
                <strong class="nv-metric">{{ narrativeSteps[activeNarrative].metric }}</strong>
                <p>{{ narrativeSteps[activeNarrative].desc }}</p>
              </div>
            </div>
          </div>
        </article>

        <!-- 25 Before/After Split Comparison Slider -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>25 · 前后对比拖动分割线 (Split Slider)</span>
            <em>拖动中线对比双主题</em>
          </div>
          <div class="stage">
            <div class="split-box">
              <div class="split-layer split-after">
                <span class="split-tag">夜晚 · 黑漆鎏金</span>
                <strong>#0A0908 · 温润炭漆</strong>
                <p>暗色靠逐级提亮拉开层次</p>
              </div>
              <div
                class="split-layer split-before"
                :style="{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }"
              >
                <span class="split-tag">白天 · 宣纸鎏金</span>
                <strong>#F8F5EF · 温润宣纸</strong>
                <p>双色铺稳，一笔鎏金收尾</p>
              </div>
              <div class="split-handle" :style="{ left: `${splitPct}%` }" aria-hidden="true">
                <span>⇄</span>
              </div>
              <input
                v-model.number="splitPct"
                type="range"
                min="8"
                max="92"
                aria-label="左右拖动对比宣纸与黑漆主题"
                class="split-range"
              />
            </div>
          </div>
        </article>

        <!-- 26 Image Accordion Gallery -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>26 · 图片手风琴画廊 (Image Accordion)</span>
            <em>悬停或点击展开</em>
          </div>
          <div class="stage">
            <div class="acc-row">
              <button
                v-for="(item, idx) in accordionItems"
                :key="item.id"
                type="button"
                class="acc-pane"
                :class="{ 'is-open': activeAccordion === idx, 'is-light-text': !item.darkText }"
                :style="{ background: item.tone }"
                @mouseenter="activeAccordion = idx"
                @click="activeAccordion = idx"
              >
                <span class="acc-num">{{ item.num }}</span>
                <div class="acc-copy">
                  <strong>{{ item.title }}</strong>
                  <span>{{ item.sub }}</span>
                </div>
              </button>
            </div>
          </div>
        </article>

        <!-- 27 Spiral Depth Gallery -->
        <article class="exhibit-card exhibit-wide" data-reveal>
          <div class="exhibit-meta">
            <span>27 · 螺旋焦点画廊 (Spiral Gallery)</span>
            <div class="meta-controls">
              <button type="button" class="lab-mini-btn" @click="stepSpiral(-1)">↺ 逆旋</button>
              <button type="button" class="lab-mini-btn" @click="stepSpiral(1)">↻ 顺旋</button>
            </div>
          </div>
          <div class="stage stage-arc">
            <div class="spiral-stage">
              <button
                v-for="(slide, idx) in spiralSlides"
                :key="slide.tag"
                type="button"
                class="spiral-card"
                :class="{ 'is-front': spiralDepth(idx) === 0 }"
                :style="{
                  transform: `translate3d(${(spiralDepth(idx) - 1.4) * 92}px, ${
                    Math.sin(spiralDepth(idx) * 1.15) * 28
                  }px, 0) rotate(${(spiralDepth(idx) - 1) * 6}deg) scale(${
                    1.04 - spiralDepth(idx) * 0.09
                  })`,
                  opacity: 1 - spiralDepth(idx) * 0.17,
                  zIndex: 10 - spiralDepth(idx),
                }"
                @click="spiralIndex = idx"
              >
                <small>{{ slide.tag }}</small>
                <h4>{{ slide.title }}</h4>
                <span>{{ slide.sub }}</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- ==================== ACT 3: APPLE MICRO-INTERACTIONS (7 DEMOS) ==================== -->
    <section id="act-3" class="lab-act">
      <header class="act-head">
        <span class="act-num">ACT 03</span>
        <h2>苹果级微交互工作台</h2>
        <p>来自小红书鹿仔、零号观测站、ScreenBench 与 Emil Kowalski：决定“高级手感”的毫厘细节。</p>
      </header>

      <div class="lab-grid">
        <!-- 14 Dynamic Island -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>14 · 动态岛错峰变形</span>
            <em>黑胶播放器已落地</em>
          </div>
          <div class="stage">
            <div
              class="demo-island"
              :class="{ 'is-open': islandOpen }"
              role="button"
              tabindex="0"
              @click="islandOpen = !islandOpen"
              @keydown.enter.prevent="islandOpen = !islandOpen"
            >
              <div class="di-head">
                <span class="di-disc"></span>
                <span>{{ islandOpen ? '先变宽，80ms 后再变高' : '点我体验动态岛' }}</span>
              </div>
              <div class="di-body">
                <p>收起时顺序反转：先降高度，70ms 后再收窄宽度。</p>
                <div class="di-progress"><i></i></div>
              </div>
            </div>
          </div>
        </article>

        <!-- 15 Liquid Gooey Morph -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>15 · 液态融合分裂按钮</span>
            <em>展厅实装</em>
          </div>
          <div class="stage">
            <div class="goo-wrap" :class="{ 'is-open': liquidOpen }">
              <button type="button" class="goo-sub s1" title="灵感">灵</button>
              <button type="button" class="goo-sub s2" title="收藏">藏</button>
              <button
                type="button"
                class="goo-main"
                aria-label="展开液态融合菜单"
                @click="liquidOpen = !liquidOpen"
              >
                +
              </button>
            </div>
          </div>
        </article>

        <!-- 16 Jelly Bounce + In-place Morph -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>16 · 弹性果冻 + 状态融合</span>
            <em>关于我已落地</em>
          </div>
          <div class="stage">
            <button
              type="button"
              class="morph-action-btn"
              :class="[`is-${morphState}`, { 'is-pop': jellyPop }]"
              @click="runMorphAction"
            >
              <span v-if="morphState === 'idle'">点击发布版本</span>
              <span v-else-if="morphState === 'working'">正在打包验证…</span>
              <span v-else>已成功上线 ✓</span>
            </button>
          </div>
        </article>

        <!-- 17 Spring Slider + Number Roll -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>17 · 弹簧滑块 + 数字滚动</span>
            <em>关于我已落地</em>
          </div>
          <div class="stage stage-col">
            <div class="roll-readout">
              <strong>{{ rolledNumber }}</strong>
              <span>{{ tierLabels[sliderTier] }}</span>
            </div>
            <div class="spring-switch" data-elastic-tabs="pill" role="group">
              <button
                v-for="(label, idx) in tierLabels"
                :key="label"
                type="button"
                :aria-pressed="sliderTier === idx"
                @click="selectTier(idx as 0 | 1 | 2)"
              >
                {{ label }}
              </button>
            </div>
          </div>
        </article>

        <!-- 18 3D Spatial Fold -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>18 · 3D 空间折纸展开</span>
            <button type="button" class="lab-mini-btn" @click="foldOpen = !foldOpen">
              {{ foldOpen ? '合上折纸' : '翻开折纸' }}
            </button>
          </div>
          <div class="stage stage-persp">
            <div class="fold-card" :class="{ 'is-open': foldOpen }" @click="foldOpen = !foldOpen">
              <div class="fold-top">
                <small>折纸上半页</small>
                <strong>点击沿中轴翻开详情</strong>
              </div>
              <div class="fold-bottom">
                <p>折痕投影随展开过程自然淡去，收起时呈现立体阴影。</p>
              </div>
            </div>
          </div>
        </article>

        <!-- 19 Particle Dissolve & Reform -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>19 · 粒子消散与聚回</span>
            <button type="button" class="lab-mini-btn" @click="dissolved = !dissolved">
              {{ dissolved ? '撤销并聚回' : '点我消散' }}
            </button>
          </div>
          <div class="stage">
            <div class="particle-stage" :class="{ 'is-gone': dissolved }">
              <div class="particle-card" @click="dissolved = true">
                <strong>一条临时草稿</strong>
                <span>点我化成粒子散开</span>
              </div>
              <span
                v-for="(p, i) in particles"
                :key="i"
                class="p-dot"
                :style="{
                  '--dx': p.dx,
                  '--dy': p.dy,
                  '--dly': p.delay,
                  width: p.size,
                  height: p.size,
                }"
              ></span>
            </div>
          </div>
        </article>

        <!-- 20 Expanding Search Pill -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>20 · 搜索展开胶囊 (Search Expand)</span>
            <em>BeiYu 北煜</em>
          </div>
          <div class="stage">
            <div class="expand-search" :class="{ 'is-open': searchOpen }">
              <button
                type="button"
                class="es-icon-btn"
                aria-label="展开或收起搜索框"
                @click="toggleSearchDemo"
              >
                ⌕
              </button>
              <input
                ref="searchInputRef"
                v-model="searchDemoText"
                type="search"
                placeholder="输入关键词试试搜索胶囊…"
              />
              <button v-if="searchOpen" type="button" class="es-close" @click="searchOpen = false">
                收起
              </button>
            </div>
          </div>
        </article>

        <!-- 28 Magnetic Venom Button -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>28 · 磁力毒液吸附按钮 (Magnetic Venom)</span>
            <em>光标靠近触发吸附</em>
          </div>
          <div class="stage" @pointermove="onMagMove" @pointerleave="onMagLeave">
            <button
              type="button"
              class="venom-btn"
              :class="{ 'is-burst': magBurst }"
              :style="{ transform: `translate3d(${magX.toFixed(1)}px, ${magY.toFixed(1)}px, 0)` }"
              @click="triggerMagPulse"
            >
              <span class="venom-glow" aria-hidden="true"></span>
              <span>靠近吸附 · 点击释放脉冲</span>
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- ==================== ACT 4: NAV, TRANSITIONS & ATMOSPHERE (3 DEMOS) ==================== -->
    <section id="act-4" class="lab-act">
      <header class="act-head">
        <span class="act-num">ACT 04</span>
        <h2>顶栏、转场与呼吸氛围</h2>
        <p>让整站“像同一个产品”的关键粘合剂：切换路线丝滑、顶栏融入背景、光影柔和呼吸。</p>
      </header>

      <div class="lab-grid">
        <!-- 22 Smooth Route Transition Comparison -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>21 & 22 · 弹性导航 + 页面切换缓冲对比</span>
            <div class="meta-controls">
              <button
                type="button"
                class="lab-mini-btn"
                :class="{ 'is-on': routeMode === 'smooth' }"
                @click="routeMode = 'smooth'"
              >
                柔滑缓冲
              </button>
              <button
                type="button"
                class="lab-mini-btn"
                :class="{ 'is-on': routeMode === 'instant' }"
                @click="routeMode = 'instant'"
              >
                直接硬切
              </button>
            </div>
          </div>
          <div class="stage stage-col">
            <div class="route-box">
              <span
                class="route-beam"
                :class="{ 'is-run': routeAnimating === 'out', 'is-end': routeAnimating === 'in' }"
              ></span>
              <div class="route-body" :class="`is-${routeAnimating}`">
                <strong>{{ routePages[routeView].title }}</strong>
                <p>{{ routePages[routeView].desc }}</p>
              </div>
            </div>
            <div class="route-tabs" data-elastic-tabs="underline">
              <button
                v-for="(p, idx) in routePages"
                :key="p.title"
                type="button"
                :aria-selected="routeView === idx"
                @click="switchRoutePreview(idx)"
              >
                {{ p.title.split(' · ')[0] }}
              </button>
            </div>
          </div>
        </article>

        <!-- 23 Living Ocean Atmosphere -->
        <article class="exhibit-card" data-reveal>
          <div class="exhibit-meta">
            <span>23 · 顶栏取色 + 呼吸水光氛围</span>
            <em>灵感海洋已落地</em>
          </div>
          <div class="stage">
            <div class="mini-ocean">
              <div class="mo-nav">
                <span>秋天没有心</span>
                <em>顶栏深海取色融合</em>
              </div>
              <span class="mo-ray r1"></span>
              <span class="mo-ray r2"></span>
              <span class="mo-bubble" style="left: 24%; animation-delay: -1s"></span>
              <span class="mo-bubble" style="left: 56%; animation-delay: -3.5s"></span>
              <span class="mo-bubble" style="left: 78%; animation-delay: -2.2s"></span>
              <span class="mo-tag">#05 随波轻摇的漂流瓶</span>
            </div>
          </div>
        </article>

        <!-- 29 ASCII Kinetic Art -->
        <article class="exhibit-card exhibit-wide" data-reveal>
          <div class="exhibit-meta">
            <span>29 · ASCII 动态字符矩阵 (ASCII Kinetic Art)</span>
            <button type="button" class="lab-mini-btn" @click="asciiPlaying = !asciiPlaying">
              {{ asciiPlaying ? '暂停律动' : '继续律动' }}
            </button>
          </div>
          <div class="stage">
            <pre class="ascii-field" aria-label="动态 ASCII 字符波浪">{{
              asciiLines.join('\n')
            }}</pre>
          </div>
        </article>
      </div>
    </section>

    <!-- ==================== BONUS ACT: FULL 40-SOURCE COVERAGE (17 DEMOS) ==================== -->
    <UiLabMissingEffects />

    <!-- ==================== ACT 5: SEARCHABLE TERM DICTIONARY ==================== -->
    <section id="act-5" class="lab-act">
      <header class="act-head act-head-row">
        <div>
          <span class="act-num">ACT 05</span>
          <h2>46 项 UI 与动效全量点菜词典</h2>
          <p>以后想把某个效果加到别的页面，点一下「复制术语」直接发我就行。</p>
        </div>
        <label class="dict-search">
          <span>筛选词条</span>
          <input v-model="dictQuery" type="search" placeholder="搜 聚光灯 / 动态岛 / 鹿仔…" />
        </label>
      </header>

      <div class="dict-list">
        <div v-for="item in filteredCatalog" :key="item.id" class="dict-row">
          <div class="dict-main">
            <span class="dict-num">{{ item.num }}</span>
            <div>
              <strong>{{ item.name }}</strong>
              <span class="dict-en">{{ item.en }}</span>
              <p>{{ item.tip }}</p>
            </div>
          </div>
          <div class="dict-meta">
            <span class="dict-src">{{ item.source }}</span>
            <span class="dict-status" :data-status="item.status">{{ item.status }}</span>
            <span class="dict-where">{{ item.where }}</span>
          </div>
          <button
            type="button"
            class="dict-copy-btn"
            :class="{ 'is-copied': copiedId === item.id }"
            @click="copyTerm(item)"
          >
            {{ copiedId === item.id ? '已复制 ✓' : '复制术语' }}
          </button>
        </div>
      </div>
    </section>

    <!-- ==================== ACT 6: DESIGN RULES, 12 PALETTES & 32 SITES ==================== -->
    <UiLabRulesVault />
  </div>
</template>

<style scoped>
.lab-root {
  position: relative;
  color: var(--evo-text);
}

.lab-svg-defs {
  position: absolute;
  width: 0;
  height: 0;
  pointer-events: none;
}

.lab-aura-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 460px;
  pointer-events: none;
  z-index: 0;
  background: radial-gradient(60% 340px at 50% 0%, var(--lab-aura-glow), transparent 72%);
  transition: background 0.45s ease;
}

/* Sticky Ribbon */
.lab-ribbon {
  position: sticky;
  top: calc(var(--vp-nav-height, 64px) + 10px);
  z-index: 30;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 16px;
  margin-bottom: 36px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: color-mix(in srgb, var(--evo-panel) 84%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 12px 30px -16px rgba(0, 0, 0, 0.35);
  transition: padding 0.24s ease, border-color 0.24s ease;
}

.lab-ribbon.is-compact {
  padding: 7px 14px;
  border-color: color-mix(in srgb, var(--lab-aura-color) 42%, transparent);
}

.ribbon-title-slot {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  white-space: nowrap;
}

.ribbon-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--lab-aura-color);
  box-shadow: 0 0 10px var(--lab-aura-color);
}

.ribbon-tabs-mask {
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 18px,
    #000 calc(100% - 18px),
    transparent
  );
  mask-image: linear-gradient(90deg, transparent, #000 18px, #000 calc(100% - 18px), transparent);
}

.ribbon-tabs-mask::-webkit-scrollbar {
  display: none;
}

.ribbon-tabs {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 12px;
}

.ribbon-tabs button {
  min-height: 36px;
  padding: 6px 12px;
  border: 0;
  background: transparent;
  color: var(--evo-muted);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.2s ease;
}

.ribbon-tabs button[aria-selected='true'],
.ribbon-tabs button:hover {
  color: var(--evo-info);
}

.aura-switcher {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

.aura-label {
  font-size: 11.5px;
  color: var(--evo-muted);
}

.aura-dot-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid transparent;
  background: transparent;
  display: grid;
  place-items: center;
  padding: 0;
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.2s ease;
}

.aura-dot-btn i {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: block;
}

.aura-dot-btn.is-active {
  border-color: var(--evo-text);
  transform: scale(1.12);
}

/* Acts */
.lab-act {
  position: relative;
  z-index: 1;
  scroll-margin-top: 136px;
  margin-bottom: 56px;
}

.act-head {
  margin-bottom: 22px;
}

.act-head-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.act-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--evo-info);
  margin-bottom: 6px;
}

.act-head h2 {
  margin: 0;
  font: 500 clamp(24px, 3vw, 32px) / 1.3 var(--evo-serif);
  border: 0;
  padding: 0;
}

.act-head p {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--evo-muted);
}

.lab-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.exhibit-card {
  border: 1px solid var(--evo-line);
  border-radius: 16px;
  background: var(--evo-panel);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.exhibit-wide {
  grid-column: 1 / -1;
}

.exhibit-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 13px;
  font-weight: 600;
}

.exhibit-meta em {
  font-style: normal;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--evo-info);
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--evo-info-soft);
}

.meta-controls {
  display: inline-flex;
  gap: 6px;
}

.lab-mini-btn {
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.lab-mini-btn:hover,
.lab-mini-btn.is-on {
  border-color: var(--evo-info);
  color: var(--evo-info);
}

.stage {
  position: relative;
  min-height: 184px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  padding: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.stage-col {
  flex-direction: column;
  gap: 12px;
}

.stage-persp {
  perspective: 780px;
}

/* 01 Inner Spotlight */
.inner-spot-card {
  width: 100%;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
.inner-spot-card h4 {
  margin: 0 0 6px;
  font-size: 15.5px;
}
.inner-spot-card p {
  margin: 0;
  font-size: 13px;
  color: var(--evo-muted);
  line-height: 1.65;
}

/* 02 Border Beam */
@keyframes labBeamSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.beam-frame {
  position: relative;
  width: 100%;
  border-radius: 12px;
  padding: 1.5px;
  overflow: hidden;
  background: var(--evo-line);
}
.beam-frame::before {
  content: '';
  position: absolute;
  inset: -120%;
  background: conic-gradient(
    from 0deg,
    transparent 285deg,
    var(--evo-info) 330deg,
    var(--evo-accent) 352deg,
    transparent 360deg
  );
  animation: labBeamSpin 3.8s linear infinite;
}
.beam-core {
  position: relative;
  z-index: 1;
  border-radius: 10.5px;
  background: var(--evo-panel);
  padding: 20px;
}
.beam-core h4 {
  margin: 0 0 6px;
  font-size: 15.5px;
}
.beam-core p {
  margin: 0;
  font-size: 13px;
  color: var(--evo-muted);
}

/* 03 3D Tilt */
.tilt-surface {
  position: relative;
  width: 100%;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: linear-gradient(145deg, var(--evo-panel), var(--evo-surface));
  transform-style: preserve-3d;
  transition: transform 0.14s ease-out;
  overflow: hidden;
}
.tilt-sheen {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    220px circle at var(--gx, 50%) var(--gy, 50%),
    rgba(255, 245, 220, 0.2),
    transparent 65%
  );
}
.tilt-surface h4 {
  margin: 0 0 6px;
  font-size: 15.5px;
}
.tilt-surface p {
  margin: 0;
  font-size: 13px;
  color: var(--evo-muted);
}

/* 04 Sibling Focus Dimming */
.dim-trio {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  width: 100%;
}
.dim-box {
  padding: 14px 10px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  text-align: center;
  transition: transform 0.24s ease, opacity 0.24s ease, border-color 0.24s ease;
}
.dim-trio:hover .dim-box:not(:hover) {
  opacity: 0.45;
  transform: scale(0.96);
}
.dim-box:hover {
  transform: translateY(-4px) scale(1.03);
  border-color: var(--evo-info);
}
.dim-box strong {
  display: block;
  font-size: 14px;
}
.dim-box span {
  font-size: 11.5px;
  color: var(--evo-muted);
}

/* 05 Hover Drawer */
.drawer-card {
  width: 100%;
  padding: 18px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  transition: border-color 0.22s ease;
}
.drawer-card:hover {
  border-color: var(--evo-info);
}
.drawer-card h4 {
  margin: 0 0 4px;
  font-size: 15px;
}
.drawer-sub {
  font-size: 12.5px;
  color: var(--evo-muted);
}
.drawer-body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease,
    margin-top 0.25s ease;
}
.drawer-card:hover .drawer-body {
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 12px;
}
.drawer-body > div {
  overflow: hidden;
}
.drawer-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.drawer-chips span {
  font-size: 11.5px;
  padding: 3px 9px;
  border-radius: 5px;
  border: 1px solid var(--evo-line);
  background: var(--evo-info-soft);
  color: var(--evo-info);
}

/* 06 Multi-Layer Parallax */
.parallax-stage {
  position: relative;
  width: 100%;
  height: 148px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.p-layer {
  position: absolute;
  transition: transform 0.14s ease-out;
  pointer-events: none;
}
.p-grid {
  inset: -16px;
  background-image: radial-gradient(var(--evo-line) 1px, transparent 1px);
  background-size: 18px 18px;
}
.p-orb {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: var(--evo-info-soft);
  border: 1px solid var(--evo-info);
  color: var(--evo-info);
  display: grid;
  place-items: center;
  font: 600 24px/1 var(--evo-serif);
  left: 16%;
}
.p-copy {
  right: 12%;
  text-align: right;
}
.p-copy strong {
  display: block;
  font-size: 15px;
}
.p-copy span {
  font-size: 12px;
  color: var(--evo-muted);
}

/* 07 Linked Bento */
.mini-bento {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 12px;
  width: 100%;
}
.mb-cell {
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  transition: border-color 0.22s ease, transform 0.22s ease, background-color 0.22s ease;
}
.mb-cell.is-active,
.mb-cell.is-linked {
  border-color: var(--evo-info);
}
.mb-cell.is-active {
  background: var(--evo-info-soft);
  transform: translateY(-2px);
}
.mb-cell small {
  display: block;
  font-size: 11px;
  color: var(--evo-info);
  margin-bottom: 6px;
}
.mb-cell h4 {
  margin: 0 0 6px;
  font-size: 15px;
}
.mb-cell strong {
  display: block;
  font: 600 24px/1.2 var(--evo-serif);
}
.mb-cell p,
.mb-cell span {
  margin: 0;
  font-size: 12.5px;
  color: var(--evo-muted);
}

/* 08 Arc Carousel */
.stage-arc {
  min-height: 210px;
}
.arc-track {
  position: relative;
  width: 100%;
  height: 160px;
  display: grid;
  place-items: center;
}
.arc-card {
  position: absolute;
  width: 186px;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  text-align: left;
  cursor: pointer;
  box-shadow: 0 14px 28px -16px rgba(0, 0, 0, 0.45);
  transition: transform 0.44s cubic-bezier(0.34, 1.24, 0.64, 1), opacity 0.3s ease,
    border-color 0.24s ease;
}
.arc-card.is-center {
  border-color: var(--evo-info);
}
.arc-card small {
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: var(--evo-info);
}
.arc-card h4 {
  margin: 6px 0 4px;
  font-size: 15px;
}
.arc-card span {
  font-size: 12px;
  color: var(--evo-muted);
}

/* 09 Card Stack */
.lab-stack {
  position: relative;
  width: 250px;
  height: 132px;
  cursor: pointer;
}
.lab-stack-card {
  position: absolute;
  inset: 0;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  box-shadow: 0 12px 24px -12px rgba(0, 0, 0, 0.35);
  transition: transform 0.4s cubic-bezier(0.34, 1.25, 0.64, 1), opacity 0.3s ease;
}
.lab-stack-card[data-depth='0'] {
  z-index: 3;
  transform: translateY(0) scale(1);
  opacity: 1;
  border-color: var(--evo-info);
}
.lab-stack-card[data-depth='1'] {
  z-index: 2;
  transform: translateY(12px) scale(0.94);
  opacity: 0.78;
}
.lab-stack-card[data-depth='2'] {
  z-index: 1;
  transform: translateY(24px) scale(0.88);
  opacity: 0.48;
}
.lab-stack-card.is-flying {
  transform: translateX(110px) rotate(8deg) !important;
  opacity: 0 !important;
}
.lab-stack-card small {
  font-size: 11px;
  color: var(--evo-info);
}
.lab-stack-card h4 {
  margin: 6px 0 4px;
  font-size: 14.5px;
}
.lab-stack-card p {
  margin: 0;
  font-size: 12px;
  color: var(--evo-muted);
}

/* 10 Curtain Reveal */
.curtain-box {
  width: 100%;
  height: 136px;
  border-radius: 10px;
  background: linear-gradient(135deg, #1b2f35 0%, #101d22 52%, #291e14 100%);
  border: 1px solid var(--evo-line);
  color: #f2ece1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  clip-path: inset(0 0 0 0 round 10px);
  transition: clip-path 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.curtain-box.is-closed {
  transition: none;
  clip-path: inset(0 100% 0 0 round 10px);
  transform: scale(1.04);
}
.curtain-box strong {
  font: 500 17px/1.3 var(--evo-serif);
}
.curtain-box span {
  font-size: 12px;
  opacity: 0.78;
}

/* 11 Horizontal Rail */
.h-rail {
  display: flex;
  gap: 12px;
  width: 100%;
  overflow-x: auto;
  padding: 6px 14px;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 20px,
    #000 calc(100% - 20px),
    transparent
  );
  mask-image: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 20px), transparent);
}
.h-rail::-webkit-scrollbar {
  display: none;
}
.h-rail-item {
  flex: 0 0 168px;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
.h-rail-item small {
  display: block;
  font-size: 11px;
  color: var(--evo-info);
}
.h-rail-item strong {
  display: block;
  font-size: 13.5px;
  margin: 4px 0;
}
.h-rail-item span {
  font-size: 11.5px;
  color: var(--evo-muted);
}

/* 12 Marquee */
.lab-marquee {
  width: 100%;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.lab-m-track {
  display: flex;
  gap: 10px;
  width: max-content;
}
.lab-marquee:hover .lab-m-track {
  animation-play-state: paused;
}
.lab-m-track span {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  font-size: 12.5px;
  white-space: nowrap;
}
.m-left {
  animation: labMarqL 18s linear infinite;
}
.m-right {
  animation: labMarqR 20s linear infinite;
}
@keyframes labMarqL {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
@keyframes labMarqR {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}

/* 13 Step Narrative */
.narrative-split {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 16px;
  width: 100%;
}
.narrative-steps {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.n-step-btn {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  text-align: left;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.n-step-btn.is-active {
  border-color: var(--evo-info);
  background: var(--evo-info-soft);
}
.n-step-btn small {
  font-family: ui-monospace, monospace;
  color: var(--evo-info);
  font-weight: 700;
  margin-top: 2px;
}
.n-step-btn strong {
  display: block;
  font-size: 14px;
}
.n-step-btn p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--evo-muted);
  line-height: 1.5;
}
.narrative-visual {
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
}
.nv-badge {
  align-self: flex-start;
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
}
.nv-metric {
  font: 600 30px/1.2 var(--evo-serif);
  color: var(--evo-info);
}
.narrative-visual p {
  margin: 0;
  font-size: 13px;
  color: var(--evo-muted);
  line-height: 1.65;
}

/* 14 Dynamic Island */
.demo-island {
  width: 176px;
  height: 44px;
  border-radius: 24px;
  background: #141210;
  color: #f2ece1;
  border: 1px solid rgba(217, 182, 117, 0.36);
  padding: 10px 14px;
  cursor: pointer;
  overflow: hidden;
  transition: height 0.26s ease 0ms, width 0.3s ease 70ms, border-radius 0.28s ease;
}
.demo-island.is-open {
  width: 288px;
  height: 120px;
  border-radius: 20px;
  transition: width 0.32s cubic-bezier(0.34, 1.25, 0.64, 1) 0ms,
    height 0.34s cubic-bezier(0.34, 1.25, 0.64, 1) 80ms, border-radius 0.28s ease;
}
.di-head {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  white-space: nowrap;
}
.di-disc {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  flex: none;
  background: radial-gradient(circle, #d9b675 0 24%, #25201b 26% 64%, #d9b675 66% 70%, #141210 72%);
  animation: labBeamSpin 4s linear infinite;
}
.di-body {
  margin-top: 12px;
  opacity: 0;
  transition: opacity 0.2s ease;
  font-size: 11.5px;
  color: #aca395;
}
.demo-island.is-open .di-body {
  opacity: 1;
  transition-delay: 130ms;
}
.di-body p {
  margin: 0 0 10px;
}
.di-progress {
  height: 4px;
  border-radius: 99px;
  background: rgba(217, 182, 117, 0.2);
  overflow: hidden;
}
.di-progress i {
  display: block;
  width: 62%;
  height: 100%;
  background: #d9b675;
}

/* 15 Liquid Morph */
.goo-wrap {
  position: relative;
  width: 220px;
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: url(#lab-gooey);
}
.goo-main,
.goo-sub {
  position: absolute;
  border: 0;
  border-radius: 50%;
  background: var(--evo-info);
  color: var(--evo-bg);
  font-weight: 700;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: transform 0.42s cubic-bezier(0.34, 1.38, 0.64, 1);
}
.goo-main {
  width: 46px;
  height: 46px;
  font-size: 20px;
  z-index: 3;
}
.goo-sub {
  width: 38px;
  height: 38px;
  font-size: 13px;
  z-index: 2;
}
.goo-wrap.is-open .goo-main {
  transform: rotate(45deg);
}
.goo-wrap.is-open .goo-sub.s1 {
  transform: translateX(-64px);
}
.goo-wrap.is-open .goo-sub.s2 {
  transform: translateX(64px);
}

/* 16 Jelly + Morph Button */
@keyframes labJelly {
  0% {
    transform: scale(1, 1);
  }
  25% {
    transform: scale(1.09, 0.9);
  }
  55% {
    transform: scale(0.95, 1.06);
  }
  100% {
    transform: scale(1, 1);
  }
}
.morph-action-btn {
  min-width: 170px;
  min-height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid var(--evo-info);
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.24s ease, color 0.24s ease, min-width 0.24s ease;
}
.morph-action-btn.is-pop {
  animation: labJelly 0.42s cubic-bezier(0.34, 1.5, 0.64, 1);
}
.morph-action-btn.is-done {
  background: var(--evo-info);
  color: var(--evo-bg);
}

/* 17 Spring Slider + Roll */
.roll-readout {
  text-align: center;
}
.roll-readout strong {
  display: block;
  font: 700 38px/1.1 ui-monospace, monospace;
  font-variant-numeric: tabular-nums;
  color: var(--evo-info);
}
.roll-readout span {
  font-size: 12px;
  color: var(--evo-muted);
}
.spring-switch {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
.spring-switch button {
  padding: 6px 12px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--evo-muted);
  font-size: 12.5px;
  border-radius: 7px;
  cursor: pointer;
}
.spring-switch button[aria-pressed='true'] {
  color: var(--evo-info);
  font-weight: 600;
}

/* 18 3D Spatial Fold */
.fold-card {
  width: 240px;
  cursor: pointer;
  transform-style: preserve-3d;
}
.fold-top {
  padding: 14px 16px;
  border-radius: 10px 10px 0 0;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
.fold-top small {
  display: block;
  font-size: 11px;
  color: var(--evo-info);
}
.fold-top strong {
  font-size: 14px;
}
.fold-bottom {
  padding: 14px 16px;
  border-radius: 0 0 10px 10px;
  border: 1px solid var(--evo-line);
  border-top: 0;
  background: var(--evo-panel);
  transform-origin: top center;
  transform: rotateX(-78deg);
  opacity: 0.25;
  box-shadow: inset 0 18px 24px -14px rgba(0, 0, 0, 0.55);
  transition: transform 0.48s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.34s ease,
    box-shadow 0.44s ease;
}
.fold-card.is-open .fold-bottom {
  transform: rotateX(0deg);
  opacity: 1;
  box-shadow: inset 0 0 0 transparent;
}
.fold-bottom p {
  margin: 0;
  font-size: 12px;
  color: var(--evo-muted);
}

/* 19 Particle Dissolve */
.particle-stage {
  position: relative;
  width: 220px;
  height: 96px;
  display: grid;
  place-items: center;
}
.particle-card {
  width: 100%;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  text-align: center;
  cursor: pointer;
  transition: opacity 0.26s ease, transform 0.28s ease;
}
.particle-card strong {
  display: block;
  font-size: 14px;
}
.particle-card span {
  font-size: 12px;
  color: var(--evo-muted);
}
.particle-stage.is-gone .particle-card {
  opacity: 0;
  transform: scale(0.84);
  pointer-events: none;
}
.p-dot {
  position: absolute;
  border-radius: 50%;
  background: var(--evo-info);
  opacity: 0;
  transform: translate3d(0, 0, 0) scale(0.4);
  pointer-events: none;
  transition: transform 0.56s cubic-bezier(0.22, 1, 0.36, 1) var(--dly),
    opacity 0.42s ease var(--dly);
}
.particle-stage.is-gone .p-dot {
  opacity: 0.9;
  transform: translate3d(var(--dx), var(--dy), 0) scale(1);
}

/* 20 Search Expand */
.expand-search {
  display: inline-flex;
  align-items: center;
  height: 44px;
  width: 44px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  overflow: hidden;
  transition: width 0.36s cubic-bezier(0.34, 1.24, 0.64, 1), border-color 0.2s ease;
}
.expand-search.is-open {
  width: min(360px, 100%);
  border-color: var(--evo-info);
}
.es-icon-btn {
  width: 42px;
  height: 42px;
  flex: none;
  border: 0;
  background: transparent;
  color: var(--evo-info);
  font-size: 18px;
  cursor: pointer;
}
.expand-search input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--evo-text);
  font-size: 13.5px;
  outline: none;
}
.es-close {
  border: 0;
  background: transparent;
  color: var(--evo-muted);
  font-size: 12px;
  padding: 0 12px;
  cursor: pointer;
  white-space: nowrap;
}

/* 22 Route Preview */
.route-box {
  position: relative;
  width: 100%;
  min-height: 92px;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  overflow: hidden;
}
.route-beam {
  position: absolute;
  top: 0;
  left: 0;
  height: 2.5px;
  width: 0;
  background: var(--evo-info);
  opacity: 0;
}
.route-beam.is-run {
  opacity: 1;
  width: 72%;
  transition: width 0.16s ease;
}
.route-beam.is-end {
  opacity: 0;
  width: 100%;
  transition: width 0.16s ease, opacity 0.22s ease 0.06s;
}
.route-body {
  transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
.route-body.is-out {
  opacity: 0;
  transform: translateY(-5px);
}
.route-body.is-in {
  opacity: 0;
  transform: translateY(7px);
}
.route-body strong {
  display: block;
  font-size: 15px;
}
.route-body p {
  margin: 5px 0 0;
  font-size: 12.5px;
  color: var(--evo-muted);
}
.route-tabs {
  display: inline-flex;
  gap: 6px;
}
.route-tabs button {
  padding: 6px 12px;
  border: 0;
  background: transparent;
  color: var(--evo-muted);
  font-size: 13px;
  cursor: pointer;
}
.route-tabs button[aria-selected='true'] {
  color: var(--evo-info);
  font-weight: 600;
}

/* 23 Mini Ocean */
.mini-ocean {
  position: relative;
  width: 100%;
  height: 152px;
  border-radius: 10px;
  overflow: hidden;
  background: radial-gradient(ellipse at 50% 0%, #1c536b 0%, #0b263a 56%, #05111e 100%);
  border: 1px solid rgba(139, 226, 240, 0.26);
}
.mo-nav {
  position: absolute;
  inset: 0 0 auto 0;
  height: 30px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: #e6f7fb;
  background: rgba(5, 19, 34, 0.56);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(139, 226, 240, 0.18);
}
.mo-nav em {
  font-style: normal;
  color: #8be2f0;
}
.mo-ray {
  position: absolute;
  top: -10%;
  width: 28%;
  height: 130%;
  background: linear-gradient(180deg, rgba(166, 232, 248, 0.24), transparent 82%);
  filter: blur(12px);
  animation: moSway 7s ease-in-out infinite;
}
.mo-ray.r1 {
  left: 16%;
}
.mo-ray.r2 {
  left: 52%;
  animation-delay: -2.8s;
  animation-duration: 9s;
}
.mo-bubble {
  position: absolute;
  bottom: -8px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #c4f4ff;
  box-shadow: 0 0 8px #8be2f0;
  animation: moRise 6.5s linear infinite;
}
.mo-tag {
  position: absolute;
  left: 50%;
  top: 54%;
  transform: translateX(-50%);
  padding: 5px 12px;
  border-radius: 4px;
  background: linear-gradient(155deg, #f6ebd4, #e7d5b0);
  color: #2b2116;
  font-size: 12px;
  font-weight: 600;
  animation: moBob 4.8s ease-in-out infinite;
}
@keyframes moSway {
  0%,
  100% {
    transform: skewX(-14deg) translateX(-10px);
    opacity: 0.4;
  }
  50% {
    transform: skewX(-7deg) translateX(14px);
    opacity: 0.8;
  }
}
@keyframes moRise {
  0% {
    transform: translateY(0);
    opacity: 0;
  }
  20% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(-160px);
    opacity: 0;
  }
}
@keyframes moBob {
  0%,
  100% {
    transform: translate(-50%, 0) rotate(-1deg);
  }
  50% {
    transform: translate(-50%, -6px) rotate(1.2deg);
  }
}

/* Act 5 Dictionary */
.dict-search {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: var(--evo-muted);
}
.dict-search input {
  width: 220px;
  min-height: 40px;
  padding: 0 12px;
  border-radius: 9px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  font-size: 13.5px;
}
.dict-list {
  display: grid;
  gap: 10px;
}
.dict-row {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1.1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
.dict-main {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}
.dict-num {
  font-family: ui-monospace, monospace;
  font-size: 12px;
  color: var(--evo-info);
  margin-top: 2px;
}
.dict-main strong {
  font-size: 14.5px;
  margin-right: 8px;
}
.dict-en {
  font-size: 12px;
  color: var(--evo-muted);
}
.dict-main p {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--evo-muted);
}
.dict-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--evo-muted);
}
.dict-status {
  align-self: flex-start;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
}
.dict-copy-btn {
  min-height: 36px;
  padding: 0 13px;
  border-radius: 8px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-size: 12.5px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}
.dict-copy-btn:hover {
  border-color: var(--evo-info);
  color: var(--evo-info);
}
.dict-copy-btn.is-copied {
  background: var(--evo-info);
  border-color: var(--evo-info);
  color: var(--evo-bg);
  animation: labJelly 0.4s ease;
}

/* 24 Nested Radius Lab */
.nest-range-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--evo-muted);
}
.nest-range-label input {
  width: 84px;
  accent-color: var(--evo-info);
}
.nest-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
}
.nest-outer {
  background: var(--evo-panel);
  border: 1px solid var(--evo-line);
  transition: padding 0.18s ease, border-color 0.2s ease;
}
.nest-outer.is-solid {
  border-color: #777;
}
.nest-outer.is-good {
  border-color: color-mix(in srgb, var(--evo-info) 45%, transparent);
}
.nest-inner {
  padding: 18px;
  background: var(--evo-info-soft);
  border: 1px solid var(--evo-line);
  transition: border-radius 0.18s ease;
}
.nest-inner strong {
  display: block;
  font-size: 13.5px;
  margin-bottom: 4px;
}
.nest-inner span {
  font-size: 12px;
  color: var(--evo-muted);
}

/* 25 Before/After Split Slider */
.split-box {
  position: relative;
  width: 100%;
  height: 148px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--evo-line);
  user-select: none;
}
.split-layer {
  position: absolute;
  inset: 0;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}
.split-after {
  background: linear-gradient(135deg, #171411, #0a0908);
  color: #f2ece1;
  align-items: flex-end;
  text-align: right;
}
.split-before {
  background: linear-gradient(135deg, #fffdf9, #f1eadc);
  color: #1f1a14;
  align-items: flex-start;
  text-align: left;
}
.split-tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--evo-info);
}
.split-layer strong {
  font: 600 17px/1.3 var(--evo-serif);
}
.split-layer p {
  margin: 0;
  font-size: 12px;
  opacity: 0.78;
}
.split-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--evo-info);
  pointer-events: none;
  z-index: 3;
}
.split-handle span {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--evo-info);
  color: var(--evo-bg);
  font-size: 12px;
  font-weight: 700;
  display: grid;
  place-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
}
.split-range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  z-index: 4;
}

/* 26 Image Accordion */
.acc-row {
  display: flex;
  gap: 8px;
  width: 100%;
  height: 148px;
}
.acc-pane {
  flex: 1;
  min-width: 0;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  color: #1f1a14;
  transition: flex 0.42s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease;
}
.acc-pane.is-light-text {
  color: #f4efe6;
}
.acc-pane.is-open {
  flex: 3.4;
  border-color: var(--evo-info);
}
.acc-num {
  font-family: ui-monospace, monospace;
  font-size: 11px;
  opacity: 0.72;
}
.acc-copy {
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.24s ease, transform 0.28s ease;
  white-space: nowrap;
}
.acc-pane.is-open .acc-copy {
  opacity: 1;
  transform: translateY(0);
}
.acc-copy strong {
  display: block;
  font-size: 15px;
}
.acc-copy span {
  font-size: 11.5px;
  opacity: 0.78;
}

/* 27 Spiral Gallery */
.spiral-stage {
  position: relative;
  width: 100%;
  height: 164px;
  display: grid;
  place-items: center;
}
.spiral-card {
  position: absolute;
  width: 184px;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  text-align: left;
  cursor: pointer;
  box-shadow: 0 14px 28px -16px rgba(0, 0, 0, 0.48);
  transition: transform 0.48s cubic-bezier(0.34, 1.24, 0.64, 1), opacity 0.32s ease,
    border-color 0.22s ease;
}
.spiral-card.is-front {
  border-color: var(--evo-info);
}
.spiral-card small {
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: var(--evo-info);
}
.spiral-card h4 {
  margin: 6px 0 4px;
  font-size: 15px;
}
.spiral-card span {
  font-size: 12px;
  color: var(--evo-muted);
}

/* 28 Magnetic Venom Button */
.venom-btn {
  position: relative;
  padding: 13px 26px;
  border-radius: 999px;
  border: 1px solid var(--evo-info);
  background: var(--evo-panel);
  color: var(--evo-text);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease;
}
.venom-btn:hover {
  box-shadow: 0 12px 28px -10px color-mix(in srgb, var(--evo-info) 55%, transparent);
}
.venom-glow {
  position: absolute;
  inset: -40%;
  background: radial-gradient(
    circle,
    color-mix(in srgb, var(--evo-info) 32%, transparent),
    transparent 62%
  );
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 0.32s ease, transform 0.38s ease;
  pointer-events: none;
}
.venom-btn:hover .venom-glow,
.venom-btn.is-burst .venom-glow {
  opacity: 1;
  transform: scale(1.1);
}
.venom-btn.is-burst {
  animation: labJelly 0.4s ease;
}

/* 29 ASCII Kinetic Art */
.ascii-field {
  margin: 0;
  width: 100%;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-info);
  font-family: ui-monospace, 'JetBrains Mono', SFMono-Regular, monospace;
  font-size: 13px;
  line-height: 1.45;
  letter-spacing: 0.16em;
  text-align: center;
  overflow: hidden;
  user-select: none;
}

@media (max-width: 900px) {
  .lab-grid,
  .mini-bento,
  .narrative-split,
  .nest-compare,
  .dict-row {
    grid-template-columns: 1fr;
  }
  .lab-ribbon {
    flex-wrap: wrap;
    top: calc(var(--vp-nav-height, 64px) + 6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .beam-frame::before,
  .di-disc,
  .m-left,
  .m-right,
  .mo-ray,
  .mo-bubble,
  .mo-tag {
    animation: none !important;
  }
}
</style>
