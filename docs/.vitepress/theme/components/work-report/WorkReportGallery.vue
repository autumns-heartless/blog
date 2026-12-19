<script setup lang="ts">
import { computed, inject, ref, watch } from 'vue'
import WorkReportImage from './WorkReportImage.vue'
import MediaDialog from './MediaDialog.vue'
type Training = { title: string; date: string; image: string; youku: string; youtube: string }
const props = defineProps<{ items: Training[] }>()
const registry = inject<{
  registerTrainings: (items: Training[]) => void
} | null>('workReportRegistry', null)
if (registry) {
  registry.registerTrainings(props.items)
}
const selected = ref(0)
const search = ref('')
const page = ref(0)
const playing = ref(false)
const current = computed(() => props.items[selected.value])
const filtered = computed(() =>
  props.items
    .map((item, index) => ({ ...item, index }))
    .filter((item) =>
      `${item.title} ${item.date}`.toLowerCase().includes(search.value.trim().toLowerCase()),
    ),
)
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / 5)))
const visible = computed(() => filtered.value.slice(page.value * 5, page.value * 5 + 5))
watch(search, () => {
  page.value = 0
})
</script>

<template>
  <div v-if="!registry" class="report-gallery">
    <div class="report-gallery-top">
      <p>{{ items.length }} 场培训记录</p>
      <input
        v-model="search"
        type="search"
        aria-label="搜索培训主题或日期"
        placeholder="搜索培训主题或日期"
      />
    </div>
    <div class="report-gallery-grid">
      <div v-if="current" class="report-selected">
        <WorkReportImage :key="current.image" :src="current.image" :alt="current.title" />
        <div class="report-training-title">
          <div>
            <time>{{ current.date }}</time>
            <h4>{{ current.title }}</h4>
          </div>
          <span>{{ selected + 1 }} / {{ items.length }}</span>
        </div>
        <div class="report-training-actions">
          <a class="report-control" :href="current.youku" target="_blank" rel="noopener noreferrer">
            优酷观看 ↗
          </a>
          <button class="report-control" @click="playing = true">▶ Tube 播放</button>
        </div>
      </div>
      <div class="report-training-list">
        <p v-if="!filtered.length" class="report-status">没有找到相应的培训记录</p>
        <button
          v-for="item in visible"
          :key="item.image"
          type="button"
          :aria-pressed="selected === item.index"
          :class="{ active: selected === item.index }"
          @click="selected = item.index"
        >
          <time>{{ item.date }}</time>
          <strong>{{ item.title }}</strong>
          <span aria-hidden="true">↗</span>
        </button>
        <div class="report-gallery-pages">
          <button
            class="report-control"
            :disabled="page === 0"
            @click="page--"
            aria-label="上一页培训"
          >
            ←
          </button>
          <span aria-live="polite">{{ page + 1 }} / {{ pages }}</span>
          <button
            class="report-control"
            :disabled="page + 1 >= pages"
            @click="page++"
            aria-label="下一页培训"
          >
            →
          </button>
        </div>
      </div>
    </div>
    <MediaDialog :open="playing" :title="current?.title || '培训视频'" @close="playing = false">
      <div class="report-video">
        <iframe
          v-if="playing && current"
          :src="`https://www.youtube.com/embed/${current.youtube}`"
          :title="current.title"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          referrerpolicy="strict-origin-when-cross-origin"
        />
        <p>视频需要能够访问 YouTube 的网络环境，也可以关闭后选择优酷观看。</p>
      </div>
    </MediaDialog>
  </div>
</template>

<style>
.report-gallery-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 20px;
}
.report-gallery-top p {
  margin: 0 !important;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.report-gallery-top input {
  width: min(300px, 60%);
  padding: 10px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 14px;
}
.report-gallery-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(250px, 1fr);
  gap: 32px;
}
.report-selected .report-image-button img {
  aspect-ratio: 16/9;
  object-fit: contain;
}
.report-training-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 20px;
}
.report-training-title time,
.report-training-title > span {
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.report-training-title h4 {
  margin: 5px 0 0 !important;
  font-size: 20px !important;
}
.report-training-actions {
  display: flex;
  gap: 10px;
  margin-top: 18px;
}
.report-training-list > button {
  position: relative;
  width: 100%;
  display: block;
  text-align: left;
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 14px 35px 14px 14px;
  border-radius: 6px;
  transition: background 0.15s;
}
.report-training-list > button.active {
  background: var(--report-tint);
  box-shadow: inset 3px 0 var(--report-accent);
}
.report-training-list > button:hover {
  background: var(--vp-c-bg-soft);
}
.report-training-list time {
  display: block;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.report-training-list strong {
  display: block;
  font-weight: 550;
  font-size: 14px;
  line-height: 1.6;
  margin-top: 4px;
}
.report-training-list > button > span {
  position: absolute;
  right: 14px;
  top: 32px;
}
.report-gallery-pages {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  margin-top: 16px;
}
.report-video {
  padding: 20px;
  flex: 1;
  overflow: auto;
}
.report-video iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16/9;
  border: 0;
}
.report-video p {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
@media (max-width: 720px) {
  .report-gallery-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .report-gallery-top {
    gap: 10px;
  }
  .report-gallery-top input {
    width: 65%;
  }
  .report-training-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
  .report-training-list > button {
    height: 100%;
  }
  .report-gallery-pages {
    grid-column: 1/-1;
  }
}
</style>
