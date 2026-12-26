---
title: 40 源 UI / 交互 / 动效全档案与点菜词典
description: 整合 7 篇公众号、30 条抖音作品、2 条小红书笔记与 Elpis 官网的 40 源学习全档案、46 词点菜词典、12 组可试穿 Hex 色卡与 32 标杆站。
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
  - 交互动效
  - 交互灵感馆
---

<script setup>
import { defineAsyncComponent } from 'vue'
import { withBase } from 'vitepress'
import OwnerArea from '../.vitepress/theme/components/evolution/OwnerArea.vue'
import BrandEmblem from '../.vitepress/theme/components/BrandEmblem.vue'

const UiLabPlaybookDoc = defineAsyncComponent(() => import('./UiLabPlaybookDoc.vue'))
</script>

<main class="evo-page manual-shell" aria-labelledby="manual-playbook-title">
  <header class="manual-public-head">
    <nav class="manual-crumb" aria-label="返回导航">
      <a :href="withBase('/ui-lab/')">← 返回交互灵感馆</a>
      <span>/</span>
      <span>馆藏手册 02</span>
    </nav>
    <div class="manual-badge">
      <BrandEmblem :size="20" />
      <span>交互灵感馆 · 40 源深度学习总档案</span>
    </div>
    <h1 id="manual-playbook-title">40 源 UI / 交互 / 动效全档案与点菜词典</h1>
    <p>
      完整收录 7 篇公众号、30 条抖音作品（含 Leo 边减边设计 21 条专题）、2 条小红书笔记与 Elpis 官网的去水精华。内置 46 词可搜索点菜词典、12 组可一键全站试穿的 Hex 色卡与 32 个高审美标杆站。栏目入口公开可见，完整交互档案仅站主登录后展开。
    </p>
    <div class="manual-pill-row" aria-label="档案结构">
      <span>01 · 5 条底层共识 &amp; 反 AI 味防线</span>
      <span>02 · 46 词可搜索点菜词典</span>
      <span>03 · 12 组可试穿全站色卡</span>
      <span>04 · 博客落地红线与 3 大避坑</span>
      <span>05 · 40 源逐条学习档案</span>
      <span>06 · 32 标杆站 &amp; 灵感站点库</span>
    </div>
  </header>

  <OwnerArea>
    <UiLabPlaybookDoc />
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
  max-width: 780px;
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
