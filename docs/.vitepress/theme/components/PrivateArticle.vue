<script setup lang="ts">
import * as Vue from 'vue'
import * as Vitepress from 'vitepress'
import { onMounted, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import SiteAccessGate from './SiteAccessGate.vue'
import { canAccess, ensureSession, siteSession } from '../composables/useSiteSession'

const props = defineProps<{ article: string }>()
const content = shallowRef<any>(null)
const error = ref('')
const loading = ref(false)
let current: HTMLScriptElement | undefined
let style: HTMLStyleElement | undefined
let token = ''
let mounted = false
let generation = 0
let timer: ReturnType<typeof setTimeout> | undefined

type Registry = {
  Vue: typeof Vue
  Vitepress: typeof Vitepress
  callbacks: Map<string, (component: any, css: string) => void>
  accepts: (id: string) => boolean
  receive: (id: string, component: any, css: string) => void
}
function registry(): Registry {
  const host = globalThis as typeof globalThis & { __BLOG_PRIVATE_ARTICLES__?: Registry }
  if (!host.__BLOG_PRIVATE_ARTICLES__) {
    const callbacks = new Map()
    host.__BLOG_PRIVATE_ARTICLES__ = {
      Vue,
      Vitepress,
      callbacks,
      accepts(id) {
        return callbacks.has(id)
      },
      receive(id, component, css) {
        callbacks.get(id)?.(component, css)
      },
    }
  }
  return host.__BLOG_PRIVATE_ARTICLES__
}

function clear() {
  generation++
  if (token) registry().callbacks.delete(token)
  token = ''
  content.value = null
  current?.remove()
  style?.remove()
  current = undefined
  style = undefined
  if (timer) clearTimeout(timer)
  loading.value = false
  error.value = ''
}

function load() {
  clear()
  if (!mounted || !canAccess('private-articles:read')) return
  const revision = siteSession.revision
  token = crypto.randomUUID()
  const ownToken = token
  registry().callbacks.set(ownToken, (component, css) => {
    if (
      !mounted ||
      token !== ownToken ||
      revision !== siteSession.revision ||
      !canAccess('private-articles:read')
    )
      return
    if (timer) clearTimeout(timer)
    registry().callbacks.delete(ownToken)
    style = document.createElement('style')
    style.textContent = css
    document.head.append(style)
    content.value = component
    loading.value = false
  })
  loading.value = true
  current = document.createElement('script')
  const query = new URLSearchParams({ id: props.article, token: ownToken })
  current.src = Vitepress.withBase(`/.netlify/functions/private-article?${query}`)
  current.async = true
  current.onerror = () => {
    if (token !== ownToken) return
    clear()
    error.value = '文章加载失败，请确认登录状态后重试。'
  }
  timer = setTimeout(() => {
    if (token !== ownToken) return
    clear()
    error.value = '文章加载超时，请重试。'
  }, 30000)
  document.head.append(current)
}

watch(
  () => [siteSession.revision, props.article],
  () => {
    if (mounted) load()
  },
  { flush: 'sync' },
)
onMounted(async () => {
  mounted = true
  await ensureSession()
  if (mounted && generation === 0) load()
})
onBeforeUnmount(() => {
  mounted = false
  clear()
})
</script>

<template>
  <SiteAccessGate permission="private-articles:read">
    <p v-if="loading" role="status">正在加载文章…</p>
    <div v-else-if="error" role="alert">
      <p>{{ error }}</p>
      <button type="button" @click="load">重新加载</button>
    </div>
    <component :is="content" v-else-if="content" />
    <div v-else role="status">
      <p>内容尚未就绪，可尝试重新加载。</p>
      <button type="button" @click="load">重新加载</button>
    </div>
  </SiteAccessGate>
</template>
