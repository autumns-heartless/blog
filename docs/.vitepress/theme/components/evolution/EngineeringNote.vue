<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { engineeringNotes } from './content.mjs'
import CasePreview from './CasePreview.vue'
const props = defineProps<{ slug: string }>()
const work = computed(() => engineeringNotes.find((item) => item.slug === props.slug))
</script>
<template>
  <main v-if="work" class="evo-page">
    <a class="evo-back" :href="withBase('/articles/')">← 文章书架</a>
    <header class="evo-page-header">
      <div>
        <p class="evo-overline">{{ work.project }}</p>
        <h1>{{ work.title }}</h1>
        <p>{{ work.summary }}</p>
      </div>
    </header>
    <div class="evo-detail-grid">
      <article class="evo-prose">
        <div class="evo-chips">
          <span v-for="tag in work.stack" :key="tag">{{ tag }}</span>
        </div>
        <section
          v-for="(section, index) in work.sections"
          :id="`section-${index}`"
          :key="section[0]"
        >
          <h2>{{ section[0] }}</h2>
          <p>{{ section[1] }}</p>
        </section>
        <a class="evo-button evo-button-primary" :href="withBase(work.source)">
          {{ work.sourceLabel }}
        </a>
      </article>
      <aside class="evo-detail-aside">
        <CasePreview v-if="work.slug === 'steam-resilience'" />
        <div class="evo-panel">
          <h2>阅读这次取舍</h2>
          <a
            v-for="(section, index) in work.sections"
            :key="section[0]"
            :href="`#section-${index}`"
          >
            {{ section[0] }}
          </a>
          <p class="evo-muted">案例中的历史结果以来源文章为准。</p>
        </div>
      </aside>
    </div>
  </main>
</template>
