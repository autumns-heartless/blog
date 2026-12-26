<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const barState = ref<'idle' | 'loading' | 'finishing'>('idle')
const errorMessage = ref('')
let finishTimer: ReturnType<typeof setTimeout> | undefined

function onStart() {
  errorMessage.value = ''
  clearTimeout(finishTimer)
  barState.value = 'loading'
}

function onEnd() {
  if (barState.value === 'idle') return
  barState.value = 'finishing'
  clearTimeout(finishTimer)
  finishTimer = setTimeout(() => {
    barState.value = 'idle'
  }, 260)
}

function onError(event: Event) {
  clearTimeout(finishTimer)
  barState.value = 'idle'
  const detail = (event as CustomEvent<{ message?: string }>).detail
  errorMessage.value = detail?.message || '页面资源加载中断，请检查网络后重试。'
}

function reloadPage() {
  window.location.reload()
}

function goBack() {
  errorMessage.value = ''
  if (window.history.length > 1) {
    window.history.back()
  } else {
    window.location.href = '/'
  }
}

onMounted(() => {
  window.addEventListener('blog:route-loading', onStart)
  window.addEventListener('blog:route-loaded', onEnd)
  window.addEventListener('blog:route-error', onError)
})

onBeforeUnmount(() => {
  clearTimeout(finishTimer)
  window.removeEventListener('blog:route-loading', onStart)
  window.removeEventListener('blog:route-loaded', onEnd)
  window.removeEventListener('blog:route-error', onError)
})
</script>

<template>
  <div
    v-if="barState !== 'idle'"
    class="route-loading-bar"
    :class="`is-${barState}`"
    role="progressbar"
    aria-label="正在加载页面"
    :aria-busy="barState === 'loading'"
  >
    <span class="route-loading-bar__fill"></span>
  </div>

  <div v-if="errorMessage" class="route-error-banner" role="alert">
    <span>{{ errorMessage }}</span>
    <div class="route-error-banner__actions">
      <button type="button" class="route-error-btn route-error-btn--primary" @click="reloadPage">
        重新加载
      </button>
      <button type="button" class="route-error-btn" @click="goBack">返回上一页</button>
    </div>
  </div>
</template>

<style scoped>
.route-loading-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  z-index: 140;
  background: transparent;
  pointer-events: none;
  overflow: hidden;
  transition: opacity 0.24s ease;
}

.route-loading-bar.is-finishing {
  opacity: 0;
}

.route-loading-bar__fill {
  display: block;
  height: 100%;
  width: 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--evo-info, var(--vp-c-brand-1, #d9b675)) 45%,
    var(--evo-accent, var(--vp-c-brand-2, #e39d5b))
  );
  box-shadow: 0 0 10px var(--evo-info, var(--vp-c-brand-1, #d9b675));
  border-radius: 0 999px 999px 0;
}

.route-loading-bar.is-loading .route-loading-bar__fill {
  animation: route-glide 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.route-loading-bar.is-finishing .route-loading-bar__fill {
  width: 100%;
  transition: width 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes route-glide {
  0% {
    width: 6%;
  }
  45% {
    width: 64%;
  }
  100% {
    width: 84%;
  }
}

.route-error-banner {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 140;
  width: min(560px, calc(100vw - 24px));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv, var(--vp-c-bg-soft));
  color: var(--vp-c-text-1);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);
  font-size: 13.5px;
}

.route-error-banner__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.route-error-btn {
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: transparent;
  color: var(--vp-c-text-1);
  font-size: 13px;
  cursor: pointer;
}

.route-error-btn--primary {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .route-loading-bar__fill {
    width: 100%;
    animation: none;
  }
}
</style>
