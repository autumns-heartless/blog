<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import {
  authFetch,
  canAccess,
  ensureSession,
  openSiteLogin,
  siteSession,
} from '../.vitepress/theme/composables/useSiteSession'
import OceanScene from './OceanScene.vue'

const state = ref<'loading' | 'login' | 'ready' | 'error' | 'forbidden'>('loading')
const items = ref<string[]>([])
let generation = 0
let controller: AbortController | undefined
function clear() {
  generation++
  controller?.abort()
  items.value = []
  state.value = 'loading'
}
async function load() {
  clear()
  const current = generation
  try {
    await ensureSession()
    if (current !== generation) return
    if (!canAccess('inspiration:read')) {
      state.value =
        siteSession.status === 'authenticated'
          ? 'forbidden'
          : siteSession.status === 'error'
          ? 'error'
          : 'login'
      return
    }
    controller = new AbortController()
    const response = await authFetch('/.netlify/functions/inspiration-ocean', {
      cache: 'no-store',
      redirect: 'error',
      signal: controller.signal,
    })
    if (current !== generation) return
    if (response.status === 401) {
      state.value = 'login'
      return
    }
    if (response.status === 403) {
      state.value = 'forbidden'
      return
    }
    if (!response.ok) throw new Error('Cannot read ideas')
    const result = await response.json()
    if (current !== generation) return
    if (
      !Array.isArray(result.items) ||
      !result.items.every((item: unknown) => typeof item === 'string')
    )
      throw new Error('Invalid ideas')
    items.value = result.items
    state.value = 'ready'
  } catch (error: any) {
    if (current !== generation) return
    state.value = [
      'login_required',
      'consent_required',
      'missing_refresh_token',
      'invalid_grant',
    ].includes(error?.error)
      ? 'login'
      : 'error'
  }
}
async function signIn() {
  clear()
  try {
    openSiteLogin()
  } catch {
    state.value = 'error'
  }
}
function restore(event: PageTransitionEvent) {
  if (event.persisted) load()
}
function sessionChanged(event: StorageEvent) {
  if (!event.key || event.key.startsWith('@@auth0spa')) load()
}
onMounted(() => {
  window.addEventListener('site-session-changed', load)
  window.addEventListener('pagehide', clear)
  window.addEventListener('pageshow', restore)
  window.addEventListener('storage', sessionChanged)
  load()
})
onBeforeUnmount(() => {
  clear()
  window.removeEventListener('site-session-changed', load)
  window.removeEventListener('pagehide', clear)
  window.removeEventListener('pageshow', restore)
  window.removeEventListener('storage', sessionChanged)
})
</script>

<template>
  <OceanScene v-if="state === 'ready'" :items="items" />
  <section v-else class="ocean-gate" data-pagefind-ignore>
    <div class="gate-orbits" aria-hidden="true">
      <i></i>
      <i></i>
      <i></i>
      <i></i>
    </div>
    <div class="gate-copy">
      <p class="gate-intro">念头不必完整，也值得留下。</p>
      <h1>灵感海洋</h1>
      <p class="gate-description">给那些一闪而过的想法，留一片海。</p>
      <div class="gate-action" role="status" aria-live="polite">
        <template v-if="state === 'login'">
          <p>这里的念头，登录后再慢慢读。</p>
          <button type="button" @click="signIn">
            登录，走进这片海
            <span aria-hidden="true">↗</span>
          </button>
        </template>
        <template v-else-if="state === 'forbidden'">
          <p>当前身份没有此内容的访问权限。</p>
          <button type="button" @click="openSiteLogin('auth0')">站主登录</button>
        </template>
        <template v-else-if="state === 'error'">
          <p>暂时无法读取灵感，请稍后重试。</p>
          <button type="button" @click="load">重新加载</button>
        </template>
        <p v-else>正在确认登录状态…</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ocean-gate {
  min-height: calc(100svh - 64px);
  display: grid;
  place-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 40px 24px 100px;
  color: #204955;
  background: radial-gradient(ellipse at 50% 30%, #f0ffff, #d6ecee 55%, #c4dfe2);
}
:global(.dark .ocean-gate) {
  color: #d5eeee;
  background: radial-gradient(ellipse at 50% 35%, #245d6d, #102f40 55%, #081f2c);
}
.gate-copy {
  position: relative;
  z-index: 1;
}
.gate-intro {
  font-size: 13px;
  opacity: 0.6;
  margin-bottom: 22px;
}
.gate-copy h1 {
  font: 500 clamp(44px, 7vw, 80px) / 1.3 'Songti SC', 'STSong', 'SimSun', serif;
  letter-spacing: 0.16em;
  margin: 0;
}
.gate-description {
  font-size: 15px;
  opacity: 0.7;
  margin-top: 22px;
}
.gate-action {
  margin-top: 50px;
  font-size: 13px;
}
.gate-action p {
  opacity: 0.65;
}
.gate-action button {
  margin-top: 22px;
  padding: 13px 27px;
  border: 1px solid #7aafb577;
  border-radius: 30px;
  background: #aad4d21a;
  font-size: 14px;
}
.gate-action button span {
  margin-left: 12px;
}
.gate-action button:hover {
  background: #aad4d235;
}
.gate-action button:focus-visible {
  outline: 2px solid #43a5b2;
  outline-offset: 5px;
}
.gate-orbits {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.gate-orbits i {
  position: absolute;
  border-radius: 50%;
  border: 1px solid #8cc7cc45;
  box-shadow: inset 0 0 60px #a0e1e112;
  background: radial-gradient(circle at 25% 20%, #f3ffff33, transparent 45%);
  animation: gate-orb-float 11s ease-in-out infinite;
}
.gate-orbits i:nth-child(2) {
  animation-duration: 13s;
  animation-delay: -3s;
}
.gate-orbits i:nth-child(3) {
  animation-duration: 15s;
  animation-delay: -6s;
}
.gate-orbits i:nth-child(4) {
  animation-duration: 9.5s;
  animation-delay: -1.8s;
}
@keyframes gate-orb-float {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(10px, -16px, 0) scale(1.03);
  }
}
@media (prefers-reduced-motion: reduce) {
  .gate-orbits i {
    animation: none !important;
  }
}
.gate-orbits i:nth-child(1) {
  width: 28vw;
  height: 28vw;
  left: -5vw;
  top: 4%;
}
.gate-orbits i:nth-child(2) {
  width: 17vw;
  height: 17vw;
  right: 8vw;
  top: 10%;
}
.gate-orbits i:nth-child(3) {
  width: 32vw;
  height: 32vw;
  right: -8vw;
  bottom: -14%;
}
.gate-orbits i:nth-child(4) {
  width: 12vw;
  height: 12vw;
  left: 20%;
  bottom: 7%;
}
@media (max-width: 639px) {
  .gate-copy h1 {
    font-size: 46px;
  }
  .gate-orbits i:nth-child(1) {
    width: 55vw;
    height: 55vw;
    left: -18vw;
  }
  .gate-orbits i:nth-child(3) {
    width: 65vw;
    height: 65vw;
    right: -25vw;
    bottom: 2%;
  }
}
</style>
