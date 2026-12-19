<script setup lang="ts">
import { inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import MediaDialog from './MediaDialog.vue'
const props = withDefaults(
  defineProps<{ src: string; alt: string; width?: number; height?: number }>(),
  { width: 16, height: 9 },
)
const registry = inject<{
  registerImage: (img: { src: string; alt: string; width: number; height: number }) => void
} | null>('workReportRegistry', null)
if (registry) {
  registry.registerImage({
    src: props.src,
    alt: props.alt,
    width: props.width,
    height: props.height,
  })
}
const host = ref<HTMLElement>()
const visible = ref(false)
const loaded = ref(false)
const failed = ref(false)
const opened = ref(false)
const natural = ref(false)
let observer: IntersectionObserver | undefined
function openImage() {
  opened.value = true
  natural.value = false
}
function retry() {
  failed.value = false
  loaded.value = false
  visible.value = false
  requestAnimationFrame(() => {
    visible.value = true
  })
}
watch(
  () => props.src,
  () => {
    loaded.value = false
    failed.value = false
    opened.value = false
  },
)
onMounted(() => {
  if (registry) return
  if (!('IntersectionObserver' in window)) {
    visible.value = true
    return
  }
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { rootMargin: '120px' },
  )
  if (host.value) observer.observe(host.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    v-if="!registry"
    ref="host"
    class="report-image"
    :class="{ 'is-ready': loaded }"
    :style="{ '--image-ratio': `${width} / ${height}` }"
  >
    <button
      v-if="!failed"
      class="report-image-button"
      type="button"
      :aria-label="`放大查看：${alt}`"
      :disabled="!loaded"
      @click="openImage"
    >
      <img
        class="image-src"
        v-if="visible"
        :src="src"
        :alt="alt"
        decoding="async"
        loading="lazy"
        @load="loaded = true"
        @error="failed = true"
      />
      <span v-if="!loaded" class="report-image-wait" role="status">图片准备中…</span>
      <span v-else class="report-image-hint">放大查看 ↗</span>
    </button>
    <div v-else class="report-status" role="alert">
      图片暂时未能加载
      <button class="report-control" @click="retry">重试</button>
    </div>
    <MediaDialog :open="opened" :title="alt" @close="opened = false">
      <div class="report-image-tools">
        <button class="report-control" @click="natural = !natural">
          {{ natural ? '适应窗口' : '原始尺寸' }}
        </button>
        <span>可滚动查看细节</span>
      </div>
      <div class="report-image-stage" :class="{ 'is-natural': natural }">
        <img class="image-src" :src="src" :alt="alt" />
      </div>
    </MediaDialog>
  </div>
</template>

<style>
.report-image {
  position: relative;
  min-width: 0;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  overflow: hidden;
}
.report-image-button {
  display: block;
  position: relative;
  width: 100%;
  aspect-ratio: var(--image-ratio);
  max-height: 480px;
  cursor: zoom-in;
  background: transparent;
}
.report-image-button:disabled {
  cursor: wait;
}
.report-image-button img {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  max-height: 560px;
  object-fit: contain;
  display: block;
  margin: 0 !important;
}
.report-image:not(.is-ready) .report-image-button img {
  position: absolute;
  visibility: hidden;
}
.report-image-wait {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  display: block;
  padding: 80px 15px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.report-image-hint {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 10px;
  background: #14233ddd;
  color: #fff;
  border-radius: 6px;
  font-size: 12px;
}
.report-image-tools {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 20px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.report-image-stage {
  flex: 1;
  overflow: auto;
  padding: 16px;
  text-align: center;
  background: var(--vp-c-bg-soft);
  min-height: 0;
}
.report-image-stage img {
  display: inline-block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  margin: auto;
}
.report-image-stage.is-natural img {
  max-width: none;
  max-height: none;
}
</style>
