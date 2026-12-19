<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

export type RevealVariant = 'water' | 'wakeup'

const props = defineProps<{
  variant: RevealVariant
  assetsReady: boolean
}>()

const emit = defineEmits<{
  revealStart: []
  complete: []
  skip: []
}>()

const BEAT_MS = 760
const REVEAL_MS = 860
const MAX_WAIT_MS = 1400

// Natural cinema pacing for rainy morning wake-up (decoupled from countdown beats)
const WAKEUP_MOUNT_AT_MS = 380
const WAKEUP_OPEN1_AT_MS = 620
const WAKEUP_BLINK_AT_MS = 1620
const WAKEUP_RUB_AT_MS = 2320
const WAKEUP_FOCUS_AT_MS = 3580
const WAKEUP_DONE_AT_MS = 5250

const step = ref<3 | 2 | 1>(3)
const phase = ref<'countdown' | 'holding' | 'revealing'>('countdown')
const wakeupStage = ref<'sleep' | 'open1' | 'blink' | 'rub' | 'focus'>('sleep')
const pulseKey = ref(0)

let timers: number[] = []
let waitDeadlineTimer: number | null = null
let revealStarted = false

const WATER_LINES: Record<3 | 2 | 1, string> = {
  3: '素笺轻敛 · 启幕烟雨',
  2: '引水入轩 · 黛瓦生雾',
  1: '清茶初沸 · 烟雨将至',
}

const currentWaterLine = computed(() =>
  phase.value === 'holding' ? '烟雨将至 · 凝景就绪' : WATER_LINES[step.value],
)

const showSkip = computed(() => {
  if (props.variant === 'water') return phase.value !== 'revealing'
  return wakeupStage.value !== 'focus'
})

function clearAllTimers() {
  if (typeof window === 'undefined') return
  for (const id of timers) window.clearTimeout(id)
  timers = []
  if (waitDeadlineTimer !== null) {
    window.clearTimeout(waitDeadlineTimer)
    waitDeadlineTimer = null
  }
}

function beginWaterReveal() {
  if (revealStarted) return
  revealStarted = true
  clearAllTimers()
  phase.value = 'revealing'
  emit('revealStart')
  timers.push(
    window.setTimeout(() => {
      emit('complete')
    }, REVEAL_MS),
  )
}

function handleCountdownDone() {
  if (props.assetsReady) {
    beginWaterReveal()
    return
  }
  phase.value = 'holding'
  waitDeadlineTimer = window.setTimeout(() => {
    beginWaterReveal()
  }, MAX_WAIT_MS)
}

watch(
  () => props.assetsReady,
  (ready) => {
    if (ready && phase.value === 'holding' && props.variant === 'water') {
      beginWaterReveal()
    }
  },
)

function handleSkip() {
  clearAllTimers()
  emit('skip')
}

function startWakeupSequence() {
  // Authentic film POV wake-up: dark sleep -> slow drowsy squint with light bloom ->
  // glare blink -> rubbing eyes with warm hazy drift -> smooth rack-focus clarity.
  wakeupStage.value = 'sleep'
  timers.push(
    window.setTimeout(() => {
      revealStarted = true
      phase.value = 'revealing'
      emit('revealStart')
    }, WAKEUP_MOUNT_AT_MS),
  )
  timers.push(
    window.setTimeout(() => {
      wakeupStage.value = 'open1'
    }, WAKEUP_OPEN1_AT_MS),
  )
  timers.push(
    window.setTimeout(() => {
      wakeupStage.value = 'blink'
    }, WAKEUP_BLINK_AT_MS),
  )
  timers.push(
    window.setTimeout(() => {
      wakeupStage.value = 'rub'
    }, WAKEUP_RUB_AT_MS),
  )
  timers.push(
    window.setTimeout(() => {
      wakeupStage.value = 'focus'
    }, WAKEUP_FOCUS_AT_MS),
  )
  timers.push(
    window.setTimeout(() => {
      emit('complete')
    }, WAKEUP_DONE_AT_MS),
  )
}

onMounted(() => {
  if (typeof window === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    emit('skip')
    return
  }

  if (props.variant === 'wakeup') {
    startWakeupSequence()
    return
  }

  pulseKey.value = 1
  timers.push(
    window.setTimeout(() => {
      step.value = 2
      pulseKey.value = 2
    }, BEAT_MS),
  )
  timers.push(
    window.setTimeout(() => {
      step.value = 1
      pulseKey.value = 3
    }, BEAT_MS * 2),
  )
  timers.push(
    window.setTimeout(() => {
      handleCountdownDone()
    }, BEAT_MS * 3),
  )
})

onBeforeUnmount(() => {
  clearAllTimers()
})
</script>

<template>
  <div
    class="reveal-overlay"
    :class="[
      `is-${variant}`,
      `phase-${phase}`,
      variant === 'wakeup' ? `wakeup-${wakeupStage}` : '',
    ]"
    role="status"
    aria-live="polite"
    :data-reveal-variant="variant"
    :data-reveal-phase="phase"
  >
    <!-- Style A: Jiangnan Misty Water Gathering & Radial Ripple Curtain -->
    <template v-if="variant === 'water'">
      <div class="water-veil"></div>

      <div v-if="phase !== 'revealing'" class="water-center">
        <svg class="water-rings" viewBox="0 0 220 220" aria-hidden="true">
          <circle class="water-ring water-ring--outer" cx="110" cy="110" r="96" />
          <circle class="water-ring water-ring--mid" cx="110" cy="110" r="76" />
          <circle class="water-ring water-ring--inner" cx="110" cy="110" r="56" />
        </svg>

        <span :key="`ripple-${pulseKey}`" class="water-pulse" aria-hidden="true"></span>
        <span :key="`num-${step}`" class="water-numeral">{{ step }}</span>

        <div class="water-meta">
          <span class="water-eyebrow">
            <i class="water-seal" aria-hidden="true"></i>
            烟雨启幕 · 精装切换
          </span>
          <p class="water-caption">{{ currentWaterLine }}</p>
        </div>
      </div>

      <div v-if="phase === 'revealing'" class="water-wavefront" aria-hidden="true"></div>
    </template>

    <!-- Style B: Cinematic Rainy Morning POV Wake-Up (Feathered Eyelids, Bloom, Eye Rub, Rack Focus) -->
    <template v-else>
      <div class="wakeup-stage" aria-hidden="true">
        <div class="wakeup-bloom"></div>
        <div class="wakeup-tear-haze"></div>
        <div class="wakeup-eye-aperture">
          <div class="wakeup-lid wakeup-lid--top"></div>
          <div class="wakeup-lid wakeup-lid--bottom"></div>
          <div class="wakeup-corner-vignette"></div>
        </div>
      </div>
    </template>

    <button v-if="showSkip" type="button" class="reveal-skip" @click="handleSkip">跳过 →</button>
  </div>
</template>

<style scoped lang="scss">
.reveal-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
  overflow: hidden;
  user-select: none;

  &.is-water.phase-revealing,
  &.is-wakeup.wakeup-focus {
    pointer-events: none;
  }
}

/* ==================== STYLE A: WATER ==================== */
.water-veil {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 48%,
    rgba(13, 38, 42, 0.72) 0%,
    rgba(8, 22, 26, 0.88) 65%,
    rgba(6, 16, 19, 0.94) 100%
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: opacity 0.48s ease;
}

.phase-revealing .water-veil {
  opacity: 0;
}

.water-center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.water-rings {
  width: 220px;
  height: 220px;
  overflow: visible;
}

.water-ring {
  fill: none;
  transform-origin: 110px 110px;
}

.water-ring--outer {
  stroke: rgba(154, 218, 214, 0.24);
  stroke-width: 1;
  stroke-dasharray: 5 7;
  animation: spin-cw 18s linear infinite;
}

.water-ring--mid {
  stroke: rgba(164, 228, 222, 0.46);
  stroke-width: 1.25;
  stroke-dasharray: 120 34 24 34;
  animation: spin-ccw 11s linear infinite;
}

.water-ring--inner {
  stroke: rgba(227, 193, 134, 0.42);
  stroke-width: 1;
  stroke-dasharray: 3 5;
  animation: spin-cw 14s linear infinite;
}

.water-pulse {
  position: absolute;
  top: 110px;
  left: 50%;
  width: 132px;
  height: 132px;
  margin-left: -66px;
  margin-top: -66px;
  border-radius: 50%;
  border: 1.5px solid rgba(158, 226, 220, 0.72);
  box-shadow: 0 0 28px rgba(126, 206, 200, 0.26);
  animation: water-ripple-out 0.74s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.water-numeral {
  position: absolute;
  top: 110px;
  left: 50%;
  transform: translate(-50%, -52%);
  font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', Georgia, serif;
  font-size: 74px;
  font-weight: 500;
  line-height: 1;
  color: #edf8f7;
  text-shadow: 0 0 26px rgba(132, 216, 210, 0.48), 0 2px 12px rgba(0, 0, 0, 0.35);
  animation: water-num-in 0.56s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.water-meta {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
}

.water-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  letter-spacing: 0.24em;
  color: rgba(198, 228, 226, 0.76);
}

.water-seal {
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: #b84336;
  box-shadow: 0 0 10px rgba(184, 67, 54, 0.65);
}

.water-caption {
  margin: 0;
  font-family: 'Noto Serif SC', 'Songti SC', serif;
  font-size: 15px;
  letter-spacing: 0.16em;
  color: rgba(235, 246, 244, 0.92);
}

.water-wavefront {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12vmax;
  height: 12vmax;
  margin-left: -6vmax;
  margin-top: -6vmax;
  border-radius: 50%;
  border: 2px solid rgba(164, 232, 226, 0.85);
  box-shadow: 0 0 36px rgba(114, 210, 204, 0.52), inset 0 0 28px rgba(142, 224, 218, 0.32);
  animation: wavefront-expand 0.82s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

/* ==================== STYLE B: CINEMA POV RAINY MORNING WAKE-UP ==================== */
.wakeup-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.wakeup-bloom {
  position: absolute;
  inset: -6%;
  background: radial-gradient(
    ellipse 78% 64% at 52% 46%,
    rgba(222, 238, 236, 0.42) 0%,
    rgba(196, 224, 222, 0.22) 42%,
    rgba(12, 24, 27, 0.16) 100%
  );
  mix-blend-mode: screen;
  opacity: 0;
  transition: opacity 0.95s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.wakeup-open1 .wakeup-bloom {
  opacity: 0.88;
}

.wakeup-blink .wakeup-bloom {
  opacity: 0.54;
}

.wakeup-rub .wakeup-bloom {
  opacity: 0.36;
}

.wakeup-focus .wakeup-bloom {
  opacity: 0;
  transition: opacity 1.35s ease-out;
}

.wakeup-tear-haze {
  position: absolute;
  inset: -10%;
  background: radial-gradient(circle at 36% 48%, rgba(214, 234, 232, 0.18), transparent 44%),
    radial-gradient(circle at 66% 50%, rgba(234, 212, 178, 0.14), transparent 48%),
    rgba(10, 22, 25, 0.18);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  opacity: 0;
  transition: opacity 0.75s ease, backdrop-filter 1.2s ease;
}

.wakeup-open1 .wakeup-tear-haze {
  opacity: 0.78;
}

.wakeup-blink .wakeup-tear-haze {
  opacity: 0.56;
}

.wakeup-rub .wakeup-tear-haze {
  opacity: 0.88;
  animation: wakeup-rub-veil 1.22s ease-in-out both;
}

.wakeup-focus .wakeup-tear-haze {
  opacity: 0;
  backdrop-filter: blur(0px);
  -webkit-backdrop-filter: blur(0px);
  transition: opacity 1.35s ease-out, backdrop-filter 1.35s ease-out;
}

.wakeup-eye-aperture {
  position: absolute;
  inset: 0;
}

.wakeup-corner-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 64% 48% at 50% 50%,
    transparent 38%,
    rgba(3, 8, 10, 0.68) 76%,
    rgba(2, 5, 7, 0.96) 100%
  );
  opacity: 1;
  transition: opacity 1.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.wakeup-focus .wakeup-corner-vignette {
  opacity: 0;
}

.wakeup-lid {
  position: absolute;
  left: -18%;
  width: 136%;
  height: 66%;
  background: #020608;
  box-shadow: 0 0 92px 58px rgba(2, 6, 8, 0.98);
  will-change: transform;
  transition: transform 0.96s cubic-bezier(0.32, 0.06, 0.22, 1);
}

.wakeup-lid--top {
  top: -4%;
  border-bottom-left-radius: 50% 34%;
  border-bottom-right-radius: 50% 34%;
  transform: translateY(0%);
}

.wakeup-lid--bottom {
  bottom: -4%;
  border-top-left-radius: 50% 34%;
  border-top-right-radius: 50% 34%;
  transform: translateY(0%);
}

.wakeup-open1 .wakeup-lid--top {
  transform: translateY(-44%);
}

.wakeup-open1 .wakeup-lid--bottom {
  transform: translateY(44%);
}

.wakeup-blink .wakeup-lid--top {
  animation: wakeup-blink-top 0.68s cubic-bezier(0.42, 0, 0.25, 1) forwards;
}

.wakeup-blink .wakeup-lid--bottom {
  animation: wakeup-blink-bottom 0.68s cubic-bezier(0.42, 0, 0.25, 1) forwards;
}

.wakeup-rub .wakeup-lid--top {
  animation: wakeup-rub-top 1.24s cubic-bezier(0.38, 0.06, 0.24, 1) forwards;
}

.wakeup-rub .wakeup-lid--bottom {
  animation: wakeup-rub-bottom 1.24s cubic-bezier(0.38, 0.06, 0.24, 1) forwards;
}

.wakeup-focus .wakeup-lid--top {
  transform: translateY(-142%);
  transition: transform 1.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.wakeup-focus .wakeup-lid--bottom {
  transform: translateY(142%);
  transition: transform 1.25s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ==================== SKIP BUTTON ==================== */
.reveal-skip {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 12;
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid rgba(182, 224, 222, 0.24);
  background: rgba(8, 22, 26, 0.5);
  color: rgba(224, 240, 238, 0.76);
  font-size: 12px;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;

  &:hover {
    background: rgba(18, 48, 54, 0.78);
    border-color: rgba(182, 224, 222, 0.55);
    color: #fff;
  }
}

/* ==================== KEYFRAMES ==================== */
@keyframes spin-cw {
  to {
    transform: rotate(360deg);
  }
}

@keyframes spin-ccw {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes water-ripple-out {
  0% {
    transform: scale(0.72);
    opacity: 0.9;
  }
  100% {
    transform: scale(2.15);
    opacity: 0;
  }
}

@keyframes water-num-in {
  0% {
    opacity: 0;
    transform: translate(-50%, -44%) scale(1.16);
    filter: blur(6px);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -52%) scale(1);
    filter: blur(0);
  }
}

@keyframes wavefront-expand {
  0% {
    transform: scale(0.12);
    opacity: 0.95;
  }
  75% {
    opacity: 0.6;
  }
  100% {
    transform: scale(14.5);
    opacity: 0;
  }
}

@keyframes wakeup-blink-top {
  0% {
    transform: translateY(-44%);
  }
  42% {
    transform: translateY(-4%);
  }
  100% {
    transform: translateY(-64%);
  }
}

@keyframes wakeup-blink-bottom {
  0% {
    transform: translateY(44%);
  }
  42% {
    transform: translateY(4%);
  }
  100% {
    transform: translateY(64%);
  }
}

@keyframes wakeup-rub-top {
  0% {
    transform: translateY(-64%);
  }
  26% {
    transform: translateY(-10%);
  }
  58% {
    transform: translateY(-18%);
  }
  78% {
    transform: translateY(-6%);
  }
  100% {
    transform: translateY(-84%);
  }
}

@keyframes wakeup-rub-bottom {
  0% {
    transform: translateY(64%);
  }
  26% {
    transform: translateY(10%);
  }
  58% {
    transform: translateY(18%);
  }
  78% {
    transform: translateY(6%);
  }
  100% {
    transform: translateY(84%);
  }
}

@keyframes wakeup-rub-veil {
  0% {
    transform: translate(0, 0) scale(1.02);
  }
  28% {
    transform: translate(-14px, 7px) scale(1.05);
  }
  56% {
    transform: translate(12px, -5px) scale(1.04);
  }
  82% {
    transform: translate(-4px, 2px) scale(1.02);
  }
  100% {
    transform: translate(0, 0) scale(1);
  }
}
</style>
