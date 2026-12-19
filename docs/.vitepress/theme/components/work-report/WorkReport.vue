<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, reactive, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist'
import {
  COMPONENT_LIBRARY,
  DOCK_ITEMS,
  KPIS,
  ONLINE_DOC_URL,
  PDF_PAGES,
  REPORT_META,
  ROADMAP_NODES,
  TODO_CARDS,
} from './workReportData'

export interface RegisteredImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface TrainingSourceItem {
  title: string
  date: string
  image: string
  youku: string
  youtube: string
}

export interface TrainingTrack {
  id: string
  date: string
  title: string
  image: string
  youkuUrl: string
  youtubeId: string
}

const registeredImages = reactive<RegisteredImage[]>([])
const trainings = ref<TrainingTrack[]>([])
const pdfDoc = ref<{ src: string; title: string } | null>(null)

provide('workReportRegistry', {
  registerImage(img: RegisteredImage) {
    if (!registeredImages.some((item) => item.src === img.src && item.alt === img.alt)) {
      registeredImages.push(img)
    }
  },
  registerTrainings(items: TrainingSourceItem[]) {
    trainings.value = items.map((item, idx) => ({
      id: String(idx + 1).padStart(2, '0'),
      date: item.date,
      title: item.title,
      image: item.image,
      youkuUrl: item.youku,
      youtubeId: item.youtube,
    }))
  },
  registerPdf(pdf: { src: string; title: string }) {
    pdfDoc.value = pdf
  },
})

const diffImage = computed(
  () =>
    registeredImages.find((img) => /代码|diff|comparison/i.test(`${img.alt} ${img.src}`)) ||
    registeredImages[0] ||
    null,
)

const mindmapImage = computed(
  () =>
    registeredImages.find((img) => /规划|mindmap|plan/i.test(`${img.alt} ${img.src}`)) ||
    registeredImages[1] ||
    null,
)

/* ==================== 1. 3D ID Pass Micro-Tilt ==================== */
const idPassTransform = ref('')
function onIdPassMove(event: MouseEvent) {
  const card = event.currentTarget as HTMLElement | null
  if (!card) return
  const rect = card.getBoundingClientRect()
  const px = (event.clientX - rect.left) / rect.width - 0.5
  const py = (event.clientY - rect.top) / rect.height - 0.5
  idPassTransform.value = `rotateX(${(-py * 10).toFixed(1)}deg) rotateY(${(px * 12).toFixed(
    1,
  )}deg) translateY(-4px)`
}
function onIdPassLeave() {
  idPassTransform.value = ''
}

/* ==================== 2. Code Compressor & Cartridges ==================== */
const compressorMode = ref<'modern' | 'legacy'>('modern')
function toggleCompressor() {
  compressorMode.value = compressorMode.value === 'modern' ? 'legacy' : 'modern'
}
const selectedCartridgeId = ref(COMPONENT_LIBRARY.projects[0].id)
const activeCartridge = computed(
  () =>
    COMPONENT_LIBRARY.projects.find((p) => p.id === selectedCartridgeId.value) ||
    COMPONENT_LIBRARY.projects[0],
)

/* ==================== 3. Jukebox Deck (20 Trainings) ==================== */
const selectedTrackId = ref('01')
const searchQuery = ref('')

watch(
  trainings,
  (list) => {
    if (list.length && !list.some((t) => t.id === selectedTrackId.value)) {
      selectedTrackId.value = list[0].id
    }
  },
  { immediate: true },
)

const currentTrack = computed<TrainingTrack>(
  () =>
    trainings.value.find((t) => t.id === selectedTrackId.value) ||
    trainings.value[0] || {
      id: '01',
      date: '2024-03-22',
      title: '开发规范',
      image: '',
      youkuUrl: 'https://v.youku.com/v_show/id_XNjQxODUyNjY4MA==.html',
      youtubeId: '',
    },
)

const filteredTrainings = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return trainings.value
  return trainings.value.filter(
    (t) =>
      t.title.toLowerCase().includes(q) || t.date.toLowerCase().includes(q) || t.id.includes(q),
  )
})

/* ==================== 4. Sticky OS Dock ==================== */
const activeDockId = ref(DOCK_ITEMS[0].id)
let dockObserver: IntersectionObserver | undefined

/* ==================== 5. Modals Engine ==================== */
type ModalId = 'inspector' | 'media' | 'pdf' | null
const openModalId = ref<ModalId>(null)
const inspectorTab = ref<'diff' | 'mindmap'>('diff')
const inspectorFit = ref<'fit' | 'original'>('fit')

function openModal(id: Exclude<ModalId, null>) {
  openModalId.value = id
  document.body.classList.add('ljrs-modal-open')
}

function closeAllModals() {
  openModalId.value = null
  document.body.classList.remove('ljrs-modal-open')
  cleanupPdfEngine()
}

function openInspector(tab: 'diff' | 'mindmap') {
  inspectorTab.value = tab
  inspectorFit.value = 'fit'
  openModal('inspector')
}

function openMediaModal() {
  openModal('media')
}

/* ==================== 6. Modal C: 5-Page PDF Reader ==================== */
const pdfPageIndex = ref(0)
const pdfZoom = ref(100)
const pdfViewMode = ref<'pdf' | 'outline'>('pdf')
const pdfLoading = ref(false)
const pdfRendering = ref(false)
const pdfError = ref('')
const pdfTotalPages = ref(PDF_PAGES.length)
const pdfCanvas = ref<HTMLCanvasElement | null>(null)
const pdfStage = ref<HTMLElement | null>(null)

let pdfDocumentTask: PDFDocumentLoadingTask | undefined
let pdfProxy: PDFDocumentProxy | undefined
let pdfRenderTask: RenderTask | undefined
let pdfGeneration = 0
let pdfDrawGeneration = 0

function cleanupPdfEngine() {
  pdfGeneration++
  pdfDrawGeneration++
  pdfRenderTask?.cancel()
  pdfRenderTask = undefined
  void pdfDocumentTask?.destroy().catch(() => {})
  pdfDocumentTask = undefined
  pdfProxy = undefined
  pdfLoading.value = false
  pdfRendering.value = false
}

async function drawPdfPage() {
  if (!pdfProxy || !pdfCanvas.value || !pdfStage.value) return
  const own = ++pdfDrawGeneration
  const currentPdf = pdfProxy
  pdfRenderTask?.cancel()
  pdfRendering.value = true
  pdfError.value = ''
  try {
    const pageNum = Math.min(Math.max(1, pdfPageIndex.value + 1), currentPdf.numPages)
    const pdfPage = await currentPdf.getPage(pageNum)
    if (own !== pdfDrawGeneration || openModalId.value !== 'pdf') return
    const base = pdfPage.getViewport({ scale: 1 })
    const fit = Math.min(Math.max(240, pdfStage.value.clientWidth - 32) / base.width, 1.8)
    const viewport = pdfPage.getViewport({ scale: fit * (pdfZoom.value / 100) })
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      2,
      Math.sqrt(5_000_000 / (viewport.width * viewport.height)),
    )
    const target = document.createElement('canvas')
    target.width = Math.floor(viewport.width * dpr)
    target.height = Math.floor(viewport.height * dpr)
    const context = target.getContext('2d')!
    pdfRenderTask = pdfPage.render({
      canvasContext: context,
      canvas: target,
      viewport,
      transform: [dpr, 0, 0, dpr, 0, 0],
    })
    await pdfRenderTask.promise
    if (own !== pdfDrawGeneration || openModalId.value !== 'pdf' || !pdfCanvas.value) return
    pdfCanvas.value.width = target.width
    pdfCanvas.value.height = target.height
    pdfCanvas.value.style.width = `${viewport.width}px`
    pdfCanvas.value.style.height = `${viewport.height}px`
    pdfCanvas.value.getContext('2d')!.drawImage(target, 0, 0)
    pdfStage.value?.scrollTo({ top: 0, left: 0 })
  } catch (cause: any) {
    if (own === pdfDrawGeneration && cause?.name !== 'RenderingCancelledException') {
      pdfError.value = '这一页暂时未能显示，请重试，或切换至「大纲视图」/ 打开原文件查看。'
    }
  } finally {
    if (own === pdfDrawGeneration) pdfRendering.value = false
  }
}

async function loadPdfDocument() {
  if (!pdfDoc.value?.src) {
    pdfViewMode.value = 'outline'
    return
  }
  cleanupPdfEngine()
  pdfLoading.value = true
  pdfError.value = ''
  const own = ++pdfGeneration
  try {
    const engine = await import('pdfjs-dist')
    const { default: worker } = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    if (own !== pdfGeneration || openModalId.value !== 'pdf') return
    engine.GlobalWorkerOptions.workerSrc = worker
    pdfDocumentTask = engine.getDocument({
      url: pdfDoc.value.src,
      withCredentials: true,
      disableAutoFetch: true,
      disableStream: true,
      cMapUrl: withBase('/pdfjs/cmaps/'),
      cMapPacked: true,
      standardFontDataUrl: withBase('/pdfjs/standard_fonts/'),
      wasmUrl: withBase('/pdfjs/wasm/'),
    })
    const loaded = await pdfDocumentTask.promise
    if (own !== pdfGeneration || openModalId.value !== 'pdf') {
      await loaded.destroy()
      return
    }
    pdfProxy = loaded
    pdfTotalPages.value = loaded.numPages || PDF_PAGES.length
    pdfLoading.value = false
    await nextTick()
    await drawPdfPage()
  } catch {
    if (own === pdfGeneration) {
      pdfError.value = '原 PDF 加载失败，可重试、打开原文件或切换至「大纲视图」。'
    }
  } finally {
    if (own === pdfGeneration) pdfLoading.value = false
  }
}

function openPdfModal(pageIdx = 0) {
  pdfPageIndex.value = Math.max(0, Math.min(pageIdx, PDF_PAGES.length - 1))
  pdfZoom.value = 100
  pdfViewMode.value = pdfDoc.value?.src ? 'pdf' : 'outline'
  openModal('pdf')
  if (pdfViewMode.value === 'pdf') {
    void loadPdfDocument()
  }
}

function selectPdfPage(pageIdx: number) {
  const next = Math.max(0, Math.min(pageIdx, PDF_PAGES.length - 1))
  if (next === pdfPageIndex.value) return
  pdfPageIndex.value = next
  if (pdfViewMode.value === 'pdf' && pdfProxy) {
    void drawPdfPage()
  }
}

function stepPdfZoom(delta: number) {
  pdfZoom.value = Math.max(80, Math.min(140, pdfZoom.value + delta))
  if (pdfViewMode.value === 'pdf' && pdfProxy) {
    void drawPdfPage()
  }
}

function switchPdfViewMode(mode: 'pdf' | 'outline') {
  pdfViewMode.value = mode
  if (mode === 'pdf') {
    if (pdfProxy) {
      void nextTick(() => drawPdfPage())
    } else {
      void loadPdfDocument()
    }
  }
}

const currentPdfPageData = computed(() => PDF_PAGES[pdfPageIndex.value] || PDF_PAGES[0])

/* ==================== 7. Lifecycle & Keyboard ==================== */
function onKeydown(e: KeyboardEvent) {
  if (!openModalId.value) return
  if (e.key === 'Escape') {
    closeAllModals()
  } else if (openModalId.value === 'pdf') {
    if (e.key === 'ArrowLeft' && pdfPageIndex.value > 0) {
      selectPdfPage(pdfPageIndex.value - 1)
    } else if (e.key === 'ArrowRight' && pdfPageIndex.value < PDF_PAGES.length - 1) {
      selectPdfPage(pdfPageIndex.value + 1)
    }
  }
}

onMounted(async () => {
  window.addEventListener('keydown', onKeydown)
  await nextTick()
  if ('IntersectionObserver' in window) {
    dockObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) activeDockId.value = visible[0].target.id
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )
    for (const item of DOCK_ITEMS) {
      const sec = document.getElementById(item.id)
      if (sec) dockObserver.observe(sec)
    }
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  dockObserver?.disconnect()
  document.body.classList.remove('ljrs-modal-open')
  cleanupPdfEngine()
})
</script>

<template>
  <article class="ljrs-console">
    <!-- Hidden bridge so compiled private-article slots mount and register protected URLs -->
    <div class="ljrs-slot-bridge" hidden aria-hidden="true">
      <slot />
    </div>

    <div class="console-shell">
      <!-- ==================== Top Status Bar ==================== -->
      <header class="hw-unit status-bar" aria-label="系统状态栏">
        <div class="status-bar__left">
          <span class="led led--orange" aria-hidden="true"></span>
          <span class="font-mono status-bar__brand">{{ REPORT_META.osName }}</span>
          <span class="status-bar__divider" aria-hidden="true"></span>
          <span class="font-mono status-bar__tag">{{ REPORT_META.archiveBadge }}</span>
          <span class="status-bar__muted">{{ REPORT_META.subtitleTag }}</span>
        </div>
        <div class="status-bar__right font-mono">
          <span class="status-bar__role">ROLE: {{ REPORT_META.roleTransition }}</span>
          <span class="status-bar__tenure">任职时间：{{ REPORT_META.tenureRange }}</span>
        </div>
      </header>

      <!-- ==================== Module 01: Hero & 3D Lanyard ID Pass ==================== -->
      <section id="section-role" class="hero-grid" aria-label="工作述职与职级变化">
        <div class="lanyard-stage">
          <div class="lanyard-strap" aria-hidden="true">
            <span class="lanyard-ribbon lanyard-ribbon--left"></span>
            <span class="lanyard-ribbon lanyard-ribbon--right"></span>
            <span class="lanyard-clip"></span>
          </div>
          <div
            class="id-pass"
            tabindex="0"
            title="点击或悬停查看 3D 金属工牌质感"
            :style="idPassTransform ? { transform: idPassTransform } : undefined"
            @mousemove="onIdPassMove"
            @mouseleave="onIdPassLeave"
          >
            <div class="id-pass__top font-mono">
              <span>ID PASS // 001</span>
              <span class="id-pass__active">ACTIVE</span>
            </div>
            <div class="id-pass__en font-mono">DEV → LEAD</div>
            <div class="id-pass__cn">{{ REPORT_META.roleTransition }}</div>
            <div class="id-pass__footer font-mono">
              <span>{{ REPORT_META.badgeRange }}</span>
              <span>FRONT-END</span>
            </div>
          </div>
        </div>

        <div class="hw-unit hero-panel">
          <div class="hero-panel__header">
            <div>
              <div class="section-eyebrow font-mono">
                SYSTEM REPORT // {{ REPORT_META.archiveBadge }}
              </div>
              <h1 class="hero-title">{{ REPORT_META.title }}</h1>
              <p class="hero-lead">
                本次述职以
                <strong>职级变化</strong>
                和
                <strong>所作贡献</strong>
                为主要出发点
              </p>
            </div>
            <div class="role-pill font-mono">
              一、职级变化（开发→主管）
              <br />
              {{ REPORT_META.tenureRange }}
            </div>
          </div>

          <div class="hw-recessed state-switch">
            <div class="state-box">
              <div class="state-box__kicker font-mono">STATE 01 // 一线前端开发</div>
              <div class="state-box__text">个人编码交付 · 业务需求实现</div>
            </div>
            <div class="state-box state-box--active">
              <div class="state-box__kicker font-mono">STATE 02 // 前端主管</div>
              <div class="state-box__text">组件提效 · 架构规划 · 团队赋能 · 工程规范落地</div>
            </div>
          </div>

          <div class="kpi-grid">
            <a v-for="kpi in KPIS" :key="kpi.label" class="kpi-switch" :href="kpi.target">
              <div>
                <div class="kpi-switch__val font-mono">{{ kpi.value }}</div>
                <div class="kpi-switch__label">{{ kpi.label }}</div>
              </div>
              <span
                class="toggle-pill"
                :class="`toggle-pill--${kpi.accent}`"
                aria-hidden="true"
              ></span>
            </a>
          </div>
        </div>
      </section>

      <!-- ==================== Module 02: Code Compressor & Cartridges ==================== -->
      <section id="section-components" class="hw-unit hw-section" aria-label="所作贡献：组件库">
        <div class="module-header">
          <div>
            <div class="section-eyebrow font-mono">HW-MODULE 02 // JEE-COMP 2024</div>
            <h2 class="module-title">二、所作贡献 · 组件库</h2>
          </div>
          <div class="module-meta">
            <div>
              <strong>{{ COMPONENT_LIBRARY.desc }}</strong>
            </div>
            <div>{{ COMPONENT_LIBRARY.effect }}</div>
          </div>
        </div>

        <div class="hw-recessed compressor-deck">
          <div
            class="oled-screen code-pane"
            :class="{ 'code-pane--highlight': compressorMode === 'legacy' }"
          >
            <div class="code-pane__bar font-mono">
              <span class="code-pane__label--legacy">IN // 使用前(左)</span>
              <span class="code-pane__tag">RAW LEGACY CODE</span>
            </div>
            <pre class="code-block font-mono">{{ COMPONENT_LIBRARY.legacyCode }}</pre>
          </div>

          <div class="compressor-hub">
            <button
              class="rotary-dial"
              type="button"
              :data-mode="compressorMode"
              aria-label="切换代码压缩对比模式"
              title="点击旋转旋钮切换高亮视角"
              @click="toggleCompressor"
            ></button>
            <div>
              <div class="compressor-ratio font-mono">
                {{ compressorMode === 'modern' ? 'RATIO: MAX' : 'INPUT: RAW' }}
              </div>
              <div class="compressor-sub">代码量急剧缩减</div>
            </div>
            <button
              class="keycap keycap--dark keycap--compact"
              type="button"
              @click="openInspector('diff')"
            >
              放大查看原图 ↗
            </button>
          </div>

          <div
            class="oled-screen code-pane code-pane--modern"
            :class="{ 'code-pane--highlight': compressorMode === 'modern' }"
          >
            <div class="code-pane__bar font-mono">
              <span class="code-pane__label--modern">OUT // 使用后(右)</span>
              <span class="code-pane__tag">&lt;JeeFormItem /&gt;</span>
            </div>
            <pre class="code-block font-mono">{{ COMPONENT_LIBRARY.modernCode }}</pre>
            <div class="code-actions-demo">
              <span class="mini-chip mini-chip--ghost">提交草稿</span>
              <span class="mini-chip mini-chip--green">提交审核</span>
              <span class="mini-chip mini-chip--orange">提交发布</span>
            </div>
          </div>
        </div>

        <div class="cartridge-row" role="list" aria-label="组件库落地项目">
          <button
            v-for="proj in COMPONENT_LIBRARY.projects"
            :key="proj.id"
            class="cartridge"
            :class="{ 'is-selected': selectedCartridgeId === proj.id }"
            type="button"
            @click="selectedCartridgeId = proj.id"
          >
            <div class="cartridge__top font-mono">
              <span>{{ proj.id }}</span>
              <span class="led led--phosphor" aria-hidden="true"></span>
            </div>
            <div class="cartridge__name">{{ proj.name }}</div>
          </button>
        </div>
        <div class="cartridge-status-bar">
          <span>
            <strong class="font-mono">{{ activeCartridge.id }} {{ activeCartridge.name }}</strong>
            — {{ activeCartridge.note }}
          </span>
          <span class="font-mono cartridge-status-bar__state">
            STATUS: {{ activeCartridge.status }}
          </span>
        </div>
      </section>

      <!-- ==================== Module 03: Infinite Canvas Node Map ==================== -->
      <section id="section-roadmap" class="hw-unit canvas-window" aria-label="所作贡献：前端规划">
        <div class="window-chrome">
          <div class="window-chrome__left">
            <span class="traffic-leds" aria-hidden="true">
              <span class="led led--orange"></span>
              <span class="led led--yellow"></span>
              <span class="led led--phosphor"></span>
            </span>
            <span class="window-chrome__title font-mono">CANVAS // 前端规划 · 2024 年 9 月</span>
          </div>
          <span class="window-chrome__desc">
            针对公司目前现状对前端同学所做的规划 · 让大家有 1
            个明确的提升路线和更加规范、更加效率的开发体系
          </span>
          <button
            class="keycap keycap--orange keycap--sm"
            type="button"
            @click="openInspector('mindmap')"
          >
            查看完整思维导图原图 ↗
          </button>
        </div>

        <div class="canvas-dots canvas-body">
          <div class="root-node-wrap">
            <div class="root-node">
              <div class="root-node__kicker font-mono">ROOT NODE</div>
              <div class="root-node__title">三、所作贡献 · 前端规划</div>
            </div>

            <svg
              class="bezier-wires"
              viewBox="0 0 1200 46"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M600,0 C600,26 200,8 200,46"
                fill="none"
                stroke="#ff5500"
                stroke-width="2.2"
              />
              <path
                d="M600,0 C600,22 600,24 600,46"
                fill="none"
                stroke="#00a862"
                stroke-width="2.2"
              />
              <path
                d="M600,0 C600,26 1000,8 1000,46"
                fill="none"
                stroke="#1a1c1e"
                stroke-width="2.2"
              />
              <circle cx="200" cy="43" r="4" fill="#ff5500" />
              <circle cx="600" cy="43" r="4" fill="#00a862" />
              <circle cx="1000" cy="43" r="4" fill="#1a1c1e" />
            </svg>
          </div>

          <div class="mobile-swipe-hint font-mono">← 左右滑动浏览 6 大规划节点 →</div>
          <div class="roadmap-grid">
            <div class="roadmap-col">
              <article
                v-for="node in ROADMAP_NODES.slice(0, 1)"
                :key="node.id"
                class="node-card"
                :class="`node-card--${node.accent}`"
              >
                <div class="node-card__head">
                  <span class="node-pill font-mono">{{ node.id }}</span>
                  <span class="led led--orange" aria-hidden="true"></span>
                </div>
                <h3 class="node-card__title">{{ node.title }}</h3>
                <ul class="node-card__list">
                  <li v-for="item in node.items" :key="item">{{ item }}</li>
                </ul>
              </article>
            </div>
            <div class="roadmap-col">
              <article
                v-for="node in ROADMAP_NODES.slice(1, 3)"
                :key="node.id"
                class="node-card"
                :class="`node-card--${node.accent}`"
              >
                <div class="node-card__head">
                  <span class="node-pill font-mono">{{ node.id }}</span>
                  <span class="led led--phosphor" aria-hidden="true"></span>
                </div>
                <h3 class="node-card__title">{{ node.title }}</h3>
                <ul class="node-card__list">
                  <li v-for="item in node.items" :key="item">{{ item }}</li>
                </ul>
              </article>
            </div>
            <div class="roadmap-col">
              <article
                v-for="node in ROADMAP_NODES.slice(3)"
                :key="node.id"
                class="node-card"
                :class="`node-card--${node.accent}`"
              >
                <div class="node-card__head">
                  <span class="node-pill font-mono">{{ node.id }}</span>
                </div>
                <h3 class="node-card__title">{{ node.title }}</h3>
                <ul class="node-card__list">
                  <li v-for="item in node.items" :key="item">{{ item }}</li>
                </ul>
                <div v-if="node.tags" class="future-tags">
                  <span v-for="tag in node.tags" :key="tag" class="future-tag font-mono">
                    {{ tag }}
                  </span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== Module 04: Jukebox Deck (20 Trainings) ==================== -->
      <section id="section-training" class="hw-unit hw-section" aria-label="所作贡献：培训">
        <div class="module-header">
          <div>
            <div class="section-eyebrow font-mono">HW-MODULE 04 // JUKEBOX DECK</div>
            <h2 class="module-title">
              四、所作贡献 · 培训（{{ trainings.length || 20 }} 场培训记录）
            </h2>
          </div>
          <div class="module-meta">
            <div>
              <strong>每次培训的文档和视频都将记录在内 · 提升团队整体水平</strong>
            </div>
            <div>
              培训视频（优酷跳转观看 / Tube 本地观看） · 培训文档（为知笔记存放 / 部分文档在线地址）
            </div>
          </div>
        </div>

        <div class="jukebox-layout">
          <div class="hw-recessed jukebox-player">
            <div class="speaker-grille jukebox-speaker" aria-hidden="true"></div>

            <div class="oled-screen jukebox-oled">
              <div class="jukebox-oled__top font-mono">
                <span class="jukebox-oled__trk">TRK {{ currentTrack.id }}</span>
                <span class="jukebox-oled__date">{{ currentTrack.date }}</span>
              </div>
              <h3 class="jukebox-oled__title">{{ currentTrack.title }}</h3>
              <div v-if="currentTrack.image" class="jukebox-oled__thumb-wrap">
                <img
                  class="jukebox-oled__thumb"
                  :src="currentTrack.image"
                  :alt="currentTrack.title"
                  loading="lazy"
                />
              </div>
              <p class="jukebox-oled__sub">
                已加载至甲板播放通道，支持优酷外链跳转与 Tube 本地放映弹窗。
              </p>
              <div class="jukebox-oled__foot font-mono">
                <span>为知笔记同步归档</span>
                <span class="jukebox-oled__ready">READY ▶</span>
              </div>
            </div>

            <div class="jukebox-actions">
              <a
                class="keycap keycap--orange"
                :href="currentTrack.youkuUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                优酷观看 ↗
              </a>
              <button class="keycap keycap--phosphor" type="button" @click="openMediaModal">
                ▶ Tube 播放
              </button>
            </div>

            <a
              class="keycap keycap--dark jukebox-doc-btn"
              :href="ONLINE_DOC_URL"
              target="_blank"
              rel="noopener noreferrer"
            >
              部分文档在线地址（为知笔记） ↗
            </a>
          </div>

          <div>
            <div class="track-panel__top">
              <span class="track-panel__heading font-mono">
                TRACK MATRIX · TRK 01 ~ TRK
                {{ String(trainings.length || 20).padStart(2, '0') }}（{{
                  filteredTrainings.length
                }}
                / {{ trainings.length }}）
              </span>
              <input
                v-model="searchQuery"
                class="search-input"
                type="search"
                placeholder="搜索培训主题或日期"
                aria-label="搜索培训主题或日期"
              />
            </div>
            <div class="track-matrix" role="listbox" aria-label="20 场培训记录">
              <div v-if="!filteredTrainings.length" class="track-empty">
                未找到匹配「{{ searchQuery }}」的培训场次，试试搜索「vue3」「VSCode」或「2024-05」。
              </div>
              <button
                v-for="trk in filteredTrainings"
                :key="trk.id"
                class="trk-btn"
                :class="{ 'active-trk': trk.id === currentTrack.id }"
                type="button"
                role="option"
                :aria-selected="trk.id === currentTrack.id"
                @click="selectedTrackId = trk.id"
              >
                <div class="trk-btn__meta font-mono">
                  <span>TRK {{ trk.id }}</span>
                  <span>{{ trk.date.slice(5) }}</span>
                </div>
                <div class="trk-btn__title">{{ trk.title }}</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== Module 05: Punch Card Deck (5-Page Todo PDF) ==================== -->
      <section
        id="section-todos"
        class="hw-unit hw-section"
        aria-label="所作贡献：前端所规划待办事项"
      >
        <div class="module-header">
          <div>
            <div class="section-eyebrow font-mono">HW-MODULE 05 // PUNCH CARD DECK</div>
            <h2 class="module-title">五、所作贡献 · 前端所规划待办事项</h2>
          </div>
          <div class="module-actions-row">
            <div class="module-meta">
              <div>
                <strong>针对前端团队未来发展所规划的一些前瞻工作</strong>
              </div>
              <div>将规划落地，让团队更加有规范和素养</div>
            </div>
            <button class="keycap keycap--dark keycap--pdf" type="button" @click="openPdfModal(0)">
              5 页 PDF 阅读器 · 打开文档 ↗
            </button>
          </div>
        </div>

        <div class="todo-banner">
          <span>
            在页面内阅读，支持翻页、缩放与全屏查看（点击下方任意专项卡片可直达对应 PDF 页码）
          </span>
          <span class="todo-banner__accent font-mono">7 大落地专项 · 5 PAGES</span>
        </div>

        <div class="punch-grid">
          <button
            v-for="card in TODO_CARDS.slice(0, 3)"
            :key="card.id"
            class="punch-card"
            :class="{ 'punch-card--featured': card.featured }"
            type="button"
            @click="openPdfModal(card.pageIndex)"
          >
            <div class="punch-card__head font-mono">
              <span class="punch-card__id">{{ card.id }}</span>
              <span class="status-badge" :class="`status-badge--${card.badgeTone}`">
                {{ card.badge }}
              </span>
            </div>
            <h3 class="punch-card__title">{{ card.title }}</h3>
            <p class="punch-card__body">{{ card.summary }}</p>
          </button>
        </div>
        <div class="punch-grid punch-grid--bottom">
          <button
            v-for="card in TODO_CARDS.slice(3)"
            :key="card.id"
            class="punch-card"
            :class="{ 'punch-card--featured': card.featured }"
            type="button"
            @click="openPdfModal(card.pageIndex)"
          >
            <div class="punch-card__head font-mono">
              <span class="punch-card__id">{{ card.id }}</span>
              <span class="status-badge" :class="`status-badge--${card.badgeTone}`">
                {{ card.badge }}
              </span>
            </div>
            <h3 class="punch-card__title">{{ card.title }}</h3>
            <p class="punch-card__body">{{ card.summary }}</p>
          </button>
        </div>
      </section>

      <!-- ==================== Sticky Bottom OS Dock ==================== -->
      <div class="dock-wrap">
        <nav class="os-dock" aria-label="述职章节快速导航">
          <a
            v-for="item in DOCK_ITEMS"
            :key="item.id"
            class="dock-link"
            :class="{ 'is-active': activeDockId === item.id }"
            :href="`#${item.id}`"
          >
            <span class="dock-link__full">{{ item.num }} {{ item.label }}</span>
            <span class="dock-link__short">{{ item.shortLabel }}</span>
          </a>
        </nav>
      </div>

      <!-- ==================== Footer ==================== -->
      <footer class="console-footer">
        <span>{{ REPORT_META.footerNote }}</span>
        <span class="font-mono">LJRS_OS 2024 // END OF REPORT</span>
      </footer>
    </div>

    <!-- ==================== MODAL A: OPTICAL INSPECTOR ==================== -->
    <Teleport to="body">
      <div
        v-if="openModalId === 'inspector'"
        class="ljrs-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inspectorTitle"
        @click.self="closeAllModals"
      >
        <div class="ljrs-modal-window">
          <div class="window-chrome">
            <div class="window-chrome__left">
              <span class="traffic-leds" aria-hidden="true">
                <span class="led led--orange"></span>
                <span class="led led--yellow"></span>
                <span class="led led--phosphor"></span>
              </span>
              <span id="inspectorTitle" class="window-chrome__title font-mono">
                WINDOW A // OPTICAL INSPECTOR · 原图放大检视窗
              </span>
            </div>
            <div class="modal-controls">
              <button
                class="modal-btn"
                :class="{ 'is-active': inspectorTab === 'diff' }"
                type="button"
                @click="inspectorTab = 'diff'"
              >
                组件封装前后代码对比
              </button>
              <button
                class="modal-btn"
                :class="{ 'is-active': inspectorTab === 'mindmap' }"
                type="button"
                @click="inspectorTab = 'mindmap'"
              >
                前端规划思维导图原图
              </button>
              <button
                class="modal-btn"
                :class="{ 'modal-btn--green': inspectorFit === 'fit' }"
                type="button"
                @click="inspectorFit = 'fit'"
              >
                适应窗口
              </button>
              <button
                class="modal-btn"
                :class="{ 'modal-btn--green': inspectorFit === 'original' }"
                type="button"
                @click="inspectorFit = 'original'"
              >
                原始尺寸
              </button>
              <span class="font-mono modal-zoom-badge">
                {{ inspectorFit === 'original' ? '140%' : '100%' }}
              </span>
              <button class="modal-btn" type="button" @click="closeAllModals">关闭 ✕</button>
            </div>
          </div>
          <div class="modal-subbar font-mono">
            <span>RULER: MM / PX · 可滚动查看细节 · 支持 1:1 原始尺寸检视</span>
            <span>
              {{
                inspectorTab === 'diff'
                  ? 'SOURCE: JEEPLUS_FORM_DIFF（组件封装前后代码量对比 · 历史截图）'
                  : 'SOURCE: FE_ROADMAP_2024_09（前端规划思维导图 · 2024 年 9 月）'
              }}
            </span>
          </div>
          <div class="modal-body">
            <div class="inspector-stage">
              <div class="ruler-strip" aria-hidden="true"></div>
              <div
                class="inspector-viewport"
                :class="{ 'is-original': inspectorFit === 'original' }"
              >
                <template v-if="inspectorTab === 'diff'">
                  <figure v-if="diffImage" class="inspector-figure">
                    <img
                      class="inspector-img"
                      :src="diffImage.src"
                      :alt="diffImage.alt"
                      :width="diffImage.width"
                      :height="diffImage.height"
                    />
                    <figcaption class="inspector-caption font-mono">
                      历史截图，清晰度有限（{{ diffImage.width }} × {{ diffImage.height }}）
                    </figcaption>
                  </figure>
                  <div v-else class="inspector-diff-grid">
                    <div class="oled-screen code-pane">
                      <div class="code-pane__bar font-mono">
                        <span class="code-pane__label--legacy">
                          使用前(左) · 传统 Vue / Element 表单
                        </span>
                        <span class="code-pane__tag">120+ LINES</span>
                      </div>
                      <pre class="code-block font-mono">{{ COMPONENT_LIBRARY.legacyCode }}</pre>
                    </div>
                    <div class="oled-screen code-pane code-pane--modern code-pane--highlight">
                      <div class="code-pane__bar font-mono">
                        <span class="code-pane__label--modern">
                          使用后(右) · &lt;JeeFormItem&gt; 声明式配置
                        </span>
                        <span class="code-pane__tag">代码量急剧缩减</span>
                      </div>
                      <pre class="code-block font-mono">{{ COMPONENT_LIBRARY.modernCode }}</pre>
                    </div>
                  </div>
                </template>
                <template v-else>
                  <figure v-if="mindmapImage" class="inspector-figure">
                    <img
                      class="inspector-img"
                      :src="mindmapImage.src"
                      :alt="mindmapImage.alt"
                      :width="mindmapImage.width"
                      :height="mindmapImage.height"
                    />
                    <figcaption class="inspector-caption font-mono">
                      前端规划 · 2024 年 9 月旧版（{{ mindmapImage.width }} ×
                      {{ mindmapImage.height }}）
                    </figcaption>
                  </figure>
                  <div v-else class="inspector-mindmap">
                    <div
                      v-for="n in ROADMAP_NODES"
                      :key="n.id"
                      class="node-card"
                      :class="`node-card--${n.accent}`"
                    >
                      <div class="node-card__head">
                        <span class="node-pill font-mono">{{ n.id }}</span>
                      </div>
                      <h4 class="node-card__title">{{ n.title }}</h4>
                      <ul class="node-card__list">
                        <li v-for="i in n.items" :key="i">{{ i }}</li>
                      </ul>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ==================== MODAL B: MEDIA MONITOR (TUBE) ==================== -->
      <div
        v-if="openModalId === 'media'"
        class="ljrs-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mediaTitle"
        @click.self="closeAllModals"
      >
        <div class="ljrs-modal-window">
          <div class="window-chrome">
            <div class="window-chrome__left">
              <span class="traffic-leds" aria-hidden="true">
                <span class="led led--orange"></span>
                <span class="led led--yellow"></span>
                <span class="led led--phosphor"></span>
              </span>
              <span id="mediaTitle" class="window-chrome__title font-mono">
                WINDOW B // MEDIA MONITOR · Tube 本地放映窗
              </span>
            </div>
            <div class="modal-controls">
              <span class="font-mono modal-header-tag">
                TRK {{ currentTrack.id }} · {{ currentTrack.date }} · {{ currentTrack.title }}
              </span>
              <button class="modal-btn" type="button" @click="closeAllModals">关闭 ✕</button>
            </div>
          </div>
          <div class="modal-body">
            <div class="media-grid">
              <div class="oled-screen media-screen">
                <iframe
                  v-if="currentTrack.youtubeId"
                  class="media-screen__iframe"
                  :src="`https://www.youtube.com/embed/${encodeURIComponent(
                    currentTrack.youtubeId,
                  )}`"
                  :title="currentTrack.title"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                  referrerpolicy="strict-origin-when-cross-origin"
                />
                <template v-else>
                  <div class="media-screen__top font-mono">
                    <span>TUBE LOCAL STREAM // CH-{{ currentTrack.id }}</span>
                    <span>{{ currentTrack.date }} · 1080P</span>
                  </div>
                  <div class="media-screen__center">
                    <a
                      class="play-disc"
                      :href="currentTrack.youkuUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="前往观看视频"
                    >
                      ▶
                    </a>
                    <div class="media-screen__fallback-title">
                      {{ currentTrack.id }}. {{ currentTrack.title }}
                    </div>
                  </div>
                </template>
              </div>
              <div class="media-side">
                <div class="notice-box">
                  <div class="notice-box__label font-mono">CHANNEL NOTICE // 通道切换提示</div>
                  <div>视频需要能够访问 YouTube 的网络环境，也可以关闭后选择优酷观看。</div>
                </div>
                <div class="media-channel-card">
                  <div class="media-channel-card__meta font-mono">
                    <span>当前场次</span>
                    <span class="media-channel-card__date">{{ currentTrack.date }}</span>
                  </div>
                  <div class="media-channel-card__title">
                    {{ currentTrack.id }}. {{ currentTrack.title }}
                  </div>
                  <a
                    class="keycap keycap--orange keycap--panel"
                    :href="currentTrack.youkuUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    优酷观看 ↗
                  </a>
                  <a
                    class="keycap keycap--dark keycap--panel-outline"
                    :href="ONLINE_DOC_URL"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    为知笔记文档 / 部分文档在线地址 ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ==================== MODAL C: 5-PAGE PDF DOC READER ==================== -->
      <div
        v-if="openModalId === 'pdf'"
        class="ljrs-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdfTitle"
        @click.self="closeAllModals"
      >
        <div class="ljrs-modal-window">
          <div class="window-chrome">
            <div class="window-chrome__left">
              <span class="traffic-leds" aria-hidden="true">
                <span class="led led--orange"></span>
                <span class="led led--yellow"></span>
                <span class="led led--phosphor"></span>
              </span>
              <span id="pdfTitle" class="window-chrome__title font-mono">
                WINDOW C // DOC READER // {{ pdfTotalPages }} PAGES
              </span>
            </div>
            <div class="modal-controls">
              <button
                class="modal-btn"
                type="button"
                aria-label="上一页"
                :disabled="pdfPageIndex === 0"
                @click="selectPdfPage(pdfPageIndex - 1)"
              >
                ←
              </button>
              <span class="font-mono modal-page-indicator">
                第 {{ pdfPageIndex + 1 }} / {{ pdfTotalPages }} 页
              </span>
              <button
                class="modal-btn"
                type="button"
                aria-label="下一页"
                :disabled="pdfPageIndex >= pdfTotalPages - 1"
                @click="selectPdfPage(pdfPageIndex + 1)"
              >
                →
              </button>
              <button
                class="modal-btn"
                type="button"
                aria-label="缩小"
                :disabled="pdfZoom <= 80"
                @click="stepPdfZoom(-10)"
              >
                -
              </button>
              <span class="font-mono modal-zoom-label">
                {{ pdfZoom === 100 ? '100% · 适宽' : `${pdfZoom}%` }}
              </span>
              <button
                class="modal-btn"
                type="button"
                aria-label="放大"
                :disabled="pdfZoom >= 140"
                @click="stepPdfZoom(10)"
              >
                +
              </button>
              <button
                v-if="pdfDoc?.src"
                class="modal-btn"
                :class="{ 'is-active': pdfViewMode === 'pdf' }"
                type="button"
                @click="switchPdfViewMode(pdfViewMode === 'pdf' ? 'outline' : 'pdf')"
              >
                {{ pdfViewMode === 'pdf' ? '大纲视图' : '原 PDF' }}
              </button>
              <a
                v-if="pdfDoc?.src"
                class="modal-btn modal-btn--green"
                :href="pdfDoc.src"
                target="_blank"
                rel="noopener noreferrer"
              >
                原文件 ↗
              </a>
              <button class="modal-btn" type="button" @click="closeAllModals">关闭 ✕</button>
            </div>
          </div>
          <div class="modal-body">
            <div class="pdf-layout">
              <div class="pdf-thumbs" role="tablist" aria-label="PDF 5 页缩略导航">
                <button
                  v-for="(p, i) in PDF_PAGES"
                  :key="p.page"
                  class="pdf-thumb"
                  :class="{ 'is-active': i === pdfPageIndex }"
                  type="button"
                  role="tab"
                  :aria-selected="i === pdfPageIndex"
                  @click="selectPdfPage(i)"
                >
                  <div class="pdf-thumb__num font-mono">PAGE 0{{ p.page }}</div>
                  <div class="pdf-thumb__title">{{ p.shortTitle }}</div>
                </button>
              </div>

              <div
                v-if="pdfViewMode === 'pdf' && pdfDoc?.src"
                ref="pdfStage"
                class="pdf-canvas-stage"
              >
                <p v-if="pdfLoading" class="pdf-stage-status font-mono" role="status">
                  正在打开受保护 PDF 文档，首次加载可能需要几秒…
                </p>
                <div v-else-if="pdfError" class="pdf-stage-status" role="alert">
                  <p>{{ pdfError }}</p>
                  <div class="pdf-stage-status__actions">
                    <button
                      class="modal-btn modal-btn--green"
                      type="button"
                      @click="loadPdfDocument"
                    >
                      重试
                    </button>
                    <button class="modal-btn" type="button" @click="switchPdfViewMode('outline')">
                      切换大纲视图
                    </button>
                    <a
                      class="modal-btn"
                      :href="pdfDoc.src"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      打开原文件 ↗
                    </a>
                  </div>
                </div>
                <div v-show="!pdfLoading && !pdfError" class="pdf-canvas-wrap">
                  <span v-if="pdfRendering" class="pdf-stage-badge font-mono" role="status">
                    正在渲染第 {{ pdfPageIndex + 1 }} 页…
                  </span>
                  <canvas
                    ref="pdfCanvas"
                    role="img"
                    :aria-label="`${pdfDoc.title}，第 ${pdfPageIndex + 1} 页`"
                  />
                </div>
              </div>

              <div v-else class="pdf-sheet-scroll">
                <article class="pdf-page-sheet" :style="{ transform: `scale(${pdfZoom / 100})` }">
                  <div class="section-eyebrow font-mono">{{ currentPdfPageData.header }}</div>
                  <h3 class="pdf-page-sheet__title">{{ currentPdfPageData.title }}</h3>
                  <p v-if="currentPdfPageData.note" class="pdf-page-sheet__note">
                    {{ currentPdfPageData.note }}
                  </p>
                  <div
                    v-for="sec in currentPdfPageData.sections || []"
                    :key="sec.heading"
                    class="pdf-section"
                  >
                    <div class="pdf-section__head">
                      <h4 class="pdf-section__title">{{ sec.heading }}</h4>
                      <span class="status-badge status-badge--phosphor font-mono">
                        {{ sec.status }}
                      </span>
                    </div>
                    <ul class="pdf-item-list">
                      <li v-for="item in sec.items" :key="item.text" class="pdf-item">
                        <span
                          class="pdf-check font-mono"
                          :class="item.done ? 'pdf-check--done' : 'pdf-check--todo'"
                        >
                          {{ item.done ? '✓ 已落地' : '☐ 规划中' }}
                        </span>
                        <span>{{ item.text }}</span>
                      </li>
                    </ul>
                  </div>
                  <div
                    v-for="grp in currentPdfPageData.chipGroups || []"
                    :key="grp.label"
                    class="pdf-section"
                  >
                    <div class="pdf-section__head">
                      <h4 class="pdf-section__title">{{ grp.label }}</h4>
                      <span class="status-badge status-badge--orange font-mono">
                        {{ grp.chips.length }} ITEMS
                      </span>
                    </div>
                    <div class="pdf-chip-grid">
                      <span v-for="(ch, n) in grp.chips" :key="ch" class="pdf-topic-chip">
                        <span class="font-mono pdf-topic-chip__num">
                          {{ String(n + 1).padStart(2, '0') }}
                        </span>
                        {{ ch }}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </article>
</template>

<style>
/* ==================== VitePress Page Layout Overrides ==================== */
.work-report-page .VPNavBar,
.work-report-page .VPNavBar:not(.home),
.work-report-page .VPNavBar:not(.home.top) .content-body {
  background-color: rgba(234, 233, 228, 0.92) !important;
  backdrop-filter: blur(12px);
}
.work-report-page .VPNavBar:not(.home.top) .divider-line {
  background-color: #c2bfb6 !important;
}
html.dark .work-report-page .VPNavBar,
html.dark .work-report-page .VPNavBar:not(.home),
html.dark .work-report-page .VPNavBar:not(.home.top) .content-body {
  background-color: rgba(20, 23, 26, 0.94) !important;
  backdrop-filter: blur(12px);
}
html.dark .work-report-page .VPNavBar:not(.home.top) .divider-line {
  background-color: #2b2f35 !important;
}
.work-report-page .VPContent {
  background-color: #eae9e4;
  background-image: radial-gradient(rgba(26, 28, 30, 0.14) 1px, transparent 1px);
  background-size: 20px 20px;
}
.work-report-page .VPDoc {
  padding: 20px 0 40px !important;
}
.work-report-page .VPDoc .container {
  max-width: 1400px !important;
}
.work-report-page .VPDoc .content {
  max-width: 1360px !important;
  width: 100%;
  padding: 0 !important;
}
.work-report-page .VPDoc .content-container {
  max-width: none !important;
}
.work-report-page .VPDoc .aside {
  display: none;
}
body:has(.work-report-page) [id^='oml2d'] {
  display: none !important;
}
body.ljrs-modal-open {
  overflow: hidden;
}

/* ==================== Scoped Industrial Design Tokens ==================== */
.ljrs-console,
.ljrs-modal-backdrop {
  --chassis: #eae9e4;
  --chassis-alt: #f3f2ee;
  --panel: #dedcd5;
  --recessed: #d5d2c9;
  --ink: #1a1c1e;
  --ink-soft: #2e3236;
  --muted: #5e6368;
  --orange: #ff5500;
  --orange-dark: #d94600;
  --phosphor: #00d47e;
  --phosphor-dark: #00a862;
  --border-hw: #c2bfb6;
  --oled: #14171a;
  --oled-border: #2b2f35;
  --radius-unit: 18px;
  --radius-card: 12px;
  --font-sans: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, -apple-system,
    sans-serif;
  --font-mono: 'JetBrains Mono', 'Cascadia Code', 'Fira Code', ui-monospace, SFMono-Regular, Menlo,
    monospace;

  color: var(--ink);
  font-family: var(--font-sans);
  line-height: 1.55;
}

.ljrs-console *,
.ljrs-console *::before,
.ljrs-console *::after,
.ljrs-modal-backdrop *,
.ljrs-modal-backdrop *::before,
.ljrs-modal-backdrop *::after {
  box-sizing: border-box;
}

.ljrs-console a,
.ljrs-modal-backdrop a {
  color: inherit;
  text-decoration: none;
}

.ljrs-console .font-mono,
.ljrs-modal-backdrop .font-mono {
  font-family: var(--font-mono);
}

.ljrs-console .header-anchor {
  display: none;
}

/* ==================== Hardware Primitives ==================== */
.ljrs-console .hw-unit {
  background: linear-gradient(180deg, #f3f2ee 0%, #e4e2db 100%);
  border: 1px solid var(--border-hw);
  border-radius: var(--radius-unit);
  box-shadow: 0 2px 0 #b8b4aa, 0 14px 28px -8px rgba(0, 0, 0, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

.ljrs-console .hw-recessed {
  background: var(--recessed);
  border: 1px solid #c5c1b7;
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.14);
}

.ljrs-console .oled-screen,
.ljrs-modal-backdrop .oled-screen {
  background: var(--oled);
  border: 2px solid var(--oled-border);
  box-shadow: inset 0 2px 12px rgba(0, 0, 0, 0.82);
  color: #e6eaee;
}

.ljrs-console .speaker-grille {
  background-image: radial-gradient(#2c2f33 1.5px, transparent 1.5px);
  background-size: 7px 7px;
}

.ljrs-console .canvas-dots {
  background-color: #f8f7f3;
  background-image: radial-gradient(#c6c3ba 1.2px, transparent 1.2px);
  background-size: 16px 16px;
}

.ljrs-console .keycap,
.ljrs-modal-backdrop .keycap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  border-radius: 9px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 3px 0 rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.32);
  transition: transform 0.12s ease, filter 0.15s ease, background-color 0.15s ease;
}

.ljrs-console .keycap:hover,
.ljrs-modal-backdrop .keycap:hover {
  filter: brightness(1.05);
}

.ljrs-console .keycap:active,
.ljrs-modal-backdrop .keycap:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.24);
}

.ljrs-console .keycap--orange,
.ljrs-modal-backdrop .keycap--orange {
  background: var(--orange);
  color: #fff;
}

.ljrs-console .keycap--phosphor,
.ljrs-modal-backdrop .keycap--phosphor {
  background: var(--phosphor);
  color: #0b2418;
}

.ljrs-console .keycap--dark,
.ljrs-modal-backdrop .keycap--dark {
  background: #23272b;
  color: #eae9e4;
}

.ljrs-console .keycap--compact {
  padding: 8px 12px;
  font-size: 12px;
}

.ljrs-console .keycap--sm {
  padding: 6px 12px;
  font-size: 12px;
}

.ljrs-console .keycap--pdf {
  padding: 10px 16px;
  font-size: 13px;
  color: var(--phosphor);
}

.ljrs-modal-backdrop .keycap--panel {
  padding: 11px 14px;
  font-size: 13px;
}

.ljrs-modal-backdrop .keycap--panel-outline {
  padding: 10px 14px;
  font-size: 12px;
  border: 1px solid #3c424a;
}

.ljrs-console .led,
.ljrs-modal-backdrop .led {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
}

.ljrs-console .led--orange,
.ljrs-modal-backdrop .led--orange {
  background: var(--orange);
  box-shadow: 0 0 8px rgba(255, 85, 0, 0.6);
}

.ljrs-console .led--phosphor,
.ljrs-modal-backdrop .led--phosphor {
  background: var(--phosphor);
  box-shadow: 0 0 8px rgba(0, 212, 126, 0.55);
}

.ljrs-console .led--yellow,
.ljrs-modal-backdrop .led--yellow {
  background: #f5b942;
}

/* ==================== Page Shell ==================== */
.ljrs-console .console-shell {
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* ==================== Top Status Bar ==================== */
.ljrs-console .status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 18px;
  border-radius: 14px;
  font-size: 13px;
}

.ljrs-console .status-bar__left,
.ljrs-console .status-bar__right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.ljrs-console .status-bar__brand {
  font-weight: 700;
  letter-spacing: 0.03em;
}

.ljrs-console .status-bar__divider {
  width: 1px;
  height: 14px;
  background: var(--border-hw);
}

.ljrs-console .status-bar__tag {
  padding: 3px 9px;
  border-radius: 6px;
  background: var(--ink);
  color: var(--chassis);
  font-size: 11px;
  font-weight: 600;
}

.ljrs-console .status-bar__muted {
  color: var(--muted);
  font-size: 12px;
}

.ljrs-console .status-bar__tenure {
  color: var(--orange);
  font-weight: 700;
}

/* ==================== Hero & 3D ID Pass ==================== */
.ljrs-console .hero-grid {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 28px;
  align-items: center;
}

.ljrs-console .lanyard-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  perspective: 900px;
  padding: 6px 0 12px;
}

.ljrs-console .lanyard-strap {
  position: relative;
  width: 78px;
  height: 44px;
  display: flex;
  justify-content: center;
  z-index: 2;
  margin-bottom: -8px;
}

.ljrs-console .lanyard-ribbon {
  position: absolute;
  top: 0;
  width: 14px;
  height: 42px;
  background: repeating-linear-gradient(
    180deg,
    var(--orange) 0px,
    var(--orange) 5px,
    #d44500 5px,
    #d44500 7px
  );
  border-radius: 3px;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.2);
}

.ljrs-console .lanyard-ribbon--left {
  left: 16px;
  transform: rotate(-22deg);
}

.ljrs-console .lanyard-ribbon--right {
  right: 16px;
  transform: rotate(22deg);
}

.ljrs-console .lanyard-clip {
  position: absolute;
  bottom: -4px;
  width: 30px;
  height: 20px;
  border-radius: 5px;
  background: linear-gradient(180deg, #b8b8b8 0%, #7d8084 100%);
  border: 1px solid #595c60;
  box-shadow: 0 3px 5px rgba(0, 0, 0, 0.25);
}

.ljrs-console .lanyard-clip::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 5px;
  transform: translateX(-50%);
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #3b3e42;
}

.ljrs-console .id-pass {
  width: 100%;
  max-width: 332px;
  padding: 22px 24px 20px;
  border-radius: 16px;
  background: linear-gradient(145deg, #25292e 0%, #16181b 65%, #111316 100%);
  border: 1px solid #353940;
  color: #f3f4f6;
  transform: rotate(-2deg);
  box-shadow: 0 22px 42px -12px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
  cursor: pointer;
}

.ljrs-console .id-pass:hover {
  transform: rotate(0deg) translateY(-4px);
  box-shadow: 0 28px 48px -12px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.ljrs-console .id-pass__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: #8f969e;
  margin-bottom: 18px;
}

.ljrs-console .id-pass__active {
  padding: 3px 8px;
  border-radius: 4px;
  background: var(--orange);
  color: #fff;
  font-weight: 700;
  letter-spacing: 0.06em;
  font-size: 10px;
}

.ljrs-console .id-pass__en {
  font-size: 32px;
  font-weight: 800;
  letter-spacing: 0.04em;
  line-height: 1.1;
  color: #fff;
}

.ljrs-console .id-pass__cn {
  margin-top: 6px;
  font-size: 18px;
  font-weight: 700;
  color: var(--phosphor);
}

.ljrs-console .id-pass__footer {
  margin-top: 26px;
  padding-top: 12px;
  border-top: 1px dashed rgba(255, 255, 255, 0.14);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: #a6adb5;
  white-space: nowrap;
}

.ljrs-console .hero-panel {
  padding: 28px 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ljrs-console .hero-panel__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.ljrs-console .section-eyebrow,
.ljrs-modal-backdrop .section-eyebrow {
  font-size: 12px;
  font-weight: 700;
  color: var(--orange);
  letter-spacing: 0.04em;
  margin-bottom: 4px;
}

.ljrs-console .hero-title {
  margin: 0;
  font-size: 42px;
  font-weight: 900;
  letter-spacing: -0.02em;
  line-height: 1.12;
  color: var(--ink);
}

.ljrs-console .hero-lead {
  margin: 8px 0 0;
  font-size: 16px;
  color: var(--muted);
}

.ljrs-console .hero-lead strong {
  color: var(--ink);
}

.ljrs-console .role-pill {
  padding: 11px 16px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--phosphor);
  font-size: 12px;
  line-height: 1.5;
  text-align: right;
  white-space: nowrap;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.ljrs-console .state-switch {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 12px;
  padding: 10px;
  border-radius: 14px;
}

.ljrs-console .state-box {
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #c9c6bd;
  background: #f5f4f0;
}

.ljrs-console .state-box--active {
  background: var(--ink);
  border-color: #2f3338;
  border-left: 4px solid var(--orange);
  color: #fff;
}

.ljrs-console .state-box__kicker {
  font-size: 11px;
  color: var(--muted);
  margin-bottom: 4px;
}

.ljrs-console .state-box--active .state-box__kicker {
  color: var(--phosphor);
}

.ljrs-console .state-box__text {
  font-size: 14px;
  font-weight: 700;
}

.ljrs-console .kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.ljrs-console .kpi-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-radius: 12px;
  background: #f2f1ec;
  border: 1px solid var(--border-hw);
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
}

.ljrs-console .kpi-switch:hover {
  transform: translateY(-2px);
  border-color: var(--ink);
  background: #faf9f6;
}

.ljrs-console .kpi-switch__val {
  font-size: 20px;
  font-weight: 800;
  line-height: 1.15;
  color: var(--ink);
}

.ljrs-console .kpi-switch__label {
  margin-top: 3px;
  font-size: 11px;
  color: var(--muted);
}

.ljrs-console .toggle-pill {
  width: 12px;
  height: 28px;
  border-radius: 999px;
  border: 1.5px solid var(--ink);
  flex-shrink: 0;
}

.ljrs-console .toggle-pill--phosphor {
  background: var(--phosphor);
}

.ljrs-console .toggle-pill--orange {
  background: var(--orange);
}

/* ==================== Shared Module Header ==================== */
.ljrs-console .hw-section {
  padding: 26px 28px;
  scroll-margin-top: 84px;
}

.ljrs-console .module-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.ljrs-console .module-title {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 26px;
  font-weight: 900;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.ljrs-console .module-meta {
  text-align: right;
  font-size: 13px;
  color: var(--muted);
}

.ljrs-console .module-meta strong {
  color: var(--ink);
}

.ljrs-console .module-actions-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

/* ==================== Module 02: Code Compressor ==================== */
.ljrs-console .compressor-deck {
  padding: 18px;
  border-radius: 14px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 172px minmax(0, 1fr);
  gap: 16px;
  align-items: stretch;
}

.ljrs-console .code-pane,
.ljrs-modal-backdrop .code-pane {
  border-radius: 12px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.ljrs-console .code-pane--highlight,
.ljrs-modal-backdrop .code-pane--highlight {
  border-color: var(--phosphor);
  box-shadow: inset 0 2px 12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(0, 212, 126, 0.45);
}

.ljrs-console .code-pane__bar,
.ljrs-modal-backdrop .code-pane__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.ljrs-console .code-pane__label--legacy,
.ljrs-modal-backdrop .code-pane__label--legacy {
  color: #ff8040;
  font-weight: 700;
}

.ljrs-console .code-pane__label--modern,
.ljrs-modal-backdrop .code-pane__label--modern {
  color: var(--phosphor);
  font-weight: 700;
}

.ljrs-console .code-pane__tag,
.ljrs-modal-backdrop .code-pane__tag {
  color: #7e8790;
}

.ljrs-console .code-block,
.ljrs-modal-backdrop .code-block {
  margin: 0;
  padding: 0;
  background: transparent;
  font-size: 12px;
  line-height: 1.6;
  color: #cdd6df;
  white-space: pre-wrap;
  word-break: break-word;
  overflow-x: auto;
}

.ljrs-console .code-pane--modern .code-block,
.ljrs-modal-backdrop .code-pane--modern .code-block {
  color: #65f3b4;
}

.ljrs-console .code-actions-demo {
  margin-top: auto;
  padding-top: 10px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.ljrs-console .mini-chip {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
}

.ljrs-console .mini-chip--ghost {
  background: #2b3036;
  color: #d6dde3;
}

.ljrs-console .mini-chip--green {
  background: var(--phosphor);
  color: #0b2418;
}

.ljrs-console .mini-chip--orange {
  background: var(--orange);
  color: #fff;
}

.ljrs-console .compressor-hub {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  padding: 10px 6px;
}

.ljrs-console .rotary-dial {
  width: 78px;
  height: 78px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, #3d4248 0%, #1b1e21 70%);
  border: 3px solid #4d5259;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.28), inset 0 2px 3px rgba(255, 255, 255, 0.2);
  position: relative;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.ljrs-console .rotary-dial::after {
  content: '';
  position: absolute;
  top: 9px;
  left: 50%;
  width: 5px;
  height: 22px;
  margin-left: -2.5px;
  border-radius: 3px;
  background: var(--orange);
  box-shadow: 0 0 6px rgba(255, 85, 0, 0.8);
}

.ljrs-console .rotary-dial[data-mode='legacy'] {
  transform: rotate(-55deg);
}

.ljrs-console .rotary-dial[data-mode='modern'] {
  transform: rotate(48deg);
}

.ljrs-console .compressor-ratio {
  font-size: 11px;
  font-weight: 700;
  color: var(--ink);
}

.ljrs-console .compressor-sub {
  font-size: 12px;
  font-weight: 800;
  color: var(--orange);
}

.ljrs-console .cartridge-row {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.ljrs-console .cartridge {
  position: relative;
  padding: 14px 16px;
  border-radius: 10px;
  background: #202428;
  border: 1px solid #353a40;
  border-top: 3px solid var(--phosphor);
  color: #f4f5f6;
  text-align: left;
  cursor: pointer;
  transition: transform 0.16s ease, border-top-color 0.16s ease, box-shadow 0.16s ease;
}

.ljrs-console .cartridge:hover,
.ljrs-console .cartridge.is-selected {
  transform: translateY(-2px);
  border-top-color: var(--orange);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.2);
}

.ljrs-console .cartridge__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: #8f969e;
  margin-bottom: 4px;
}

.ljrs-console .cartridge__name {
  font-size: 16px;
  font-weight: 800;
}

.ljrs-console .cartridge-status-bar {
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  background: #eceae3;
  border: 1px dashed var(--border-hw);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  color: var(--ink-soft);
}

.ljrs-console .cartridge-status-bar__state {
  color: var(--phosphor-dark);
  font-weight: 700;
}

/* ==================== Module 03: Infinite Canvas Node Map ==================== */
.ljrs-console .canvas-window {
  padding: 0;
  overflow: hidden;
  scroll-margin-top: 84px;
}

.ljrs-console .window-chrome,
.ljrs-modal-backdrop .window-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px;
  background: #1d2024;
  color: #e6eaee;
  flex-wrap: wrap;
}

.ljrs-console .window-chrome__left,
.ljrs-modal-backdrop .window-chrome__left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ljrs-console .traffic-leds,
.ljrs-modal-backdrop .traffic-leds {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ljrs-console .window-chrome__title,
.ljrs-modal-backdrop .window-chrome__title {
  font-size: 12px;
  color: #cfd5dc;
}

.ljrs-console .window-chrome__desc {
  font-size: 12px;
  color: #9aa2aa;
}

.ljrs-console .canvas-body {
  position: relative;
  padding: 28px 26px 30px;
}

.ljrs-console .root-node-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
}

.ljrs-console .root-node {
  padding: 12px 28px;
  border-radius: 12px;
  background: #1a1d21;
  color: #fff;
  text-align: center;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
}

.ljrs-console .root-node__kicker {
  font-size: 10px;
  color: var(--phosphor);
  letter-spacing: 0.08em;
}

.ljrs-console .root-node__title {
  font-size: 18px;
  font-weight: 800;
  margin-top: 2px;
}

.ljrs-console .bezier-wires {
  width: 100%;
  height: 46px;
  display: block;
  margin-top: -2px;
  margin-bottom: -4px;
}

.ljrs-console .roadmap-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr 1fr;
  gap: 16px;
  align-items: start;
}

.ljrs-console .roadmap-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ljrs-console .node-card,
.ljrs-modal-backdrop .node-card {
  position: relative;
  padding: 18px 20px;
  border-radius: 14px;
  background: #fff;
  border: 2px solid var(--ink);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.06);
}

.ljrs-console .node-card--orange,
.ljrs-modal-backdrop .node-card--orange {
  border-color: var(--orange);
}

.ljrs-console .node-card--phosphor,
.ljrs-modal-backdrop .node-card--phosphor {
  border-color: var(--phosphor-dark);
}

.ljrs-console .node-card--dark,
.ljrs-modal-backdrop .node-card--dark {
  background: #1c2024;
  border-color: #2f353b;
  color: #f3f4f6;
}

.ljrs-console .node-card__head,
.ljrs-modal-backdrop .node-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.ljrs-console .node-pill,
.ljrs-modal-backdrop .node-pill {
  padding: 2px 8px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  background: #eceae3;
  color: var(--ink);
}

.ljrs-console .node-card--orange .node-pill,
.ljrs-modal-backdrop .node-card--orange .node-pill {
  background: var(--orange);
  color: #fff;
}

.ljrs-console .node-card--phosphor .node-pill,
.ljrs-modal-backdrop .node-card--phosphor .node-pill {
  background: rgba(0, 212, 126, 0.16);
  color: #007d49;
}

.ljrs-console .node-card--dark .node-pill,
.ljrs-modal-backdrop .node-card--dark .node-pill {
  background: rgba(0, 212, 126, 0.18);
  color: var(--phosphor);
}

.ljrs-console .node-card__title,
.ljrs-modal-backdrop .node-card__title {
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 800;
}

.ljrs-console .node-card__list,
.ljrs-modal-backdrop .node-card__list {
  margin: 0;
  padding-left: 16px;
  list-style: disc;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ink-soft);
}

.ljrs-console .node-card--dark .node-card__list,
.ljrs-modal-backdrop .node-card--dark .node-card__list {
  color: #c5ccd3;
}

.ljrs-console .node-card__list li + li,
.ljrs-modal-backdrop .node-card__list li + li {
  margin-top: 6px;
}

.ljrs-console .future-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.ljrs-console .future-tag {
  padding: 4px 10px;
  border-radius: 6px;
  background: #2b3036;
  border: 1px solid #40464e;
  color: var(--phosphor);
  font-size: 12px;
  font-weight: 700;
}

.ljrs-console .mobile-swipe-hint {
  display: none;
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 10px;
}

/* ==================== Module 04: Jukebox Deck ==================== */
.ljrs-console .jukebox-layout {
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.ljrs-console .jukebox-player {
  padding: 18px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ljrs-console .jukebox-speaker {
  height: 54px;
  border-radius: 10px;
  border: 1px solid #c2bfb6;
  background-color: #d8d5cc;
}

.ljrs-console .jukebox-oled {
  padding: 16px 18px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ljrs-console .jukebox-oled__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
}

.ljrs-console .jukebox-oled__trk {
  color: var(--orange);
  font-weight: 700;
}

.ljrs-console .jukebox-oled__date {
  color: var(--phosphor);
}

.ljrs-console .jukebox-oled__title {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  color: #fff;
  line-height: 1.3;
}

.ljrs-console .jukebox-oled__thumb-wrap {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #2b3036;
  background: #0d0f12;
  aspect-ratio: 16 / 9;
}

.ljrs-console .jukebox-oled__thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ljrs-console .jukebox-oled__sub {
  margin: 0;
  font-size: 12px;
  color: #9ba3ac;
}

.ljrs-console .jukebox-oled__foot {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px dashed rgba(255, 255, 255, 0.14);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: #8f969e;
}

.ljrs-console .jukebox-oled__ready {
  color: var(--orange);
  font-weight: 700;
}

.ljrs-console .jukebox-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ljrs-console .jukebox-actions .keycap {
  padding: 11px 12px;
  font-size: 13px;
}

.ljrs-console .jukebox-doc-btn {
  width: 100%;
  padding: 10px 12px;
  font-size: 12.5px;
}

.ljrs-console .track-panel__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.ljrs-console .track-panel__heading {
  font-size: 12px;
  font-weight: 700;
  color: var(--muted);
}

.ljrs-console .search-input {
  width: 260px;
  max-width: 100%;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1px solid var(--border-hw);
  background: #faf9f5;
  color: var(--ink);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.ljrs-console .search-input:focus {
  border-color: var(--orange);
  box-shadow: 0 0 0 3px rgba(255, 85, 0, 0.16);
}

.ljrs-console .track-matrix {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.ljrs-console .trk-btn {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1.5px solid #cbc8bf;
  background: #f5f4f0;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: transform 0.12s ease, border-color 0.15s ease, background-color 0.15s ease;
}

.ljrs-console .trk-btn:hover {
  transform: translateY(-1px);
  border-color: var(--ink);
}

.ljrs-console .trk-btn.active-trk {
  background: var(--ink);
  color: #fff;
  border-color: var(--orange);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
}

.ljrs-console .trk-btn__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: var(--muted);
}

.ljrs-console .trk-btn.active-trk .trk-btn__meta {
  color: var(--phosphor);
}

.ljrs-console .trk-btn__title {
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.35;
}

.ljrs-console .track-empty {
  grid-column: 1 / -1;
  padding: 28px 16px;
  text-align: center;
  border-radius: 12px;
  background: #f2f1ec;
  border: 1px dashed var(--border-hw);
  color: var(--muted);
  font-size: 13px;
}

/* ==================== Module 05: Punch Card Deck ==================== */
.ljrs-console .todo-banner {
  padding: 10px 16px;
  border-radius: 10px;
  background: #1d2024;
  color: #d8dde3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.ljrs-console .todo-banner__accent {
  color: var(--phosphor);
  font-weight: 700;
}

.ljrs-console .punch-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.ljrs-console .punch-grid--bottom {
  margin-top: 14px;
  grid-template-columns: 1fr 1fr 1fr 1.25fr;
}

.ljrs-console .punch-card {
  padding: 18px;
  border-radius: 12px;
  background: #f6f5f1;
  border: 1.5px solid #cbc8bf;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  text-align: left;
  color: var(--ink);
}

.ljrs-console .punch-card:hover {
  transform: translateY(-2px);
  border-color: var(--ink);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
}

.ljrs-console .punch-card--featured {
  background: var(--ink);
  border-color: #2f3338;
  border-left: 4px solid var(--orange);
  color: #fff;
}

.ljrs-console .punch-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ljrs-console .punch-card__id {
  font-size: 10px;
  color: var(--muted);
}

.ljrs-console .punch-card--featured .punch-card__id {
  color: var(--orange);
  font-weight: 700;
}

.ljrs-console .status-badge,
.ljrs-modal-backdrop .status-badge {
  padding: 2px 8px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
}

.ljrs-console .status-badge--neutral,
.ljrs-modal-backdrop .status-badge--neutral {
  background: #e2e0d8;
  color: var(--ink-soft);
}

.ljrs-console .status-badge--phosphor,
.ljrs-modal-backdrop .status-badge--phosphor {
  background: rgba(0, 212, 126, 0.18);
  color: #007d49;
}

.ljrs-console .status-badge--orange,
.ljrs-modal-backdrop .status-badge--orange {
  background: rgba(255, 85, 0, 0.22);
  color: #ff9a66;
}

.ljrs-console .punch-card__title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
}

.ljrs-console .punch-card__body {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--muted);
}

.ljrs-console .punch-card--featured .punch-card__body {
  color: #d2d7dd;
}

/* ==================== Sticky Bottom OS Dock ==================== */
.ljrs-console .dock-wrap {
  position: sticky;
  bottom: 16px;
  z-index: 30;
  display: flex;
  justify-content: center;
  pointer-events: none;
  margin-top: 4px;
}

.ljrs-console .os-dock {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border-radius: 999px;
  background: rgba(24, 27, 31, 0.94);
  backdrop-filter: blur(12px);
  border: 1px solid #3c4148;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.34);
  max-width: 100%;
  overflow-x: auto;
}

.ljrs-console .dock-link {
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #cfd5dc;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.ljrs-console .dock-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.ljrs-console .dock-link.is-active {
  background: var(--orange);
  color: #fff;
}

.ljrs-console .dock-link__short {
  display: none;
}

/* ==================== Footer ==================== */
.ljrs-console .console-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 4px 12px;
  font-size: 12px;
  color: var(--muted);
  flex-wrap: wrap;
}

/* ==================== Industrial Modals ==================== */
.ljrs-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(15, 17, 20, 0.72);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ljrs-modal-window {
  width: min(1160px, 100%);
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 16px;
  background: var(--chassis-alt);
  border: 1px solid #9e9b92;
  box-shadow: 0 32px 64px rgba(0, 0, 0, 0.48);
  animation: ljrs-modal-pop 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes ljrs-modal-pop {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.ljrs-modal-backdrop .modal-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ljrs-modal-backdrop .modal-btn {
  padding: 5px 11px;
  border-radius: 7px;
  border: 1px solid #3b4047;
  background: #2b3036;
  color: #e6eaee;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ljrs-modal-backdrop .modal-btn:hover:not(:disabled) {
  background: #383e46;
}

.ljrs-modal-backdrop .modal-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ljrs-modal-backdrop .modal-btn.is-active {
  background: var(--orange);
  border-color: var(--orange);
  color: #fff;
}

.ljrs-modal-backdrop .modal-btn--green {
  background: var(--phosphor);
  border-color: var(--phosphor);
  color: #0b2418;
}

.ljrs-modal-backdrop .modal-btn--green:hover {
  background: #17e28f;
}

.ljrs-modal-backdrop .modal-zoom-badge {
  font-size: 11px;
  color: var(--phosphor);
  padding: 0 4px;
}

.ljrs-modal-backdrop .modal-header-tag {
  font-size: 11px;
  color: var(--phosphor);
}

.ljrs-modal-backdrop .modal-page-indicator {
  font-size: 12px;
  color: var(--phosphor);
  padding: 0 4px;
}

.ljrs-modal-backdrop .modal-zoom-label {
  font-size: 11px;
  color: #cfd5dc;
  min-width: 72px;
  text-align: center;
}

.ljrs-modal-backdrop .modal-subbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 18px;
  background: #dedcd5;
  border-bottom: 1px solid var(--border-hw);
  font-size: 11px;
  color: var(--muted);
  flex-wrap: wrap;
}

.ljrs-modal-backdrop .modal-body {
  padding: 20px;
  overflow: auto;
  flex: 1;
}

/* Modal A: Optical Inspector */
.ljrs-modal-backdrop .inspector-stage {
  border-radius: 12px;
  border: 1px solid var(--border-hw);
  background: #e8e6df;
  overflow: auto;
  max-height: 66vh;
}

.ljrs-modal-backdrop .ruler-strip {
  height: 16px;
  border-bottom: 1px solid #c2bfb6;
  background-color: #dfddd6;
  background-image: repeating-linear-gradient(
    to right,
    #8e8b82 0px,
    #8e8b82 1px,
    transparent 1px,
    transparent 20px
  );
}

.ljrs-modal-backdrop .inspector-viewport {
  padding: 20px;
  transform-origin: top left;
  transition: transform 0.2s ease;
}

.ljrs-modal-backdrop .inspector-viewport.is-original {
  min-width: 1280px;
}

.ljrs-modal-backdrop .inspector-figure {
  margin: 0;
  text-align: center;
}

.ljrs-modal-backdrop .inspector-img {
  display: block;
  max-width: 100%;
  width: auto;
  max-height: 60vh;
  height: auto;
  margin: 0 auto;
  border-radius: 8px;
  background: #fff;
  border: 1px solid var(--border-hw);
}

.ljrs-modal-backdrop .inspector-viewport.is-original .inspector-img {
  max-height: none;
  width: 100%;
}

.ljrs-modal-backdrop .inspector-caption {
  margin-top: 10px;
  font-size: 12px;
  color: var(--muted);
}

.ljrs-modal-backdrop .inspector-diff-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.ljrs-modal-backdrop .inspector-mindmap {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

/* Modal B: Media Monitor */
.ljrs-modal-backdrop .media-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(260px, 0.9fr);
  gap: 18px;
  align-items: stretch;
}

.ljrs-modal-backdrop .media-screen {
  border-radius: 14px;
  min-height: 340px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.ljrs-modal-backdrop .media-screen__iframe {
  width: 100%;
  aspect-ratio: 16 / 9;
  border: none;
  border-radius: 10px;
}

.ljrs-modal-backdrop .media-screen__top {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--phosphor);
}

.ljrs-modal-backdrop .media-screen__center {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 12px;
  padding: 36px 16px;
}

.ljrs-modal-backdrop .media-screen__fallback-title {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
}

.ljrs-modal-backdrop .play-disc {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--orange);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 0 28px rgba(255, 85, 0, 0.55);
}

.ljrs-modal-backdrop .media-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ljrs-modal-backdrop .notice-box {
  padding: 16px;
  border-radius: 12px;
  background: #dedcd5;
  border: 1px solid var(--border-hw);
  font-size: 13px;
  line-height: 1.6;
}

.ljrs-modal-backdrop .notice-box__label {
  font-size: 11px;
  font-weight: 700;
  color: var(--orange);
  margin-bottom: 6px;
}

.ljrs-modal-backdrop .media-channel-card {
  padding: 16px;
  border-radius: 12px;
  background: #1c2024;
  color: #f3f4f6;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
}

.ljrs-modal-backdrop .media-channel-card__meta {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #9ba3ac;
}

.ljrs-modal-backdrop .media-channel-card__date {
  color: var(--phosphor);
}

.ljrs-modal-backdrop .media-channel-card__title {
  font-size: 18px;
  font-weight: 800;
}

/* Modal C: 5-Page PDF Doc Reader */
.ljrs-modal-backdrop .pdf-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

.ljrs-modal-backdrop .pdf-thumbs {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ljrs-modal-backdrop .pdf-thumb {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1.5px solid #cbc8bf;
  background: #f5f4f0;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.ljrs-modal-backdrop .pdf-thumb.is-active {
  background: #1d2024;
  color: #fff;
  border-color: var(--orange);
}

.ljrs-modal-backdrop .pdf-thumb__num {
  font-size: 10px;
  color: var(--muted);
  margin-bottom: 3px;
}

.ljrs-modal-backdrop .pdf-thumb.is-active .pdf-thumb__num {
  color: var(--phosphor);
}

.ljrs-modal-backdrop .pdf-thumb__title {
  font-size: 13px;
  font-weight: 700;
}

.ljrs-modal-backdrop .pdf-canvas-stage {
  position: relative;
  min-height: 460px;
  max-height: 68vh;
  overflow: auto;
  border-radius: 14px;
  border: 1px solid var(--border-hw);
  background: #dcdad2;
  padding: 16px;
}

.ljrs-modal-backdrop .pdf-canvas-wrap {
  display: flex;
  justify-content: center;
  position: relative;
}

.ljrs-modal-backdrop .pdf-canvas-wrap canvas {
  display: block;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.14);
}

.ljrs-modal-backdrop .pdf-stage-status {
  padding: 40px 20px;
  text-align: center;
  font-size: 13px;
  color: var(--ink-soft);
}

.ljrs-modal-backdrop .pdf-stage-status__actions {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ljrs-modal-backdrop .pdf-stage-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(24, 27, 31, 0.88);
  color: var(--phosphor);
  font-size: 11px;
}

.ljrs-modal-backdrop .pdf-sheet-scroll {
  overflow: auto;
}

.ljrs-modal-backdrop .pdf-page-sheet {
  background: #fff;
  border: 1px solid var(--border-hw);
  border-radius: 14px;
  padding: 26px 28px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
  transform-origin: top center;
  transition: transform 0.18s ease;
}

.ljrs-modal-backdrop .pdf-page-sheet__title {
  margin: 4px 0 0;
  font-size: 22px;
  font-weight: 900;
}

.ljrs-modal-backdrop .pdf-page-sheet__note {
  margin: 12px 0 0;
  padding: 12px 14px;
  border-radius: 8px;
  background: #fff4ec;
  border-left: 3px solid var(--orange);
  font-size: 13px;
}

.ljrs-modal-backdrop .pdf-section {
  margin-top: 18px;
  padding: 16px 18px;
  border-radius: 10px;
  background: #f6f5f1;
  border: 1px solid #dddad1;
}

.ljrs-modal-backdrop .pdf-section__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.ljrs-modal-backdrop .pdf-section__title {
  margin: 0;
  font-size: 15px;
  font-weight: 800;
}

.ljrs-modal-backdrop .pdf-item-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ljrs-modal-backdrop .pdf-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13px;
  line-height: 1.55;
}

.ljrs-modal-backdrop .pdf-check {
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
  margin-top: 2px;
}

.ljrs-modal-backdrop .pdf-check--done {
  background: #1a1d21;
  color: var(--phosphor);
}

.ljrs-modal-backdrop .pdf-check--todo {
  background: #e4e2da;
  color: var(--muted);
}

.ljrs-modal-backdrop .pdf-chip-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.ljrs-modal-backdrop .pdf-topic-chip {
  padding: 6px 11px;
  border-radius: 7px;
  background: #fff;
  border: 1px solid #d1cec5;
  font-size: 12.5px;
  font-weight: 600;
}

.ljrs-modal-backdrop .pdf-topic-chip__num {
  color: var(--orange);
  margin-right: 4px;
}

/* ==================== Tablet Breakpoint ==================== */
@media (max-width: 1120px) {
  .ljrs-console .hero-grid,
  .ljrs-console .jukebox-layout,
  .ljrs-modal-backdrop .media-grid {
    grid-template-columns: 1fr;
  }

  .ljrs-console .compressor-deck {
    grid-template-columns: 1fr;
  }

  .ljrs-console .compressor-hub {
    flex-direction: row;
    justify-content: space-between;
    padding: 8px 12px;
  }

  .ljrs-console .cartridge-row,
  .ljrs-console .track-matrix {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ljrs-console .punch-grid,
  .ljrs-console .punch-grid--bottom {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ljrs-modal-backdrop .pdf-layout {
    grid-template-columns: 1fr;
  }

  .ljrs-modal-backdrop .pdf-thumbs {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 4px;
  }

  .ljrs-modal-backdrop .pdf-thumb {
    min-width: 150px;
  }
}

/* ==================== Mobile 390px Breakpoint ==================== */
@media (max-width: 767px) {
  .work-report-page .VPContent {
    background-size: 16px 16px;
  }

  .ljrs-console .console-shell {
    padding: 0 14px 20px;
    gap: 18px;
  }

  .ljrs-console .status-bar {
    padding: 9px 12px;
    font-size: 11px;
  }

  .ljrs-console .status-bar__tag,
  .ljrs-console .status-bar__muted,
  .ljrs-console .status-bar__divider,
  .ljrs-console .status-bar__role {
    display: none;
  }

  .ljrs-console .hero-panel,
  .ljrs-console .hw-section {
    padding: 18px 16px;
  }

  .ljrs-console .hero-title {
    font-size: 30px;
  }

  .ljrs-console .hero-lead {
    font-size: 14px;
  }

  .ljrs-console .role-pill {
    width: 100%;
    text-align: left;
  }

  .ljrs-console .state-switch {
    grid-template-columns: 1fr;
  }

  .ljrs-console .kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ljrs-console .module-title {
    font-size: 21px;
  }

  .ljrs-console .module-meta {
    text-align: left;
  }

  .ljrs-console .bezier-wires {
    display: none;
  }

  .ljrs-console .mobile-swipe-hint {
    display: block;
  }

  .ljrs-console .roadmap-grid {
    display: flex;
    overflow-x: auto;
    gap: 12px;
    scroll-snap-type: x mandatory;
    padding-bottom: 8px;
  }

  .ljrs-console .roadmap-col {
    display: contents;
  }

  .ljrs-console .node-card {
    min-width: 286px;
    scroll-snap-align: start;
  }

  .ljrs-console .search-input {
    width: 100%;
  }

  .ljrs-console .punch-grid,
  .ljrs-console .punch-grid--bottom {
    grid-template-columns: 1fr;
  }

  .ljrs-modal-backdrop .inspector-diff-grid,
  .ljrs-modal-backdrop .inspector-mindmap {
    grid-template-columns: 1fr;
  }

  .ljrs-console .dock-link {
    padding: 7px 10px;
    font-size: 11.5px;
  }

  .ljrs-console .dock-link__full {
    display: none;
  }

  .ljrs-console .dock-link__short {
    display: inline;
  }

  .ljrs-modal-backdrop {
    padding: 10px;
  }

  .ljrs-modal-backdrop .modal-body {
    padding: 14px;
  }

  .ljrs-modal-backdrop .pdf-page-sheet {
    padding: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ljrs-console *,
  .ljrs-modal-backdrop * {
    scroll-behavior: auto !important;
    transition: none !important;
  }
}
</style>
