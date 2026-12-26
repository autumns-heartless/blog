<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { LAB_MOTION_PRINCIPLES, LAB_PIXEL_DETAILS, LAB_UX_LAWS } from './lab-catalog'
import {
  activeDisplayName,
  activeDisplaySwatches,
} from '../.vitepress/theme/composables/useSiteSkin'

const chapters = [
  { id: 'sec-ux', num: '01', label: '6 大交互定律' },
  { id: 'sec-motion', num: '02', label: '9 种动效原则' },
  { id: 'sec-pixel', num: '03', label: '9 个上线像素细节' },
  { id: 'sec-color', num: '04', label: '配色与排版铁律' },
] as const

const activeChapter = ref<(typeof chapters)[number]['id']>('sec-ux')
const isCompactHeader = ref(false)
const activeIndex = computed(() =>
  Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapter.value),
  ),
)

function jumpTo(id: (typeof chapters)[number]['id']) {
  activeChapter.value = id
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onScroll() {
  const y = window.scrollY
  if (!isCompactHeader.value && y >= 220) isCompactHeader.value = true
  else if (isCompactHeader.value && y <= 160) isCompactHeader.value = false

  let current: (typeof chapters)[number]['id'] = chapters[0].id
  for (const ch of chapters) {
    const el = document.getElementById(ch.id)
    if (el && el.getBoundingClientRect().top <= 190) current = ch.id
  }
  activeChapter.value = current
}

// Interactive 1: 44x44 Hit Target tester
const showHitBounds = ref(true)
const goodHits = ref(0)
const badHits = ref(0)

// Interactive 2: Motion timing & easing live comparator
const raceState = ref<'idle' | 'run'>('idle')
const curveMode = ref<'spring' | 'linear'>('spring')
let raceTimer = 0
function triggerRace() {
  raceState.value = 'idle'
  window.clearTimeout(raceTimer)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      raceState.value = 'run'
    })
  })
  raceTimer = window.setTimeout(() => {
    raceState.value = 'idle'
  }, 1550)
}

// Interactive 3: Pixel blur micro demo
const blurIndex = ref(0)
const blurLabels = ['清晰态 · 宣纸鎏金', '柔切态 · 模糊过渡', '暗漆态 · 逐级微亮']
function cycleBlur() {
  blurIndex.value = (blurIndex.value + 1) % blurLabels.length
}

const typographyRules = [
  {
    num: '01',
    title: '亲密性（Proximity）',
    good: '标题与副标题间距 8px，模块之间拉开 32px，一眼分清谁和谁是一组。',
    bad: '所有元素等距散排，用户分不清标签到底归属上面还是下面的卡片。',
  },
  {
    num: '02',
    title: '四周等宽留白',
    good: '卡片上下左右留白保持对称平衡，让内容在框内有呼吸感。',
    bad: '左右顶到边界、上下却空出一大截，视觉立刻显得局促廉价。',
  },
  {
    num: '03',
    title: '8 倍数统一间距尺',
    good: '全站只用 8 / 16 / 24 / 32 / 48px 五档节奏，页面自然整齐有序。',
    bad: '随手写 13px、19px、27px，堆多了页面就会出现说不出的“歪斜感”。',
  },
]

const copiedPrompt = ref(false)
let copyTimer = 0
async function copySelfCheckPrompt() {
  const snippet =
    '请严格按《AI 高级感网页执行规范》检查本次界面：1) 热区 >=44px、同组 <=7 项；2) 动效时长 120–280ms、用前快后缓曲线；3) 嵌套圆角(内=外-边距)、半透明描边、统一图标线宽、暗色逐级提亮；4) 遵守 60-30-10 配色比例与 8px 间距尺。'
  try {
    await navigator.clipboard?.writeText(snippet)
  } catch {
    // ignore clipboard fallback
  }
  copiedPrompt.value = true
  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copiedPrompt.value = false
  }, 1600)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.clearTimeout(raceTimer)
  window.clearTimeout(copyTimer)
})
</script>

<template>
  <div class="rules-doc">
    <!-- Sticky shrinking sub-ribbon (with hysteresis, never jitters) -->
    <div class="rules-ribbon-slot">
      <div class="rules-ribbon" :class="{ 'is-compact': isCompactHeader }">
        <div class="rules-ribbon-left">
          <span class="rules-ribbon-tag">自检手册</span>
          <strong>AI 高级感网页执行规范</strong>
        </div>
        <div class="rules-ribbon-actions">
          <button
            type="button"
            class="rules-copy-btn"
            :class="{ 'is-done': copiedPrompt }"
            @click="copySelfCheckPrompt"
          >
            {{ copiedPrompt ? '已复制自检口令 ✓' : '一键复制 AI 自检口令' }}
          </button>
          <a class="rules-lab-link" :href="withBase('/ui-lab/#act-6')">展馆真效果 ↗</a>
        </div>
      </div>
    </div>

    <div class="rules-layout">
      <article class="rules-main">
        <!-- Chapter 01: 6 UX Laws -->
        <section id="sec-ux" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 01</span>
            <h2>6 大交互定律（结构与操作底线）</h2>
            <p>
              好看只能留住第一秒，好点、好找、不让人思考才决定用户愿不愿意留下来。这 6
              条是每次写界面前先过一遍的结构底线。
            </p>
          </header>

          <div class="law-grid">
            <div v-for="law in LAB_UX_LAWS" :key="law.num" class="law-card">
              <div class="law-top">
                <span class="law-num">{{ law.num }}</span>
                <span class="law-en">{{ law.en }}</span>
              </div>
              <h3>{{ law.title }}</h3>
              <p>{{ law.desc }}</p>
            </div>
          </div>

          <!-- Mini interactive lab: Hit Target 44x44 -->
          <div class="mini-lab">
            <div class="mini-lab-head">
              <div>
                <strong>现场体验 · 点击热区（Hit Target ≥ 44×44px）</strong>
                <p>图标视觉同样都是 16px，但左侧撑足了 44px 隐形热区，右侧只按图标本身大小响应。</p>
              </div>
              <button type="button" class="mini-toggle" @click="showHitBounds = !showHitBounds">
                {{ showHitBounds ? '隐藏热区虚线框' : '显示热区虚线框' }}
              </button>
            </div>
            <div class="hit-compare">
              <div class="hit-box is-good">
                <span class="hit-badge">推荐 · 44×44px 热区</span>
                <button
                  type="button"
                  class="hit-btn-good"
                  :class="{ 'show-bound': showHitBounds }"
                  aria-label="标准 44px 热区按钮"
                  @click="goodHits++"
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" stroke-linecap="round" />
                  </svg>
                </button>
                <small>点击命中 {{ goodHits }} 次 · 拇指与鼠标都能盲点</small>
              </div>
              <div class="hit-box is-bad">
                <span class="hit-badge">反例 · 18×18px 过小热区</span>
                <button
                  type="button"
                  class="hit-btn-bad"
                  :class="{ 'show-bound': showHitBounds }"
                  aria-label="过小 18px 热区按钮"
                  @click="badHits++"
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" stroke-linecap="round" />
                  </svg>
                </button>
                <small>点击命中 {{ badHits }} 次 · 稍微偏一点就点空</small>
              </div>
            </div>
          </div>
        </section>

        <!-- Chapter 02: 9 Motion Principles -->
        <section id="sec-motion" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 02</span>
            <h2>9 种动效原则（手感与节奏底线）</h2>
            <p>
              从迪士尼 12
              原则精简出的网页动效心法：让视线有牵引、操作有阻尼、时长克制不拖沓，正文阅读区保持绝对安静。
            </p>
          </header>

          <!-- Interactive Timing & Curve Comparator -->
          <div class="mini-lab">
            <div class="mini-lab-head">
              <div>
                <strong>现场体验 · 时长与缓动曲线对照仪</strong>
                <p>
                  点一次「发车对比」，同屏感受微反馈（150ms）、切页（280ms）和拖沓反例（1000ms）的手感差异。
                </p>
              </div>
              <div class="mini-controls">
                <button
                  type="button"
                  class="mini-toggle"
                  @click="curveMode = curveMode === 'spring' ? 'linear' : 'spring'"
                >
                  曲线：{{ curveMode === 'spring' ? '苹果前快后缓' : '机械 Linear' }}
                </button>
                <button type="button" class="mini-primary" @click="triggerRace">发车对比 →</button>
              </div>
            </div>
            <div
              class="race-tracks"
              :class="{ 'is-running': raceState === 'run', 'is-linear': curveMode === 'linear' }"
            >
              <div class="race-row">
                <span class="race-label">
                  <strong>150ms</strong>
                  微反馈（按钮 / 悬停）
                </span>
                <div class="race-rail"><i class="race-dot d-fast"></i></div>
              </div>
              <div class="race-row">
                <span class="race-label">
                  <strong>280ms</strong>
                  切页 / 展开 / 换肤
                </span>
                <div class="race-rail"><i class="race-dot d-mid"></i></div>
              </div>
              <div class="race-row is-slow">
                <span class="race-label">
                  <strong>1000ms</strong>
                  拖沓反例（严禁用于日常交互）
                </span>
                <div class="race-rail"><i class="race-dot d-slow"></i></div>
              </div>
            </div>
          </div>

          <div class="principle-grid">
            <div v-for="item in LAB_MOTION_PRINCIPLES" :key="item.num" class="principle-card">
              <div class="law-top">
                <span class="law-num">{{ item.num }}</span>
                <span class="law-en">{{ item.en }}</span>
              </div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </div>
          </div>
        </section>

        <!-- Chapter 03: 9 Pixel Details -->
        <section id="sec-pixel" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 03</span>
            <h2>9 个拉开“上线高级感”的像素细节</h2>
            <p>
              很多页面大结构没毛病，但上线总觉得“糙了一点”，差距几乎都藏在这 9
              个肉眼未必说得出、却能立刻感受到的像素细节里。
            </p>
          </header>

          <div class="pixel-grid">
            <div v-for="item in LAB_PIXEL_DETAILS" :key="item.num" class="pixel-card">
              <div class="pixel-visual">
                <!-- 01 Nested Radius -->
                <div v-if="item.num === '01'" class="pv-nested">
                  <div class="pv-outer"><span>内=外-距</span></div>
                </div>
                <!-- 02 Translucent Border -->
                <div v-else-if="item.num === '02'" class="pv-border">
                  <span class="pv-b-good">rgba 透明边</span>
                  <span class="pv-b-bad">死灰实线</span>
                </div>
                <!-- 03 Subtle Gradient -->
                <div v-else-if="item.num === '03'" class="pv-grad"></div>
                <!-- 04 Icon Stroke -->
                <div v-else-if="item.num === '04'" class="pv-icons">
                  <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7" /></svg>
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="5" y="5" width="14" height="14" rx="3" />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </div>
                <!-- 05 Edge Fade -->
                <div v-else-if="item.num === '05'" class="pv-fade">
                  <span>卡片 A</span>
                  <span>卡片 B</span>
                  <span>卡片 C</span>
                  <span>卡片 D</span>
                </div>
                <!-- 06 Blur Transition -->
                <button
                  v-else-if="item.num === '06'"
                  type="button"
                  class="pv-blur"
                  @click="cycleBlur"
                >
                  <Transition name="micro-blur" mode="out-in">
                    <span :key="blurIndex">{{ blurLabels[blurIndex] }} · 点我</span>
                  </Transition>
                </button>
                <!-- 07 Dark Elevation -->
                <div v-else-if="item.num === '07'" class="pv-elev">
                  <span style="background: #0a0908">#0a0908</span>
                  <span style="background: #12100e">#12100e</span>
                  <span style="background: #1a1714">#1a1714</span>
                </div>
                <!-- 08 Multiply Blend -->
                <div v-else-if="item.num === '08'" class="pv-multiply">
                  <span>白底融纸</span>
                </div>
                <!-- 09 Dynamic Viewport -->
                <div v-else class="pv-dvh">
                  <span>100dvh</span>
                  <small>防移动端地址栏跳动</small>
                </div>
              </div>

              <div class="pixel-body">
                <div class="law-top">
                  <span class="law-num">{{ item.num }}</span>
                  <span class="law-en">{{ item.en }}</span>
                </div>
                <h3>{{ item.title }}</h3>
                <p>{{ item.desc }}</p>
              </div>
            </div>
          </div>

          <div class="section-bridge">
            <span>想亲手拖拽滑块、放大查看这 9 项细节的「改前 vs 改后」实景对照？</span>
            <a :href="withBase('/ui-lab/#act-6')">跳转展馆第六幕实测 ↗</a>
          </div>
        </section>

        <!-- Chapter 04: Color & Typography Iron Rules -->
        <section id="sec-color" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 04</span>
            <h2>配色与排版铁律（60-30-10 与三规矩）</h2>
            <p>
              高级感不是多加颜色，而是严格控制面积比例。下面这条色带实时同步你当前正在使用的全站皮肤（{{
                activeDisplayName
              }}）：
            </p>
          </header>

          <div class="ratio-card">
            <div class="ratio-bar" aria-label="60-30-10 当前皮肤色彩比例">
              <div
                class="ratio-seg"
                :style="{ flex: 6, backgroundColor: activeDisplaySwatches[0] }"
              >
                <span>60% 主底</span>
              </div>
              <div
                class="ratio-seg"
                :style="{ flex: 3, backgroundColor: activeDisplaySwatches[1] }"
              >
                <span>30% 承载</span>
              </div>
              <div
                class="ratio-seg"
                :style="{ flex: 1, backgroundColor: activeDisplaySwatches[2] }"
              >
                <span>10%</span>
              </div>
            </div>
            <ul class="color-rules-list">
              <li>
                <strong>双色铺稳 + 单跳色只给按钮</strong>
                ：两个和谐底/字色定调子，高对比跳色只给主 CTA，不四处乱涂。
              </li>
              <li>
                <strong>深色也能做强调色</strong>
                ：高对比不一定靠刺眼亮色，暖白底上用纯墨黑/深酒红反而稳稳收住画面。
              </li>
              <li>
                <strong>冷暖互补</strong>
                ：暖宣纸底配冷青/深墨点缀，冷深空底配暖琥珀/柔光提气。
              </li>
            </ul>
          </div>

          <div class="typo-grid">
            <div v-for="rule in typographyRules" :key="rule.num" class="typo-card">
              <span class="law-num">规矩 {{ rule.num }}</span>
              <h3>{{ rule.title }}</h3>
              <p class="typo-good">
                <strong>✓ 正确：</strong>
                {{ rule.good }}
              </p>
              <p class="typo-bad">
                <strong>× 避坑：</strong>
                {{ rule.bad }}
              </p>
            </div>
          </div>

          <div class="scale-ruler">
            <span class="ruler-title">8px 间距韵律尺</span>
            <div class="ruler-steps">
              <div v-for="px in [8, 16, 24, 32, 48]" :key="px" class="ruler-item">
                <i :style="{ width: `${px}px`, height: '14px' }"></i>
                <span>{{ px }}px</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Cross-manual footer -->
        <footer class="manual-footer">
          <a class="manual-nav-card" :href="withBase('/ui-lab/')">
            <small>← 返回展馆</small>
            <strong>交互灵感馆 · 46 项实景特效陈列</strong>
          </a>
          <a class="manual-nav-card is-next" :href="withBase('/ui-lab/playbook')">
            <small>下一篇馆藏手册 →</small>
            <strong>40 源 UI / 交互 / 动效全档案与点菜词典</strong>
          </a>
        </footer>
      </article>

      <!-- Right sticky elastic TOC -->
      <aside class="rules-aside" aria-label="本文章节目录">
        <div class="toc-box">
          <span class="toc-title">规范目录</span>
          <div class="toc-list">
            <span
              class="toc-indicator"
              :style="{ transform: `translateY(${activeIndex * 40}px)` }"
              aria-hidden="true"
            ></span>
            <button
              v-for="ch in chapters"
              :key="ch.id"
              type="button"
              class="toc-link"
              :class="{ 'is-active': activeChapter === ch.id }"
              @click="jumpTo(ch.id)"
            >
              <span>{{ ch.num }}</span>
              {{ ch.label }}
            </button>
          </div>
          <div class="toc-extra">
            <a :href="withBase('/ui-lab/playbook')">读《40 源全档案》 →</a>
            <a :href="withBase('/ui-lab/')">回展馆试特效 ↗</a>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.rules-doc {
  position: relative;
}

.rules-ribbon-slot {
  position: sticky;
  top: 66px;
  z-index: 16;
  height: 54px;
  margin-bottom: 24px;
}

.rules-ribbon {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 16px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-nav-bg, var(--evo-panel));
  backdrop-filter: blur(14px);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.22s ease;
}

.rules-ribbon.is-compact {
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
}

.rules-ribbon-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.rules-ribbon-tag {
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-size: 11px;
  font-weight: 600;
  flex: 0 0 auto;
}

.rules-ribbon-left strong {
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rules-ribbon-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
}

.rules-copy-btn {
  min-height: 34px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, transform 0.16s ease;
}

.rules-copy-btn:hover {
  border-color: var(--evo-info);
}

.rules-copy-btn.is-done {
  border-color: var(--evo-accent);
  background: var(--evo-accent);
  color: var(--evo-accent-ink, #fff);
  transform: scale(0.98);
}

.rules-lab-link {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 10px;
  border-radius: 8px;
  color: var(--evo-info);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
}

.rules-lab-link:hover {
  background: var(--evo-info-soft);
}

.rules-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 236px;
  gap: 32px;
  align-items: start;
}

.doc-section {
  scroll-margin-top: 134px;
  padding-bottom: 40px;
  margin-bottom: 40px;
  border-bottom: 1px solid var(--evo-line);
}

.doc-section:last-of-type {
  border-bottom: 0;
  margin-bottom: 16px;
}

.sec-head {
  margin-bottom: 22px;
}

.sec-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--evo-info);
  margin-bottom: 6px;
}

.sec-head h2 {
  margin: 0;
  font: 500 clamp(22px, 2.8vw, 30px) / 1.32 var(--evo-serif);
  border: 0;
  padding: 0;
}

.sec-head p {
  margin: 8px 0 0;
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--evo-muted);
}

.law-grid,
.principle-grid,
.pixel-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.law-card,
.principle-card,
.pixel-card,
.typo-card {
  border: 1px solid var(--evo-line);
  border-radius: 14px;
  background: var(--evo-panel);
  padding: 16px;
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.law-card:hover,
.principle-card:hover,
.pixel-card:hover {
  border-color: var(--evo-info);
  transform: translateY(-1px);
}

.law-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.law-num {
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  font-weight: 600;
  color: var(--evo-info);
}

.law-en {
  font-size: 11px;
  color: var(--evo-muted);
}

.law-card h3,
.principle-card h3,
.pixel-card h3,
.typo-card h3 {
  margin: 0 0 6px;
  font-size: 15.5px;
  font-weight: 600;
}

.law-card p,
.principle-card p,
.pixel-card p {
  margin: 0;
  font-size: 13px;
  line-height: 1.75;
  color: var(--evo-muted);
}

.mini-lab {
  margin: 18px 0;
  padding: 18px;
  border-radius: 16px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
}

.mini-lab-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.mini-lab-head strong {
  font-size: 14.5px;
  font-weight: 600;
}

.mini-lab-head p {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--evo-muted);
  line-height: 1.65;
}

.mini-controls {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.mini-toggle,
.mini-primary {
  min-height: 36px;
  padding: 0 12px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.mini-toggle {
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
}

.mini-primary {
  border: 1px solid var(--evo-accent);
  background: var(--evo-accent);
  color: var(--evo-accent-ink, #fff);
  font-weight: 600;
}

.hit-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.hit-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  text-align: center;
}

.hit-badge {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--evo-info);
}

.hit-box.is-bad .hit-badge {
  color: var(--evo-muted);
}

.hit-btn-good,
.hit-btn-bad {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed transparent;
  background: transparent;
  color: var(--evo-text);
  cursor: pointer;
  border-radius: 10px;
  transition: transform 0.14s ease, background-color 0.14s ease;
}

.hit-btn-good {
  width: 44px;
  height: 44px;
}

.hit-btn-bad {
  width: 18px;
  height: 18px;
  margin: 13px 0;
  border-radius: 4px;
}

.hit-btn-good.show-bound {
  border-color: var(--evo-info);
  background: var(--evo-info-soft);
}

.hit-btn-bad.show-bound {
  border-color: var(--evo-accent);
  background: var(--evo-accent-soft);
}

.hit-btn-good:active,
.hit-btn-bad:active {
  transform: scale(0.92);
}

.hit-btn-good svg,
.hit-btn-bad svg {
  width: 16px;
  height: 16px;
  stroke: currentColor;
  stroke-width: 1.75;
}

.hit-box small {
  font-size: 12px;
  color: var(--evo-muted);
}

.race-tracks {
  display: grid;
  gap: 10px;
}

.race-row {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
}

.race-label {
  font-size: 12.5px;
  color: var(--evo-muted);
}

.race-label strong {
  color: var(--evo-text);
  font-family: ui-monospace, SFMono-Regular, monospace;
}

.race-rail {
  position: relative;
  height: 22px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  overflow: hidden;
}

.race-dot {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 34px;
  height: 14px;
  border-radius: 999px;
  background: var(--evo-accent);
  transform: translateX(0);
}

.race-row.is-slow .race-dot {
  background: var(--evo-muted);
}

.race-tracks.is-running .race-dot {
  left: calc(100% - 37px);
}

.race-tracks .d-fast {
  transition: left 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.race-tracks .d-mid {
  transition: left 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
.race-tracks .d-slow {
  transition: left 1000ms cubic-bezier(0.22, 1, 0.36, 1);
}
.race-tracks.is-linear .race-dot {
  transition-timing-function: linear;
}

/* Pixel visual thumbnails */
.pixel-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
}

.pixel-visual {
  height: 76px;
  border-radius: 10px;
  background: var(--evo-surface);
  border: 1px solid var(--evo-line);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  overflow: hidden;
}

.pv-outer {
  padding: 6px;
  border-radius: 16px;
  border: 1px solid var(--evo-info);
  background: var(--evo-panel);
}

.pv-outer span {
  display: block;
  padding: 8px 14px;
  border-radius: 10px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-size: 11px;
  font-weight: 600;
}

.pv-border {
  display: flex;
  gap: 8px;
  font-size: 11px;
}

.pv-b-good {
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}

.pv-b-bad {
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid #888;
  color: var(--evo-muted);
}

.pv-grad {
  width: 88%;
  height: 44px;
  border-radius: 10px;
  background: linear-gradient(
    135deg,
    var(--evo-panel),
    var(--evo-info-soft),
    var(--evo-accent-soft)
  );
  border: 1px solid var(--evo-line);
}

.pv-icons {
  display: flex;
  gap: 14px;
  color: var(--evo-info);
}

.pv-icons svg {
  width: 24px;
  height: 24px;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pv-fade {
  display: flex;
  gap: 6px;
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 18px, #000 calc(100% - 18px), transparent);
}

.pv-fade span {
  flex: 0 0 auto;
  padding: 5px 10px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  font-size: 11px;
}

.pv-blur {
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  border-radius: 9px;
  padding: 7px 12px;
  font-size: 11.5px;
  cursor: pointer;
}

.micro-blur-enter-active,
.micro-blur-leave-active {
  transition: opacity 0.18s ease, filter 0.18s ease;
}

.micro-blur-enter-from,
.micro-blur-leave-to {
  opacity: 0;
  filter: blur(2px);
}

.pv-elev {
  display: flex;
  gap: 6px;
}

.pv-elev span {
  padding: 8px 6px;
  border-radius: 7px;
  color: #e8e0d0;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.pv-multiply {
  width: 82%;
  height: 44px;
  border-radius: 8px;
  background: #f5efe2;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pv-multiply span {
  padding: 4px 10px;
  background: #ffffff;
  color: #463a2c;
  font-size: 11.5px;
  font-weight: 600;
  mix-blend-mode: multiply;
}

.pv-dvh {
  text-align: center;
}

.pv-dvh span {
  display: block;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 14px;
  font-weight: 700;
  color: var(--evo-info);
}

.pv-dvh small {
  font-size: 10.5px;
  color: var(--evo-muted);
}

.section-bridge {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 16px;
  padding: 14px 18px;
  border-radius: 12px;
  border: 1px dashed var(--evo-line);
  background: var(--evo-info-soft);
  font-size: 13.5px;
}

.section-bridge a {
  color: var(--evo-info);
  font-weight: 600;
  text-decoration: none;
}

.ratio-card {
  padding: 18px;
  border-radius: 16px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  margin-bottom: 16px;
}

.ratio-bar {
  display: flex;
  height: 44px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--evo-line);
  margin-bottom: 14px;
}

.ratio-seg {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11.5px;
  font-weight: 600;
}

.ratio-seg span {
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.36);
  color: #ffffff;
}

.color-rules-list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 8px;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--evo-muted);
}

.color-rules-list strong {
  color: var(--evo-text);
}

.typo-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}

.typo-good,
.typo-bad {
  margin: 6px 0 0;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--evo-muted);
}

.typo-good strong {
  color: var(--evo-info);
}

.typo-bad strong {
  color: var(--evo-accent);
}

.scale-ruler {
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.ruler-title {
  font-size: 13px;
  font-weight: 600;
}

.ruler-steps {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.ruler-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11.5px;
  color: var(--evo-muted);
}

.ruler-item i {
  display: inline-block;
  border-radius: 4px;
  background: var(--evo-info);
}

.manual-footer {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 28px;
}

.manual-nav-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  text-decoration: none;
  color: var(--evo-text);
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.manual-nav-card:hover {
  border-color: var(--evo-info);
  transform: translateY(-2px);
}

.manual-nav-card.is-next {
  text-align: right;
}

.manual-nav-card small {
  font-size: 12px;
  color: var(--evo-info);
}

.manual-nav-card strong {
  font-size: 15px;
  font-weight: 600;
}

/* Right sticky elastic TOC */
.rules-aside {
  position: sticky;
  top: 136px;
}

.toc-box {
  padding: 16px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}

.toc-title {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--evo-muted);
  margin-bottom: 10px;
}

.toc-list {
  position: relative;
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--evo-line);
  padding-left: 10px;
}

.toc-indicator {
  position: absolute;
  left: -1.5px;
  top: 6px;
  width: 2.5px;
  height: 28px;
  border-radius: 999px;
  background: var(--evo-accent);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.toc-link {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 8px;
  border: 0;
  background: transparent;
  color: var(--evo-muted);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
  transition: color 0.16s ease, background-color 0.16s ease;
}

.toc-link span {
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  opacity: 0.7;
}

.toc-link:hover,
.toc-link.is-active {
  color: var(--evo-text);
  font-weight: 600;
  background: var(--evo-info-soft);
}

.toc-extra {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--evo-line);
}

.toc-extra a {
  font-size: 12.5px;
  color: var(--evo-info);
  text-decoration: none;
  padding: 4px 0;
}

.toc-extra a:hover {
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .rules-layout {
    grid-template-columns: 1fr;
  }
  .rules-aside {
    display: none;
  }
}

@media (max-width: 768px) {
  .law-grid,
  .principle-grid,
  .pixel-grid,
  .typo-grid,
  .hit-compare,
  .manual-footer {
    grid-template-columns: 1fr;
  }
  .race-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
  .rules-ribbon-left strong {
    display: none;
  }
  .manual-nav-card.is-next {
    text-align: left;
  }
}
</style>
