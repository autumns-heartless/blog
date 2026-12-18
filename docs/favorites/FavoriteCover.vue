<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
const props = defineProps<{
  imageRef: string
  version: string
  load: (ref: string, version: string, signal: AbortSignal) => Promise<Blob>
}>()
const host = ref<HTMLElement>()
const src = ref('')
const failed = ref(false)
const pending = ref(false)
let observer: IntersectionObserver | undefined
let controller: AbortController | undefined
let visible = false
let generation = 0
function reset() {
  generation++
  controller?.abort()
  controller = undefined
  if (src.value) URL.revokeObjectURL(src.value)
  src.value = ''
  failed.value = false
  pending.value = false
}
async function loadImage() {
  if (!visible || pending.value || src.value) return
  pending.value = true
  failed.value = false
  const run = generation
  const request = new AbortController()
  controller = request
  try {
    const blob = await props.load(props.imageRef, props.version, request.signal)
    if (generation !== run || request.signal.aborted) return
    src.value = URL.createObjectURL(blob)
  } catch (error: any) {
    if (generation === run && error?.name !== 'AbortError') failed.value = true
  } finally {
    if (generation === run) pending.value = false
  }
}
function imageFailed() {
  if (src.value) URL.revokeObjectURL(src.value)
  src.value = ''
  failed.value = true
}
watch(
  () => [props.imageRef, props.version],
  () => {
    reset()
    loadImage()
  },
)
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') {
    visible = true
    loadImage()
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        visible = true
        observer?.disconnect()
        loadImage()
      }
    },
    { rootMargin: '160px' },
  )
  if (host.value) observer.observe(host.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  reset()
})
</script>
<template>
  <span ref="host" class="private-cover">
    <img v-if="src" class="cover" :src="src" alt="" decoding="async" @error="imageFailed" />
    <button v-else-if="failed" type="button" class="retry-cover" @click="loadImage">
      封面加载失败，点击重试
    </button>
    <span v-else class="cover-placeholder skeleton-block" aria-hidden="true"></span>
  </span>
</template>
<style scoped src="./skeleton.css"></style>
<style scoped>
.cover-placeholder {
  border-radius: 0;
}
.private-cover,
.cover-placeholder {
  display: block;
  width: 100%;
  height: 100%;
}
.private-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.retry-cover {
  width: 100%;
  height: 100%;
  color: var(--vp-c-text-2);
  font-size: 13px;
  padding: 16px;
}
</style>
