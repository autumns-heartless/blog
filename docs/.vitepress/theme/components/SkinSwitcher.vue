<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'
import {
  SITE_SKINS,
  activeDisplayName,
  activeDisplaySwatches,
  activePolarity,
  activeShortName,
  applySkin,
  clearCustomPalette,
  skinState,
  togglePolarity,
} from '../composables/useSiteSkin'

defineProps<{ mobile?: boolean }>()

const route = useRoute()
const rootRef = ref<HTMLElement>()
const triggerRef = ref<HTMLButtonElement>()
const open = ref(false)

const lightSkins = computed(() => SITE_SKINS.filter((s) => s.polarity === 'light'))
const darkSkins = computed(() => SITE_SKINS.filter((s) => s.polarity === 'dark'))

function close() {
  open.value = false
}

function toggle() {
  open.value = !open.value
}

function handleOutside(event: PointerEvent) {
  if (!open.value) return
  if (!rootRef.value?.contains(event.target as Node)) close()
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    close()
    triggerRef.value?.focus()
  }
}

async function selectSkin(id: (typeof SITE_SKINS)[number]['id'], event: MouseEvent) {
  await applySkin(id, event)
  close()
}

async function handleQuickToggle(event: MouseEvent) {
  await togglePolarity(event)
}

async function handleResetCustom(event: MouseEvent) {
  await clearCustomPalette(event)
}

watch(() => route.path, close)
onMounted(() => document.addEventListener('pointerdown', handleOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', handleOutside))
</script>

<template>
  <div
    ref="rootRef"
    class="skin-switcher"
    :class="{ 'skin-switcher--mobile': mobile, 'is-open': open }"
    data-pagefind-ignore
    @keydown="handleKeydown"
  >
    <button
      ref="triggerRef"
      type="button"
      class="skin-trigger"
      :aria-expanded="open"
      aria-haspopup="dialog"
      :title="`当前皮肤：${activeDisplayName}（点击切换皮肤）`"
      @click="toggle"
    >
      <span class="skin-dots" aria-hidden="true">
        <i :style="{ backgroundColor: activeDisplaySwatches[0] }"></i>
        <i :style="{ backgroundColor: activeDisplaySwatches[1] }"></i>
        <i :style="{ backgroundColor: activeDisplaySwatches[2] }"></i>
      </span>
      <span class="skin-trigger-label">{{ activeShortName }}</span>
      <svg class="skin-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m4 6 4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <Transition name="skin-pop">
      <div v-if="open" class="skin-panel" role="dialog" aria-label="全站皮肤切换面板">
        <div class="skin-panel-head">
          <div>
            <strong>全站换肤</strong>
            <span>{{ activeDisplayName }}</span>
          </div>
          <button
            type="button"
            class="skin-polarity-btn"
            :title="activePolarity === 'dark' ? '快速切换到浅色皮肤' : '快速切换到暗色皮肤'"
            @click="handleQuickToggle"
          >
            {{ activePolarity === 'dark' ? '☀️ 切浅色' : '🌙 切暗色' }}
          </button>
        </div>

        <div v-if="skinState.customPalette" class="skin-custom-banner">
          <div class="skin-custom-info">
            <span
              class="skin-custom-dot"
              :style="{ backgroundColor: skinState.customPalette.swatches[2] }"
            ></span>
            <div>
              <strong>试穿中 · {{ skinState.customPalette.name }}</strong>
              <small>来自交互灵感馆 12 组色卡</small>
            </div>
          </div>
          <button type="button" class="skin-reset-btn" @click="handleResetCustom">恢复内置</button>
        </div>

        <div class="skin-group">
          <span class="skin-group-label">☀️ 浅色系（日间阅读）</span>
          <div class="skin-grid">
            <button
              v-for="skin in lightSkins"
              :key="skin.id"
              type="button"
              class="skin-card"
              :class="{ 'is-active': !skinState.customPalette && skinState.skinId === skin.id }"
              @click="selectSkin(skin.id, $event)"
            >
              <span class="skin-bar" aria-hidden="true">
                <i :style="{ backgroundColor: skin.swatches[0], flex: 6 }"></i>
                <i :style="{ backgroundColor: skin.swatches[1], flex: 3 }"></i>
                <i :style="{ backgroundColor: skin.swatches[2], flex: 1.5 }"></i>
              </span>
              <strong>{{ skin.name }}</strong>
              <small>{{ skin.tagline }}</small>
            </button>
          </div>
        </div>

        <div class="skin-group">
          <span class="skin-group-label">🌙 暗色系（夜间沉浸）</span>
          <div class="skin-grid">
            <button
              v-for="skin in darkSkins"
              :key="skin.id"
              type="button"
              class="skin-card"
              :class="{ 'is-active': !skinState.customPalette && skinState.skinId === skin.id }"
              @click="selectSkin(skin.id, $event)"
            >
              <span class="skin-bar" aria-hidden="true">
                <i :style="{ backgroundColor: skin.swatches[0], flex: 6 }"></i>
                <i :style="{ backgroundColor: skin.swatches[1], flex: 3 }"></i>
                <i :style="{ backgroundColor: skin.swatches[2], flex: 1.5 }"></i>
              </span>
              <strong>{{ skin.name }}</strong>
              <small>{{ skin.tagline }}</small>
            </button>
          </div>
        </div>

        <div class="skin-panel-foot">
          <span>保留页（烟雨首页 / 书架 / 海洋）维持专属意境</span>
          <a :href="withBase('/ui-lab/')" @click="close">12 色卡试穿 →</a>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.skin-switcher {
  position: relative;
  flex: 0 0 auto;
  margin-left: 10px;
  color: var(--vp-c-text-1);
  font-size: 13px;
}

.skin-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 36px;
  padding: 5px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 9px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, transform 0.16s ease;
}

.skin-trigger:hover,
.skin-switcher.is-open .skin-trigger {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-alt);
}

.skin-trigger:active {
  transform: scale(0.97);
}

.skin-dots {
  display: inline-flex;
  align-items: center;
}

.skin-dots i {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid rgba(127, 127, 127, 0.32);
  margin-left: -3px;
}

.skin-dots i:first-child {
  margin-left: 0;
}

.skin-trigger-label {
  font-size: 12.5px;
  line-height: 1;
}

.skin-chevron {
  width: 12px;
  height: 12px;
  stroke: currentColor;
  stroke-width: 1.7;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.skin-switcher.is-open .skin-chevron {
  transform: rotate(180deg);
}

.skin-panel {
  position: absolute;
  z-index: 40;
  top: calc(100% + 10px);
  right: 0;
  width: 344px;
  padding: 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-elv);
  backdrop-filter: blur(16px);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.22);
}

.skin-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.skin-panel-head strong {
  display: block;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.skin-panel-head span {
  display: block;
  font-size: 11.5px;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.skin-polarity-btn {
  min-height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.skin-polarity-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.skin-custom-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 10px;
  margin-bottom: 10px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.skin-custom-info {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.skin-custom-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex: 0 0 auto;
}

.skin-custom-info strong {
  display: block;
  font-size: 12px;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.skin-custom-info small {
  display: block;
  font-size: 11px;
  color: var(--vp-c-text-2);
}

.skin-reset-btn {
  flex: 0 0 auto;
  min-height: 28px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 11.5px;
  cursor: pointer;
}

.skin-group {
  margin-bottom: 10px;
}

.skin-group-label {
  display: block;
  font-size: 11px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  margin-bottom: 7px;
}

.skin-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
}

.skin-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 8px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
}

.skin-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.skin-card.is-active {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 1px var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.skin-bar {
  display: flex;
  width: 100%;
  height: 14px;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid rgba(127, 127, 127, 0.22);
}

.skin-card strong {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.25;
}

.skin-card small {
  font-size: 10px;
  color: var(--vp-c-text-2);
  line-height: 1.3;
}

.skin-panel-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 9px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 11px;
  color: var(--vp-c-text-2);
}

.skin-panel-foot a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
}

.skin-panel-foot a:hover {
  text-decoration: underline;
}

.skin-pop-enter-active,
.skin-pop-leave-active {
  transition: opacity 0.16s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.skin-pop-enter-from,
.skin-pop-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}

.skin-switcher--mobile {
  margin: 16px 0 0;
}

.skin-switcher--mobile .skin-trigger {
  width: 100%;
  min-height: 44px;
  justify-content: space-between;
  padding: 8px 12px;
}

.skin-switcher--mobile .skin-panel {
  position: static;
  width: 100%;
  margin-top: 8px;
  box-shadow: none;
}

.skin-switcher--mobile .skin-grid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 767px) {
  .skin-switcher:not(.skin-switcher--mobile) {
    display: none;
  }
}

@container blog-nav (max-width: 860px) {
  .skin-trigger-label {
    display: none;
  }
}

.skin-trigger:focus-visible,
.skin-card:focus-visible,
.skin-polarity-btn:focus-visible,
.skin-reset-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .skin-trigger,
  .skin-chevron,
  .skin-card,
  .skin-pop-enter-active,
  .skin-pop-leave-active {
    transition: none !important;
  }
}
</style>
