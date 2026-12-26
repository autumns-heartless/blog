<script setup lang="ts">
import NewFont from './NewFont.vue'
import AnimateTitle from './AnimateTitle.vue'
import Notice from './Notice.vue'

import { useData, useRoute, withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import {
  computed,
  defineAsyncComponent,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  watch,
} from 'vue'

import { usePageId } from '../composables'

import { ensureSession, siteSession } from '../composables/useSiteSession'
import SiteLoginButton from './SiteLoginButton.vue'
import SkinSwitcher from './SkinSwitcher.vue'
import SiteLoginDialog from './SiteLoginDialog.vue'
import BackTop from './BackTop.vue'
import BrandEmblem from './BrandEmblem.vue'
import RouteStatusBar from './RouteStatusBar.vue'
import ReadingProgressBar from './ReadingProgressBar.vue'
import { mountGlobalSurfaceMotion } from '../composables/useSurfaceMotion'
import { mountGlobalElasticTabs } from '../composables/useElasticTabs'
import { initSiteSkin } from '../composables/useSiteSkin'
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

function syncLocalOutlineA11y() {
  const btn = document.querySelector<HTMLButtonElement>('.VPLocalNavOutlineDropdown > button')
  if (!btn) return
  const isOpen = btn.classList.contains('open')
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
  if (!isOpen) return

  const headings = Array.from(
    document.querySelectorAll<HTMLElement>('.vp-doc h2[id], .vp-doc h3[id], .vp-doc h4[id]'),
  )
  let activeId = ''
  const threshold = 130
  for (const h of headings) {
    if (h.getBoundingClientRect().top <= threshold) {
      activeId = h.id
    } else {
      break
    }
  }
  if (!activeId && headings.length) activeId = headings[0].id
  const links = document.querySelectorAll<HTMLAnchorElement>(
    '.VPLocalNavOutlineDropdown .outline-link',
  )
  links.forEach((link) => {
    const hash = decodeURIComponent((link.getAttribute('href') || '').replace(/^#/, ''))
    const active = Boolean(activeId && hash === activeId)
    link.classList.toggle('active', active)
    if (active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}

function closeMobileSidebar() {
  const backdrop = document.querySelector<HTMLElement>('.VPBackdrop')
  if (backdrop) {
    backdrop.click()
    return
  }
  const menuBtn = document.querySelector<HTMLButtonElement>('.VPLocalNav .menu')
  if (menuBtn?.getAttribute('aria-expanded') === 'true') menuBtn.click()
}

function reloadCurrentPage() {
  window.location.reload()
}

function goHistoryBack() {
  if (window.history.length > 1) window.history.back()
  else window.location.href = withBase('/')
}

let outlineObserver: MutationObserver | undefined
let surfaceMotion: ReturnType<typeof mountGlobalSurfaceMotion> | undefined
let elasticTabs: ReturnType<typeof mountGlobalElasticTabs> | undefined
let pageEnterTimer = 0
let hasMountedRoute = false

function triggerPageEnterTransition() {
  if (typeof window === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  if (
    frontmatter.value?.layoutClass === 'home-portal-layout' ||
    frontmatter.value?.layoutClass === 'jiangnan-home-layout'
  )
    return
  const content = document.querySelector<HTMLElement>('.VPContent')
  if (!content) return
  window.clearTimeout(pageEnterTimer)
  content.classList.remove('blog-page-entering')
  void content.offsetWidth
  content.classList.add('blog-page-entering')
  pageEnterTimer = window.setTimeout(() => {
    content.classList.remove('blog-page-entering')
  }, 280)
}

onMounted(() => {
  initSiteSkin(isDark)
  void ensureSession()
  nextTick(syncLocalOutlineA11y)
  window.addEventListener('scroll', syncLocalOutlineA11y, { passive: true })
  outlineObserver = new MutationObserver(() => syncLocalOutlineA11y())
  outlineObserver.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['class'],
  })
  surfaceMotion = mountGlobalSurfaceMotion()
  elasticTabs = mountGlobalElasticTabs()
  hasMountedRoute = true
})

onBeforeUnmount(() => {
  window.clearTimeout(pageEnterTimer)
  window.removeEventListener('scroll', syncLocalOutlineA11y)
  outlineObserver?.disconnect()
  surfaceMotion?.destroy()
  elasticTabs?.destroy()
})

watch(
  () => route.path,
  () => {
    void nextTick(() => {
      syncLocalOutlineA11y()
      surfaceMotion?.refresh()
      elasticTabs?.refresh()
      if (hasMountedRoute) triggerPageEnterTransition()
    })
  },
)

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

  document.documentElement.classList.add('theme-transitioning')
  try {
    // @ts-ignore
    const transition = document.startViewTransition(async () => {
      isDark.value = !isDark.value
      await nextTick()
    })
    await transition.ready

    document.documentElement.animate(
      { clipPath: isDark.value ? clipPath.reverse() : clipPath },
      {
        duration: 280,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        pseudoElement: `::view-transition-${isDark.value ? 'old' : 'new'}(root)`,
      },
    )
    await transition.finished
  } finally {
    document.documentElement.classList.remove('theme-transitioning')
  }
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
            !/\/me\/?(?:index\.html)?$/.test(route.path) &&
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
      <ClientOnly>
        <ReadingProgressBar />
        <RouteStatusBar />
        <SiteLoginDialog />
      </ClientOnly>
    </template>

    <template #sidebar-nav-before>
      <div class="mobile-sidebar-header">
        <span>目录导航</span>
        <button
          type="button"
          class="mobile-sidebar-close"
          aria-label="关闭侧边栏"
          @click="closeMobileSidebar"
        >
          关闭 ×
        </button>
      </div>
    </template>

    <template #nav-bar-title-after>
      <MNavVisitor />
    </template>

    <template #nav-bar-content-after>
      <SkinSwitcher />
      <SiteLoginButton />
    </template>
    <template #nav-screen-content-after>
      <SkinSwitcher mobile />
      <SiteLoginButton mobile />
    </template>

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
      <MDocFooter />
    </template>

    <template #layout-bottom>
      <ClientOnly>
        <AutoMusic
          v-show="
            !frontmatter.focusReading &&
            frontmatter.layoutClass !== 'jiangnan-home-layout' &&
            frontmatter.layoutClass !== 'inspiration-layout' &&
            !(
              frontmatter.layoutClass === 'home-portal-layout' &&
              siteSession.status === 'authenticated'
            )
          "
        />
        <BackTop />
      </ClientOnly>
    </template>

    <template #not-found>
      <div class="blog-not-found" role="alert">
        <BrandEmblem :size="40" class="blog-not-found__emblem" />
        <p class="blog-not-found__code">404</p>
        <h1>页面暂时无法打开</h1>
        <p class="blog-not-found__desc">
          可能是网络波动导致页面资源加载中断，或该地址已迁移。你可以尝试重新加载，或返回刚才的页面。
        </p>
        <div class="blog-not-found__actions">
          <button
            type="button"
            class="blog-not-found__btn blog-not-found__btn--primary"
            @click="reloadCurrentPage"
          >
            重新加载
          </button>
          <button type="button" class="blog-not-found__btn" @click="goHistoryBack">
            返回上一页
          </button>
          <a class="blog-not-found__btn" :href="withBase('/articles/')">文章书架</a>
          <a class="blog-not-found__btn" :href="withBase('/')">回到首页</a>
        </div>
      </div>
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

.mobile-sidebar-header {
  display: none;
}

@media (max-width: 959px) {
  .mobile-sidebar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 0 12px;
    margin-bottom: 12px;
    border-bottom: 1px solid var(--vp-c-divider);
    font-size: 13px;
    font-weight: 600;
    color: var(--vp-c-text-2);
  }

  .mobile-sidebar-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
    padding: 0 12px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 8px;
    background: var(--vp-c-bg-soft);
    color: var(--vp-c-text-1);
    font-size: 13px;
    cursor: pointer;
  }
}

.blog-not-found {
  max-width: 560px;
  margin: 0 auto;
  padding: 72px 24px 96px;
  text-align: center;
}

.blog-not-found__code {
  margin: 0 0 8px;
  font-size: 56px;
  font-weight: 700;
  line-height: 1;
  color: var(--vp-c-brand-1);
}

.blog-not-found h1 {
  margin: 0 0 14px;
  font-size: 24px;
  font-weight: 600;
}

.blog-not-found__desc {
  margin: 0 0 28px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.blog-not-found__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.blog-not-found__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 18px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}

.blog-not-found__btn--primary {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  font-weight: 600;
}
</style>
