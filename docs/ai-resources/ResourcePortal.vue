<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import ResourceLeaderboard from './ResourceLeaderboard.vue'
import ResourceDirectory from './ResourceDirectory.vue'
import { resourceClient } from './resource-client.mjs'

const selected = ref('local')
const focused = ref(false)
const tabs = [
  { key: 'local', label: '本站榜单', mark: '榜', caption: '按 GitHub Star 排名' },
  { key: 'radar', label: 'Vibe Coding 雷达', mark: 'V', caption: '精选推荐 · 原站阅读' },
  { key: 'skillsmp', label: 'SkillsMP', mark: 'S', caption: 'Skill 目录 · 仓库 Star' },
  { key: 'skillhub', label: 'SkillHub', mark: 'H', caption: 'Skill 目录 · 平台收藏' },
  { key: 'linkly', label: 'Linkly AI', mark: 'L', caption: '综合榜 · WIS 评分' },
  { key: 'agentskillshub', label: 'AgentSkillsHub', mark: 'A', caption: '仓库目录 · 公开元数据' },
]
onMounted(() => {
  document.documentElement.classList.add('ai-resources-active')
  window.addEventListener('site-session-changed', resourceClient.clear)
  window.addEventListener('pagehide', resourceClient.clear)
})
onBeforeUnmount(() => {
  document.documentElement.classList.remove('ai-resources-active')
  window.removeEventListener('site-session-changed', resourceClient.clear)
  window.removeEventListener('pagehide', resourceClient.clear)
})
const radarUrl = 'https://radar.lyihub.com/skills.html?v=weekly-refresh-20261214'
const radarVersion = ref(0)
const radarLoaded = ref(false)
function reloadRadar() {
  radarLoaded.value = false
  radarVersion.value++
}
</script>

<template>
  <div class="resource-portal" :class="{ 'is-focused': focused }">
    <header class="portal-heading">
      <div>
        <h1>
          AI 工具榜
          <span>找到适合你的下一件工具</span>
        </h1>
        <p>从用途开始，发现 Skill、插件与 MCP。</p>
      </div>
      <button
        class="focus-toggle"
        type="button"
        :aria-pressed="focused"
        @click="focused = !focused"
      >
        {{ focused ? '退出专注阅读' : '专注阅读' }}
      </button>
    </header>
    <div class="portal-workspace">
      <nav class="portal-switcher" aria-label="选择榜单或资源网站">
        <span class="portal-label">浏览来源</span>
        <div class="portal-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            type="button"
            :aria-pressed="selected === tab.key"
            :aria-label="tab.label"
            @click="selected = tab.key"
          >
            <span class="source-mark" aria-hidden="true">{{ tab.mark }}</span>
            <span class="source-label">
              <strong>{{ tab.label }}</strong>
              <small>{{ tab.caption }}</small>
            </span>
          </button>
        </div>
        <div class="source-guide">
          <strong>先看用途，再看热度</strong>
          <p>Star、收藏和综合评分各有口径。每个来源独立展示，不混排分数。</p>
          <a href="/ai-resources/data-sources">了解数据来源</a>
        </div>
      </nav>
      <div class="portal-content">
        <div v-show="selected === 'local'">
          <ResourceLeaderboard :active="selected === 'local'" />
        </div>
        <section v-if="selected === 'radar'" class="radar-view" aria-labelledby="radar-title">
          <header class="external-header">
            <div>
              <p class="view-label">原站网页预览</p>
              <h2 id="radar-title">Vibe Coding 雷达</h2>
              <p>精选 Skill 与工具推荐。这里显示原站内容，推荐顺序沿用原站。</p>
            </div>
            <a :href="radarUrl" target="_blank" rel="noopener noreferrer">打开原站 ↗</a>
          </header>
          <div class="frame-toolbar">
            <span>
              {{
                radarLoaded
                  ? '外部网页已响应；若内容为空或无法操作，请打开原站。'
                  : '正在载入外部网页；若长时间没有内容，请打开原站。'
              }}
            </span>
            <button type="button" @click="reloadRadar">重新载入</button>
          </div>
          <iframe
            :key="radarVersion"
            :src="radarUrl"
            title="Vibe Coding 雷达原站内容"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            referrerpolicy="no-referrer"
            @load="radarLoaded = true"
          ></iframe>
        </section>
        <KeepAlive>
          <ResourceDirectory
            v-if="['skillsmp', 'skillhub', 'linkly', 'agentskillshub'].includes(selected)"
            :key="selected"
            :source="selected"
          />
        </KeepAlive>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resource-portal {
  width: min(1400px, 100%);
  margin: 0 auto;
  padding: 42px 40px 72px;
  color: var(--vp-c-text-1);
}
.portal-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 30px;
}
.portal-heading h1 {
  margin: 0;
  font-size: 34px;
  line-height: 1.3;
  font-weight: 750;
  letter-spacing: -0.04em;
}
.portal-heading h1 span {
  display: inline-block;
  margin-left: 24px;
  font-size: 15px;
  font-weight: 400;
  color: var(--vp-c-text-2);
  letter-spacing: 0;
}
.portal-heading p {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.focus-toggle {
  flex-shrink: 0;
  min-height: 44px;
  padding: 9px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 13px;
}
.focus-toggle:hover,
.focus-toggle[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.portal-workspace {
  display: grid;
  grid-template-columns: 215px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
}
.portal-content {
  min-width: 0;
  padding: 28px 30px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
}
.is-focused {
  max-width: 1160px;
}
.is-focused .portal-workspace {
  grid-template-columns: minmax(0, 1fr);
}
.is-focused .portal-switcher {
  display: none;
}
.portal-switcher {
  position: sticky;
  top: 88px;
  padding: 12px 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.portal-label {
  font-size: 13px;
  color: var(--vp-c-text-2);
  padding-left: 12px;
  white-space: nowrap;
}
.portal-tabs {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.portal-tabs button {
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 13px 12px;
  text-align: left;
  font-size: 13px;
  color: var(--vp-c-text-2);
  transition: background 0.2s, color 0.2s;
}
.portal-tabs button:hover {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}
.portal-tabs button[aria-pressed='true'] {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.source-mark {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 16px;
  font-weight: 650;
  flex-shrink: 0;
}
.source-label {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.source-label strong {
  font-weight: 600;
  font-size: 13px;
}
.source-label small {
  font-size: 11px;
  color: var(--vp-c-text-2);
}
.source-guide {
  margin: 16px 12px 0;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 12px;
  line-height: 1.9;
  color: var(--vp-c-text-2);
}
.source-guide strong {
  color: var(--vp-c-text-1);
  font-weight: 500;
}
.source-guide p {
  margin: 7px 0;
}
.source-guide a {
  color: var(--vp-c-brand-1);
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
.radar-view {
  margin: 0;
}
.external-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}
.external-header h2 {
  border: 0;
  margin: 8px 0 12px;
  font-size: 25px;
  line-height: 1.25;
}
.external-header p {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.external-header .view-label {
  font-size: 12px;
  color: var(--vp-c-brand-1);
}
.external-header a {
  white-space: nowrap;
  color: var(--vp-c-brand-1);
  font-size: 14px;
}
.frame-toolbar {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-divider);
  border-bottom: 0;
  border-radius: 12px 12px 0 0;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.frame-toolbar button {
  white-space: nowrap;
  color: var(--vp-c-brand-1);
}
iframe {
  display: block;
  width: 100%;
  height: 78vh;
  min-height: 640px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0 0 12px 12px;
  background: white;
}
@media (max-width: 1000px) {
  .resource-portal {
    padding: 30px 24px 56px;
  }
  .portal-heading h1 span {
    display: block;
    margin: 7px 0 0;
  }
  .portal-workspace {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .portal-switcher {
    position: static;
    padding: 0;
  }
  .portal-label,
  .source-guide,
  .source-mark,
  .source-label small {
    display: none;
  }
  .portal-tabs {
    flex-direction: row;
    overflow-x: auto;
    padding-bottom: 5px;
    gap: 6px;
    scrollbar-width: none;
  }
  .portal-tabs::-webkit-scrollbar {
    display: none;
  }
  .portal-tabs button {
    flex-shrink: 0;
    padding: 12px 15px;
    background: var(--vp-c-bg-soft);
  }
}
@media (max-width: 640px) {
  .resource-portal {
    padding: 24px 16px 44px;
  }
  .portal-heading {
    gap: 12px;
    padding-bottom: 22px;
    align-items: flex-start;
  }
  .portal-heading h1 {
    font-size: 28px;
  }
  .portal-heading h1 span {
    display: none;
  }
  .portal-heading p {
    font-size: 12px;
    max-width: 24ch;
    line-height: 1.7;
  }
  .focus-toggle {
    padding: 8px 11px;
    font-size: 12px;
  }
  .portal-content {
    padding: 20px 16px;
    border-radius: 12px;
  }
  .radar-view {
    padding: 0;
  }
  .external-header {
    align-items: flex-start;
    gap: 12px;
  }
  .external-header h2 {
    font-size: 24px;
  }
  .external-header a {
    font-size: 12px;
  }
  iframe {
    min-height: 580px;
    height: 75vh;
  }
}
</style>

<style>
.ai-resources-layout {
  background: var(--vp-c-bg-alt);
}
html.ai-resources-active .snow,
html.ai-resources-active #oml2d-stage,
html.ai-resources-active #oml2d-statusBar,
html.ai-resources-active #oml2d-tips,
html.ai-resources-active #oml2d-menus {
  display: none !important;
}
.resource-portal button,
.resource-portal input,
.resource-portal select {
  font-family: inherit;
}
.resource-portal button {
  cursor: pointer;
}
.resource-portal :is(button, a, summary, input, select):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .resource-portal *,
  .resource-portal *::before,
  .resource-portal *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
</style>
