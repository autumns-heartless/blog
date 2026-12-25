<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter, withBase } from 'vitepress'
import RainBackdropCanvas from './RainBackdropCanvas.vue'
import AmbientRainLayer from './AmbientRainLayer.vue'
import WaterRippleOverlay from './WaterRippleOverlay.vue'
import WaterShaderTitle from './WaterShaderTitle.vue'
import TeaHaloOrbit from './TeaHaloOrbit.vue'
import {
  FEATURED_ARTICLES,
  HALO_PORTALS,
  JIANGNAN_SCENES,
  RAIN_TAGS,
  TEA_MENU_LINKS,
  TEA_ROOM_NOTE,
} from './scenes'
import { navigateWithRainTransition, prefersReducedMotion } from './useRainTransition'

const SCENE_HOLD_MS = 6000
const SCENE_TRANSITION_MS = 3000

const router = useRouter()
const activeSceneIndex = ref(0)
const backdropReady = ref(false)
const rainSoundOn = ref(false)
const ctaPointer = ref({ x: 50, y: 50 })

const activeScene = computed(() => JIANGNAN_SCENES[activeSceneIndex.value] ?? JIANGNAN_SCENES[0])

// Automatic serene scene rotation (~6s hold + ~3s radial water-ripple transition = ~9s cycle)
let rotationTimer: number | null = null
let remainingHoldMs = SCENE_HOLD_MS
let holdStartedAt = 0

function clearRotationTimer() {
  if (rotationTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(rotationTimer)
    rotationTimer = null
  }
}

function scheduleNextScene(delayMs = SCENE_HOLD_MS) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  if (JIANGNAN_SCENES.length <= 1 || prefersReducedMotion() || document.hidden) return
  clearRotationTimer()
  remainingHoldMs = Math.max(400, delayMs)
  holdStartedAt = performance.now()
  rotationTimer = window.setTimeout(() => {
    rotationTimer = null
    if (document.hidden || prefersReducedMotion()) return
    activeSceneIndex.value = (activeSceneIndex.value + 1) % JIANGNAN_SCENES.length
  }, remainingHoldMs)
}

function handleBackdropReady() {
  backdropReady.value = true
}

function handleSceneTransitionEnd() {
  scheduleNextScene(SCENE_HOLD_MS)
}

function handleVisibilityChange() {
  if (typeof document === 'undefined') return
  if (document.hidden) {
    if (rotationTimer !== null) {
      const elapsed = performance.now() - holdStartedAt
      remainingHoldMs = Math.max(400, remainingHoldMs - elapsed)
      clearRotationTimer()
    }
  } else if (rotationTimer === null && !prefersReducedMotion()) {
    scheduleNextScene(remainingHoldMs)
  }
}

// Optional zero-asset procedural soft rain ambience via Web Audio API (muted by default)
let audioCtx: AudioContext | null = null
let audioGain: GainNode | null = null
let audioSource: AudioBufferSourceNode | null = null

function stopRainAudio() {
  try {
    audioSource?.stop()
    audioSource?.disconnect()
    audioGain?.disconnect()
    audioCtx?.close()
  } catch {
    // Ignore close errors
  } finally {
    audioSource = null
    audioGain = null
    audioCtx = null
    rainSoundOn.value = false
  }
}

function toggleRainSound() {
  if (typeof window === 'undefined') return
  if (rainSoundOn.value) {
    stopRainAudio()
    return
  }

  const AudioContextCtor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioContextCtor) return

  try {
    const ctx = new AudioContextCtor()
    const bufferSize = ctx.sampleRate * 3
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    // Soft pink-like rain noise filtered to gentle misty patter
    let b0 = 0
    let b1 = 0
    let b2 = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      b0 = 0.997 * b0 + white * 0.029
      b1 = 0.985 * b1 + white * 0.032
      b2 = 0.95 * b2 + white * 0.048
      data[i] = (b0 + b1 + b2 + white * 0.04) * 0.35
    }

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const lowpass = ctx.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 1100

    const highpass = ctx.createBiquadFilter()
    highpass.type = 'highpass'
    highpass.frequency.value = 180

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.8)

    source.connect(highpass)
    highpass.connect(lowpass)
    lowpass.connect(gain)
    gain.connect(ctx.destination)
    source.start()

    audioCtx = ctx
    audioGain = gain
    audioSource = source
    rainSoundOn.value = true
  } catch {
    stopRainAudio()
  }
}

function handleCtaMove(event: PointerEvent) {
  const el = event.currentTarget as HTMLElement | null
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return
  ctaPointer.value = {
    x: ((event.clientX - rect.left) / rect.width) * 100,
    y: ((event.clientY - rect.top) / rect.height) * 100,
  }
}

async function handleNavigate(
  href: string,
  event?: MouseEvent,
  transitionName?: string,
  explicitEl?: HTMLElement | null,
) {
  if (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }
    event.preventDefault()
  }
  const sourceEl = explicitEl ?? ((event?.currentTarget as HTMLElement | null) || null)
  await navigateWithRainTransition(router, href, { sourceEl, transitionName })
}

onMounted(() => {
  if (typeof document === 'undefined') return
  document.body.classList.add('jn-home-active')
  document.addEventListener('visibilitychange', handleVisibilityChange)
  scheduleNextScene(SCENE_HOLD_MS)
})

onBeforeUnmount(() => {
  clearRotationTimer()
  if (typeof document !== 'undefined') {
    document.body.classList.remove('jn-home-active')
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
  stopRainAudio()
})
</script>

<template>
  <div class="jn-home">
    <!-- SSR-rendered backdrop guarantees instant LQIP + high-priority preload-scanner discovery -->
    <RainBackdropCanvas
      :scenes="JIANGNAN_SCENES"
      :active-index="activeSceneIndex"
      :transition-duration-ms="SCENE_TRANSITION_MS"
      @backdrop-ready="handleBackdropReady"
      @transition-end="handleSceneTransitionEnd"
    />
    <ClientOnly>
      <AmbientRainLayer :scene="activeScene" :ready="backdropReady" />
      <WaterRippleOverlay />
    </ClientOnly>

    <div class="jn-shell">
      <!-- Quiet poetic scene caption (auto-updates with backdrop) & ambient rain toggle -->
      <div class="jn-ambient-bar">
        <Transition name="jn-poem-fade" mode="out-in">
          <div :key="activeScene.id" class="jn-scene-poem" aria-live="polite">
            <span class="jn-scene-badge">{{ activeScene.name }}</span>
            <span class="jn-scene-divider" aria-hidden="true">·</span>
            <span class="jn-scene-text">{{ activeScene.poem }}</span>
          </div>
        </Transition>

        <button
          type="button"
          class="jn-sound-pill"
          :class="{ 'is-active': rainSoundOn }"
          :aria-pressed="rainSoundOn"
          :title="rainSoundOn ? '关闭细雨白噪音' : '开启细雨白噪音'"
          @click="toggleRainSound"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M10 3.2C10 3.2 5.2 9.1 5.2 12.6C5.2 15.3 7.3 17.3 10 17.3C12.7 17.3 14.8 15.3 14.8 12.6C14.8 9.1 10 3.2 10 3.2Z"
              stroke="currentColor"
              stroke-width="1.35"
            />
            <path
              v-if="rainSoundOn"
              d="M16.2 8.2C17.2 9.4 17.2 11.4 16.2 12.6"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linecap="round"
            />
          </svg>
          <span>{{ rainSoundOn ? '听雨中' : '听雨' }}</span>
        </button>
      </div>

      <!-- Hero Section -->
      <section class="jn-hero" aria-label="江南烟雨茶馆首屏">
        <div class="jn-hero-left">
          <WaterShaderTitle
            eyebrow="江南烟雨 · 文人茶室个人志"
            line1="秋天没有心"
            line2="烟雨煮茶，静听流年"
            :scene="activeScene"
            :ready="backdropReady"
          />

          <p class="jn-tagline">
            所谓秋天没有心，希望所有的前端工程师没有忧愁。在细雨微澜之间，沉淀代码、效率工具与值得反复回看的文章。
          </p>

          <div class="jn-hero-actions">
            <a
              :href="withBase('/articles/')"
              class="jn-water-btn"
              :style="{
                '--mx': `${ctaPointer.x.toFixed(1)}%`,
                '--my': `${ctaPointer.y.toFixed(1)}%`,
              }"
              @pointermove="handleCtaMove"
              @click="handleNavigate('/articles/', $event, 'jn-hero-cta')"
            >
              <span class="jn-water-btn__label">步入文章书架</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4.5 10H15.5M11.5 6L15.5 10L11.5 14"
                  stroke="currentColor"
                  stroke-width="1.45"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>

            <a
              :href="withBase('/prompts/')"
              class="jn-ghost-btn"
              @click="handleNavigate('/prompts/', $event, 'jn-hero-prompts')"
            >
              浏览提示词广场
            </a>
          </div>
        </div>

        <div class="jn-hero-right">
          <TeaHaloOrbit
            :portals="HALO_PORTALS"
            @navigate="
              ({ href, el, transitionName }) => handleNavigate(href, undefined, transitionName, el)
            "
          />
        </div>
      </section>

      <!-- Main Editorial 7:3 Asymmetric Content Grid -->
      <main class="jn-grid" aria-label="精选文章与茶室侧栏">
        <section class="jn-articles" aria-label="近期精选文章">
          <div class="jn-section-head">
            <h2 class="jn-section-title">雨窗新录</h2>
            <a
              :href="withBase('/articles/')"
              class="jn-section-more"
              @click="handleNavigate('/articles/', $event)"
            >
              全部文章 →
            </a>
          </div>

          <div class="jn-card-list">
            <a
              v-for="(article, index) in FEATURED_ARTICLES"
              :key="article.href"
              :href="withBase(article.href)"
              class="jn-glass-card jn-article-card"
              :class="{ 'is-featured': index === 0 }"
              @click="handleNavigate(article.href, $event, `jn-article-${index}`)"
            >
              <span class="jn-edge-shimmer" aria-hidden="true"></span>
              <div class="jn-article-top">
                <h3 class="jn-article-title">{{ article.title }}</h3>
              </div>
              <p class="jn-article-summary">{{ article.summary }}</p>
              <div class="jn-article-meta">
                <time class="jn-article-date">{{ article.date }}</time>
                <span class="jn-meta-sep" aria-hidden="true"></span>
                <div class="jn-tag-row">
                  <span v-for="tag in article.tags" :key="tag" class="jn-pill-tag">
                    {{ tag }}
                  </span>
                </div>
              </div>
            </a>
          </div>
        </section>

        <aside class="jn-sidebar" aria-label="茶室侧栏模块">
          <!-- Sidebar Card 1: Teacup & Tea Menu -->
          <section class="jn-glass-card jn-side-card jn-tea-card">
            <span class="jn-edge-shimmer" aria-hidden="true"></span>
            <div class="jn-tea-emblem" aria-hidden="true">
              <svg viewBox="0 0 48 44" fill="none">
                <path
                  d="M12 22H36C36 29.2 31.4 34 24 34C16.6 34 12 29.2 12 22Z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
                <path
                  d="M9.5 37H38.5"
                  stroke="currentColor"
                  stroke-width="1.35"
                  stroke-linecap="round"
                />
                <path
                  d="M18.5 16.5C17.8 14 19.8 12.2 19 9.5M24 15.8C23.3 13 25.3 11.2 24.5 8.2M29.5 16.5C28.8 14 30.8 12.2 30 9.5"
                  stroke="currentColor"
                  stroke-width="1.25"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <h2 class="jn-side-title">今日茶席</h2>
            <ul class="jn-tea-menu">
              <li v-for="item in TEA_MENU_LINKS" :key="item.href">
                <a
                  :href="withBase(item.href)"
                  class="jn-tea-link"
                  @click="handleNavigate(item.href, $event)"
                >
                  <span class="jn-tea-link-name">{{ item.label }}</span>
                  <span class="jn-tea-link-note">{{ item.note }}</span>
                </a>
              </li>
            </ul>
          </section>

          <!-- Sidebar Card 2: Rainy Day Tags & Tea Room Notes -->
          <section class="jn-glass-card jn-side-card jn-notes-card">
            <span class="jn-edge-shimmer" aria-hidden="true"></span>
            <h2 class="jn-side-title">雨天标签</h2>
            <div class="jn-rain-tags">
              <a
                v-for="tag in RAIN_TAGS"
                :key="tag.label"
                :href="withBase(tag.href)"
                class="jn-pill-tag jn-pill-link"
                @click="handleNavigate(tag.href, $event)"
              >
                {{ tag.label }}
              </a>
            </div>
            <div class="jn-tea-note">
              <p class="jn-tea-note-title">{{ TEA_ROOM_NOTE.title }}</p>
              <p class="jn-tea-note-body">{{ TEA_ROOM_NOTE.body }}</p>
            </div>
          </section>
        </aside>
      </main>

      <!-- Minimalist Footer -->
      <footer class="jn-footer">
        <div class="jn-footer-left">
          <span>秋天没有心 · 烟雨茶轩</span>
          <span class="jn-footer-dot" aria-hidden="true">·</span>
          <span>本站搭建特别鸣谢【茂神大佬】</span>
        </div>
        <div class="jn-footer-right">
          <span>Copyright © 2024-present qtmyx</span>
          <a href="https://github.com/autumns-heartless/blog" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://qtmyx.netlify.app/feed.rss" target="_blank" rel="noreferrer">RSS</a>
        </div>
      </footer>
    </div>
  </div>
</template>

<style scoped lang="scss">
.jn-home {
  position: relative;
  min-height: 100vh;
  color: #e6f2f1;
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, -apple-system,
    sans-serif;
  isolation: isolate;
}

.jn-shell {
  position: relative;
  z-index: 2;
  max-width: 1220px;
  margin: 0 auto;
  padding: calc(var(--vp-nav-height, 64px) + 22px) 32px 48px;
}

.jn-ambient-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 34px;
}

.jn-scene-poem {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: rgba(206, 228, 228, 0.78);
  letter-spacing: 0.08em;
}

.jn-scene-badge {
  color: #e3b56e;
  font-weight: 500;
}

.jn-scene-divider {
  opacity: 0.45;
}

.jn-poem-fade-enter-active,
.jn-poem-fade-leave-active {
  transition: opacity 0.65s ease, transform 0.65s ease;
}

.jn-poem-fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.jn-poem-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.jn-sound-pill {
  appearance: none;
  border: 1px solid rgba(182, 224, 222, 0.22);
  background: rgba(12, 31, 35, 0.48);
  color: rgba(210, 232, 232, 0.82);
  font-size: 12px;
  line-height: 1;
  padding: 8px 14px;
  border-radius: 999px;
  cursor: pointer;
  letter-spacing: 0.06em;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: color 0.25s ease, background-color 0.25s ease, border-color 0.25s ease;

  svg {
    width: 14px;
    height: 14px;
  }

  &:hover,
  &:focus-visible {
    color: #f0f9f8;
    background: rgba(140, 206, 202, 0.16);
    border-color: rgba(186, 234, 231, 0.4);
    outline: none;
  }

  &.is-active {
    color: #f3d29b;
    background: rgba(227, 181, 110, 0.16);
    border-color: rgba(227, 181, 110, 0.4);
  }
}

.jn-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: 40px;
  min-height: 360px;
  margin-bottom: 48px;
}

.jn-hero-left {
  display: flex;
  flex-direction: column;
  gap: 22px;
  max-width: 560px;
}

.jn-tagline {
  margin: 0;
  font-size: 15px;
  line-height: 1.85;
  color: rgba(212, 230, 229, 0.84);
  letter-spacing: 0.03em;
  max-width: 480px;
}

.jn-hero-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 4px;
}

.jn-water-btn {
  --mx: 50%;
  --my: 50%;
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border-radius: 999px;
  text-decoration: none;
  color: #f1fbfa;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.08em;
  background: linear-gradient(
    115deg,
    rgba(39, 112, 118, 0.78) 0%,
    rgba(66, 154, 146, 0.72) 50%,
    rgba(43, 122, 128, 0.78) 100%
  );
  background-size: 200% 200%;
  animation: jn-water-flow 8s ease-in-out infinite;
  border: 1px solid rgba(190, 238, 236, 0.48);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 10px 28px rgba(7, 22, 25, 0.42);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      110px circle at var(--mx) var(--my),
      rgba(226, 250, 248, 0.36),
      transparent 70%
    );
    opacity: 0;
    transition: opacity 0.25s ease;
    pointer-events: none;
  }

  svg {
    width: 16px;
    height: 16px;
    transition: transform 0.25s ease;
  }

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    border-color: rgba(226, 249, 248, 0.78);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 14px 32px rgba(7, 24, 27, 0.52),
      0 0 22px rgba(128, 214, 210, 0.32);
    outline: none;

    &::before {
      opacity: 1;
    }

    svg {
      transform: translateX(3px);
    }
  }
}

.jn-ghost-btn {
  display: inline-flex;
  align-items: center;
  padding: 11px 20px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 13.5px;
  letter-spacing: 0.06em;
  color: rgba(220, 238, 237, 0.86);
  background: rgba(14, 34, 38, 0.42);
  border: 1px solid rgba(182, 224, 222, 0.24);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition: color 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;

  &:hover,
  &:focus-visible {
    color: #f4fbfa;
    border-color: rgba(210, 240, 238, 0.5);
    background: rgba(26, 58, 62, 0.54);
    outline: none;
  }
}

.jn-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.95fr) minmax(270px, 0.92fr);
  gap: 24px;
  align-items: start;
}

.jn-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 14px;
  padding: 0 2px;
}

.jn-section-title {
  margin: 0;
  font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif;
  font-size: 17px;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: rgba(232, 245, 244, 0.92);
}

.jn-section-more {
  font-size: 12.5px;
  color: rgba(186, 218, 218, 0.8);
  text-decoration: none;
  letter-spacing: 0.06em;
  transition: color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: #e3b56e;
    outline: none;
  }
}

.jn-card-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.jn-glass-card {
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  background: linear-gradient(142deg, rgba(24, 56, 60, 0.44) 0%, rgba(13, 32, 36, 0.56) 100%);
  border: 1px solid rgba(186, 226, 224, 0.22);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: inset 0 1px 0 rgba(236, 250, 249, 0.2), 0 12px 32px rgba(5, 15, 18, 0.34);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease,
    background 0.28s ease, box-shadow 0.28s ease;

  &:hover,
  &:focus-visible {
    border-color: rgba(206, 238, 236, 0.46);
    background: linear-gradient(142deg, rgba(32, 72, 76, 0.52) 0%, rgba(15, 38, 42, 0.62) 100%);
    box-shadow: inset 0 1px 0 rgba(242, 252, 251, 0.32), 0 18px 40px rgba(4, 14, 16, 0.44);
    outline: none;

    .jn-edge-shimmer {
      opacity: 0.95;
    }
  }
}

// Slow-gliding silver-cyan to warm-amber edge shimmer
.jn-edge-shimmer {
  position: absolute;
  top: 0;
  left: -40%;
  width: 48%;
  height: 1.5px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(176, 236, 234, 0.85) 45%,
    rgba(227, 181, 110, 0.92) 72%,
    transparent 100%
  );
  opacity: 0.4;
  pointer-events: none;
  animation: jn-shimmer-glide 7.5s ease-in-out infinite;
  transition: opacity 0.3s ease;
}

.jn-article-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px 26px;
  text-decoration: none;
  color: inherit;

  &.is-featured {
    border-color: rgba(196, 234, 232, 0.34);

    .jn-edge-shimmer {
      opacity: 0.85;
    }
  }

  &:hover,
  &:focus-visible {
    transform: translateY(-2px);

    .jn-article-title {
      color: #f6fcfb;
    }
  }
}

.jn-article-title {
  margin: 0;
  font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif;
  font-size: 18px;
  font-weight: 500;
  line-height: 1.45;
  letter-spacing: 0.03em;
  color: rgba(238, 248, 247, 0.95);
  transition: color 0.2s ease;
}

.jn-article-summary {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.75;
  color: rgba(194, 218, 218, 0.82);
}

.jn-article-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 4px;
}

.jn-article-date {
  font-size: 12px;
  color: rgba(174, 204, 204, 0.72);
  font-variant-numeric: tabular-nums;
}

.jn-meta-sep {
  width: 1px;
  height: 11px;
  background: rgba(182, 220, 218, 0.26);
}

.jn-tag-row {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
}

.jn-pill-tag {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  letter-spacing: 0.04em;
  color: rgba(212, 236, 235, 0.84);
  background: rgba(132, 194, 190, 0.12);
  border: 1px solid rgba(182, 224, 222, 0.22);
}

.jn-pill-link {
  text-decoration: none;
  transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: #f4d6a4;
    border-color: rgba(227, 181, 110, 0.46);
    background: rgba(227, 181, 110, 0.14);
    outline: none;
  }
}

.jn-sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 34px;
}

.jn-side-card {
  padding: 22px 22px 20px;
}

.jn-tea-emblem {
  display: flex;
  justify-content: center;
  margin-bottom: 10px;
  color: #e6bc7c;
  filter: drop-shadow(0 0 12px rgba(227, 181, 110, 0.34));

  svg {
    width: 44px;
    height: 40px;
  }
}

.jn-side-title {
  margin: 0 0 14px;
  font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: rgba(235, 247, 246, 0.92);
}

.jn-tea-card .jn-side-title {
  text-align: center;
}

.jn-tea-menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.jn-tea-link {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 4px;
  text-decoration: none;
  border-top: 1px solid rgba(182, 220, 218, 0.14);
  transition: color 0.2s ease, padding-left 0.2s ease;

  &:hover,
  &:focus-visible {
    padding-left: 8px;
    outline: none;

    .jn-tea-link-name {
      color: #f3d29b;
    }
  }
}

.jn-tea-link-name {
  font-size: 13.5px;
  color: rgba(232, 244, 243, 0.9);
  transition: color 0.2s ease;
}

.jn-tea-link-note {
  font-size: 12px;
  color: rgba(176, 206, 206, 0.68);
}

.jn-rain-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.jn-tea-note {
  border-left: 2px solid rgba(227, 181, 110, 0.65);
  padding-left: 12px;
}

.jn-tea-note-title {
  margin: 0 0 4px;
  font-size: 12.5px;
  color: rgba(236, 202, 146, 0.92);
  letter-spacing: 0.1em;
}

.jn-tea-note-body {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.75;
  color: rgba(196, 220, 220, 0.8);
}

.jn-footer {
  margin-top: 56px;
  padding-top: 22px;
  border-top: 1px solid rgba(182, 224, 222, 0.18);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 12.5px;
  color: rgba(186, 212, 212, 0.72);
}

.jn-footer-left,
.jn-footer-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.jn-footer-dot {
  opacity: 0.45;
}

.jn-footer-right a {
  color: rgba(206, 232, 231, 0.82);
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: #e3b56e;
    outline: none;
  }
}

@keyframes jn-water-flow {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes jn-shimmer-glide {
  0% {
    transform: translateX(0);
    opacity: 0;
  }
  18% {
    opacity: 0.85;
  }
  65% {
    opacity: 0.65;
  }
  100% {
    transform: translateX(310%);
    opacity: 0;
  }
}

@media (max-width: 959px) {
  .jn-shell {
    padding: calc(var(--vp-nav-height, 64px) + 16px) 18px 36px;
  }

  .jn-hero {
    grid-template-columns: 1fr;
    gap: 24px;
    min-height: auto;
    margin-bottom: 32px;
  }

  .jn-grid {
    grid-template-columns: 1fr;
  }

  .jn-sidebar {
    margin-top: 4px;
  }

  .jn-scene-poem {
    width: 100%;
  }

  .jn-sound-btn {
    min-height: 44px;
    padding: 0 14px;
  }

  .jn-section-more {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 6px;
  }

  .jn-pill-link {
    min-height: 44px;
    padding: 0 14px;
  }

  .jn-tea-link {
    min-height: 44px;
    align-items: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jn-water-btn,
  .jn-edge-shimmer {
    animation: none;
  }

  .jn-glass-card,
  .jn-article-card,
  .jn-water-btn {
    transition: none;
  }
}
</style>
