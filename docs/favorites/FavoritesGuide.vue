<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from 'vue'

const command = '把这些加入博客收藏夹，按项目里的收藏规范处理并同步线上。'
const opened = ref(false)
const hintVisible = ref(false)
const dialog = ref<HTMLDialogElement>()
const trigger = ref<HTMLButtonElement>()
const copyState = ref<'idle' | 'copying' | 'success' | 'error'>('idle')
let previousOverflow = ''

function showHint() {
  if (!opened.value) hintVisible.value = true
}
async function openGuide() {
  if (opened.value) return
  hintVisible.value = false
  copyState.value = 'idle'
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  opened.value = true
  await nextTick()
  dialog.value?.showModal()
}
function closeGuide() {
  if (!opened.value) return
  dialog.value?.close()
  document.body.style.overflow = previousOverflow
  opened.value = false
  nextTick(() => {
    trigger.value?.focus()
    hintVisible.value = false
  })
}
function closeOnBackdrop(event: MouseEvent) {
  if (event.target !== dialog.value) return
  const rect = dialog.value.getBoundingClientRect()
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    closeGuide()
}
async function copyCommand() {
  if (copyState.value === 'copying') return
  copyState.value = 'copying'
  try {
    await window.navigator.clipboard.writeText(command)
    if (opened.value) copyState.value = 'success'
  } catch {
    if (opened.value) copyState.value = 'error'
  }
}
onBeforeUnmount(() => {
  if (opened.value) document.body.style.overflow = previousOverflow
})
</script>

<template>
  <div class="favorites-guide" @mouseenter="showHint" @mouseleave="hintVisible = false">
    <button
      ref="trigger"
      type="button"
      class="guide-trigger"
      aria-label="查看收藏添加与发布流程"
      aria-haspopup="dialog"
      aria-controls="favorites-guide-dialog"
      :aria-expanded="opened"
      :aria-describedby="hintVisible ? 'favorites-guide-hint' : undefined"
      @focus="showHint"
      @blur="hintVisible = false"
      @keydown.esc.stop="hintVisible = false"
      @click="openGuide"
    >
      <span aria-hidden="true">?</span>
    </button>
    <div v-if="hintVisible && !opened" id="favorites-guide-hint" class="guide-hint" role="tooltip">
      <strong>怎么添加新文章？</strong>
      <span>发链接给博客助手，按规范整理后同步线上。</span>
      <small>点击查看完整流程与可复制的指令</small>
    </div>

    <dialog
      v-if="opened"
      id="favorites-guide-dialog"
      ref="dialog"
      class="favorites-guide-dialog"
      aria-labelledby="favorites-guide-title"
      aria-describedby="favorites-guide-description"
      @cancel.prevent="closeGuide"
      @click="closeOnBackdrop"
    >
      <header class="guide-header">
        <div>
          <h2 id="favorites-guide-title">怎样添加和发布收藏</h2>
          <p id="favorites-guide-description">下次忘了，就来这里看一眼。</p>
        </div>
        <button
          type="button"
          class="guide-close"
          aria-label="关闭收藏流程"
          autofocus
          @click="closeGuide"
        >
          ×
        </button>
      </header>

      <div class="guide-body">
        <section class="guide-command" aria-labelledby="guide-command-title">
          <h3 id="guide-command-title">在博客项目的助手对话里，说这句话</h3>
          <blockquote>{{ command }}</blockquote>
          <div class="guide-copy-row">
            <button type="button" :disabled="copyState === 'copying'" @click="copyCommand">
              {{ copyState === 'copying' ? '正在复制' : '复制添加指令' }}
            </button>
            <span role="status" aria-live="polite">
              {{
                copyState === 'success'
                  ? '已复制，粘贴后附上文章链接即可'
                  : copyState === 'error'
                  ? '复制失败，请选中上面的文字复制'
                  : '附上一个或多个链接就可以'
              }}
            </span>
          </div>
        </section>

        <section class="guide-section">
          <h3>你只需要提供这些</h3>
          <ul>
            <li>
              <strong>有链接：</strong>
              直接粘贴，多篇分行发送；也可以提供包含链接的文本文件。
            </li>
            <li>
              <strong>都在微信里：</strong>
              说明要处理哪一批、从哪里到哪里，助手会通过可读取的界面提取。
            </li>
            <li>
              <strong>有特别要求：</strong>
              顺便注明分类、收藏理由，或哪些文章暂时不发布。
            </li>
          </ul>
        </section>

        <section class="guide-section">
          <h3>之后按这个流程处理</h3>
          <ol class="guide-steps">
            <li>
              <strong>查重和读取</strong>
              <p>合并重复文章，读取正文与完整图片组。图中的文字、清单和流程也要核对。</p>
            </li>
            <li>
              <strong>整理卡片</strong>
              <p>优先保存原文封面，整理来源、真实日期、分类和标签；主题配图会明确标注。</p>
            </li>
            <li>
              <strong>生成总结</strong>
              <p>
                先给结论和重点，再按内容补充步骤、资源清单或对比。注明阅读范围，补充建议单独标明。
              </p>
            </li>
            <li>
              <strong>检查并同步线上</strong>
              <p>
                核对内容、重复项和备份，验证后发布。完成时告诉你新增、合并、待补充的数量和上线结果。
              </p>
            </li>
          </ol>
        </section>

        <section class="guide-notes" aria-label="常见情况">
          <div>
            <h3>这次先不发布</h3>
            <p>在指令后加上“先整理，不发布”，内容就只在本地整理。</p>
          </div>
          <div>
            <h3>链接或图片读不到</h3>
            <p>会说明缺口并保留待补充，不猜正文。只有确认失效的 404 链接才挂红色丝带。</p>
          </div>
        </section>
        <p class="guide-reminder">
          这里是流程说明。新增和发布在助手对话中完成，博客页面暂不提供直接上传入口。
        </p>
      </div>

      <footer class="guide-footer">
        <span>同一套规范，后续每次添加都沿用。</span>
      </footer>
    </dialog>
  </div>
</template>

<style scoped>
.favorites-guide {
  position: relative;
  flex: none;
}
.guide-trigger {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  color: var(--muted);
  border-radius: 50%;
}
.guide-trigger > span {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--border);
  border-radius: 50%;
  font-size: 16px;
  font-weight: 600;
}
.guide-trigger:hover,
.guide-trigger:focus-visible {
  color: var(--accent);
  background: var(--tint);
}
.guide-trigger:focus-visible,
.guide-close:focus-visible,
.guide-copy-row button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.guide-hint {
  position: absolute;
  z-index: 20;
  top: calc(100% + 8px);
  left: -12px;
  display: grid;
  gap: 5px;
  width: 256px;
  padding: 15px 17px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 8px 28px rgb(0 0 0 / 12%);
  font-size: 13px;
  font-weight: 400;
  line-height: 1.65;
  letter-spacing: 0;
}
.guide-hint strong {
  font-weight: 650;
}
.guide-hint small {
  color: var(--muted);
  font-size: 12px;
}
.favorites-guide-dialog {
  width: min(720px, calc(100vw - 32px));
  max-width: none;
  max-height: min(90dvh, 900px);
  margin: auto;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 18px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 24px 80px rgb(0 0 0 / 25%);
  overflow: hidden;
  font: inherit;
  font-size: 14px;
  line-height: 1.7;
  text-align: left;
}
.favorites-guide-dialog[open] {
  display: flex;
  flex-direction: column;
}
.favorites-guide-dialog::backdrop {
  background: rgb(10 16 30 / 55%);
}
.guide-header,
.guide-footer {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-shrink: 0;
  padding: 22px 26px;
}
.guide-header {
  align-items: flex-start;
  border-bottom: 1px solid var(--border);
}
.guide-header h2 {
  margin: 0;
  border: 0;
  font-size: 23px;
  line-height: 1.4;
  font-weight: 700;
}
.guide-header p {
  margin: 5px 0 0;
  color: var(--muted);
  font-size: 13px;
}
.guide-close {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--vp-c-bg-soft);
  color: var(--muted);
  font-size: 25px;
}
.guide-body {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 24px 26px;
  overflow-wrap: anywhere;
}
.guide-body h3 {
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 650;
}
.guide-command {
  padding: 20px;
  border-radius: 12px;
  background: var(--tint);
}
.guide-command h3 {
  color: var(--muted);
  font-size: 13px;
  font-weight: 500;
}
.guide-command blockquote {
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--ink);
  font-size: 19px;
  font-weight: 650;
  line-height: 1.7;
}
.guide-copy-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-top: 16px;
}
.guide-copy-row button {
  padding: 6px 12px;
  border: 1px solid var(--accent);
  border-radius: 7px;
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
}
.guide-copy-row span {
  font-size: 12px;
  color: var(--muted);
}
.guide-section {
  margin-top: 27px;
}
.guide-section ul {
  margin: 0;
  padding-left: 20px;
  list-style: disc;
}
.guide-section ul li + li {
  margin-top: 7px;
}
.guide-steps {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: guide-step;
}
.guide-steps > li {
  position: relative;
  padding-left: 38px;
  counter-increment: guide-step;
}
.guide-steps > li::before {
  content: counter(guide-step);
  position: absolute;
  left: 0;
  top: 1px;
  display: grid;
  place-items: center;
  width: 25px;
  height: 25px;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
}
.guide-steps strong {
  font-weight: 650;
}
.guide-steps p {
  margin: 3px 0 0;
  color: var(--muted);
}
.guide-notes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--border);
}
.guide-notes h3 {
  font-size: 14px;
  margin-bottom: 5px;
}
.guide-notes p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}
.guide-reminder {
  margin: 20px 0 0;
  color: var(--muted);
  font-size: 12px;
}
.guide-footer {
  align-items: center;
  flex-wrap: wrap;
  padding-top: 15px;
  padding-bottom: 15px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
}
@media (max-width: 639px) {
  .guide-hint {
    left: auto;
    right: 0;
    width: min(220px, 70vw);
  }
  .guide-header,
  .guide-footer {
    padding-left: 20px;
    padding-right: 20px;
  }
  .guide-header h2 {
    font-size: 20px;
  }
  .guide-body {
    padding: 20px;
  }
  .guide-command {
    padding: 16px;
  }
  .guide-command blockquote {
    font-size: 17px;
  }
  .guide-notes {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
