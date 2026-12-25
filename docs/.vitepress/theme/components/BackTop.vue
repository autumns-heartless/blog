<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vitepress'

interface Props {
  bottom?: number | string
  right?: number | string
  zIndex?: number
  visibilityHeight?: number
}

const props = withDefaults(defineProps<Props>(), {
  bottom: 24,
  right: 20,
  zIndex: 40,
  visibilityHeight: 360,
})

const route = useRoute()
const scrollTop = ref(0)
const emits = defineEmits(['click', 'show'])

const bottomPosition = computed(() =>
  typeof props.bottom === 'number' ? `${props.bottom}px` : props.bottom,
)
const rightPosition = computed(() =>
  typeof props.right === 'number' ? `${props.right}px` : props.right,
)

const isHiddenRoute = computed(() => /^\/inspiration(\/|$)/.test(route.path))
const show = computed(() => !isHiddenRoute.value && scrollTop.value >= props.visibilityHeight)

let rafId = 0
function updateScroll() {
  rafId = 0
  scrollTop.value = window.scrollY || document.documentElement.scrollTop || 0
}

function onScroll() {
  if (rafId) return
  rafId = window.requestAnimationFrame(updateScroll)
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) window.cancelAnimationFrame(rafId)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})

function onBackTop() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReduced ? 'auto' : 'smooth',
  })
  emits('click')
}
</script>

<template>
  <Transition name="backtop-fade">
    <button
      v-show="show"
      type="button"
      class="m-backtop"
      aria-label="返回顶部"
      title="返回顶部"
      :style="{
        bottom: bottomPosition,
        right: rightPosition,
        zIndex: zIndex,
      }"
      @click="onBackTop"
    >
      <slot>
        <svg class="m-backtop-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 19V5M6 11l6-6 6 6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span class="m-backtop-label">顶部</span>
      </slot>
    </button>
  </Transition>
</template>

<style lang="scss" scoped>
.backtop-fade-enter-active,
.backtop-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.backtop-fade-enter-from,
.backtop-fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

.m-backtop {
  position: fixed;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 44px;
  min-height: 44px;
  height: 44px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-elv, var(--vp-c-bg-soft));
  color: var(--vp-c-text-1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.16);
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    border-color: var(--vp-c-brand-1);
    color: var(--vp-c-brand-1);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0) scale(0.96);
  }

  &:focus-visible {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 3px;
  }
}

.m-backtop-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.m-backtop-label {
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1;
}

@media (max-width: 640px) {
  .m-backtop {
    width: 44px;
    height: 44px;
    padding: 0;
    bottom: 20px !important;
    right: 16px !important;
  }

  .m-backtop-label {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .backtop-fade-enter-active,
  .backtop-fade-leave-active,
  .m-backtop {
    transition: none;
  }
}
</style>
