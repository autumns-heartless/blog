<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const loading = ref(false)
const errorMessage = ref('')
let showTimer: ReturnType<typeof setTimeout> | undefined

function onStart() {
  errorMessage.value = ''
  clearTimeout(showTimer)
  showTimer = setTimeout(() => {
    loading.value = true
  }, 100)
}

function onEnd() {
  clearTimeout(showTimer)
  loading.value = false
}

function onError(event: Event) {
  clearTimeout(showTimer)
  loading.value = false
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
  clearTimeout(showTimer)
  window.removeEventListener('blog:route-loading', onStart)
  window.removeEventListener('blog:route-loaded', onEnd)
  window.removeEventListener('blog:route-error', onError)
})
</script>

<template>
  <div
    v-if="loading"
    class="route-loading-bar"
    role="progressbar"
    aria-label="正在加载页面"
    aria-busy="true"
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
  height: 3px;
  z-index: 120;
  background: transparent;
  pointer-events: none;
  overflow: hidden;
}

.route-loading-bar__fill {
  display: block;
  width: 45%;
  height: 100%;
  background: var(--vp-c-brand-1, #ff8a3d);
  box-shadow: 0 0 8px var(--vp-c-brand-1, #ff8a3d);
  animation: route-slide 1.1s ease-in-out infinite;
}

@keyframes route-slide {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(300%);
  }
}

.route-error-banner {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 120;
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
