<script setup lang="ts">
import { computed, nextTick, ref, shallowRef } from 'vue'

type Step = {
  id: string
  title: string
  status: string
  why: string
  what: string
  result: string
  chapter: number
  quote: string
  speaker: string
  short?: string
}

const props = defineProps<{ transcriptPath: string }>()
const modal = ref<HTMLDialogElement>()
const content = ref<HTMLElement>()
const directory = ref<HTMLElement>()
const steps = shallowRef<Step[]>([])
const index = ref(0)
const step = computed(() => steps.value[index.value])
const group = computed(() => step.value?.id.split('.')[0])
const menu = computed(() =>
  steps.value
    .map((item, position) => ({ item, position }))
    .filter(({ item }) => item.id.split('.')[0] === group.value),
)
let origin: HTMLButtonElement | null = null

// The authenticated document carries the notes with each numbered row.
// Read the title and status from that same row, including pending steps.
function open(event: MouseEvent) {
  const target = event.target
  if (!(target instanceof Element) || window.getSelection()?.type === 'Range') return
  const row = target.closest<HTMLTableRowElement>('tr[data-detail]')
  const table = row?.closest('.progress')
  if (!row || !table || !modal.value) return
  const rows = Array.from(table.querySelectorAll<HTMLTableRowElement>('tr[data-detail]'))
  steps.value = rows.map(({ cells, dataset }) => ({
    ...JSON.parse(dataset.detail!),
    id: cells[0].textContent!.trim(),
    title: cells[1].textContent!.trim(),
    status: cells[2].textContent!.trim(),
  }))
  origin = row.querySelector('button')
  origin?.focus({ preventScroll: true })
  select(rows.indexOf(row))
}

async function select(next: number) {
  if (next < 0 || next >= steps.value.length) return
  index.value = next
  await nextTick()
  if (!modal.value || !content.value || !step.value) return
  if (!modal.value.open) modal.value.showModal()
  content.value.scrollTop = 0
  directory.value
    ?.querySelector('[aria-current="step"]')
    ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

function keydown(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  select(index.value + (event.key === 'ArrowRight' ? 1 : -1))
}

function outside(event: MouseEvent) {
  const dialog = modal.value
  if (!dialog || event.target !== dialog) return
  const r = dialog.getBoundingClientRect()
  if (
    event.clientX < r.left ||
    event.clientX > r.right ||
    event.clientY < r.top ||
    event.clientY > r.bottom
  )
    dialog.close()
}

function closed() {
  origin?.focus({ preventScroll: true })
  origin = null
  steps.value = []
}

defineExpose({ open })
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="modal"
      class="progress-reader"
      aria-labelledby="progress-title"
      data-pagefind-ignore
      @click="outside"
      @close="closed"
      @keydown="keydown"
    >
      <template v-if="step">
        <header>
          <b>步骤 {{ step.id }}</b>
          <span>{{ step.status }}</span>
          <button
            class="dismiss"
            type="button"
            aria-label="关闭详情"
            autofocus
            @click="modal?.close()"
          >
            ×
          </button>
        </header>
        <div class="columns">
          <nav ref="directory" :aria-label="'第 ' + group + ' 组步骤'">
            <button
              v-for="{ item, position } in menu"
              :key="item.id"
              type="button"
              :aria-current="position === index ? 'step' : undefined"
              :title="item.title"
              @click="select(position)"
            >
              <b>{{ item.id }}</b>
              <span>{{ item.short || item.title }}</span>
            </button>
          </nav>
          <div class="reading">
            <div ref="content" class="detail" tabindex="0">
              <figure>
                <blockquote>“{{ step.quote }}”</blockquote>
                <figcaption>
                  <span>{{ step.speaker ? step.speaker + ' · 当时的话' : '手记摘录' }}</span>
                  <a
                    :href="props.transcriptPath + '#part-' + step.chapter"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    手记第 {{ step.chapter }} 章 ↗
                  </a>
                </figcaption>
              </figure>
              <h2 id="progress-title" aria-live="polite">{{ step.title }}</h2>
              <section>
                <strong>为什么做</strong>
                <p>{{ step.why }}</p>
              </section>
              <section>
                <strong>具体做了什么</strong>
                <p>{{ step.what }}</p>
              </section>
              <section>
                <strong>结果怎样</strong>
                <p>{{ step.result }}</p>
              </section>
            </div>
            <footer>
              <small>{{ index + 1 }} / {{ steps.length }}</small>
              <button type="button" :disabled="index === 0" @click="select(index - 1)">
                ← 上一步
              </button>
              <button
                type="button"
                class="next"
                :disabled="index === steps.length - 1"
                @click="select(index + 1)"
              >
                下一步 →
              </button>
            </footer>
          </div>
        </div>
      </template>
    </dialog>
  </Teleport>
</template>

<style scoped>
:global(html:has(.progress-reader[open])) {
  overflow: hidden;
}
.progress-reader {
  --accent: #4257b2;
  --on-accent: white;
  box-sizing: border-box;
  padding: 0;
  margin: auto;
  width: min(918px, 96vw);
  height: min(700px, 90svh);
  max-width: none;
  max-height: 92dvh;
  border: 1px solid var(--vp-c-divider);
  border-radius: 18px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-alt);
  box-shadow: 0 20px 120px #0005;
  font: 15px/1.68 var(--vp-font-family-base);
  overflow: hidden;
}
:global(.dark .progress-reader) {
  --accent: #acbaff;
  --on-accent: #1f2336;
}
.progress-reader[open],
.reading {
  display: flex;
  flex-direction: column;
}
.progress-reader::backdrop {
  background: #08090db3;
  backdrop-filter: blur(4px);
}
header,
footer,
figcaption {
  display: flex;
  align-items: center;
  gap: 10px;
}
header,
footer {
  padding: 13px 26px;
  flex: none;
  background: var(--vp-c-bg-soft);
  font-size: 14px;
}
header {
  border-bottom: 1px solid var(--vp-c-divider);
}
header b,
section strong,
a {
  color: var(--accent);
}
header span {
  min-width: 0;
  line-height: 1.4;
  font-size: 13px;
}
header b {
  white-space: nowrap;
  font-size: 15px;
}
button {
  color: inherit;
  cursor: pointer;
  font: inherit;
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.dismiss {
  flex: none;
  font-size: 22px;
  line-height: 32px;
  width: 32px;
  background: var(--vp-c-default-soft);
  border-radius: 50%;
  margin-left: auto;
}
.columns,
.reading,
.detail {
  min-height: 0;
  min-width: 0;
  flex: 1;
}
.columns {
  display: flex;
}
.reading {
  background: var(--vp-c-bg-soft);
}
nav,
.detail {
  overflow: auto;
  overscroll-behavior: contain;
}
nav {
  display: flex;
  flex-flow: column;
  flex: none;
  width: 238px;
  padding: 12px;
  gap: 2px;
  background: var(--vp-c-bg);
}
nav button {
  display: flex;
  align-items: baseline;
  gap: 9px;
  flex: none;
  padding: 8px;
  color: var(--vp-c-text-2);
  border-radius: 6px;
  text-align: left;
  font-size: 13px;
  line-height: 1.6;
}
nav b,
small {
  font-variant-numeric: tabular-nums;
}
nav b {
  font-weight: 500;
  white-space: nowrap;
}
nav span {
  overflow-wrap: anywhere;
}
nav button:hover,
.dismiss:hover,
footer button:enabled:hover {
  background-color: var(--vp-c-default-soft);
}
nav button[aria-current='step'] {
  color: var(--accent);
  background: var(--vp-c-brand-soft);
}
.detail {
  padding: 24px 32px;
  overflow-wrap: anywhere;
  scrollbar-gutter: stable;
}
figure {
  padding: 12px 16px;
  margin: 0 0 20px;
  background: var(--vp-c-brand-soft);
  border-left: 3px solid var(--accent);
  border-radius: 0 7px 7px 0;
}
blockquote {
  margin: 0;
  line-height: 1.7;
  font-size: 16px;
}
figcaption {
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 6px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
a:hover {
  text-decoration: underline;
}
h2 {
  font-weight: 650;
  font-size: 22px;
  line-height: 1.5;
  margin: 0 0 16px;
  letter-spacing: 0.1px;
  text-wrap: pretty;
}
section {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: 6px;
  margin-bottom: 14px;
}
section strong {
  display: block;
  font-size: 13px;
  line-height: 2;
}
section p {
  margin: 0;
  line-height: 1.8;
}
footer {
  border-top: 1px solid var(--vp-c-divider);
  gap: 8px;
}
footer small {
  color: var(--vp-c-text-2);
  font-size: 13px;
  white-space: nowrap;
  margin-right: auto;
}
footer button {
  white-space: nowrap;
  min-height: 44px;
  touch-action: manipulation;
  border: 1px solid var(--vp-c-divider);
  padding: 7px 13px;
  border-radius: 8px;
}
footer .next {
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 600;
}
footer .next:enabled:hover {
  background: color-mix(in srgb, var(--accent) 90%, var(--on-accent));
}
footer button:disabled {
  opacity: 0.38;
  cursor: default;
}
@media (max-width: 680px) {
  .columns {
    flex-direction: column;
  }
  nav {
    width: 100%;
    flex-direction: row;
    padding: 6px;
  }
  nav button {
    white-space: nowrap;
  }
  .detail {
    padding: 17px 18px;
  }
  h2 {
    font-size: 19px;
    margin-bottom: 10px;
  }
  header,
  footer {
    padding: 10px 14px;
    gap: 6px;
  }
  header b {
    font-size: 13px;
  }
  header span {
    font-size: 12px;
  }
  figure {
    margin-bottom: 14px;
  }
  section {
    display: block;
  }
  section p {
    font-size: 14px;
  }
  footer button {
    padding: 7px 9px;
  }
}
</style>
