<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { asset, mediaLabels, type Shot } from './project-types'
const props = defineProps<{ projectId: string; items: Shot[] }>()
const platform = ref('')
const platforms = computed(() => [...new Set(props.items.map((i) => i.platform).filter(Boolean))])
const visible = computed(() =>
  props.items.filter((i) => !platform.value || i.platform === platform.value),
)
const index = ref(0)
const shot = computed(() => visible.value[index.value])
const dialog = ref<HTMLDialogElement>()
const zoom = ref(false)
const src = (file: string) => withBase(asset(props.projectId, file))
function move(delta: number) {
  zoom.value = false
  index.value = (index.value + delta + visible.value.length) % visible.value.length
}
let start: Touch | null = null
function swipe(e: TouchEvent) {
  const end = e.changedTouches[0]
  if (
    start &&
    !zoom.value &&
    Math.abs(end.clientX - start.clientX) >
      Math.max(48, Math.abs(end.clientY - start.clientY) * 1.5)
  )
    move(end.clientX < start.clientX ? 1 : -1)
  start = null
}
</script>
<template>
  <div class="viewer" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
    <label v-if="items.length > platforms.length && platforms.length > 1">
      平台
      <select v-model="platform" @change="index = 0">
        <option value="">全部平台</option>
        <option v-for="p in platforms" :key="p" :value="p">{{ p }}</option>
      </select>
    </label>
    <div v-if="visible.length > 1" class="thumbs">
      <button
        v-for="(item, i) in visible"
        :key="item.id"
        :aria-pressed="i === index"
        @click="index = i"
      >
        <img
          :src="src(item.thumbnail || item.src)"
          alt=""
          width="54"
          height="38"
          loading="lazy"
          decoding="async"
        />
        {{ items.length === platforms.length ? item.platform : item.title }}
      </button>
    </div>
    <figure>
      <button
        class="stage"
        :aria-label="'放大查看：' + shot.title"
        @click="dialog?.showModal()"
        @touchstart="start = $event.touches[0]"
        @touchend="swipe"
      >
        <img
          :src="src(shot.src)"
          :alt="shot.alt"
          :width="shot.width"
          :height="shot.height"
          loading="lazy"
          decoding="async"
        />
        <span>放大 ↗</span>
      </button>
      <figcaption aria-live="polite">
        <small>{{ mediaLabels[shot.kind] }} · {{ index + 1 }} / {{ visible.length }}</small>
        <h3>{{ shot.title }}</h3>
        <p>{{ shot.caption }}</p>
        <details v-if="shot.technicalNote" :key="shot.id">
          <summary>技术说明</summary>
          {{ shot.technicalNote }}
        </details>
      </figcaption>
    </figure>
    <dialog
      ref="dialog"
      :aria-label="shot.title"
      @close="zoom = false"
      @click.self="dialog?.close()"
    >
      <div class="toolbar">
        <template v-if="visible.length > 1">
          <button aria-label="上一张" @click="move(-1)">←</button>
          <span>{{ index + 1 }} / {{ visible.length }}</span>
          <button aria-label="下一张" @click="move(1)">→</button>
        </template>
        <button class="close" @click="dialog?.close()">关闭 ×</button>
      </div>
      <div
        class="canvas"
        :class="{ zoom }"
        @touchstart="start = $event.touches[0]"
        @touchend="swipe"
      >
        <button :aria-label="zoom ? '缩小' : '放大'" @click="zoom = !zoom">
          <img
            :src="src(shot.src)"
            :alt="shot.alt"
            :width="shot.width"
            :height="shot.height"
            loading="lazy"
            decoding="async"
          />
        </button>
      </div>
      <div aria-live="polite" class="note">{{ mediaLabels[shot.kind] }} · {{ shot.caption }}</div>
    </dialog>
  </div>
</template>
<style scoped>
.thumbs,
.toolbar,
.thumbs button {
  display: flex;
  align-items: center;
  gap: 10px;
}
.thumbs {
  margin: 0 0 14px;
  flex-wrap: wrap;
}
.thumbs button,
select {
  font-size: 14px;
  min-height: 46px;
  padding: 4px 12px 4px 6px;
  border-radius: 8px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-muted);
}
.thumbs button[aria-pressed='true'] {
  border-color: var(--evo-info);
  color: var(--evo-info);
  background: var(--evo-info-soft);
}
.thumbs img {
  width: 54px;
  height: 38px;
  object-fit: contain;
}
select {
  margin: 0 0 12px 8px;
}
figure {
  margin: 0;
}
.stage {
  width: 100%;
  position: relative;
  background: var(--evo-surface);
  border-radius: 14px;
  cursor: zoom-in;
  display: grid;
  place-items: center;
  aspect-ratio: 1.75;
  min-height: 280px;
  touch-action: pan-y pinch-zoom;
}
.stage img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: inherit;
}
.stage span {
  position: absolute;
  bottom: 10px;
  right: 10px;
  font-size: 13px;
  border-radius: 6px;
  background: #092122e0;
  color: white;
  padding: 3px 10px;
}
small {
  display: block;
  margin: 14px 0 4px;
  color: var(--evo-info);
}
dialog {
  margin: auto;
  padding: 0;
  max-height: 96dvh;
  width: min(96vw, 1440px);
  max-width: 96vw;
  background: var(--evo-panel);
  color: var(--evo-text);
  border: 0;
  border-radius: 14px;
  overscroll-behavior: contain;
}
dialog::backdrop {
  background: #04191dde;
}
.toolbar {
  padding: 6px 12px;
}
.toolbar button {
  min-width: 44px;
  min-height: 44px;
  font-size: 17px;
}
.close {
  margin-left: auto;
}
.canvas {
  max-height: 70dvh;
  overflow: auto;
  background: var(--evo-surface);
}
.canvas button {
  width: 100%;
  display: block;
  cursor: zoom-in;
  touch-action: pan-y pinch-zoom;
}
.canvas img {
  object-fit: contain;
  width: 100%;
  height: 70dvh;
}
.zoom button {
  width: 200%;
  cursor: zoom-out;
  touch-action: auto;
}
.zoom img {
  height: 140dvh;
}
.note {
  padding: 12px 18px;
  font-size: 14px;
}
@media (max-width: 480px) {
  .thumbs {
    gap: 8px;
  }
  .thumbs button {
    padding: 5px 8px;
    gap: 6px;
    font-size: 13px;
  }
  .thumbs img {
    width: 42px;
  }
}
</style>
