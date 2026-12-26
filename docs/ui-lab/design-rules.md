---
title: AI 高级感网页执行规范
description: 6 大交互定律、9 种动效原则、9 个上线像素细节与配色排版铁律的可视化交互执行手册。
layout: page
layoutClass: evo-layout
contentKind: page
date: 2026-12-26
robots: noindex
sidebar: false
aside: false
outline: false
comment: false
lastUpdated: false
editLink: false
tags:
  - UI 设计
  - 设计规范
  - 交互灵感馆
---

<script setup>
import { defineAsyncComponent } from 'vue'
import { withBase } from 'vitepress'
import OwnerArea from '../.vitepress/theme/components/evolution/OwnerArea.vue'
import BrandEmblem from '../.vitepress/theme/components/BrandEmblem.vue'

const UiLabDesignRulesDoc = defineAsyncComponent(() => import('./UiLabDesignRulesDoc.vue'))
</script>

<main class="evo-page manual-shell" aria-labelledby="manual-rules-title">
  <header class="manual-public-head">
    <nav class="manual-crumb" aria-label="返回导航">
      <a :href="withBase('/ui-lab/')">← 返回交互灵感馆</a>
      <span>/</span>
      <span>馆藏手册 01</span>
    </nav>
    <div class="manual-badge">
      <BrandEmblem :size="20" />
      <span>交互灵感馆 · 可执行自检规范（供 AI 与站主共用）</span>
    </div>
    <h1 id="manual-rules-title">AI 高级感网页执行规范</h1>
    <p>
      把 40 份 UI、动效与品牌参考源浓缩为 4 章硬底线：6 大交互定律、9 种动效原则、9 个上线像素细节与 60-30-10 配色排版铁律。栏目入口公开可见，完整交互图解与参数实测仅站主登录后展开。
    </p>
    <div class="manual-pill-row" aria-label="章节概览">
      <span>01 · 6 大交互定律 + 热区实测</span>
      <span>02 · 9 种动效原则 + 曲线对照仪</span>
      <span>03 · 9 个上线像素细节微图示</span>
      <span>04 · 60-30-10 配色与排版铁律</span>
    </div>
  </header>

  <OwnerArea>
    <UiLabDesignRulesDoc />
  </OwnerArea>
</main>

<style scoped>
.manual-shell {
  max-width: 1200px;
  padding-top: 36px;
}

.manual-public-head {
  padding-bottom: 24px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--evo-line);
}

.manual-crumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-size: 13px;
  color: var(--evo-muted);
}

.manual-crumb a {
  color: var(--evo-info);
  text-decoration: none;
  font-weight: 500;
}

.manual-crumb a:hover {
  text-decoration: underline;
}

.manual-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--evo-info);
}

.manual-public-head h1 {
  margin: 0;
  font: 500 clamp(30px, 4vw, 46px) / 1.25 var(--evo-serif);
  letter-spacing: 0.02em;
}

.manual-public-head p {
  margin: 12px 0 0;
  max-width: 760px;
  font-size: 15px;
  line-height: 1.85;
  color: var(--evo-muted);
}

.manual-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.manual-pill-row span {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-muted);
  font-size: 12px;
}
</style>
