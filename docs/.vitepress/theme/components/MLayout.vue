<script setup lang="ts">
import NewFont from './NewFont.vue'
import AnimateTitle from './AnimateTitle.vue'
import Notice from './Notice.vue'

import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { computed, defineAsyncComponent, nextTick, onMounted, provide } from 'vue'

import { usePageId } from '../composables'

import { ensureSession, siteSession } from '../composables/useSiteSession'
import SiteLoginButton from './SiteLoginButton.vue'
import SiteLoginDialog from './SiteLoginDialog.vue'
import { preservesExistingTheme } from './evolution/theme-scope.mjs'

import MNavVisitor from './MNavVisitor.vue'
import MDocFooter from './MDocFooter.vue'
import HypothesisAnnotations from './HypothesisAnnotations.vue'

const Giscus = defineAsyncComponent(() => import('@giscus/vue'))

const { Layout } = DefaultTheme
const { isDark, theme, frontmatter } = useData()
const pageId = usePageId()
const route = useRoute()
// These experiences retain their own visual system and all existing behavior.
const useEvolutionTheme = computed(
  () =>
    !preservesExistingTheme(
      route.path,
      frontmatter.value.layoutClass,
      siteSession.status === 'authenticated',
    ),
)

const { comment } = theme.value
onMounted(() => void ensureSession())

const snowDots = Array.from({ length: 48 }, (_, index) => {
  const seed = (index * 37 + 13) % 97
  return {
    '--snow-x': `${((seed * 1.03) % 98).toFixed(1)}vw`,
    '--snow-drift': `${((seed % 11) - 5).toFixed(1)}vw`,
    '--snow-scale': `${(0.32 + (seed % 7) * 0.1).toFixed(2)}`,
    '--snow-op': `${(0.28 + (seed % 6) * 0.11).toFixed(2)}`,
    '--snow-dur': `${13 + (seed % 15)}s`,
    '--snow-delay': `-${seed % 19}s`,
  }
})

const enableTransitions = () =>
  'startViewTransition' in document &&
  window.matchMedia('(prefers-reduced-motion: no-preference)').matches

provide('toggle-appearance', async ({ clientX: x, clientY: y }: MouseEvent) => {
  if (!enableTransitions()) {
    isDark.value = !isDark.value
    return
  }

  const clipPath = [
    `circle(0px at ${x}px ${y}px)`,
    `circle(${Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    )}px at ${x}px ${y}px)`,
  ]

  // @ts-ignore
  await document.startViewTransition(async () => {
    isDark.value = !isDark.value
    await nextTick()
  }).ready

  document.documentElement.animate(
    { clipPath: isDark.value ? clipPath.reverse() : clipPath },
    {
      duration: 300,
      easing: 'ease-in',
      pseudoElement: `::view-transition-${isDark.value ? 'old' : 'new'}(root)`,
    },
  )
})
</script>

<template>
  <Layout v-bind="$attrs" :class="{ 'evo-theme': useEvolutionTheme }">
    <!--
      相关插槽
      https://vitepress.dev/zh/guide/extending-default-theme#layout-slots
      https://github.com/vuejs/vitepress/blob/main/src/client/theme-default/Layout.vue
    -->

    <template #layout-top>
      <ClientOnly>
        <!-- 在布局下方添加 雪花特效 -->
        <div
          class="snow"
          v-if="
            theme.website?.showSnow &&
            !useEvolutionTheme &&
            isDark &&
            frontmatter.layoutClass !== 'inspiration-layout' &&
            frontmatter.layoutClass !== 'jiangnan-home-layout' &&
            frontmatter.layoutClass !== 'home-portal-layout'
          "
        >
          <div v-for="(style, index) in snowDots" :key="index" class="dot" :style="style"></div>
        </div>
        <!-- <Lantern /> -->
      </ClientOnly>
      <Notice />
      <ClientOnly><SiteLoginDialog /></ClientOnly>
    </template>

    <template #nav-bar-title-after>
      <MNavVisitor />
    </template>

    <template #nav-bar-content-after><SiteLoginButton /></template>
    <template #nav-screen-content-after><SiteLoginButton mobile /></template>

    <template #home-hero-info>
      <!-- 渐变色标题 -->
      <!-- <AnimateTitle /> -->
      <!-- 打字机效果 -->
      <NewFont />
    </template>

    <template v-if="frontmatter.layoutClass === 'symbiosis-layout'" #aside-top>
      <div id="journal-outline" data-pagefind-ignore></div>
    </template>

    <template v-if="frontmatter.annotations" #doc-before>
      <ClientOnly>
        <HypothesisAnnotations />
      </ClientOnly>
    </template>

    <template v-if="comment && frontmatter.comment !== false" #doc-footer-before>
      <!-- 评论 -->
      <div class="doc-comments">
        <Giscus
          id="comments"
          mapping="specific"
          :term="pageId"
          strict="1"
          reactionsEnabled="1"
          emitMetadata="0"
          inputPosition="top"
          :theme="isDark ? 'dark' : 'light'"
          lang="zh-CN"
          loading="lazy"
          v-bind="{ ...comment }"
        />
      </div>
    </template>

    <template #doc-after>
      <AutoMusic v-if="!frontmatter.focusReading" />
      <MDocFooter />
    </template>
  </Layout>
</template>

<style>
.prev-next.prev-next {
  border-top: none;
}

.doc-comments {
  margin-top: 24px;
  margin-bottom: 48px;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 24px;
}
</style>
