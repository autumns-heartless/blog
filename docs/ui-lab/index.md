---
title: 交互灵感馆
description: 收录并复刻 39 个高审美 UI、动效、配色与交互参考源，在一页内以宣纸鎏金与黑漆鎏金双主题沉浸体验。
layout: page
layoutClass: evo-layout
contentKind: page
date: 2026-12-26
sidebar: false
aside: false
outline: false
comment: false
lastUpdated: false
editLink: false
tags:
  - UI 设计
  - 交互动效
  - 灵感专栏
---

<script setup>
import { defineAsyncComponent } from 'vue'
import OwnerArea from '../.vitepress/theme/components/evolution/OwnerArea.vue'
import BrandEmblem from '../.vitepress/theme/components/BrandEmblem.vue'

const UiLabShowcase = defineAsyncComponent(() => import('./UiLabShowcase.vue'))
</script>

<main class="evo-page ui-lab-shell" aria-labelledby="ui-lab-title">
  <header class="ui-lab-public-head">
    <div class="ui-lab-public-badge">
      <BrandEmblem :size="24" />
      <span>专属专栏 · UI 与动效实景陈列馆</span>
    </div>
    <h1 id="ui-lab-title">交互灵感馆</h1>
    <p>
      把平时收藏的 40 份高审美 UI、交互、配色与微动效灵感去水拆解、零遗漏实装为「宣纸鎏金 / 黑漆鎏金」双主题实景展览。栏目对所有人可见，完整 46 项实景特效、33 组改前改后可视化对照、12 组 Hex 试色墙与 32 标杆站仅站主登录后展开。
    </p>
    <div class="ui-lab-public-acts" aria-label="展厅目录概览">
      <span>01 卡片工艺（8 项）</span>
      <span>02 空间画廊（9 项）</span>
      <span>03 苹果微交互（8 项）</span>
      <span>04 导航与氛围（4 项）</span>
      <span>05 全源补全（17 项）</span>
      <span>06 46 词点菜词典</span>
      <span>07 33 组改前改后对照 + 12 色卡 + 32 标杆站</span>
    </div>
  </header>

  <OwnerArea>
    <UiLabShowcase />
  </OwnerArea>
</main>

<style scoped>
.ui-lab-shell {
  max-width: 1260px;
  padding-top: 40px;
}

.ui-lab-public-head {
  padding-bottom: 28px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--evo-line);
}

.ui-lab-public-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-size: 13px;
  font-weight: 500;
  color: var(--evo-info);
}

.ui-lab-public-head h1 {
  margin: 0;
  font: 500 clamp(34px, 4.4vw, 52px) / 1.25 var(--evo-serif);
  letter-spacing: 0.03em;
}

.ui-lab-public-head p {
  margin: 14px 0 0;
  max-width: 780px;
  font-size: 15px;
  line-height: 1.85;
  color: var(--evo-muted);
}

.ui-lab-public-acts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.ui-lab-public-acts span {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-muted);
  font-size: 12px;
}
</style>
