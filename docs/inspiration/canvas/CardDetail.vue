<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import type { Card } from './cards'

defineProps<{ card: Card }>()
defineEmits<{ close: [] }>()
const panel = ref<HTMLDialogElement>()
const message = ref('')
onMounted(() => panel.value?.showModal())
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    message.value = '已复制'
  } catch {
    message.value = '请选中文字手动复制'
  }
}
</script>
<template>
  <dialog
    ref="panel"
    aria-labelledby="idea-title"
    @close="$emit('close')"
    @click.self="panel?.close()"
  >
    <article>
      <header>
        <span>{{ card.boardId }}　/　{{ card.kind }}{{ card.demo ? ' · 演示' : '' }}</span>
        <button autofocus aria-label="关闭详情" @click="panel?.close()">×</button>
      </header>
      <section>
        <h2 id="idea-title">{{ card.title }}</h2>
        <img
          v-if="(card.kind === '图片' || card.kind === '链接') && card.image"
          :src="withBase(card.image)"
          :alt="card.alt || card.title"
        />
        <div v-if="card.kind === '配色'" class="sample" :style="{ background: card.hex }">
          <b>{{ card.hex }}</b>
        </div>
        <p v-if="card.kind !== '文字' && card.summary !== card.body">{{ card.summary }}</p>
        <template v-if="card.kind === '代码'">
          <strong>{{ card.language }}</strong>
          <pre><code>{{card.body}}</code></pre>
        </template>
        <p v-else-if="card.body" class="original">{{ card.body }}</p>
        <small>{{ card.tags.map((tag) => '#' + tag).join('　') }}</small>
        <p v-if="card.sourceName" class="credit">
          {{ card.sourceName }}
          <a
            v-if="card.kind === '图片' && card.licenseUrl"
            :href="card.licenseUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            许可说明
          </a>
        </p>
      </section>
      <footer>
        <a
          v-if="card.sourceUrl"
          :href="withBase(card.sourceUrl)"
          target="_blank"
          rel="noopener noreferrer"
        >
          查看来源
          <span aria-hidden="true">↗</span>
        </a>
        <button
          v-if="card.kind === '配色'"
          :aria-label="'复制 ' + card.hex"
          @click="copy(card.hex)"
        >
          复制色值
        </button>
        <button v-else-if="card.body" @click="copy(card.body)">
          {{ card.kind === '代码' ? '复制代码' : '复制原文' }}
        </button>
        <small role="status">{{ message }}</small>
      </footer>
    </article>
  </dialog>
</template>
<style scoped>
dialog {
  position: fixed;
  inset: 0 0 0 auto;
  width: min(490px, 100%);
  height: 100dvh;
  max-width: 100%;
  max-height: 100dvh;
  padding: 0;
  margin: 0;
  border: none;
  background: #fffaeb;
  color: #24382f;
  box-shadow: -6px 0 48px #10201840;
  user-select: text;
}
dialog::backdrop {
  background: #0d241e80;
}
article {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 0 28px;
}
header,
footer {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 0;
  font-size: 14px;
}
header {
  justify-content: space-between;
  border-bottom: 1px solid #24433330;
  color: #a43220;
}
header button {
  width: 40px;
  height: 40px;
  font: 30px/1 sans-serif;
  border: 1px solid #24433344;
  border-radius: 50%;
}
section {
  flex: 1;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 25px 0;
  overflow-wrap: anywhere;
}
h2 {
  font: bold 30px/1.45 var(--serif);
  margin-bottom: 22px;
}
p {
  font-size: 17px;
  line-height: 1.95;
  white-space: pre-wrap;
  margin: 18px 0;
}
.original {
  font-family: var(--serif);
  font-size: 19px;
}
pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: #14372e;
  color: #fff8df;
  padding: 18px;
}
.sample {
  height: 180px;
  padding: 20px;
}
.sample b {
  background: #fff8df;
  padding: 8px;
  font-family: monospace;
}
.credit,
small {
  font-size: 13px;
  color: #5c6659;
}
.credit a {
  text-decoration: underline;
}
footer {
  border-top: 1px solid #24433330;
  padding-bottom: max(20px, env(safe-area-inset-bottom));
  flex-wrap: wrap;
}
footer button,
footer a {
  padding: 10px 16px;
  background: #bf3a26;
  color: white;
  border-radius: 5px;
}
footer button {
  background: #224d3f;
}
@media (max-width: 760px) {
  dialog {
    inset: auto 0 0;
    width: 100%;
    height: 74dvh;
    border-radius: 20px 20px 0 0;
  }
  article {
    padding: 0 20px;
  }
  header {
    padding: 10px 0;
  }
}
</style>
