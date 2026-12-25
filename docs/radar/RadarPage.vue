<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { readings } from '../ai/readings.mjs'

const topics = [
  {
    name: 'Vite 构建优化',
    type: '前端工程',
    title: '发布包小了，首屏就一定快了吗？',
    note: '先看首屏实际下载了什么。清理旧文件能减少部署体积，想改善首屏加载，还得检查哪些模块可以延后请求。',
    evidence:
      '案例里的发布目录从 61.41 MiB 降到 38.83 MiB，其中包含移除已退役的 PDF。这组数字不能用来推算首屏提速比例。',
    source: readings.vite,
  },
  {
    name: 'OpenSpec',
    type: 'AI 协作',
    title: '同一个需求有两种合理解释时，先写验收场景。',
    note: '短链接可以按网址复用，也可以按投放渠道分别生成。两种实现都能跳转，只有把重复提交的期望写清楚，才能判断实现是否符合需求。',
    evidence:
      '示例选择每次生成新短码。除了对比两次返回值，还要分别访问新旧链接，确认原有入口没有失效。',
    source: readings.openspec,
  },
  {
    name: 'prompts.chat',
    type: 'AI 协作',
    title: '通用模板能列出风险，不能替项目决定怎么重试。',
    note: '离线同步模板会提醒你处理重复上传。要确认一次重试是否安全，还得看服务端能否认出同一条记录。',
    evidence:
      '巡河示例把“已经写入，但响应丢失”单独列为检查场景。只禁用提交按钮，仍然挡不住恢复网络后的自动重试。',
    source: readings.prompts,
  },
]
const categories = ['全部', ...new Set(topics.map((item) => item.type))]
const category = ref('全部')
const visible = computed(() =>
  topics.filter((item) => category.value === '全部' || item.type === category.value),
)
</script>

<template>
  <div class="evo-page radar-page">
    <header class="evo-page-header">
      <div>
        <h1>前沿雷达</h1>
        <p>记录值得跟进的技术、适用场景，以及做决定前还要确认的事。</p>
        <a :href="withBase('/ai/')">去 AI 实验室看具体做法 →</a>
      </div>
      <div class="radar-mark" aria-hidden="true">
        <span></span>
        <i></i>
        <b></b>
      </div>
    </header>
    <div class="evo-tabs" data-elastic-tabs="pill" role="group" aria-label="按关注方向筛选">
      <button
        v-for="item in categories"
        :key="item"
        type="button"
        :aria-pressed="category === item"
        @click="category = item"
      >
        {{ item }}
      </button>
      <span role="status">{{ visible.length }} 个关注项</span>
    </div>
    <section class="radar-list" aria-label="技术短评与依据">
      <article v-for="item in visible" :key="item.name" data-reveal>
        <div class="topic-aside">
          <span>{{ item.type }}</span>
          <h2>{{ item.name }}</h2>
          <time :datetime="item.source.checkedOn">原文核对 · {{ item.source.checkedOn }}</time>
        </div>
        <div class="topic-main">
          <h3>{{ item.title }}</h3>
          <p>{{ item.note }}</p>
          <details>
            <summary>查看依据</summary>
            <p>{{ item.evidence }}</p>
            <a :href="withBase(item.source.href)">{{ item.source.title }} →</a>
            <time :datetime="item.source.published">发表于 {{ item.source.published }}</time>
          </details>
        </div>
      </article>
    </section>
    <details class="radar-future">
      <summary>V4 计划 · 技术雷达与周报</summary>
      <p>
        按语言框架、工程工具、服务端平台、AI 与 Agent
        四个方向整理，记录采用、试验、评估或暂缓的理由，用周报回看变化。
      </p>
    </details>
  </div>
</template>

<style scoped>
.evo-page-header {
  align-items: center;
  margin-bottom: 28px;
}
.evo-page-header a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 6px 0;
}
a,
.topic-aside span,
summary {
  color: var(--evo-info);
  font-size: 14px;
}
a:hover,
summary:hover {
  text-decoration: underline;
}
.radar-mark {
  height: 158px;
  width: 158px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  border-radius: 50%;
  position: relative;
  flex-shrink: 0;
  color: var(--evo-info, #69b8b6);
  background: linear-gradient(90deg, transparent 49.5%, var(--evo-line) 50%, transparent 50.5%);
}
.radar-mark:before,
.radar-mark:after {
  content: '';
  position: absolute;
  inset: 32px;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  border-radius: 50%;
}
.radar-mark:after {
  inset: 64px;
}
.radar-mark span {
  position: absolute;
  inset: 50% 0 auto;
  border-top: 1px solid var(--evo-line, var(--vp-c-divider));
}
.radar-mark i {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: conic-gradient(
    from 15deg,
    transparent 290deg,
    var(--evo-info-soft) 320deg,
    var(--evo-line)
  );
  animation: sweep 14s linear infinite;
}
@keyframes sweep {
  to {
    transform: rotate(360deg);
  }
}
.radar-mark b {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  left: 54px;
  top: 50px;
  box-shadow: 52px 51px 0 currentColor, 64px -14px 0 var(--evo-accent);
}

.evo-tabs {
  align-items: center;
  margin-bottom: 20px;
}
.evo-tabs span,
time {
  color: var(--evo-muted);
  font-size: 13px;
}
.evo-tabs span {
  margin-left: auto;
}
.radar-list article {
  display: grid;
  grid-template-columns: minmax(200px, 27%) minmax(0, 1fr);
  gap: 36px;
  border-top: 1px solid var(--evo-line);
  padding: 28px 0 20px;
}
h2 {
  font: 500 26px/1.45 var(--evo-serif);
  margin: 6px 0 12px;
}
h3 {
  font-size: 19px;
  line-height: 1.65;
  font-weight: 500;
  margin: 0;
}
.topic-main {
  max-width: 760px;
}
.topic-main p,
.radar-future p {
  font-size: 15px;
  line-height: 1.85;
  color: var(--evo-muted);
  margin: 8px 0 4px;
}
summary {
  cursor: pointer;
  padding: 10px 0;
  width: fit-content;
  min-height: 44px;
}
details[open] p {
  margin: 0 0 12px;
}
details a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
details time {
  display: block;
  margin-top: 6px;
}
.radar-future {
  border-top: 1px solid var(--evo-line);
  padding-top: 14px;
}
.radar-future summary {
  color: var(--evo-muted);
}
@media (max-width: 760px) {
  .radar-list article {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 22px 0 14px;
  }
  .topic-aside {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 16px;
  }
  .topic-aside h2 {
    order: 1;
    flex-basis: 100%;
    margin: 0;
    font-size: 23px;
  }
  .topic-aside time {
    font-size: 12px;
  }
  h3 {
    font-size: 17px;
  }
  .evo-page-header {
    position: relative;
    align-items: flex-start;
    padding-bottom: 12px;
    margin-bottom: 20px;
  }
  .radar-mark {
    position: absolute;
    top: -14px;
    right: 0;
    transform: scale(0.43);
    transform-origin: top right;
  }
  .evo-tabs button {
    padding: 8px 11px;
    min-height: 44px;
  }
  .evo-tabs span {
    font-size: 12px;
  }
}
</style>
