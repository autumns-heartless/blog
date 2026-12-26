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
    <div v-if="visible.length > 1" class="thumbs" data-elastic-tabs="pill">
      <button
        v-for="(item, i) in visible"
        :key="item.id"
        type="button"
        data-spotlight
        :aria-pressed="i === index"
        @click="index = i"
      >
        <img
          class="no-medium-zoom"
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
    <figure data-reveal>
      <button
        type="button"
        class="stage"
        data-spotlight
        :aria-label="'放大查看：' + shot.title"
        @click="dialog?.showModal()"
        @touchstart="start = $event.touches[0]"
        @touchend="swipe"
      >
        <img
          class="no-medium-zoom"
          :key="shot.id"
          :src="src(shot.src)"
          :alt="shot.alt"
          :width="shot.width"
          :height="shot.height"
          loading="lazy"
          decoding="async"
        />
        <span class="stage-badge">
          点击灯箱大图 · {{ String(index + 1).padStart(2, '0') }} /
          {{ String(visible.length).padStart(2, '0') }} ↗
        </span>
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
      class="lightbox-dialog"
      :aria-label="shot.title"
      @close="zoom = false"
      @click.self="dialog?.close()"
      @keydown.left.prevent="visible.length > 1 && move(-1)"
      @keydown.right.prevent="visible.length > 1 && move(1)"
    >
      <div class="lightbox-shell">
        <header class="toolbar">
          <div class="toolbar-meta">
            <span class="counter-pill">
              {{ String(index + 1).padStart(2, '0') }} /
              {{ String(visible.length).padStart(2, '0') }}
            </span>
            <strong class="toolbar-title">{{ shot.title }}</strong>
          </div>
          <div class="toolbar-actions">
            <span class="keyboard-hint" aria-hidden="true">← / → 切换 · ESC 关闭</span>
            <button type="button" class="zoom-toggle" :aria-pressed="zoom" @click="zoom = !zoom">
              {{ zoom ? '还原' : '放大' }}
            </button>
            <button type="button" class="close" aria-label="关闭灯箱" @click="dialog?.close()">
              ×
            </button>
          </div>
        </header>
        <div class="lightbox-stage">
          <button
            v-if="visible.length > 1"
            type="button"
            class="nav-arrow nav-prev"
            aria-label="上一张"
            @click="move(-1)"
          >
            ‹
          </button>
          <div
            class="canvas"
            :class="{ zoom }"
            @touchstart="start = $event.touches[0]"
            @touchend="swipe"
          >
            <button type="button" :aria-label="zoom ? '缩小' : '放大'" @click="zoom = !zoom">
              <img
                class="no-medium-zoom"
                :key="shot.id"
                :src="src(shot.src)"
                :alt="shot.alt"
                :width="shot.width"
                :height="shot.height"
                loading="lazy"
                decoding="async"
              />
            </button>
          </div>
          <button
            v-if="visible.length > 1"
            type="button"
            class="nav-arrow nav-next"
            aria-label="下一张"
            @click="move(1)"
          >
            ›
          </button>
        </div>
        <footer aria-live="polite" class="note">
          <span class="note-kind">{{ mediaLabels[shot.kind] }}</span>
          <span>{{ shot.caption }}</span>
        </footer>
      </div>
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
  border: 1px solid var(--evo-line);
  border-radius: 14px;
  cursor: zoom-in;
  display: grid;
  place-items: center;
  aspect-ratio: 1.75;
  min-height: 280px;
  touch-action: pan-y pinch-zoom;
  transition: border-color 0.25s ease, box-shadow 0.28s ease;
}
.stage:hover {
  border-color: var(--evo-info);
}
.stage img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: inherit;
  animation: shot-fade 0.28s ease;
}
.stage-badge {
  position: absolute;
  bottom: 12px;
  right: 12px;
  z-index: 2;
  font-size: 12px;
  border-radius: 999px;
  background: rgba(14, 12, 10, 0.86);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(217, 182, 117, 0.28);
  color: #f2ece1;
  padding: 5px 12px;
  transition: transform 0.24s ease, background-color 0.24s ease;
}
.stage:hover .stage-badge {
  transform: translateY(-2px);
  background: rgba(18, 16, 14, 0.95);
}
small {
  display: block;
  margin: 14px 0 4px;
  color: var(--evo-info);
}
.lightbox-dialog {
  margin: auto;
  padding: 0;
  max-height: 94dvh;
  width: min(94vw, 1360px);
  max-width: 94vw;
  background: transparent;
  color: #f2ece1;
  border: 0;
  overflow: visible;
  overscroll-behavior: contain;
}
.lightbox-dialog[open] {
  animation: lightbox-in 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.lightbox-dialog::backdrop {
  background: rgba(7, 6, 5, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
.lightbox-shell {
  display: flex;
  flex-direction: column;
  max-height: 94dvh;
  border-radius: 18px;
  background: rgba(16, 14, 12, 0.95);
  border: 1px solid rgba(217, 182, 117, 0.24);
  box-shadow: 0 28px 64px -18px rgba(0, 0, 0, 0.78);
  overflow: hidden;
}
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(217, 182, 117, 0.16);
}
.toolbar-meta,
.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.counter-pill {
  flex: none;
  font: 600 12px/1 monospace;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(217, 182, 117, 0.12);
  border: 1px solid rgba(217, 182, 117, 0.36);
  color: #e6c68a;
}
.toolbar-title {
  font-size: 14px;
  font-weight: 600;
  color: #f2ece1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.keyboard-hint {
  font-size: 12px;
  color: rgba(188, 178, 162, 0.75);
  white-space: nowrap;
}
.zoom-toggle,
.close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border-radius: 10px;
  border: 1px solid rgba(217, 182, 117, 0.24);
  background: rgba(217, 182, 117, 0.06);
  color: #f2ece1;
  font-size: 13px;
  padding: 0 12px;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.close {
  font-size: 22px;
  padding: 0;
}
.zoom-toggle:hover,
.close:hover {
  background: rgba(217, 182, 117, 0.16);
  border-color: rgba(217, 182, 117, 0.56);
}
.lightbox-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 0;
  flex: 1;
  background: rgba(10, 9, 8, 0.78);
}
.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 26px;
  line-height: 1;
  color: #f2ece1;
  background: rgba(18, 16, 14, 0.82);
  border: 1px solid rgba(217, 182, 117, 0.28);
  backdrop-filter: blur(8px);
  transition: transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease;
}
.nav-prev {
  left: 16px;
}
.nav-next {
  right: 16px;
}
.nav-arrow:hover {
  background: rgba(217, 182, 117, 0.2);
  border-color: rgba(217, 182, 117, 0.65);
  transform: translateY(-50%) scale(1.06);
}
.canvas {
  width: 100%;
  max-height: 70dvh;
  overflow: auto;
  padding: 16px 76px;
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
  height: 66dvh;
  border-radius: 10px;
  animation: shot-fade 0.26s ease;
}
.zoom button {
  width: 200%;
  cursor: zoom-out;
  touch-action: auto;
}
.zoom img {
  height: 132dvh;
}
.note {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding: 12px 18px;
  font-size: 13px;
  line-height: 1.65;
  color: rgba(235, 228, 216, 0.88);
  border-top: 1px solid rgba(217, 182, 117, 0.16);
}
.note-kind {
  color: #e6c68a;
  font-weight: 600;
  font-size: 12px;
}
@keyframes lightbox-in {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes shot-fade {
  from {
    opacity: 0.45;
  }
  to {
    opacity: 1;
  }
}
@media (max-width: 720px) {
  .keyboard-hint {
    display: none;
  }
  .canvas {
    padding: 12px;
  }
  .canvas img {
    height: 58dvh;
  }
  .nav-arrow {
    width: 44px;
    height: 44px;
    font-size: 22px;
  }
  .nav-prev {
    left: 8px;
  }
  .nav-next {
    right: 8px;
  }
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
@media (prefers-reduced-motion: reduce) {
  .lightbox-dialog[open],
  .stage img,
  .canvas img {
    animation: none;
  }
}
</style>
