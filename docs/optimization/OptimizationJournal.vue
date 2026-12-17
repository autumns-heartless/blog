<script setup lang="ts">
import { usePrivateCollection } from '../.vitepress/theme/composables/usePrivateCollection'
import { parseJournal } from '../../netlify/lib/optimization-journal-schema.mjs'
import JournalReader from './JournalReader.vue'
import type { Journal } from './types'

const { data, state, slow, errorMessage, signIn, load } = usePrivateCollection<Journal>(
  '/.netlify/functions/optimization-journal',
  parseJournal,
)
</script>

<template>
  <main class="journal-page" data-pagefind-ignore>
    <JournalReader v-if="data" :journal="data" />
    <section
      v-else
      class="journal-gate"
      aria-live="polite"
      :aria-busy="state === 'checking' || state === 'loading'"
    >
      <p class="eyebrow">一个持续更新的系列</p>
      <h1>博客进化日志</h1>
      <p class="intro">把每一次变快、每一个绕路和每一项验证，留在这里。</p>
      <template v-if="state === 'guest'">
        <p>系列目录与文章正文仅对已登录的读者开放。</p>
        <button type="button" @click="signIn">登录后阅读</button>
      </template>
      <template v-else-if="state === 'mirror'">
        <p>请在博客主站登录后阅读。</p>
        <a class="gate-link" href="https://qtmyx.netlify.app/optimization/">前往博客主站</a>
      </template>
      <template v-else-if="state === 'error'">
        <p role="alert">{{ errorMessage }}</p>
        <button type="button" @click="load">重新加载</button>
      </template>
      <template v-else>
        <p>{{ state === 'loading' ? '正在读取系列文章…' : '正在确认访问权限…' }}</p>
        <p v-if="slow" class="slow">连接需要一点时间，请稍候。也可以稍后重新加载。</p>
        <button v-if="slow" type="button" @click="load">重新加载</button>
      </template>
    </section>
  </main>
</template>

<style scoped>
.journal-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 56px 32px 96px;
}
.journal-gate {
  max-width: 720px;
  margin: 7vh auto 12vh;
  padding: 42px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  background: var(--vp-c-bg-soft);
}
.eyebrow {
  color: var(--vp-c-brand-1);
  font-size: 13px;
  letter-spacing: 0.1em;
}
h1 {
  font-size: clamp(28px, 5vw, 44px);
  font-weight: 700;
  line-height: 1.3;
  margin: 16px 0 22px;
}
p {
  line-height: 1.8;
  margin: 14px 0;
}
.intro {
  font-size: 18px;
}
.slow {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
button,
.gate-link {
  display: inline-block;
  padding: 10px 22px;
  margin-top: 14px;
  border-radius: 24px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-weight: 600;
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}
@media (max-width: 640px) {
  .journal-page {
    padding: 28px 16px 64px;
  }
  .journal-gate {
    padding: 26px 22px;
  }
}
</style>
