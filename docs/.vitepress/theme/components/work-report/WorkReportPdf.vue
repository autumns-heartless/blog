<script setup lang="ts">
import { inject, nextTick, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'
import type { PDFDocumentProxy, PDFDocumentLoadingTask, RenderTask } from 'pdfjs-dist'
import MediaDialog from './MediaDialog.vue'

const props = defineProps<{ src: string; title: string }>()
const registry = inject<{
  registerPdf: (pdf: { src: string; title: string }) => void
} | null>('workReportRegistry', null)
if (registry) {
  registry.registerPdf({ src: props.src, title: props.title })
}
const opened = ref(false)
const loading = ref(false)
const rendering = ref(false)
const error = ref('')
const page = ref(1)
const total = ref(0)
const scale = ref(1)
const canvas = ref<HTMLCanvasElement>()
const stage = ref<HTMLElement>()
let documentTask: PDFDocumentLoadingTask | undefined
let pdf: PDFDocumentProxy | undefined
let renderTask: RenderTask | undefined
let generation = 0
let drawGeneration = 0

async function draw() {
  if (!pdf || !canvas.value || !stage.value) return
  const own = ++drawGeneration
  const currentPdf = pdf
  renderTask?.cancel()
  rendering.value = true
  error.value = ''
  try {
    const pdfPage = await currentPdf.getPage(page.value)
    if (own !== drawGeneration || !opened.value) return
    const base = pdfPage.getViewport({ scale: 1 })
    const fit = Math.min(Math.max(240, stage.value.clientWidth - 32) / base.width, 1.8)
    const viewport = pdfPage.getViewport({ scale: fit * scale.value })
    // Cap the backing canvas even on high-DPI phones and at high zoom.
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      2,
      Math.sqrt(5_000_000 / (viewport.width * viewport.height)),
    )
    const target = document.createElement('canvas')
    target.width = Math.floor(viewport.width * dpr)
    target.height = Math.floor(viewport.height * dpr)
    const context = target.getContext('2d')!
    renderTask = pdfPage.render({
      canvasContext: context,
      canvas: target,
      viewport,
      transform: [dpr, 0, 0, dpr, 0, 0],
    })
    await renderTask.promise
    if (own !== drawGeneration || !opened.value || !canvas.value) return
    canvas.value.width = target.width
    canvas.value.height = target.height
    canvas.value.style.width = `${viewport.width}px`
    canvas.value.style.height = `${viewport.height}px`
    canvas.value.getContext('2d')!.drawImage(target, 0, 0)
    stage.value?.scrollTo({ top: 0, left: 0 })
  } catch (cause: any) {
    if (own === drawGeneration && cause?.name !== 'RenderingCancelledException')
      error.value = '这一页暂时未能显示，请重试，或打开原文件查看。'
  } finally {
    if (own === drawGeneration) rendering.value = false
  }
}

async function open() {
  close()
  opened.value = true
  loading.value = true
  error.value = ''
  page.value = 1
  scale.value = 1
  const own = ++generation
  try {
    const engine = await import('pdfjs-dist')
    const { default: worker } = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    if (own !== generation || !opened.value) return
    engine.GlobalWorkerOptions.workerSrc = worker
    documentTask = engine.getDocument({
      url: props.src,
      withCredentials: true,
      disableAutoFetch: true,
      disableStream: true,
      cMapUrl: withBase('/pdfjs/cmaps/'),
      cMapPacked: true,
      standardFontDataUrl: withBase('/pdfjs/standard_fonts/'),
      wasmUrl: withBase('/pdfjs/wasm/'),
    })
    const loaded = await documentTask.promise
    if (own !== generation || !opened.value) {
      await loaded.destroy()
      return
    }
    pdf = loaded
    total.value = loaded.numPages
    loading.value = false
    await nextTick()
    await draw()
  } catch {
    if (own === generation) error.value = '文档加载失败，请检查网络或登录状态后重试。'
  } finally {
    if (own === generation) loading.value = false
  }
}
function close() {
  generation++
  drawGeneration++
  opened.value = false
  renderTask?.cancel()
  renderTask = undefined
  void documentTask?.destroy().catch(() => {})
  documentTask = undefined
  pdf = undefined
  total.value = 0
  loading.value = false
  rendering.value = false
}
function changePage(value: number) {
  if (!pdf || !Number.isFinite(value)) return
  page.value = Math.max(1, Math.min(total.value, Math.trunc(value)))
  void draw()
}
function zoom(value: number) {
  scale.value = Math.max(0.5, Math.min(3, value))
  void draw()
}
function keydown(event: KeyboardEvent) {
  if ((event.target as HTMLElement).tagName === 'INPUT') return
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault()
    changePage(page.value + (event.key === 'ArrowRight' ? 1 : -1))
  }
}
onBeforeUnmount(close)
</script>

<template>
  <template v-if="!registry">
    <div class="report-pdf-card">
      <div class="report-pdf-icon" aria-hidden="true">
        <span>PDF</span>
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div class="report-pdf-description">
        <strong>{{ title }}</strong>
        <p>在页面内阅读，支持翻页、缩放与全屏查看。</p>
        <span>点击后加载文档</span>
      </div>
      <button class="report-control report-primary" type="button" @click="open">打开文档 ↗</button>
    </div>
    <MediaDialog :open="opened" :title="title" @close="close">
      <div class="report-pdf-reader" @keydown="keydown">
        <div class="report-pdf-toolbar">
          <div class="report-pdf-paging">
            <button
              class="report-control"
              :disabled="!pdf || page <= 1"
              aria-label="上一页"
              @click="changePage(page - 1)"
            >
              ←
            </button>
            <label>
              第
              <input
                :value="page"
                type="number"
                min="1"
                :max="total || 1"
                :disabled="!total"
                aria-label="页码"
                @change="changePage(Number(($event.target as HTMLInputElement).value))"
              />
              / {{ total || '…' }} 页
            </label>
            <button
              class="report-control"
              :disabled="!pdf || page >= total"
              aria-label="下一页"
              @click="changePage(page + 1)"
            >
              →
            </button>
          </div>
          <div class="report-pdf-zoom">
            <button
              class="report-control"
              aria-label="缩小"
              :disabled="!pdf || scale <= 0.5"
              @click="zoom(scale - 0.25)"
            >
              −
            </button>
            <button class="report-control" :disabled="!pdf" @click="zoom(1)">
              {{ Math.round(scale * 100) }}% · 适宽
            </button>
            <button
              class="report-control"
              aria-label="放大"
              :disabled="!pdf || scale >= 3"
              @click="zoom(scale + 0.25)"
            >
              ＋
            </button>
            <a class="report-control" :href="src" target="_blank" rel="noopener">原文件 ↗</a>
          </div>
        </div>
        <p v-if="loading" class="report-status" role="status">
          正在打开文档，首次加载可能需要几秒…
        </p>
        <div v-if="error" class="report-status" role="alert">
          <p>{{ error }}</p>
          <button class="report-control" @click="pdf ? draw() : open()">重试</button>
          <a class="report-control" :href="src" target="_blank" rel="noopener">打开原文件</a>
        </div>
        <div
          v-show="!loading && !error"
          ref="stage"
          class="report-pdf-stage"
          :aria-busy="rendering"
        >
          <span v-if="rendering" class="report-pdf-progress" role="status">
            正在渲染第 {{ page }} 页…
          </span>
          <canvas
            ref="canvas"
            role="img"
            :aria-label="`${title}，第 ${page} 页；完整文档可通过原文件打开`"
          />
        </div>
      </div>
    </MediaDialog>
  </template>
</template>

<style>
.report-pdf-card {
  display: flex;
  align-items: center;
  gap: 28px;
  background: var(--report-tint);
  padding: 32px;
  border-radius: 16px;
}
.report-pdf-icon {
  flex: none;
  width: 70px;
  height: 90px;
  padding: 12px;
  border: 1.5px solid var(--report-accent);
  border-radius: 5px 18px 5px 5px;
  color: var(--report-accent);
  transform: rotate(-5deg);
}
.report-pdf-icon span {
  font-size: 14px;
  font-weight: 700;
}
.report-pdf-icon i {
  display: block;
  height: 1px;
  background: currentColor;
  margin-top: 10px;
  opacity: 0.4;
}
.report-pdf-description {
  flex: 1;
}
.report-pdf-description strong {
  font-size: 20px;
}
.report-pdf-description p {
  margin: 8px 0 !important;
  font-size: 14px;
}
.report-pdf-description > span {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.report-primary {
  background: var(--report-accent);
  color: #fff;
  border: 0;
  padding: 13px 18px;
  white-space: nowrap;
}
.report-pdf-reader {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
.report-pdf-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.report-pdf-paging,
.report-pdf-zoom {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.report-pdf-paging input {
  width: 52px;
  padding: 5px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 5px;
  text-align: center;
}
.report-pdf-stage {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 16px;
  background: #828b9b33;
  text-align: center;
  position: relative;
}
.report-pdf-stage canvas {
  display: block;
  max-width: none;
  margin: 0 auto;
  background: white;
  box-shadow: 0 2px 12px #0002;
}
.report-pdf-progress {
  position: sticky;
  top: 0;
  display: block;
  background: var(--vp-c-bg);
  border-radius: 6px;
  padding: 6px;
  font-size: 13px;
}
@media (max-width: 600px) {
  .report-pdf-card {
    flex-wrap: wrap;
    gap: 18px;
    padding: 24px;
  }
  .report-pdf-icon {
    width: 50px;
    height: 70px;
    padding: 9px;
  }
  .report-pdf-description strong {
    font-size: 17px;
  }
  .report-pdf-card > button {
    width: 100%;
  }
  .report-pdf-toolbar {
    padding: 8px;
    justify-content: center;
  }
  .report-pdf-toolbar .report-control {
    padding: 7px 9px;
  }
}
</style>
