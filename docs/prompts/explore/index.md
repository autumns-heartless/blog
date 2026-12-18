---
title: 提示词广场
description: 自动同步 prompts.chat 公开提示词、技能与其他社区资源，分页查找，按需读取原文和中文整理；与个人精选独立浏览。
layout: page
sidebar: false
aside: false
outline: false
comment: false
lastUpdated: false
editLink: false
tags:
  - AI
  - 提示词
  - 社区资源
---

<script setup>
import SiteAccessGate from '../../.vitepress/theme/components/SiteAccessGate.vue'
import PromptSquare from '../PromptSquare.vue'
</script>

<SiteAccessGate permission="prompts:read">
  <PromptSquare />
</SiteAccessGate>
