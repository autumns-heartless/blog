<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('normal')
const states = [
  {
    id: 'normal',
    name: '正常返回',
    status: '数据可用',
    title: '显示这一次的数据',
    body: '返回完整榜单，标明数据更新时间。短时间内复用缓存，避免重复请求。',
    tone: 'ok',
  },
  {
    id: 'stale',
    name: '上游超时',
    status: '使用有效旧榜',
    title: '数据旧一点，解释多一点',
    body: '仍有有效快照时保留榜单，同时告诉读者刷新失败、数据来自上次成功获取。',
    tone: 'warn',
  },
  {
    id: 'unavailable',
    name: '没有旧数据',
    status: '暂时不可用',
    title: '不把空白当成成功',
    body: '无有效快照时说明原因并给出重试入口。不会把空数组伪装成最新榜单。',
    tone: 'error',
  },
]
</script>
<template>
  <section class="case-preview" aria-label="Steam 榜单异常处理示意">
    <div class="preview-label">
      <span>一次工程取舍</span>
      <span>Steam 榜单</span>
    </div>
    <h2>
      请求失败以后，
      <br />
      读者还能看到什么？
    </h2>
    <div class="preview-flow" aria-hidden="true">
      <span>上游数据</span>
      <i></i>
      <span>缓存与代理</span>
      <i></i>
      <span>阅读界面</span>
    </div>
    <div class="preview-tabs" role="group" aria-label="选择请求状态">
      <button
        v-for="item in states"
        :key="item.id"
        :aria-pressed="selected === item.id"
        @click="selected = item.id"
      >
        {{ item.name }}
      </button>
    </div>
    <template v-for="item in states" :key="item.id">
      <div v-if="item.id === selected" class="preview-result" :data-tone="item.tone" role="status">
        <span class="evo-badge">{{ item.status }}</span>
        <h3>{{ item.title }}</h3>
        <p>{{ item.body }}</p>
      </div>
    </template>
    <p class="preview-caption">交互示意 · 不展示模拟实时人数</p>
  </section>
</template>
<style scoped>
.case-preview {
  border: 1px solid var(--evo-line);
  border-radius: 16px;
  padding: 30px;
  background: var(--evo-panel);
  box-shadow: 0 22px 60px #00000014;
}
.preview-label {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--evo-muted);
  gap: 14px;
}
h2 {
  font: 500 clamp(25px, 2.3vw, 34px) / 1.5 var(--evo-serif);
  margin: 22px 0 26px;
  color: var(--evo-text);
}
.preview-flow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--evo-muted);
  margin: 22px 0;
}
.preview-flow span {
  white-space: nowrap;
  border: 1px solid var(--evo-line);
  padding: 8px 9px;
  border-radius: 5px;
}
.preview-flow i {
  height: 1px;
  background: var(--evo-info);
  flex: 1;
  position: relative;
}
.preview-flow i:after {
  content: '';
  position: absolute;
  right: 0;
  top: -2px;
  width: 5px;
  height: 5px;
  border-top: 1px solid var(--evo-info);
  border-right: 1px solid var(--evo-info);
  transform: rotate(45deg);
}
.preview-tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--evo-line);
  padding-bottom: 18px;
}
button {
  font-size: 12px;
  padding: 9px 12px;
  min-height: 44px;
  background: transparent;
  border: 1px solid var(--evo-line);
  border-radius: 6px;
  color: var(--evo-muted);
  cursor: pointer;
}
button[aria-pressed='true'] {
  background: var(--evo-info-soft);
  border-color: var(--evo-info);
  color: var(--evo-info);
}
.preview-result {
  padding-top: 22px;
  min-height: 172px;
}
.preview-result h3 {
  font-size: 17px;
  font-weight: 600;
  margin: 14px 0 10px;
}
.preview-result p {
  font-size: 14px;
  line-height: 1.85;
  color: var(--evo-muted);
  margin: 0;
}
.preview-result[data-tone='warn'] .evo-badge {
  color: var(--evo-accent);
}
.preview-result[data-tone='error'] .evo-badge {
  color: #db7979;
}
.preview-caption {
  font-size: 11px;
  color: var(--evo-muted);
  margin: 18px 0 0;
}
@media (max-width: 480px) {
  .case-preview {
    padding: 22px;
  }
  .preview-flow {
    gap: 6px;
    font-size: 10px;
  }
  .preview-flow span {
    padding: 7px;
  }
  .preview-result {
    min-height: 0;
  }
}
</style>
