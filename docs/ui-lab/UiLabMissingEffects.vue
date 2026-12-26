<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// 30. Exploded 3D Layer View (Leo 10 effects)
const explodePct = ref(65)

// 31. SVG Liquid Distortion (Leo 10 effects)
const liquidHover = ref(false)
const liquidScale = computed(() => (liquidHover.value ? 14 : 0))

// 32. Canvas 2D Interactive Particle Matrix ("秋") (Leo 10 effects)
const particleCanvas = ref<HTMLCanvasElement | null>(null)
interface Dot {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
}
let dots: Dot[] = []
let pMouse = { x: -999, y: -999, active: false }
let pRaf = 0
let pRunning = false

function initParticleDots() {
  const canvas = particleCanvas.value
  if (!canvas) return
  const w = 320
  const h = 148
  canvas.width = w
  canvas.height = h
  const off = document.createElement('canvas')
  off.width = w
  off.height = h
  const octx = off.getContext('2d')
  if (!octx) return
  octx.fillStyle = '#fff'
  octx.font = '700 84px "Songti SC", "STSong", Georgia, serif'
  octx.textAlign = 'center'
  octx.textBaseline = 'middle'
  octx.fillText('秋 · UI', w / 2, h / 2 + 4)
  const img = octx.getImageData(0, 0, w, h).data
  const built: Dot[] = []
  const step = 6
  for (let y = 8; y < h - 8; y += step) {
    for (let x = 8; x < w - 8; x += step) {
      if (img[(y * w + x) * 4 + 3] > 120) {
        built.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
      }
    }
  }
  dots = built
  drawParticlesOnce()
}

function drawParticlesOnce() {
  const canvas = particleCanvas.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const isDark = document.documentElement.classList.contains('dark')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = isDark ? '#d9b675' : '#946822'
  let moving = false
  for (const d of dots) {
    if (pMouse.active) {
      const dx = d.x - pMouse.x
      const dy = d.y - pMouse.y
      const dist = Math.hypot(dx, dy)
      if (dist < 44 && dist > 0.1) {
        const force = (44 - dist) / 44
        d.vx += (dx / dist) * force * 3.8
        d.vy += (dy / dist) * force * 3.8
      }
    }
    d.vx += (d.ox - d.x) * 0.1
    d.vy += (d.oy - d.y) * 0.1
    d.vx *= 0.8
    d.vy *= 0.8
    d.x += d.vx
    d.y += d.vy
    if (Math.abs(d.vx) > 0.06 || Math.abs(d.vy) > 0.06 || Math.abs(d.ox - d.x) > 0.25) {
      moving = true
    }
    ctx.beginPath()
    ctx.arc(d.x, d.y, 1.9, 0, Math.PI * 2)
    ctx.fill()
  }
  if (pMouse.active || moving) {
    pRaf = window.requestAnimationFrame(drawParticlesOnce)
  } else {
    pRunning = false
  }
}

function onParticleMove(e: PointerEvent) {
  const canvas = particleCanvas.value
  if (!canvas) return
  const r = canvas.getBoundingClientRect()
  pMouse = {
    x: ((e.clientX - r.left) / r.width) * canvas.width,
    y: ((e.clientY - r.top) / r.height) * canvas.height,
    active: true,
  }
  if (!pRunning) {
    pRunning = true
    pRaf = window.requestAnimationFrame(drawParticlesOnce)
  }
}

function onParticleLeave() {
  pMouse.active = false
}

// 33. Shake & Burst (Leo 10 effects)
const burstState = ref<'idle' | 'shaking' | 'burst'>('idle')
const burstSparks = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2
  const r = 46 + (i % 3) * 18
  return { dx: `${Math.round(Math.cos(a) * r)}px`, dy: `${Math.round(Math.sin(a) * r)}px` }
})
let burstTimer = 0
function triggerShakeBurst() {
  if (burstState.value !== 'idle') return
  burstState.value = 'shaking'
  window.clearTimeout(burstTimer)
  burstTimer = window.setTimeout(() => {
    burstState.value = 'burst'
    burstTimer = window.setTimeout(() => {
      burstState.value = 'idle'
    }, 1100)
  }, 300)
}

// 34. 3D Circular Ring Gallery (夏夏 02)
const ringAngle = ref(0)
const ringItems = ['宣纸鎏金', '黑漆鎏金', '江南烟雨', '灵感海洋', '动态黑胶', '交互展厅']

// 35. Spotlight Portrait Carousel (夏夏 03)
const portraitIndex = ref(1)
const portraits = [
  { tag: '01', name: '工程手记', role: '架构与复盘' },
  { tag: '02', name: '秋天没有心', role: '前端向全栈演进' },
  { tag: '03', name: 'UI 实验室', role: '审美与微交互' },
]

// 36. Luminous Tick Slider (夏夏 16 浮光)
const tickVal = ref(12)
const ticks = Array.from({ length: 21 }, (_, i) => i)

// 37. Apple Spring Toggle Switch (BeiYu)
const appleOn = ref(true)
const applePressed = ref(false)

// 38. AI Thinking Shimmer + Receipt Tear (朝朝 ScreenBench)
const receiptTorn = ref(false)

// 39. Liquid Glass Lens Slider (零号观测站)
const glassVal = ref(58)
const glassDragging = ref(false)

// 40. Skeleton Loading & Guided Empty State (西瓜同学)
const skelLoading = ref(true)
let skelTimer = 0
function replaySkeleton() {
  skelLoading.value = true
  window.clearTimeout(skelTimer)
  skelTimer = window.setTimeout(() => {
    skelLoading.value = false
  }, 1100)
}
const emptyGood = ref(true)

// 41. Mini Circular Reveal + Lightbox (鹿仔 + Elpis)
const miniDark = ref(true)
const miniRippling = ref(false)
let rippleTimer = 0
function triggerMiniRipple() {
  miniRippling.value = true
  miniDark.value = !miniDark.value
  window.clearTimeout(rippleTimer)
  rippleTimer = window.setTimeout(() => {
    miniRippling.value = false
  }, 460)
}
const lightboxOpen = ref(false)
const lightboxIdx = ref(0)
const lightboxSlides = [
  { title: '01 / 03 · 架构总览视图', desc: '全屏暗色虚化背景，支持键盘 ← / → 与 Esc 退出。' },
  { title: '02 / 03 · 交互细节放大', desc: '来自 Elpis 官网 12 页项目灯箱交互。' },
  { title: '03 / 03 · 响应式双端验收', desc: '桌面与移动端均保持舒适留白与大触控热区。' },
]

// 42. Scroll Parallax Mini Viewport (Leo 9 motions)
const scrollParallaxY = ref(0)
function onScrollParallax(e: Event) {
  scrollParallaxY.value = (e.target as HTMLElement).scrollTop
}

// 43. Scroll-Driven Narrative Mini Viewport (Leo 9 motions)
const scrollStoryStep = ref(0)
const storyChapters = [
  {
    num: '01',
    title: '向下滚动触发第 1 幕',
    desc: '先梳理信息结构与核心阅读目标。',
    badge: '步骤一 · 架构',
  },
  {
    num: '02',
    title: '继续滚动切换第 2 幕',
    desc: '锁定宣纸与黑漆鎏金双主题配色。',
    badge: '步骤二 · 视觉',
  },
  {
    num: '03',
    title: '滚到底部进入第 3 幕',
    desc: '叠加克制弹簧与过渡，完成上线验收。',
    badge: '步骤三 · 动效',
  },
]
function onStoryScroll(e: Event) {
  const el = e.target as HTMLElement
  const ratio = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)
  scrollStoryStep.value = ratio < 0.34 ? 0 : ratio < 0.72 ? 1 : 2
}

// 44. Scroll Reveal Stagger Replay (Leo 9 motions)
const revealKey = ref(0)
function replayRevealCompare() {
  revealKey.value++
}

// 45. Hero Entrance Replay (Leo 9 motions)
const heroKey = ref(0)
function replayHeroEntrance() {
  heroKey.value++
}

// 46. Hover Menu + Scroll-Shrinking Header (Leo + BeiYu)
const hoverMenuOpen = ref(false)
let menuLeaveTimer = 0
function openHoverMenu() {
  window.clearTimeout(menuLeaveTimer)
  hoverMenuOpen.value = true
}
function closeHoverMenu() {
  menuLeaveTimer = window.setTimeout(() => {
    hoverMenuOpen.value = false
  }, 160)
}
const isMiniHeaderShrunk = ref(false)
function onShrinkScroll(e: Event) {
  const y = (e.target as HTMLElement).scrollTop
  if (!isMiniHeaderShrunk.value && y >= 36) {
    isMiniHeaderShrunk.value = true
  } else if (isMiniHeaderShrunk.value && y <= 12) {
    isMiniHeaderShrunk.value = false
  }
}

onMounted(() => {
  initParticleDots()
  skelTimer = window.setTimeout(() => {
    skelLoading.value = false
  }, 900)
})

onBeforeUnmount(() => {
  window.cancelAnimationFrame(pRaf)
  window.clearTimeout(burstTimer)
  window.clearTimeout(skelTimer)
  window.clearTimeout(rippleTimer)
  window.clearTimeout(menuLeaveTimer)
})
</script>

<template>
  <section id="act-extra" class="extra-act">
    <!-- Hidden SVG Liquid Distortion Filter -->
    <svg class="extra-svg-defs" aria-hidden="true">
      <defs>
        <filter id="lab-liquid-distort">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.025 0.06"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            :scale="liquidScale"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>

    <header class="extra-head">
      <span class="extra-num">BONUS · FULL COVERAGE</span>
      <h2>40 份参考源零遗漏补全展厅（17 项深度交互与原味滚动）</h2>
      <p>
        把先前所有抖音、公众号、小红书与 Elpis
        链接中提到的爆炸视图、液态扭曲、粒子阵、环形画廊、发光刻度、苹果弹簧开关、思考胶囊、收据撕裂与真实滚轮视差/叙事全部做成实景。
      </p>
    </header>

    <div class="extra-grid">
      <!-- 30 Exploded 3D Layer View -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>30 · 爆炸视图分层拆解 (Exploded View)</span>
          <label class="ex-range">
            拆解 {{ explodePct }}%
            <input v-model.number="explodePct" type="range" min="0" max="100" />
          </label>
        </div>
        <div class="ex-stage stage-3d">
          <div class="explode-stack">
            <div
              class="exp-layer exp-l1"
              :style="{ transform: `translateZ(${explodePct * 0.72}px)` }"
            >
              <span>顶层 · 主按钮与徽标</span>
            </div>
            <div
              class="exp-layer exp-l2"
              :style="{ transform: `translateZ(${explodePct * 0.36}px)` }"
            >
              <span>中层 · 标题与正文排版</span>
            </div>
            <div class="exp-layer exp-l3" :style="{ transform: `translateZ(0px)` }">
              <span>底层 · 1px 透明描边与底板</span>
            </div>
          </div>
        </div>
      </article>

      <!-- 31 SVG Liquid Distortion -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>31 · 液态水波扭曲 (Liquid Distortion)</span>
          <button type="button" class="ex-btn" @click="liquidHover = !liquidHover">
            {{ liquidHover ? '复原静止' : '触发水波' }}
          </button>
        </div>
        <div
          class="ex-stage"
          @pointerenter="liquidHover = true"
          @pointerleave="liquidHover = false"
        >
          <div class="liquid-box" :class="{ 'is-wave': liquidHover }">
            <strong>烟雨微澜 · LIQUID</strong>
            <span>鼠标悬停或点击体验轻量 SVG 液态折射</span>
          </div>
        </div>
      </article>

      <!-- 32 Particle Matrix -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>32 · 交互粒子图形 (Particle Matrix)</span>
          <em>滑动光标拨散粒子，松开自动聚回</em>
        </div>
        <div class="ex-stage">
          <canvas
            ref="particleCanvas"
            class="particle-canvas"
            @pointermove="onParticleMove"
            @pointerleave="onParticleLeave"
          ></canvas>
        </div>
      </article>

      <!-- 33 Shake & Burst -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>33 · 蓄力抖动爆炸 (Shake & Burst)</span>
          <em>点击先蓄力抖动再迸发粒子</em>
        </div>
        <div class="ex-stage">
          <div class="burst-wrap" :class="`is-${burstState}`">
            <button type="button" class="burst-btn" @click="triggerShakeBurst">
              {{
                burstState === 'burst'
                  ? '已引爆 ✦'
                  : burstState === 'shaking'
                  ? '蓄力中…'
                  : '点击蓄力引爆'
              }}
            </button>
            <span
              v-for="(s, idx) in burstSparks"
              :key="idx"
              class="burst-spark"
              :style="{ '--bx': s.dx, '--by': s.dy }"
            ></span>
          </div>
        </div>
      </article>

      <!-- 34 3D Circular Ring Gallery -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>34 · 3D 环形画廊 (Ring Gallery)</span>
          <div class="ex-actions">
            <button type="button" class="ex-btn" @click="ringAngle -= 60">← 左转</button>
            <button type="button" class="ex-btn" @click="ringAngle += 60">右转 →</button>
          </div>
        </div>
        <div class="ex-stage stage-ring">
          <div class="ring-scene" :style="{ transform: `rotateY(${ringAngle}deg)` }">
            <div
              v-for="(label, idx) in ringItems"
              :key="label"
              class="ring-face"
              :style="{ transform: `rotateY(${idx * 60}deg) translateZ(128px)` }"
            >
              <small>0{{ idx + 1 }}</small>
              <strong>{{ label }}</strong>
            </div>
          </div>
        </div>
      </article>

      <!-- 35 Spotlight Portrait Carousel -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>35 · 聚光焦点轮播 (Spotlight Carousel)</span>
          <em>点击任意卡切换顶光聚焦</em>
        </div>
        <div class="ex-stage">
          <div class="portrait-row">
            <button
              v-for="(p, idx) in portraits"
              :key="p.tag"
              type="button"
              class="portrait-card"
              :class="{ 'is-lit': portraitIndex === idx }"
              @click="portraitIndex = idx"
            >
              <span class="portrait-cone" aria-hidden="true"></span>
              <small>{{ p.tag }}</small>
              <strong>{{ p.name }}</strong>
              <span>{{ p.role }}</span>
            </button>
          </div>
        </div>
      </article>

      <!-- 36 Luminous Tick Slider -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>36 · 发光刻度滑块 (Luminous Tick Slider)</span>
          <em>夏夏 16 浮光 · 当前 {{ tickVal * 5 }}%</em>
        </div>
        <div class="ex-stage">
          <div class="tick-slider-box">
            <div class="tick-bars" aria-hidden="true">
              <i
                v-for="t in ticks"
                :key="t"
                :class="{
                  'is-lit': t <= tickVal,
                  'is-peak': Math.abs(t - tickVal) <= 1,
                }"
              ></i>
            </div>
            <input
              v-model.number="tickVal"
              type="range"
              min="0"
              max="20"
              aria-label="拖动发光刻度滑块"
              class="tick-input"
            />
          </div>
        </div>
      </article>

      <!-- 37 Apple Spring Toggle Switch -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>37 · 苹果物理弹簧开关 (Spring Toggle)</span>
          <em>BeiYu · 按住看圆点拉长变形</em>
        </div>
        <div class="ex-stage">
          <button
            type="button"
            role="switch"
            :aria-checked="appleOn"
            class="apple-switch"
            :class="{ 'is-on': appleOn, 'is-press': applePressed }"
            @pointerdown="applePressed = true"
            @pointerup="applePressed = false"
            @pointerleave="applePressed = false"
            @click="appleOn = !appleOn"
          >
            <span class="apple-thumb"></span>
          </button>
          <span class="switch-caption">{{ appleOn ? '已开启（弹簧过冲回位）' : '已关闭' }}</span>
        </div>
      </article>

      <!-- 38 AI Thinking Shimmer + Receipt Tear -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>38 · 思考胶囊 & 收据撕裂 (ScreenBench)</span>
          <button type="button" class="ex-btn" @click="receiptTorn = !receiptTorn">
            {{ receiptTorn ? '拼回小票' : '沿虚线撕下' }}
          </button>
        </div>
        <div class="ex-stage stage-col">
          <div class="thinking-pill">
            <span class="think-dot"></span>
            <span class="think-shimmer">AI 正在思考最佳布局方案…</span>
          </div>
          <div
            class="receipt-wrap"
            :class="{ 'is-torn': receiptTorn }"
            @click="receiptTorn = !receiptTorn"
          >
            <div class="receipt-top">
              <strong>UI 验收小票 #2026</strong>
              <span>60fps · 对比度 AA+</span>
            </div>
            <div class="receipt-stub">
              <span>✂ 点击沿虚线撕下留存</span>
            </div>
          </div>
        </div>
      </article>

      <!-- 39 Liquid Glass Lens Slider -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>39 · 液态玻璃折射滑块 (Glass Lens)</span>
          <em>零号观测站 · 按住拖动看透明折射</em>
        </div>
        <div class="ex-stage">
          <div class="glass-slider-wrap">
            <div class="glass-track">
              <div class="glass-fill" :style="{ width: `${glassVal}%` }"></div>
              <div
                class="glass-lens-thumb"
                :class="{ 'is-drag': glassDragging }"
                :style="{ left: `${glassVal}%` }"
              >
                <span>{{ glassVal }}</span>
              </div>
            </div>
            <input
              v-model.number="glassVal"
              type="range"
              min="5"
              max="95"
              aria-label="拖动液态玻璃滑块"
              class="glass-range-input"
              @pointerdown="glassDragging = true"
              @pointerup="glassDragging = false"
              @pointercancel="glassDragging = false"
            />
          </div>
        </div>
      </article>

      <!-- 40 Skeleton & Guided Empty State -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>40 · 骨架屏 & 引导式空状态 (西瓜同学)</span>
          <div class="ex-actions">
            <button type="button" class="ex-btn" @click="replaySkeleton">重播骨架屏</button>
            <button type="button" class="ex-btn" @click="emptyGood = !emptyGood">
              {{ emptyGood ? '看反例' : '看引导版' }}
            </button>
          </div>
        </div>
        <div class="ex-stage">
          <div class="skel-empty-grid">
            <div class="skel-card">
              <template v-if="skelLoading">
                <i class="sk-line sk-w60"></i>
                <i class="sk-line sk-w95"></i>
                <i class="sk-line sk-w75"></i>
              </template>
              <template v-else>
                <strong>真实内容已就位</strong>
                <p>先用同尺寸占位块顶住，页面绝不跳动。</p>
              </template>
            </div>
            <div class="empty-demo-card">
              <template v-if="emptyGood">
                <strong>✅ 没有找到相关文章</strong>
                <p>试试换个关键词，或直接回到全部列表。</p>
                <span class="empty-cta">清空筛选</span>
              </template>
              <template v-else>
                <strong>❌ 暂无数据</strong>
                <p>（冷冰冰，不知道下一步能干嘛）</p>
              </template>
            </div>
          </div>
        </div>
      </article>

      <!-- 41 Mini Circular Reveal + Lightbox -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>41 · 径向主题涟漪 & 项目灯箱 (鹿仔 + Elpis)</span>
          <div class="ex-actions">
            <button type="button" class="ex-btn" @click="triggerMiniRipple">触发圆形涟漪</button>
            <button type="button" class="ex-btn" @click="lightboxOpen = true">打开灯箱</button>
          </div>
        </div>
        <div class="ex-stage">
          <div
            class="mini-ripple-screen"
            :class="{ 'is-dark': miniDark, 'is-wave': miniRippling }"
            @click="triggerMiniRipple"
          >
            <strong>{{ miniDark ? '夜晚 · 黑漆鎏金' : '白天 · 宣纸鎏金' }}</strong>
            <span>点我从圆心 300ms 涟漪切换双主题</span>
          </div>
        </div>
      </article>

      <!-- 42 Scroll Parallax (Real Scrollable Box) -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>42 · 视差滚动 (Scroll Parallax)</span>
          <em>在框内上下滑动滚轮</em>
        </div>
        <div class="ex-stage stage-flush">
          <div class="scroll-parallax-box" @scroll.passive="onScrollParallax">
            <div class="sp-spacer">
              <div class="sp-sticky">
                <div
                  class="sp-bg"
                  :style="{ transform: `translate3d(0, ${-scrollParallaxY * 0.15}px, 0)` }"
                ></div>
                <div
                  class="sp-mid"
                  :style="{ transform: `translate3d(0, ${-scrollParallaxY * 0.35}px, 0)` }"
                >
                  江南烟雨
                </div>
                <div
                  class="sp-fg"
                  :style="{ transform: `translate3d(0, ${-scrollParallaxY * 0.65}px, 0)` }"
                >
                  <strong>前景滚动最快（0.65x）</strong>
                  <span>背景最慢（0.15x）产生立体景深</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- 43 Scroll-Driven Narrative (Real Scrollable Box) -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>43 · 滚轮驱动滚动叙事 (Scroll Narrative)</span>
          <em>滚动左侧文字自动驱动右侧</em>
        </div>
        <div class="ex-stage stage-flush">
          <div class="scroll-story-wrap">
            <div class="ss-left" @scroll.passive="onStoryScroll">
              <div
                v-for="(c, idx) in storyChapters"
                :key="c.num"
                class="ss-item"
                :class="{ 'is-active': scrollStoryStep === idx }"
              >
                <small>{{ c.num }}</small>
                <strong>{{ c.title }}</strong>
                <p>{{ c.desc }}</p>
              </div>
            </div>
            <div class="ss-right">
              <span class="ss-badge">{{ storyChapters[scrollStoryStep].badge }}</span>
              <strong>第 {{ storyChapters[scrollStoryStep].num }} 幕</strong>
              <p>{{ storyChapters[scrollStoryStep].desc }}</p>
            </div>
          </div>
        </div>
      </article>

      <!-- 44 Scroll Reveal Stagger Replay -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>44 · 滚动渐显交错对比 (Scroll Reveal)</span>
          <button type="button" class="ex-btn" @click="replayRevealCompare">重播对比</button>
        </div>
        <div class="ex-stage">
          <div :key="revealKey" class="reveal-compare">
            <div class="rc-col">
              <small>❌ 同时生硬蹦出</small>
              <div class="rc-row">
                <i v-for="n in 4" :key="'bad-' + n" class="rc-tile is-hard"></i>
              </div>
            </div>
            <div class="rc-col">
              <small>✅ 错开 65ms 柔和上浮</small>
              <div class="rc-row">
                <i
                  v-for="n in 4"
                  :key="'good-' + n"
                  class="rc-tile is-stagger"
                  :style="{ animationDelay: `${(n - 1) * 70}ms` }"
                ></i>
              </div>
            </div>
          </div>
        </div>
      </article>

      <!-- 45 Hero Entrance Replay -->
      <article class="ex-card" data-reveal>
        <div class="ex-meta">
          <span>45 · 首屏开场动画 (Hero Entrance)</span>
          <button type="button" class="ex-btn" @click="replayHeroEntrance">重播 0.55s 开场</button>
        </div>
        <div class="ex-stage">
          <div :key="heroKey" class="hero-demo">
            <span class="hd-1">01 · 眉标先轻入</span>
            <strong class="hd-2">02 · 主标题紧随其后</strong>
            <p class="hd-3">03 · 副标题与主按钮在 550ms 内利落落位</p>
          </div>
        </div>
      </article>

      <!-- 46 Hover Menu + Scroll-Shrinking Header -->
      <article class="ex-card ex-wide" data-reveal>
        <div class="ex-meta">
          <span>46 · 悬停缓冲菜单 & 大标题滚动收缩 (Leo + BeiYu)</span>
          <em>左：鼠标悬停看防误关菜单｜右：框内下滑看标题收缩</em>
        </div>
        <div class="ex-stage">
          <div class="nav-pair">
            <div
              class="hover-menu-demo"
              @pointerenter="openHoverMenu"
              @pointerleave="closeHoverMenu"
            >
              <button type="button" class="hm-trigger">悬停展开菜单 ▾</button>
              <div class="hm-panel" :class="{ 'is-open': hoverMenuOpen }">
                <span>作品集 · Works</span>
                <span>AI 实验室 · Lab</span>
                <span>交互灵感馆 · UI Lab</span>
              </div>
            </div>

            <div class="shrink-doc-box" @scroll.passive="onShrinkScroll">
              <div class="sd-bar" :class="{ 'is-shrunk': isMiniHeaderShrunk }">
                <div class="sd-bar-inner">
                  <strong>
                    {{ isMiniHeaderShrunk ? '标题已平滑收进顶栏' : '滚动前的大标题' }}
                  </strong>
                </div>
              </div>
              <div class="sd-body">
                <p>
                  向下滑动这段模拟文章正文，观察上方大标题如何平滑缩小并吸附在顶栏中，释放阅读空间。
                </p>
                <p>继续向下滑，毛玻璃顶栏始终稳稳贴顶，向上滑回顶部后标题自然舒展恢复原状。</p>
                <p>
                  工程防抖细节：外层占位高度固定不变、内层视觉条独立收缩，并配合回滞阈值（下滚 36px
                  收缩 / 回滚 12px 展开），杜绝临界点反复弹跳。
                </p>
                <p>这就是 BeiYu 顶栏交互里的「大标题收缩 + 毛玻璃吸顶」。</p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>

    <!-- Real Interactive Mini Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="lightboxOpen"
        class="lab-lightbox"
        role="dialog"
        aria-modal="true"
        @click.self="lightboxOpen = false"
      >
        <div class="lab-lb-card">
          <div class="lab-lb-head">
            <strong>{{ lightboxSlides[lightboxIdx].title }}</strong>
            <button type="button" class="ex-btn" @click="lightboxOpen = false">关闭 ×</button>
          </div>
          <div class="lab-lb-body">
            <p>{{ lightboxSlides[lightboxIdx].desc }}</p>
          </div>
          <div class="lab-lb-foot">
            <button
              type="button"
              class="ex-btn"
              @click="
                lightboxIdx = (lightboxIdx + lightboxSlides.length - 1) % lightboxSlides.length
              "
            >
              ← 上一页
            </button>
            <button
              type="button"
              class="ex-btn"
              @click="lightboxIdx = (lightboxIdx + 1) % lightboxSlides.length"
            >
              下一页 →
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.extra-act {
  position: relative;
  z-index: 1;
  scroll-margin-top: 136px;
  margin-bottom: 56px;
}
.extra-svg-defs {
  position: absolute;
  width: 0;
  height: 0;
  pointer-events: none;
}
.extra-head {
  margin-bottom: 22px;
}
.extra-num {
  display: inline-block;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--evo-info);
  margin-bottom: 6px;
}
.extra-head h2 {
  margin: 0;
  font: 500 clamp(24px, 3vw, 32px) / 1.3 var(--evo-serif);
  border: 0;
  padding: 0;
}
.extra-head p {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--evo-muted);
  line-height: 1.75;
}

.extra-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}
.ex-card {
  border: 1px solid var(--evo-line);
  border-radius: 16px;
  background: var(--evo-panel);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
.ex-wide {
  grid-column: 1 / -1;
}
.ex-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 13px;
  font-weight: 600;
}
.ex-meta em {
  font-style: normal;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--evo-info);
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--evo-info-soft);
}
.ex-actions {
  display: inline-flex;
  gap: 6px;
}
.ex-btn {
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 7px;
  cursor: pointer;
}
.ex-btn:hover {
  border-color: var(--evo-info);
  color: var(--evo-info);
}
.ex-range {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--evo-muted);
  font-weight: 500;
}
.ex-range input {
  width: 84px;
  accent-color: var(--evo-info);
}

.ex-stage {
  position: relative;
  min-height: 176px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  overflow: hidden;
}
.stage-col {
  flex-direction: column;
}
.stage-flush {
  padding: 0;
}

/* 30 Exploded 3D Layer View */
.stage-3d {
  perspective: 760px;
}
.explode-stack {
  position: relative;
  width: 210px;
  height: 110px;
  transform-style: preserve-3d;
  transform: rotateX(54deg) rotateZ(-28deg);
}
.exp-layer {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  border: 1px solid var(--evo-info);
  background: color-mix(in srgb, var(--evo-panel) 88%, transparent);
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 12px 24px -12px rgba(0, 0, 0, 0.45);
  transition: transform 0.2s ease-out;
}
.exp-l1 {
  background: color-mix(in srgb, var(--evo-info) 22%, var(--evo-panel));
}
.exp-l3 {
  border-style: dashed;
  opacity: 0.72;
}

/* 31 Liquid Distortion */
.liquid-box {
  width: 100%;
  padding: 24px 16px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  text-align: center;
  transition: filter 0.35s ease;
}
.liquid-box.is-wave {
  filter: url(#lab-liquid-distort);
  border-color: var(--evo-info);
}
.liquid-box strong {
  display: block;
  font: 600 22px/1.3 var(--evo-serif);
  color: var(--evo-info);
}
.liquid-box span {
  font-size: 12px;
  color: var(--evo-muted);
}

/* 32 Particle Canvas */
.particle-canvas {
  width: 100%;
  max-width: 320px;
  height: 148px;
  border-radius: 10px;
  background: var(--evo-panel);
  border: 1px solid var(--evo-line);
  cursor: crosshair;
}

/* 33 Shake & Burst */
.burst-wrap {
  position: relative;
  display: grid;
  place-items: center;
}
.burst-btn {
  position: relative;
  z-index: 2;
  min-height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid var(--evo-info);
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-weight: 600;
  cursor: pointer;
}
.burst-wrap.is-shaking .burst-btn {
  animation: exShake 0.28s linear infinite;
}
.burst-wrap.is-burst .burst-btn {
  background: var(--evo-info);
  color: var(--evo-bg);
}
.burst-spark {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--evo-info);
  opacity: 0;
  transform: translate3d(0, 0, 0) scale(0.4);
  pointer-events: none;
}
.burst-wrap.is-burst .burst-spark {
  animation: exSpark 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@keyframes exShake {
  0%,
  100% {
    transform: translate(0, 0) rotate(0deg);
  }
  25% {
    transform: translate(-4px, 2px) rotate(-2deg);
  }
  75% {
    transform: translate(4px, -2px) rotate(2deg);
  }
}
@keyframes exSpark {
  0% {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--bx), var(--by), 0) scale(0.2);
  }
}

/* 34 Ring Gallery */
.stage-ring {
  perspective: 720px;
}
.ring-scene {
  position: relative;
  width: 112px;
  height: 82px;
  transform-style: preserve-3d;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}
.ring-face {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  border: 1px solid var(--evo-info);
  background: color-mix(in srgb, var(--evo-panel) 92%, transparent);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  backface-visibility: visible;
}
.ring-face small {
  font-family: ui-monospace, monospace;
  font-size: 10px;
  color: var(--evo-info);
}
.ring-face strong {
  font-size: 13px;
}

/* 35 Spotlight Portrait Carousel */
.portrait-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  width: 100%;
}
.portrait-card {
  position: relative;
  overflow: hidden;
  padding: 20px 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  opacity: 0.55;
  cursor: pointer;
  transition: opacity 0.28s ease, transform 0.28s ease, border-color 0.28s ease;
}
.portrait-card.is-lit {
  opacity: 1;
  border-color: var(--evo-info);
  transform: translateY(-4px);
}
.portrait-cone {
  position: absolute;
  inset: -10% -10% 35% -10%;
  background: radial-gradient(
    ellipse at 50% 0%,
    color-mix(in srgb, var(--evo-info) 34%, transparent),
    transparent 72%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}
.portrait-card.is-lit .portrait-cone {
  opacity: 1;
}
.portrait-card small {
  display: block;
  font-size: 10.5px;
  color: var(--evo-info);
}
.portrait-card strong {
  display: block;
  font-size: 13.5px;
  margin: 4px 0 2px;
}
.portrait-card span {
  font-size: 11px;
  color: var(--evo-muted);
}

/* 36 Luminous Tick Slider */
.tick-slider-box {
  position: relative;
  width: 100%;
  padding: 14px 8px;
}
.tick-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 42px;
  gap: 4px;
}
.tick-bars i {
  flex: 1;
  height: 14px;
  border-radius: 99px;
  background: var(--evo-line);
  transition: height 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease;
}
.tick-bars i.is-lit {
  background: var(--evo-info);
  height: 22px;
}
.tick-bars i.is-peak {
  height: 38px;
  box-shadow: 0 0 12px var(--evo-info);
}
.tick-input {
  position: absolute;
  inset: 0;
  width: 100%;
  opacity: 0;
  cursor: ew-resize;
}

/* 37 Apple Spring Toggle */
.apple-switch {
  position: relative;
  width: 60px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  padding: 3px;
  cursor: pointer;
  transition: background-color 0.28s ease, border-color 0.28s ease;
}
.apple-switch.is-on {
  background: var(--evo-info);
  border-color: var(--evo-info);
}
.apple-thumb {
  display: block;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.28);
  transition: transform 0.36s cubic-bezier(0.34, 1.45, 0.64, 1), width 0.18s ease;
}
.apple-switch.is-press .apple-thumb {
  width: 32px;
}
.apple-switch.is-on .apple-thumb {
  transform: translateX(26px);
}
.apple-switch.is-on.is-press .apple-thumb {
  transform: translateX(20px);
}
.switch-caption {
  font-size: 12.5px;
  color: var(--evo-muted);
}

/* 38 Thinking Shimmer + Receipt Tear */
.thinking-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
.think-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--evo-info);
  animation: thinkPulse 1.4s ease-in-out infinite;
}
.think-shimmer {
  font-size: 12.5px;
  font-weight: 500;
  background: linear-gradient(
    90deg,
    var(--evo-muted) 0%,
    var(--evo-info) 45%,
    var(--evo-muted) 90%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmerSweep 2.2s linear infinite;
}
@keyframes shimmerSweep {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}
@keyframes thinkPulse {
  0%,
  100% {
    opacity: 0.4;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1.15);
  }
}
.receipt-wrap {
  width: 224px;
  cursor: pointer;
}
.receipt-top {
  padding: 10px 14px;
  border-radius: 10px 10px 0 0;
  border: 1px solid var(--evo-line);
  border-bottom: 1.5px dashed var(--evo-info);
  background: var(--evo-panel);
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
}
.receipt-stub {
  padding: 8px 14px;
  border-radius: 0 0 10px 10px;
  border: 1px solid var(--evo-line);
  border-top: 0;
  background: var(--evo-panel);
  font-size: 11.5px;
  color: var(--evo-muted);
  text-align: center;
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease;
}
.receipt-wrap.is-torn .receipt-stub {
  transform: translateY(16px) rotate(-3deg);
  opacity: 0.55;
}

/* 39 Liquid Glass Lens Slider */
.glass-slider-wrap {
  position: relative;
  width: 100%;
  padding: 18px 8px;
}
.glass-track {
  position: relative;
  height: 8px;
  border-radius: 99px;
  background: var(--evo-line);
}
.glass-fill {
  height: 100%;
  border-radius: 99px;
  background: var(--evo-info);
}
.glass-lens-thumb {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 34px;
  height: 24px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: color-mix(in srgb, var(--evo-panel) 55%, transparent);
  backdrop-filter: blur(8px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.45);
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 700;
  transition: transform 0.2s cubic-bezier(0.34, 1.4, 0.64, 1), background-color 0.2s ease;
  pointer-events: none;
}
.glass-lens-thumb.is-drag {
  transform: translate(-50%, -50%) scale(1.28);
  background: color-mix(in srgb, var(--evo-info) 24%, transparent);
}
.glass-range-input {
  position: absolute;
  inset: 0;
  width: 100%;
  opacity: 0;
  cursor: ew-resize;
}

/* 40 Skeleton & Empty State */
.skel-empty-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  width: 100%;
}
.skel-card,
.empty-demo-card {
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  min-height: 112px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}
.sk-line {
  display: block;
  height: 11px;
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    var(--evo-surface) 25%,
    var(--evo-line) 50%,
    var(--evo-surface) 75%
  );
  background-size: 200% 100%;
  animation: shimmerSweep 1.3s linear infinite;
}
.sk-w60 {
  width: 60%;
}
.sk-w95 {
  width: 95%;
}
.sk-w75 {
  width: 75%;
}
.skel-card strong,
.empty-demo-card strong {
  font-size: 13px;
}
.skel-card p,
.empty-demo-card p {
  margin: 0;
  font-size: 11.5px;
  color: var(--evo-muted);
  line-height: 1.5;
}
.empty-cta {
  align-self: flex-start;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 5px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
}

/* 41 Mini Circular Reveal + Lightbox */
.mini-ripple-screen {
  width: 100%;
  height: 132px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: #f8f5ef;
  color: #1f1a14;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
}
.mini-ripple-screen.is-dark {
  background: #0d0b09;
  color: #f2ece1;
}
.mini-ripple-screen.is-wave {
  animation: miniRipple 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}
@keyframes miniRipple {
  from {
    clip-path: circle(0% at 50% 50%);
  }
  to {
    clip-path: circle(120% at 50% 50%);
  }
}
.mini-ripple-screen strong {
  font: 600 17px/1.3 var(--evo-serif);
}
.mini-ripple-screen span {
  font-size: 12px;
  opacity: 0.78;
}

.lab-lightbox {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(6, 5, 4, 0.76);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 20px;
}
.lab-lb-card {
  width: min(460px, 100%);
  border-radius: 16px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  padding: 20px;
}
.lab-lb-head,
.lab-lb-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.lab-lb-body {
  padding: 28px 0;
  font-size: 14px;
  color: var(--evo-muted);
  line-height: 1.75;
}

/* 42 Scroll Parallax Box */
.scroll-parallax-box {
  width: 100%;
  height: 176px;
  overflow-y: auto;
  position: relative;
}
.sp-spacer {
  height: 420px;
  position: relative;
}
.sp-sticky {
  position: sticky;
  top: 0;
  height: 176px;
  overflow: hidden;
  display: grid;
  place-items: center;
}
.sp-bg {
  position: absolute;
  inset: -40px;
  background-image: radial-gradient(var(--evo-line) 1.5px, transparent 1.5px);
  background-size: 20px 20px;
}
.sp-mid {
  position: absolute;
  font: 600 44px/1 var(--evo-serif);
  color: var(--evo-info);
  opacity: 0.24;
  top: 76px;
}
.sp-fg {
  position: relative;
  z-index: 2;
  text-align: center;
  top: 48px;
}
.sp-fg strong {
  display: block;
  font-size: 14.5px;
}
.sp-fg span {
  font-size: 12px;
  color: var(--evo-muted);
}

/* 43 Scroll-Driven Narrative */
.scroll-story-wrap {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  width: 100%;
  height: 176px;
}
.ss-left {
  overflow-y: auto;
  padding: 12px;
  border-right: 1px solid var(--evo-line);
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.ss-item {
  padding: 14px 12px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  opacity: 0.55;
  transition: opacity 0.24s ease, border-color 0.24s ease;
}
.ss-item.is-active {
  opacity: 1;
  border-color: var(--evo-info);
}
.ss-item small {
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: var(--evo-info);
}
.ss-item strong {
  display: block;
  font-size: 13px;
  margin: 2px 0;
}
.ss-item p {
  margin: 0;
  font-size: 11.5px;
  color: var(--evo-muted);
}
.ss-right {
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  background: var(--evo-panel);
}
.ss-badge {
  align-self: flex-start;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
}
.ss-right strong {
  font: 600 22px/1.2 var(--evo-serif);
  color: var(--evo-info);
}
.ss-right p {
  margin: 0;
  font-size: 12px;
  color: var(--evo-muted);
}

/* 44 Reveal Stagger Compare */
.reveal-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  width: 100%;
}
.rc-col small {
  display: block;
  font-size: 11.5px;
  color: var(--evo-muted);
  margin-bottom: 8px;
}
.rc-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.rc-tile {
  display: block;
  height: 48px;
  border-radius: 8px;
  border: 1px solid var(--evo-line);
  background: var(--evo-info-soft);
}
.rc-tile.is-stagger {
  animation: rcUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes rcUp {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.92);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 45 Hero Entrance */
.hero-demo {
  text-align: center;
}
.hero-demo span,
.hero-demo strong,
.hero-demo p {
  display: block;
}
.hero-demo span {
  font-size: 11.5px;
  color: var(--evo-info);
  animation: rcUp 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0ms both;
}
.hero-demo strong {
  font: 600 22px/1.3 var(--evo-serif);
  margin: 4px 0;
  animation: rcUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) 90ms both;
}
.hero-demo p {
  margin: 0;
  font-size: 12.5px;
  color: var(--evo-muted);
  animation: rcUp 0.44s cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
}

/* 46 Hover Menu & Shrinking Header */
.nav-pair {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 16px;
  width: 100%;
  align-items: start;
}
.hover-menu-demo {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
}
.hm-trigger {
  min-height: 38px;
  padding: 0 14px;
  border-radius: 9px;
  border: 1px solid var(--evo-info);
  background: var(--evo-panel);
  color: var(--evo-info);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.hm-panel {
  margin-top: 8px;
  width: 196px;
  padding: 8px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  display: grid;
  gap: 6px;
  font-size: 12.5px;
  opacity: 0;
  transform: translateY(-6px);
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.hm-panel.is-open {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
.hm-panel span {
  padding: 5px 8px;
  border-radius: 6px;
  background: var(--evo-surface);
}

.shrink-doc-box {
  height: 152px;
  overflow-y: auto;
  overscroll-behavior: contain;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}
.sd-bar {
  position: sticky;
  top: 0;
  z-index: 2;
  height: 54px;
  pointer-events: none;
}
.sd-bar-inner {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 54px;
  padding: 0 14px;
  display: flex;
  align-items: center;
  background: color-mix(in srgb, var(--evo-panel) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--evo-line);
  pointer-events: auto;
  transition: height 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease,
    border-color 0.24s ease;
}
.sd-bar-inner strong {
  display: inline-block;
  font: 600 20px/1.2 var(--evo-serif);
  transform-origin: left center;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), color 0.24s ease;
}
.sd-bar.is-shrunk .sd-bar-inner {
  height: 34px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}
.sd-bar.is-shrunk .sd-bar-inner strong {
  transform: scale(0.68);
  color: var(--evo-info);
}
.sd-body {
  padding: 12px 14px 48px;
  font-size: 12px;
  color: var(--evo-muted);
  line-height: 1.75;
}
.sd-body p {
  margin: 0 0 10px;
}

@media (max-width: 900px) {
  .extra-grid,
  .skel-empty-grid,
  .reveal-compare,
  .nav-pair,
  .scroll-story-wrap {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .think-dot,
  .think-shimmer,
  .sk-line,
  .rc-tile.is-stagger,
  .hero-demo span,
  .hero-demo strong,
  .hero-demo p {
    animation: none !important;
  }
}
</style>
