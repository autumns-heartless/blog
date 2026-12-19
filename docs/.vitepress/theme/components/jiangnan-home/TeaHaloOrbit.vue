<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import type { HaloPortal } from './scenes'
import { prefersReducedMotion } from './useRainTransition'

const props = defineProps<{
  portals: HaloPortal[]
}>()

const emit = defineEmits<{
  navigate: [payload: { href: string; el: HTMLElement | null; transitionName: string }]
}>()

const stageRef = ref<HTMLDivElement | null>(null)
const tiltX = ref(0)
const tiltY = ref(0)
const reducedMotion = ref(false)

let targetX = 0
let targetY = 0
let rafId = 0
let paused = false
let destroyed = false

const stageStyle = computed(() => {
  if (reducedMotion.value) return {}
  return {
    transform: `perspective(1000px) rotateX(${tiltX.value.toFixed(
      2,
    )}deg) rotateY(${tiltY.value.toFixed(2)}deg)`,
  }
})

function portalPosition(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  // Balanced elliptical orbital layout with clean vertical clearance between medallions
  const rx = 40
  const ry = 35
  const x = 50 + Math.cos(rad) * rx
  const y = 49 + Math.sin(rad) * ry
  return {
    left: `${x.toFixed(2)}%`,
    top: `${y.toFixed(2)}%`,
  }
}

function handlePointerMove(event: PointerEvent) {
  if (reducedMotion.value || paused) return
  const nx = event.clientX / Math.max(window.innerWidth, 1) - 0.5
  const ny = event.clientY / Math.max(window.innerHeight, 1) - 0.5
  // Restrained tilt amplitude (±5.5deg)
  targetY = nx * 11
  targetX = -ny * 9
  startLoop()
}

function handleVisibilityChange() {
  if (typeof document === 'undefined') return
  paused = document.hidden
  if (paused && rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
}

function tick() {
  rafId = 0
  if (destroyed || paused) return
  tiltX.value += (targetX - tiltX.value) * 0.08
  tiltY.value += (targetY - tiltY.value) * 0.08
  if (Math.abs(targetX - tiltX.value) > 0.02 || Math.abs(targetY - tiltY.value) > 0.02) {
    rafId = window.requestAnimationFrame(tick)
  }
}

function startLoop() {
  if (rafId || destroyed || paused) return
  rafId = window.requestAnimationFrame(tick)
}

function handleSelect(portal: HaloPortal, event: MouseEvent) {
  event.preventDefault()
  const el = event.currentTarget as HTMLElement | null
  emit('navigate', {
    href: portal.href,
    el,
    transitionName: `jn-portal-${portal.id}`,
  })
}

onMounted(() => {
  if (typeof window === 'undefined') return
  reducedMotion.value = prefersReducedMotion()
  if (reducedMotion.value) return
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)
  paused = document.hidden
})

onBeforeUnmount(() => {
  destroyed = true
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('pointermove', handlePointerMove)
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
})
</script>

<template>
  <div ref="stageRef" class="jn-halo-stage" :style="stageStyle" aria-label="茶轩五境快捷入口">
    <!-- Delicate tilted elliptical Water-Light Halo SVG -->
    <svg class="jn-halo-rings" viewBox="0 0 520 320" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="jnHaloGrad" x1="0%" y1="15%" x2="100%" y2="85%">
          <stop offset="0%" stop-color="#88d4cf" stop-opacity="0.18" />
          <stop offset="38%" stop-color="#d8f5f3" stop-opacity="0.82" />
          <stop offset="72%" stop-color="#76c4c0" stop-opacity="0.48" />
          <stop offset="100%" stop-color="#e3b56e" stop-opacity="0.34" />
        </linearGradient>
        <radialGradient id="jnCenterGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#a5e8e2" stop-opacity="0.4" />
          <stop offset="65%" stop-color="#5daaa5" stop-opacity="0.1" />
          <stop offset="100%" stop-color="#5daaa5" stop-opacity="0" />
        </radialGradient>
        <filter id="jnSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="260" cy="160" rx="224" ry="98" fill="url(#jnCenterGlow)" opacity="0.55" />
      <ellipse
        cx="260"
        cy="160"
        rx="218"
        ry="92"
        stroke="url(#jnHaloGrad)"
        stroke-width="1.35"
        filter="url(#jnSoftGlow)"
        transform="rotate(-9 260 160)"
      />
      <ellipse
        cx="260"
        cy="160"
        rx="186"
        ry="76"
        stroke="rgba(182, 224, 222, 0.2)"
        stroke-width="0.9"
        stroke-dasharray="4 7"
        transform="rotate(-9 260 160)"
      />
    </svg>

    <!-- Center translucent water droplet emblem -->
    <div class="jn-halo-center" aria-hidden="true">
      <svg viewBox="0 0 48 60" fill="none" class="jn-droplet-svg">
        <defs>
          <linearGradient id="jnDropFill" x1="20%" y1="10%" x2="80%" y2="90%">
            <stop offset="0%" stop-color="#eefbfb" stop-opacity="0.88" />
            <stop offset="55%" stop-color="#8fd4cf" stop-opacity="0.46" />
            <stop offset="100%" stop-color="#3c7d7c" stop-opacity="0.32" />
          </linearGradient>
        </defs>
        <path
          d="M24 4C24 4 8 23.8 8 36.2C8 45.4 15.2 53 24 53C32.8 53 40 45.4 40 36.2C40 23.8 24 4 24 4Z"
          fill="url(#jnDropFill)"
          stroke="rgba(222, 248, 248, 0.85)"
          stroke-width="1.4"
        />
        <path
          d="M17.5 34.5C17.5 29.8 20.3 23.6 23.5 18.8"
          stroke="rgba(255, 255, 255, 0.78)"
          stroke-width="1.6"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <!-- Five SVG frosted-glass pedestal portal medallions -->
    <a
      v-for="portal in props.portals"
      :key="portal.id"
      :href="withBase(portal.href)"
      class="jn-portal-node"
      :style="portalPosition(portal.angleDeg)"
      :aria-label="`${portal.label}：${portal.subtitle}`"
      @click="handleSelect(portal, $event)"
    >
      <span class="jn-portal-medallion">
        <span class="jn-portal-glass">
          <!-- Teacup -->
          <svg v-if="portal.id === 'tea'" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path
              d="M9 17.5H25C25 22.8 21.8 26.2 17 26.2C12.2 26.2 9 22.8 9 17.5Z"
              stroke="currentColor"
              stroke-width="1.45"
              stroke-linejoin="round"
            />
            <path
              d="M7.5 28.5H26.5"
              stroke="currentColor"
              stroke-width="1.3"
              stroke-linecap="round"
            />
            <path
              d="M14 13.5C13.5 11.7 14.8 10.6 14.3 8.8M18 13C17.5 11.1 18.8 10 18.3 8M22 13.5C21.5 11.7 22.8 10.6 22.3 8.8"
              stroke="currentColor"
              stroke-width="1.2"
              stroke-linecap="round"
            />
          </svg>
          <!-- Bamboo -->
          <svg
            v-else-if="portal.id === 'bamboo'"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 28.5V8.5"
              stroke="currentColor"
              stroke-width="1.45"
              stroke-linecap="round"
            />
            <path
              d="M15.6 18.5H20.4M16 12.8H20"
              stroke="currentColor"
              stroke-width="1.2"
              stroke-linecap="round"
            />
            <path
              d="M18 16.5C21.5 14 25.5 13.5 27.2 15.2C24.8 17.5 21.3 18.2 18 16.5Z"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linejoin="round"
            />
            <path
              d="M18 22.2C14.5 19.8 10.7 19.6 9.2 21.4C11.6 23.4 14.9 23.8 18 22.2Z"
              stroke="currentColor"
              stroke-width="1.25"
              stroke-linejoin="round"
            />
          </svg>
          <!-- Scroll / Book -->
          <svg
            v-else-if="portal.id === 'scroll'"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="10.5"
              y="9.5"
              width="15"
              height="17"
              rx="2.2"
              stroke="currentColor"
              stroke-width="1.4"
            />
            <path
              d="M8.5 9.5H27.5M8.5 26.5H27.5"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
            />
            <path
              d="M14.5 14.5H21.5M14.5 18H21.5M14.5 21.5H19"
              stroke="currentColor"
              stroke-width="1.2"
              stroke-linecap="round"
            />
          </svg>
          <!-- Oil-paper umbrella -->
          <svg
            v-else-if="portal.id === 'umbrella'"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8.5 19.5C10.2 12.8 14.5 9.5 18 9.5C21.5 9.5 25.8 12.8 27.5 19.5H8.5Z"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linejoin="round"
            />
            <path
              d="M18 9.5V26.2C18 27.6 19.1 28.4 20.3 28.2"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
            />
            <path
              d="M13.5 19.5C14.3 14.8 16.2 11.2 18 9.5C19.8 11.2 21.7 14.8 22.5 19.5"
              stroke="currentColor"
              stroke-width="1.05"
            />
          </svg>
          <!-- Tea lantern -->
          <svg v-else viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path
              d="M18 7.5V10.5M14 10.5H22M14 25H22M18 25V28.5"
              stroke="currentColor"
              stroke-width="1.35"
              stroke-linecap="round"
            />
            <rect
              x="12.5"
              y="10.5"
              width="11"
              height="14.5"
              rx="4.2"
              stroke="currentColor"
              stroke-width="1.4"
            />
            <circle cx="18" cy="17.8" r="2.2" fill="currentColor" fill-opacity="0.72" />
          </svg>
        </span>
        <!-- 3D translucent glass pedestal -->
        <span class="jn-portal-pedestal" aria-hidden="true"></span>
      </span>
      <span class="jn-portal-label">
        <span class="jn-portal-name">{{ portal.label }}</span>
        <span class="jn-portal-sub">{{ portal.subtitle }}</span>
      </span>
    </a>
  </div>
</template>

<style scoped lang="scss">
.jn-halo-stage {
  position: relative;
  width: 100%;
  max-width: 540px;
  height: 356px;
  margin-left: auto;
  transform-style: preserve-3d;
  transition: transform 0.14s ease-out;
}

.jn-halo-rings {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.jn-halo-center {
  position: absolute;
  left: 50%;
  top: 49%;
  width: 44px;
  height: 54px;
  transform: translate(-50%, -50%) translateZ(18px);
  display: grid;
  place-items: center;
  pointer-events: none;
  filter: drop-shadow(0 0 18px rgba(145, 224, 220, 0.55));
}

.jn-droplet-svg {
  width: 34px;
  height: 44px;
  animation: jn-float-slow 5.2s ease-in-out infinite;
}

.jn-portal-node {
  position: absolute;
  transform: translate(-50%, -50%) translateZ(26px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: #e6f5f4;
  cursor: pointer;
  z-index: 2;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), filter 0.3s ease;

  &:hover,
  &:focus-visible {
    transform: translate(-50%, -56%) translateZ(36px) scale(1.06);
    outline: none;

    .jn-portal-glass {
      border-color: rgba(226, 248, 247, 0.78);
      background: linear-gradient(
        145deg,
        rgba(148, 220, 216, 0.32) 0%,
        rgba(28, 72, 74, 0.62) 100%
      );
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 8px 24px rgba(8, 22, 24, 0.48),
        0 0 18px rgba(154, 228, 224, 0.38);
    }

    .jn-portal-pedestal {
      opacity: 1;
      transform: scaleX(1.08);
    }

    .jn-portal-sub {
      opacity: 0.96;
    }
  }
}

.jn-portal-medallion {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.jn-portal-glass {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #def5f3;
  background: linear-gradient(145deg, rgba(164, 224, 221, 0.2) 0%, rgba(16, 42, 46, 0.56) 100%);
  border: 1px solid rgba(190, 232, 230, 0.38);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 8px 20px rgba(7, 18, 20, 0.44);
  transition: border-color 0.28s ease, background 0.28s ease, box-shadow 0.28s ease;

  svg {
    width: 28px;
    height: 28px;
  }
}

.jn-portal-pedestal {
  margin-top: -6px;
  width: 56px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    rgba(176, 234, 231, 0.42) 0%,
    rgba(96, 168, 165, 0.16) 58%,
    transparent 100%
  );
  border: 1px solid rgba(194, 236, 234, 0.32);
  opacity: 0.78;
  transition: opacity 0.28s ease, transform 0.28s ease;
}

.jn-portal-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-align: center;
  white-space: nowrap;
}

.jn-portal-name {
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: rgba(235, 247, 246, 0.94);
  text-shadow: 0 1px 8px rgba(7, 18, 20, 0.85);
}

.jn-portal-sub {
  font-size: 11px;
  color: rgba(188, 214, 214, 0.76);
  opacity: 0.78;
  transition: opacity 0.25s ease;
  text-shadow: 0 1px 6px rgba(7, 18, 20, 0.8);
}

@keyframes jn-float-slow {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

@media (max-width: 959px) {
  .jn-halo-stage {
    max-width: 100%;
    height: 290px;
    margin: 0 auto;
  }

  .jn-portal-glass {
    width: 46px;
    height: 46px;

    svg {
      width: 24px;
      height: 24px;
    }
  }

  .jn-portal-sub {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jn-droplet-svg {
    animation: none;
  }

  .jn-halo-stage,
  .jn-portal-node {
    transition: none;
  }
}
</style>
