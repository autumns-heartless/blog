import { defineAsyncComponent, h, watch } from 'vue'
import { useData, EnhanceAppContext } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
/* 引入时间线样式 */
import 'vitepress-markdown-timeline/dist/theme/index.css'

import { createMediumZoomProvider } from './composables/useMediumZoom'
import { afterPageReady } from './utils/pageReady'

import MLayout from './components/MLayout.vue'
import MNavLinks from './components/MNavLinks.vue'
import AuthGuard from './components/AuthGuard.vue'
import BackTop from './components/BackTop.vue'
import ArticleMetadata from './components/ArticleMetadata.vue' // 字数阅读时间
import HomePortal from './components/home-portal/HomePortal.vue'

import './styles/index.scss'

let homePageStyle: HTMLStyleElement | undefined

export default {
  extends: DefaultTheme,
  Layout: () => {
    const props: Record<string, any> = {}
    // 获取 frontmatter
    const { frontmatter } = useData()

    /* 添加自定义 class */
    if (frontmatter.value?.layoutClass) {
      props.class = frontmatter.value.layoutClass
    }

    return h(MLayout, props)
  },
  enhanceApp({ app, router }: EnhanceAppContext) {
    createMediumZoomProvider(app, router)

    app.provide('DEV', process.env.NODE_ENV === 'development')

    const CHUNK_RELOAD_KEY = 'blog:stale-chunk-reload'
    const recoverStaleChunk = (targetHref?: string) => {
      if (typeof window === 'undefined') return false
      const key = targetHref || `${window.location.pathname}${window.location.search}`
      try {
        const raw = sessionStorage.getItem(CHUNK_RELOAD_KEY)
        if (raw) {
          const prev = JSON.parse(raw) as { key?: string; at?: number }
          if (prev.key === key && typeof prev.at === 'number' && Date.now() - prev.at < 30000) {
            return false
          }
        }
        sessionStorage.setItem(CHUNK_RELOAD_KEY, JSON.stringify({ key, at: Date.now() }))
      } catch {
        // ignore storage errors and still reload once
      }
      if (targetHref && targetHref !== window.location.pathname + window.location.search) {
        window.location.assign(targetHref)
      } else {
        window.location.reload()
      }
      return true
    }

    const safeAsync = <T extends () => Promise<any>>(loader: T) =>
      defineAsyncComponent({
        loader: () =>
          loader().catch((err) => {
            const msg = String(err?.message || err || '')
            if (/Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk/i.test(msg)) {
              if (recoverStaleChunk()) return new Promise(() => {})
            }
            throw err
          }),
      })

    // Category headings must exist when VitePress first collects the page outline.
    app.component('MNavLinks', MNavLinks)
    app.component('AuthGuard', AuthGuard)
    app.component(
      'Confetti',
      safeAsync(() => import('./components/Confetti.vue')),
    )
    app.component(
      'Video',
      safeAsync(() => import('./components/Video.vue')),
    )
    app.component(
      'Firework',
      safeAsync(() => import('./components/Firework.vue')),
    )
    app.component(
      'AutoMusic',
      safeAsync(() => import('./components/AutoPlaymusic.vue')),
    )
    app.component('BackTop', BackTop)
    app.component('ArticleMetadata', ArticleMetadata)
    app.component('HomePortal', HomePortal)
    app.component(
      'JiangnanHome',
      safeAsync(() => import('./components/jiangnan-home/JiangnanHome.vue')),
    )
    app.component(
      'WorkReport',
      safeAsync(() => import('./components/work-report/WorkReport.vue')),
    )
    app.component(
      'WorkReportImage',
      safeAsync(() => import('./components/work-report/WorkReportImage.vue')),
    )
    app.component(
      'WorkReportGallery',
      safeAsync(() => import('./components/work-report/WorkReportGallery.vue')),
    )
    app.component(
      'WorkReportPdf',
      safeAsync(() => import('./components/work-report/WorkReportPdf.vue')),
    )
    app.component(
      'Friends',
      safeAsync(() => import('../../other/friends/index.vue')),
    )
    app.component(
      'Tag',
      safeAsync(() => import('./components/Tag.vue')),
    )
    app.component(
      'BorderHover',
      safeAsync(() => import('./components/BorderHover.vue')),
    )
    app.component(
      'WaterFallFlow',
      safeAsync(() => import('./components/WaterFallFlow/index.vue')),
    )
    app.component(
      'Archive',
      safeAsync(() => import('./components/Archive.vue')),
    )

    if (typeof window !== 'undefined') {
      const SCROLL_STORE_KEY = 'blog:route-scroll:'
      const saveCurrentScroll = () => {
        try {
          sessionStorage.setItem(
            `${SCROLL_STORE_KEY}${window.location.pathname}${window.location.search}`,
            String(window.scrollY || 0),
          )
        } catch {
          // ignore restricted storage
        }
      }

      let pendingPopRestore = false
      window.addEventListener('popstate', () => {
        pendingPopRestore = true
      })

      let lastIntendedHref = ''
      window.addEventListener('vite:preloadError', (event) => {
        event.preventDefault()
        if (recoverStaleChunk(lastIntendedHref || undefined)) return
        window.dispatchEvent(
          new CustomEvent('blog:route-error', {
            detail: { message: '页面分包加载失败，请检查网络后重新加载。' },
          }),
        )
      })

      const prevBefore = router.onBeforeRouteChange
      router.onBeforeRouteChange = async (to) => {
        lastIntendedHref = to
        saveCurrentScroll()
        window.dispatchEvent(new Event('blog:route-loading'))
        return prevBefore ? await prevBefore(to) : true
      }

      const prevAfter = router.onAfterRouteChanged
      router.onAfterRouteChanged = (to) => {
        window.dispatchEvent(new Event('blog:route-loaded'))
        if (pendingPopRestore) {
          pendingPopRestore = false
          try {
            const saved = Number(
              sessionStorage.getItem(
                `${SCROLL_STORE_KEY}${window.location.pathname}${window.location.search}`,
              ),
            )
            if (Number.isFinite(saved) && saved > 0) {
              requestAnimationFrame(() => {
                setTimeout(() => {
                  if (Math.abs(window.scrollY - saved) > 40) {
                    window.scrollTo({ top: saved, left: 0, behavior: 'auto' })
                  }
                }, 60)
              })
            }
          } catch {
            // ignore restricted storage
          }
        }
        prevAfter?.(to)
      }

      watch(
        () => router.route.data.relativePath,
        () =>
          updateHomePageStyle(
            router.route.data.frontmatter?.layoutClass !== 'jiangnan-home-layout' &&
              router.route.data.frontmatter?.layoutClass !== 'home-portal-layout' &&
              (/* /vitepress-nav-template/ 是为了兼容 GitHub Pages */
              location.pathname === '/' || location.pathname === '/vitepress-nav-template/'),
          ),
        { immediate: true },
      )
    }

    if (!import.meta.env.SSR) {
      afterPageReady(async () => {
        if (
          window.innerWidth < 960 ||
          router.route.data.frontmatter.focusReading ||
          ['evolution-layout', 'evo-layout', 'inspiration-layout'].includes(
            router.route.data.frontmatter.layoutClass,
          ) ||
          router.route.data.frontmatter.layoutClass === 'jiangnan-home-layout' ||
          router.route.data.frontmatter.layoutClass === 'home-portal-layout'
        )
          return
        try {
          const { loadOml2d } = await import('oh-my-live2d')
          const oml2d = loadOml2d({
            sayHello: false,
            dockedPosition: 'left',
            mobileDisplay: false,
            tips: {
              messageLine: 3,
              copyTips: {
                message: [
                  '你复制了什么内容呢?记得注明出处哦~',
                  '主人，你要有出息了，有人复制你东西了~',
                ],
              },
              idleTips: {
                wordTheDay(wordTheDayData) {
                  return `${wordTheDayData.hitokoto}    by.${wordTheDayData.from}`
                },
              },
            },
            statusBar: {
              loadFailMessage: '',
            },
            menus: {
              items: [
                {
                  id: 'SwitchModel',
                  icon: 'icon-switch',
                  title: '切换模型',
                  onClick(instance): void {
                    instance.loadNextModel()
                  },
                },
              ],
            },
            models: [
              {
                path: `${import.meta.env.BASE_URL}live2d/hijiki/assets/hijiki.model.json`,
                position: [20, 100],
                scale: 0.04,
                motionPreloadStrategy: 'IDLE',
                stageStyle: {
                  width: 300,
                  height: 200,
                },
              },
            ],
          })
          oml2d?.onLoad?.((status: string) => {
            if (status === 'fail') {
              document.getElementById('oml2d-stage')?.remove()
              document.getElementById('oml2d-statusBar')?.remove()
            }
          })
        } catch {
          document.getElementById('oml2d-stage')?.remove()
          document.getElementById('oml2d-statusBar')?.remove()
        }
      })
    }
  },
}

if (typeof window !== 'undefined') {
  // detect browser, add to class for conditional styling
  const browser = navigator.userAgent.toLowerCase()
  if (browser.includes('chrome')) {
    document.documentElement.classList.add('browser-chrome')
  } else if (browser.includes('firefox')) {
    document.documentElement.classList.add('browser-firefox')
  } else if (browser.includes('safari')) {
    document.documentElement.classList.add('browser-safari')
  }
}

if (typeof document !== 'undefined') {
  // 在客户端代码中访问 document 对象
  console.log(document.title)
} else {
  // 在服务器端代码中执行其他操作
  console.log('This is server-side code')
}

// Speed up the rainbow animation on home page
function updateHomePageStyle(value: boolean) {
  if (value) {
    if (homePageStyle) return

    homePageStyle = document.createElement('style')
    homePageStyle.innerHTML = `
    :root {
      animation: rainbow 12s linear infinite;
    }`
    document.body.appendChild(homePageStyle)
  } else {
    if (!homePageStyle) return

    homePageStyle.remove()
    homePageStyle = undefined
  }
}
