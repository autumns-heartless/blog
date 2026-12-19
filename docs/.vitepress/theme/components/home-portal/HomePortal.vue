<script setup lang="ts">
import {
  computed,
  defineAsyncComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
} from 'vue'
import type { Component } from 'vue'
import { siteSession } from '../../composables/useSiteSession'
import BarebonesHome from './BarebonesHome.vue'
import HomeRevealOverlay, { type RevealVariant } from './HomeRevealOverlay.vue'

const SKIN_HINT_KEY = 'blog:home:skin-hint'
const CALLBACK_REVEAL_KEY = 'blog:home:upgrade-reveal'

type PortalMode = 'barebones' | 'checking-refined' | 'countdown' | 'revealing' | 'refined'

const viewMode = ref<PortalMode>('barebones')
const revealVariant = ref<RevealVariant>('water')
const assetsReady = ref(false)
const refinedComp = shallowRef<Component | null>(null)

let preloadPromise: Promise<void> | null = null
let hasSettledInitialSession = false

const isAuthenticated = computed(
  () =>
    siteSession.status === 'authenticated' &&
    (siteSession.role === 'owner' || siteSession.role === 'friend'),
)

const showBarebonesLayer = computed(
  () =>
    viewMode.value === 'barebones' ||
    viewMode.value === 'countdown' ||
    viewMode.value === 'revealing',
)
const showRefinedLayer = computed(
  () => viewMode.value === 'revealing' || viewMode.value === 'refined',
)
const showOverlay = computed(() => viewMode.value === 'countdown' || viewMode.value === 'revealing')

function pickRandomRevealVariant(): RevealVariant {
  return Math.random() < 0.5 ? 'water' : 'wakeup'
}

function setBodyJiangnanActive(active: boolean) {
  if (typeof document === 'undefined') return
  document.body.classList.toggle('jn-home-active', active)
}

function readStorage(storage: Storage | undefined, key: string): string | null {
  try {
    return storage?.getItem(key) ?? null
  } catch {
    return null
  }
}

function writeStorage(storage: Storage | undefined, key: string, value: string | null) {
  try {
    if (value === null) storage?.removeItem(key)
    else storage?.setItem(key, value)
  } catch {
    // Ignore restricted storage environments
  }
}

function ensureRefinedPreload(): Promise<void> {
  if (assetsReady.value && refinedComp.value) return Promise.resolve()
  if (preloadPromise) return preloadPromise

  preloadPromise = Promise.all([
    import('../jiangnan-home/JiangnanHome.vue').then((mod) => {
      refinedComp.value = mod.default
    }),
    import('../jiangnan-home/preload').then((mod) => mod.preloadJiangnanHero()),
  ])
    .then(() => {
      assetsReady.value = true
    })
    .catch(() => {
      if (!refinedComp.value) {
        refinedComp.value = defineAsyncComponent(() => import('../jiangnan-home/JiangnanHome.vue'))
      }
      assetsReady.value = true
    })
    .finally(() => {
      preloadPromise = null
    })

  return preloadPromise
}

function triggerReveal() {
  revealVariant.value = pickRandomRevealVariant()
  setBodyJiangnanActive(false)
  viewMode.value = 'countdown'
  void ensureRefinedPreload()
}

function handleRevealStart() {
  viewMode.value = 'revealing'
  setBodyJiangnanActive(true)
}

function handleRevealComplete() {
  viewMode.value = 'refined'
  setBodyJiangnanActive(true)
}

function handleRevealSkip() {
  void ensureRefinedPreload().then(() => {
    viewMode.value = 'refined'
    setBodyJiangnanActive(true)
  })
}

function syncFromAuthState(prevStatus: string | undefined, nextStatus: string) {
  if (typeof window === 'undefined') return
  const pendingCallbackReveal = readStorage(window.sessionStorage, CALLBACK_REVEAL_KEY) === '1'

  if (nextStatus === 'authenticated') {
    writeStorage(window.localStorage, SKIN_HINT_KEY, '1')

    if (pendingCallbackReveal) {
      writeStorage(window.sessionStorage, CALLBACK_REVEAL_KEY, null)
      triggerReveal()
      hasSettledInitialSession = true
      return
    }

    // In-page friend login (guest -> authenticated): play random water/wakeup reveal
    if (hasSettledInitialSession && (prevStatus === 'guest' || prevStatus === 'error')) {
      triggerReveal()
      return
    }

    // Returning authenticated user on reload: enter refined directly without repeating animation
    hasSettledInitialSession = true
    void ensureRefinedPreload().then(() => {
      if (
        isAuthenticated.value &&
        viewMode.value !== 'countdown' &&
        viewMode.value !== 'revealing'
      ) {
        viewMode.value = 'refined'
        setBodyJiangnanActive(true)
      }
    })
    return
  }

  if (nextStatus === 'guest' || nextStatus === 'error') {
    hasSettledInitialSession = true
    writeStorage(window.localStorage, SKIN_HINT_KEY, null)
    viewMode.value = 'barebones'
    setBodyJiangnanActive(false)
  }
}

watch(
  () => siteSession.status,
  (nextStatus, prevStatus) => {
    syncFromAuthState(prevStatus, nextStatus)
  },
)

onMounted(() => {
  if (typeof window === 'undefined') return

  const hasCallbackReveal = readStorage(window.sessionStorage, CALLBACK_REVEAL_KEY) === '1'
  const hasSkinHint = readStorage(window.localStorage, SKIN_HINT_KEY) === '1'

  if (siteSession.status === 'checking' && hasSkinHint && !hasCallbackReveal) {
    // UI-only hint prevents authenticated users from flashing barebones while session validates
    viewMode.value = 'checking-refined'
    setBodyJiangnanActive(true)
  } else if (siteSession.status !== 'checking') {
    syncFromAuthState(undefined, siteSession.status)
  }
})

onBeforeUnmount(() => {
  setBodyJiangnanActive(false)
})
</script>

<template>
  <div class="home-portal" :data-portal-mode="viewMode">
    <!-- Subtle dark-teal curtain ONLY while validating a returning authenticated user -->
    <div v-if="viewMode === 'checking-refined'" class="portal-checking" aria-busy="true">
      <div class="portal-checking__pulse"></div>
    </div>

    <!-- Barebones VitePress classic homepage for guests & reveal base layer -->
    <div
      v-if="showBarebonesLayer"
      class="portal-bare-layer"
      :class="{ 'is-under-reveal': viewMode === 'countdown' || viewMode === 'revealing' }"
    >
      <BarebonesHome />
    </div>

    <!-- Dynamically loaded Jiangnan refined homepage (never fetched for guests) -->
    <div
      v-if="showRefinedLayer && refinedComp"
      class="portal-refined-layer"
      :class="{
        'is-reveal-water': viewMode === 'revealing' && revealVariant === 'water',
        'is-reveal-wakeup': viewMode === 'revealing' && revealVariant === 'wakeup',
      }"
    >
      <component :is="refinedComp" />
    </div>

    <!-- Randomly chosen reveal overlay: water gathering OR rainy morning wake-up -->
    <HomeRevealOverlay
      v-if="showOverlay"
      :variant="revealVariant"
      :assets-ready="assetsReady"
      @reveal-start="handleRevealStart"
      @complete="handleRevealComplete"
      @skip="handleRevealSkip"
    />
  </div>
</template>

<style scoped lang="scss">
.home-portal {
  position: relative;
  min-height: calc(100vh - var(--vp-nav-height));
  width: 100%;
}

.portal-checking {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  background: #0b191c;
}

.portal-checking__pulse {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid rgba(154, 218, 214, 0.45);
  animation: checking-breathe 1.4s ease-in-out infinite;
}

.portal-bare-layer {
  position: relative;
  z-index: 1;
  transition: filter 0.45s ease, transform 0.45s ease;

  &.is-under-reveal {
    filter: blur(4px) brightness(0.75);
    transform: scale(0.992);
    pointer-events: none;
  }
}

.portal-refined-layer {
  position: relative;
  z-index: 2;
  width: 100%;

  &.is-reveal-water {
    position: fixed;
    inset: 0;
    z-index: 50;
    overflow: hidden;
    transform: translateZ(0);
    clip-path: circle(0% at 50% 50%);
    animation: reveal-circle-open 0.82s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  &.is-reveal-wakeup {
    position: fixed;
    inset: 0;
    z-index: 50;
    overflow: hidden;
    animation: reveal-wakeup-focus 4.85s cubic-bezier(0.26, 0.08, 0.22, 1) forwards;
  }
}

@keyframes checking-breathe {
  0%,
  100% {
    transform: scale(0.86);
    opacity: 0.45;
  }
  50% {
    transform: scale(1.08);
    opacity: 0.9;
  }
}

@keyframes reveal-circle-open {
  0% {
    clip-path: circle(0% at 50% 50%);
  }
  100% {
    clip-path: circle(150% at 50% 50%);
  }
}

@keyframes reveal-wakeup-focus {
  0% {
    transform: translate3d(0, 6px, 0) scale(1.07);
    filter: blur(30px) brightness(1.3) contrast(0.76) saturate(0.68);
  }
  24% {
    transform: translate3d(4px, 3px, 0) scale(1.052);
    filter: blur(20px) brightness(1.18) contrast(0.84) saturate(0.8);
  }
  44% {
    transform: translate3d(-6px, 4px, 0) scale(1.056);
    filter: blur(24px) brightness(1.06) contrast(0.86) saturate(0.82);
  }
  62% {
    transform: translate3d(4px, -2px, 0) scale(1.028);
    filter: blur(11px) brightness(1.08) contrast(0.92) saturate(0.9);
  }
  78% {
    transform: translate3d(0, 1px, 0) scale(1.012);
    filter: blur(3.2px) brightness(1.03) contrast(0.97) saturate(0.96);
  }
  86% {
    transform: scale(1.006);
    filter: blur(4.4px) brightness(1.01) contrast(0.98) saturate(0.98);
  }
  100% {
    transform: translate3d(0, 0, 0) scale(1);
    filter: blur(0px) brightness(1) contrast(1) saturate(1);
  }
}
</style>
