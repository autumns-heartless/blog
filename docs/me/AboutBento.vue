<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import BrandEmblem from '../.vitepress/theme/components/BrandEmblem.vue'

interface StackItem {
  name: string
  color: string
  group: 'languages' | 'frameworks' | 'tools'
}

const languages: StackItem[] = [
  { name: 'HTML5', color: '#E34F26', group: 'languages' },
  { name: 'CSS3', color: '#1572B6', group: 'languages' },
  { name: 'JavaScript', color: '#E5C419', group: 'languages' },
  { name: 'TypeScript', color: '#3178C6', group: 'languages' },
  { name: 'Shell Script', color: '#4EAA25', group: 'languages' },
]

const frameworks: StackItem[] = [
  { name: 'WebPack', color: '#61B7E8', group: 'frameworks' },
  { name: 'Rollup', color: '#EC4A3F', group: 'frameworks' },
  { name: 'Vite', color: '#646CFF', group: 'frameworks' },
  { name: 'React', color: '#38BDF8', group: 'frameworks' },
  { name: 'Next.js', color: '#64748B', group: 'frameworks' },
  { name: 'Ant Design', color: '#1677FF', group: 'frameworks' },
  { name: 'Vue.js', color: '#42B883', group: 'frameworks' },
  { name: 'Express', color: '#64748B', group: 'frameworks' },
  { name: 'Jest', color: '#C21325', group: 'frameworks' },
  { name: 'Lodash', color: '#3498DB', group: 'frameworks' },
  { name: 'Sass', color: '#CC6699', group: 'frameworks' },
  { name: 'Less', color: '#3B6CB7', group: 'frameworks' },
  { name: 'Tailwind CSS', color: '#06B6D4', group: 'frameworks' },
  { name: 'Swiper', color: '#6332F6', group: 'frameworks' },
]

const tools: StackItem[] = [
  { name: 'VS Code', color: '#007ACC', group: 'tools' },
  { name: 'WebStorm', color: '#22C55E', group: 'tools' },
  { name: 'Git', color: '#F05032', group: 'tools' },
  { name: 'iTerm2', color: '#64748B', group: 'tools' },
  { name: 'Zsh', color: '#F15A24', group: 'tools' },
  { name: 'Homebrew', color: '#FBB040', group: 'tools' },
  { name: 'Node.js', color: '#339933', group: 'tools' },
  { name: 'Pnpm', color: '#F69220', group: 'tools' },
  { name: 'Yarn', color: '#2C8EBB', group: 'tools' },
  { name: 'Prettier', color: '#EAB308', group: 'tools' },
  { name: 'ESLint', color: '#6366F1', group: 'tools' },
  { name: 'Vercel', color: '#64748B', group: 'tools' },
  { name: 'Netlify', color: '#00C7B7', group: 'tools' },
]

const rowOne = [...languages, ...frameworks.slice(0, 10)]
const rowTwo = [...frameworks.slice(10), ...tools]

const stackGroups = [
  { key: 'languages', title: 'Languages', subtitle: '核心语言', items: languages },
  {
    key: 'frameworks',
    title: 'Frameworks, Platforms & Libraries',
    subtitle: '框架与生态',
    items: frameworks,
  },
  { key: 'tools', title: 'Editors & Tools', subtitle: '编辑器与工具链', items: tools },
]

const totalStackCount = languages.length + frameworks.length + tools.length
const wechatId = 'Z1127530756'
const copied = ref(false)
const stackView = ref<'marquee' | 'grid'>('marquee')
let copyTimer = 0

// 12. Animated number count-up on mount (tabular-nums)
const displayLangCount = ref(languages.length)
const displayFwCount = ref(frameworks.length)
const displayToolCount = ref(tools.length)
let countRaf = 0

// 10. Tactile Card Stack shuffle (authentic personal fragments)
const noteCards = ref([
  {
    id: 'n1',
    tag: '座右铭',
    title: '秋天没有心，即没有忧愁',
    body: '写代码和做工具一样，尽量把复杂留给自己，把顺手留给使用的人。',
  },
  {
    id: 'n2',
    tag: '效率原则',
    title: '重复 3 遍的事尽量 AI 化',
    body: '从收藏整理、构建检查到页面巡检，把重复动作沉淀成可复用的脚本和工作流。',
  },
  {
    id: 'n3',
    tag: '成长方向',
    title: '从前端走向全栈与 AI 工程',
    body: '把真实项目里的架构取舍、踩坑记录和可视化交互都留在公开笔记里。',
  },
])
const activeCardIndex = ref(0)
const cardFlying = ref(false)
let shuffleTimer = 0

function shuffleNoteCard() {
  if (cardFlying.value) return
  cardFlying.value = true
  window.clearTimeout(shuffleTimer)
  shuffleTimer = window.setTimeout(() => {
    activeCardIndex.value = (activeCardIndex.value + 1) % noteCards.value.length
    cardFlying.value = false
  }, 220)
}

function cardDepth(idx: number) {
  return (idx - activeCardIndex.value + noteCards.value.length) % noteCards.value.length
}

onMounted(() => {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const targets = [languages.length, frameworks.length, tools.length]
  const start = performance.now()
  const duration = 560
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / duration)
    const ease = 1 - Math.pow(1 - p, 3)
    displayLangCount.value = Math.max(1, Math.round(targets[0] * ease))
    displayFwCount.value = Math.max(1, Math.round(targets[1] * ease))
    displayToolCount.value = Math.max(1, Math.round(targets[2] * ease))
    if (p < 1) {
      countRaf = window.requestAnimationFrame(tick)
    } else {
      displayLangCount.value = targets[0]
      displayFwCount.value = targets[1]
      displayToolCount.value = targets[2]
    }
  }
  countRaf = window.requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  window.clearTimeout(copyTimer)
  window.clearTimeout(shuffleTimer)
  window.cancelAnimationFrame(countRaf)
})

async function copyWechat() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(wechatId)
    } else {
      const input = document.createElement('textarea')
      input.value = wechatId
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
    }
    copied.value = true
    window.clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <main class="about-bento-page" aria-labelledby="about-title">
    <div class="bento-grid">
      <!-- 1. Hero Identity & Motto -->
      <section class="bento-card bento-hero" data-spotlight data-reveal>
        <div class="hero-identity">
          <BrandEmblem :size="30" />
          <h1 id="about-title">秋天没有心</h1>
        </div>
        <blockquote class="motto-box">
          <p class="motto-main">秋天没有心，既没有忧愁</p>
          <footer>—— 永远被技术所折服</footer>
        </blockquote>
        <p class="hero-note">
          前端开发工程师，持续向全栈与 AI
          工程协作演进；把重复的工作沉淀成工具，把想清楚的问题留成公开笔记。
        </p>
        <nav class="hero-shortcuts" aria-label="快捷入口">
          <a :href="withBase('/works/')">
            作品集
            <span aria-hidden="true">↗</span>
          </a>
          <a :href="withBase('/ai/')">
            AI 实验室
            <span aria-hidden="true">↗</span>
          </a>
          <a :href="withBase('/radar/')">
            前沿雷达
            <span aria-hidden="true">↗</span>
          </a>
          <a :href="withBase('/growth/')">
            成长轨迹
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </section>

      <!-- 2. Contact / WeChat Card -->
      <section class="bento-card bento-contact" data-spotlight data-reveal>
        <h2>交个朋友</h2>
        <p class="muted-copy">添加好友时请添加备注，谢谢！</p>
        <div class="wechat-box">
          <div class="wechat-meta">
            <span class="wechat-label">WeChat</span>
            <code class="wechat-code">{{ wechatId }}</code>
          </div>
          <button
            type="button"
            class="copy-wechat-btn"
            :class="{ 'is-copied': copied }"
            @click="copyWechat"
          >
            {{ copied ? '已复制 ✓' : '复制微信号' }}
          </button>
        </div>
        <div class="wechat-badge-wrap">
          <img
            class="no-medium-zoom"
            src="https://img.shields.io/badge/WeChat-Z1127530756-07C160?logo=wechat"
            alt="WeChat Z1127530756"
            loading="lazy"
          />
        </div>
      </section>

      <!-- 3. Resume Entry Card -->
      <section class="bento-card bento-resume" data-spotlight data-reveal>
        <h2>在线简历</h2>
        <p class="muted-copy">支持站内居中预览、新窗口独立阅读与浏览器打印导出 PDF。</p>
        <a class="resume-cta" :href="withBase('/me/resume/')">
          <span>查看在线简历</span>
          <span class="arrow" aria-hidden="true">→</span>
        </a>
      </section>

      <!-- 4. Stack Metrics Overview -->
      <section class="bento-card bento-metrics" data-spotlight data-reveal>
        <h2>常用技术栈</h2>
        <div class="metric-row">
          <div class="metric-item">
            <strong>{{ String(displayLangCount).padStart(2, '0') }}</strong>
            <span>核心语言</span>
          </div>
          <div class="metric-item">
            <strong>{{ displayFwCount }}</strong>
            <span>框架与生态</span>
          </div>
          <div class="metric-item">
            <strong>{{ displayToolCount }}</strong>
            <span>工程与工具</span>
          </div>
        </div>
        <p class="muted-copy">
          覆盖 Vue / React / TypeScript / Vite / Node.js
          与日常自动化工具链，在真实交付与个人项目里持续打磨。
        </p>
      </section>

      <!-- 4b. Tactile Personal Story Card Stack -->
      <section class="bento-card bento-stories" data-spotlight data-reveal>
        <div class="stories-head">
          <h2>几句自白</h2>
          <button type="button" class="stories-next-btn" @click="shuffleNoteCard">换一张 ↻</button>
        </div>
        <div
          class="story-stack"
          role="button"
          tabindex="0"
          aria-label="点击切换下一张个人自白卡片"
          @click="shuffleNoteCard"
          @keydown.enter.prevent="shuffleNoteCard"
          @keydown.space.prevent="shuffleNoteCard"
        >
          <article
            v-for="(item, idx) in noteCards"
            :key="item.id"
            class="story-card"
            :class="{ 'is-flying': cardFlying && cardDepth(idx) === 0 }"
            :data-depth="cardDepth(idx)"
          >
            <span class="story-tag">{{ item.tag }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>
      </section>

      <!-- 5. Tech Stack Dual-Row Marquee / Expandable Grid -->
      <section
        class="bento-card bento-stack"
        data-spotlight
        data-reveal
        aria-labelledby="about-stack-title"
      >
        <header class="stack-header">
          <div class="stack-title-row">
            <h2 id="about-stack-title">技术栈一览</h2>
            <span class="stack-count">{{ totalStackCount }} 项日常工具</span>
          </div>
          <div
            class="stack-mode-toggle"
            data-elastic-tabs="pill"
            role="group"
            aria-label="技术栈展示方式"
          >
            <button
              type="button"
              :aria-pressed="stackView === 'marquee'"
              @click="stackView = 'marquee'"
            >
              跑马灯
            </button>
            <button type="button" :aria-pressed="stackView === 'grid'" @click="stackView = 'grid'">
              全部平铺
            </button>
          </div>
        </header>

        <div v-if="stackView === 'marquee'" class="marquee-stage" aria-label="技术栈双行跑马灯">
          <p class="marquee-hint">鼠标悬停可暂停滚动，或切到「全部平铺」按分类查看。</p>
          <div class="marquee-track-wrap">
            <div class="marquee-track track-left">
              <div class="marquee-group">
                <span v-for="item in rowOne" :key="'r1a-' + item.name" class="stack-pill">
                  <i class="stack-dot" :style="{ backgroundColor: item.color }"></i>
                  {{ item.name }}
                </span>
              </div>
              <div class="marquee-group" aria-hidden="true">
                <span v-for="item in rowOne" :key="'r1b-' + item.name" class="stack-pill">
                  <i class="stack-dot" :style="{ backgroundColor: item.color }"></i>
                  {{ item.name }}
                </span>
              </div>
            </div>
          </div>

          <div class="marquee-track-wrap">
            <div class="marquee-track track-right">
              <div class="marquee-group">
                <span v-for="item in rowTwo" :key="'r2a-' + item.name" class="stack-pill">
                  <i class="stack-dot" :style="{ backgroundColor: item.color }"></i>
                  {{ item.name }}
                </span>
              </div>
              <div class="marquee-group" aria-hidden="true">
                <span v-for="item in rowTwo" :key="'r2b-' + item.name" class="stack-pill">
                  <i class="stack-dot" :style="{ backgroundColor: item.color }"></i>
                  {{ item.name }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="stack-groups-grid">
          <div v-for="group in stackGroups" :key="group.key" class="stack-group-block">
            <div class="stack-group-head">
              <h3>{{ group.subtitle }}</h3>
              <span>{{ group.title }}</span>
            </div>
            <div class="stack-pills-wrap">
              <span v-for="item in group.items" :key="item.name" class="stack-pill">
                <i class="stack-dot" :style="{ backgroundColor: item.color }"></i>
                {{ item.name }}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.about-bento-page {
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 44px 32px 76px;
  color: var(--evo-text, var(--vp-c-text-1));
}

.about-bento-page * {
  box-sizing: border-box;
}

.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
}

.bento-card {
  display: flex;
  flex-direction: column;
  padding: 26px 28px;
  border-radius: 18px;
  background: var(--evo-panel, var(--vp-c-bg-soft));
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  min-width: 0;
}

.bento-hero {
  grid-column: span 8;
}

.bento-contact {
  grid-column: span 4;
}

.bento-resume {
  grid-column: span 4;
}

.bento-metrics {
  grid-column: span 4;
}

.bento-stories {
  grid-column: span 4;
}

@media (hover: hover) and (pointer: fine) {
  .bento-grid:hover .bento-card:not(:hover) {
    opacity: 0.86;
  }
}

.bento-card {
  transition: opacity 0.24s ease, border-color 0.24s ease, transform 0.26s ease;
}

.stories-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.stories-head h2 {
  margin: 0;
}

.stories-next-btn {
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  background: var(--evo-surface, var(--vp-c-bg-alt));
  color: var(--evo-info, var(--vp-c-brand-1));
  border-radius: 999px;
  padding: 5px 11px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.16s ease;
}

.stories-next-btn:hover {
  border-color: var(--evo-info, var(--vp-c-brand-1));
}

.stories-next-btn:active {
  transform: scale(0.95);
}

.story-stack {
  position: relative;
  min-height: 158px;
  margin-top: 4px;
  cursor: pointer;
}

.story-card {
  position: absolute;
  inset: 0 0 18px 0;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  background: var(--evo-surface, var(--vp-c-bg-alt));
  box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.36);
  transition: transform 0.4s cubic-bezier(0.34, 1.25, 0.64, 1), opacity 0.3s ease,
    border-color 0.25s ease;
}

.story-card[data-depth='0'] {
  z-index: 3;
  transform: translate3d(0, 0, 0) scale(1);
  opacity: 1;
  border-color: color-mix(in srgb, var(--evo-info, var(--vp-c-brand-1)) 45%, transparent);
}

.story-card[data-depth='1'] {
  z-index: 2;
  transform: translate3d(0, 12px, 0) scale(0.95);
  opacity: 0.72;
}

.story-card[data-depth='2'] {
  z-index: 1;
  transform: translate3d(0, 22px, 0) scale(0.9);
  opacity: 0.42;
}

.story-card.is-flying {
  transform: translate3d(96px, -8px, 0) rotate(6deg) scale(0.94) !important;
  opacity: 0 !important;
}

.story-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  color: var(--evo-info, var(--vp-c-brand-1));
  margin-bottom: 6px;
}

.story-card h3 {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 600;
  color: var(--evo-text, var(--vp-c-text-1));
}

.story-card p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--evo-muted, var(--vp-c-text-2));
}

.bento-stack {
  grid-column: span 12;
}

.hero-identity {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.bento-hero h1 {
  margin: 0;
  font: 600 clamp(32px, 4vw, 44px) / 1.25 var(--evo-serif, Georgia, serif);
  letter-spacing: 0.03em;
  color: var(--evo-text, var(--vp-c-text-1));
}

.bento-card h2 {
  margin: 0 0 10px;
  font: 600 22px / 1.35 var(--evo-serif, Georgia, serif);
  color: var(--evo-text, var(--vp-c-text-1));
  border: 0;
  padding: 0;
}

.motto-box {
  margin: 18px 0 14px;
  padding: 16px 20px;
  border-radius: 12px;
  border-left: 3px solid var(--evo-info, var(--vp-c-brand-1));
  background: var(--evo-surface, var(--vp-c-bg-alt));
}

.motto-main {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.7;
  color: var(--evo-text, var(--vp-c-text-1));
}

.motto-box footer {
  margin-top: 6px;
  font-size: 13px;
  color: var(--evo-info, var(--vp-c-brand-1));
  text-align: right;
}

.hero-note,
.muted-copy {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--evo-muted, var(--vp-c-text-2));
}

.hero-shortcuts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
  padding-top: 20px;
}

.hero-shortcuts a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  background: var(--evo-surface, var(--vp-c-bg-alt));
  color: var(--evo-text, var(--vp-c-text-1));
  font-size: 13.5px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.22s ease, color 0.22s ease, transform 0.22s ease;
}

.hero-shortcuts a:hover {
  border-color: var(--evo-info, var(--vp-c-brand-1));
  color: var(--evo-info, var(--vp-c-brand-1));
}

.hero-shortcuts a span {
  display: inline-block;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.hero-shortcuts a:hover span {
  transform: translate3d(2px, -2px, 0);
}

/* Contact card */
.wechat-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--evo-surface, var(--vp-c-bg-alt));
  border: 1px solid var(--evo-line, var(--vp-c-divider));
}

.wechat-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.wechat-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--evo-muted, var(--vp-c-text-2));
}

.wechat-code {
  font-size: 14px;
  font-weight: 600;
  color: var(--evo-text, var(--vp-c-text-1));
  background: transparent;
  padding: 0;
}

.copy-wechat-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 44px;
  padding: 0 16px;
  border-radius: 10px;
  border: 1px solid var(--evo-info, var(--vp-c-brand-1));
  background: var(--evo-info-soft, var(--vp-c-brand-soft));
  color: var(--evo-info, var(--vp-c-brand-1));
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.22s ease, color 0.22s ease, transform 0.16s ease;
}

.copy-wechat-btn:hover {
  background: var(--evo-info, var(--vp-c-brand-1));
  color: var(--evo-bg, #fff);
}

.copy-wechat-btn:active {
  transform: scale(0.96, 0.92);
}

.copy-wechat-btn:focus-visible,
.resume-cta:focus-visible,
.hero-shortcuts a:focus-visible,
.stack-mode-toggle button:focus-visible {
  outline: 2px solid var(--evo-info, var(--vp-c-brand-1));
  outline-offset: 3px;
}

.copy-wechat-btn.is-copied {
  background: var(--evo-info, var(--vp-c-brand-1));
  color: var(--evo-bg, #fff);
  animation: wechat-jelly-bounce 0.44s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes wechat-jelly-bounce {
  0% {
    transform: scale(0.95, 0.9);
  }
  35% {
    transform: scale(1.05, 0.94);
  }
  65% {
    transform: scale(0.98, 1.03);
  }
  85% {
    transform: scale(1.01, 0.99);
  }
  100% {
    transform: scale(1, 1);
  }
}

.wechat-badge-wrap {
  margin-top: auto;
  padding-top: 14px;
}

.wechat-badge-wrap img {
  display: block;
  height: 22px;
  width: auto;
  border-radius: 4px;
}

/* Resume card */
.resume-cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 46px;
  margin-top: auto;
  padding: 0 18px;
  border-radius: 12px;
  background: var(--evo-info, var(--vp-c-brand-1));
  color: var(--evo-bg, #fff);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.resume-cta:hover {
  opacity: 0.92;
}

.resume-cta .arrow {
  display: inline-block;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.resume-cta:hover .arrow {
  transform: translateX(4px);
}

/* Metrics card */
.metric-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin: 14px 0 16px;
}

.metric-item {
  padding: 16px 18px;
  border-radius: 12px;
  background: var(--evo-surface, var(--vp-c-bg-alt));
  border: 1px solid var(--evo-line, var(--vp-c-divider));
}

.metric-item strong {
  display: block;
  font: 600 30px / 1.15 var(--evo-serif, Georgia, serif);
  font-variant-numeric: tabular-nums;
  color: var(--evo-info, var(--vp-c-brand-1));
}

.metric-item span {
  display: block;
  margin-top: 6px;
  font-size: 12.5px;
  color: var(--evo-muted, var(--vp-c-text-2));
}

/* Tech stack marquee card */
.stack-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.stack-title-row {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.stack-count {
  font-size: 12.5px;
  color: var(--evo-muted, var(--vp-c-text-2));
}

.stack-header h2 {
  margin-bottom: 0;
}

.stack-mode-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  background: var(--evo-surface, var(--vp-c-bg-alt));
}

.stack-mode-toggle button {
  min-height: 40px;
  min-width: 78px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--evo-muted, var(--vp-c-text-2));
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;
}

.stack-mode-toggle button[aria-pressed='true'] {
  color: var(--evo-info, var(--vp-c-brand-1));
  font-weight: 600;
}

.marquee-hint {
  margin: 0 0 14px;
  font-size: 12.5px;
  color: var(--evo-muted, var(--vp-c-text-2));
}

.marquee-stage {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.marquee-track-wrap {
  position: relative;
  overflow: hidden;
  width: 100%;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.marquee-track-wrap:hover .marquee-track,
.marquee-track-wrap:focus-within .marquee-track {
  animation-play-state: paused;
}

.track-left {
  animation: marquee-scroll-left 36s linear infinite;
}

.track-right {
  animation: marquee-scroll-right 40s linear infinite;
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-right: 10px;
}

.stack-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: 999px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  background: var(--evo-surface, var(--vp-c-bg-alt));
  color: var(--evo-text, var(--vp-c-text-1));
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  transition: border-color 0.2s ease;
}

.stack-pill:hover {
  border-color: var(--evo-info, var(--vp-c-brand-1));
}

.stack-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
}

/* Expanded static grid */
.stack-groups-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stack-group-block {
  padding-top: 16px;
  border-top: 1px solid var(--evo-line, var(--vp-c-divider));
}

.stack-group-block:first-child {
  padding-top: 0;
  border-top: 0;
}

.stack-group-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.stack-group-head h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--evo-text, var(--vp-c-text-1));
}

.stack-group-head span {
  font-size: 12px;
  color: var(--evo-muted, var(--vp-c-text-2));
}

.stack-pills-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@keyframes marquee-scroll-left {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes marquee-scroll-right {
  from {
    transform: translate3d(-50%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@media (max-width: 960px) {
  .bento-hero,
  .bento-contact,
  .bento-resume,
  .bento-metrics,
  .bento-stories,
  .bento-stack {
    grid-column: span 12;
  }
}

@media (max-width: 640px) {
  .about-bento-page {
    padding: 28px 18px 56px;
  }

  .bento-card {
    padding: 20px;
    border-radius: 14px;
  }

  .metric-row {
    gap: 10px;
  }

  .metric-item {
    padding: 12px;
  }

  .metric-item strong {
    font-size: 24px;
  }

  .stack-mode-toggle {
    width: 100%;
  }

  .stack-mode-toggle button {
    flex: 1;
    min-height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .track-left,
  .track-right,
  .copy-wechat-btn.is-copied {
    animation: none;
  }

  .copy-wechat-btn:active {
    transform: none;
  }

  .marquee-track-wrap {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee-track {
    width: 100%;
    flex-wrap: wrap;
  }

  .marquee-group {
    flex-wrap: wrap;
    padding-right: 0;
  }

  .marquee-group[aria-hidden='true'] {
    display: none;
  }
}
</style>
