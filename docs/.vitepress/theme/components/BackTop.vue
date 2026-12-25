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
const scrollRatio = ref(0)
const emits = defineEmits(['click', 'show'])

const ringRadius = 11
const ringCircumference = 2 * Math.PI * ringRadius
const ringOffset = computed(() => ringCircumference * (1 - scrollRatio.value))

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
  const y = window.scrollY || document.documentElement.scrollTop || 0
  scrollTop.value = y
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  scrollRatio.value = Math.min(1, Math.max(0, y / maxScroll))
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
        <span class="m-backtop-ring-wrap" aria-hidden="true">
          <svg class="m-backtop-ring" viewBox="0 0 28 28" fill="none">
            <circle
              cx="14"
              cy="14"
              :r="ringRadius"
              stroke="currentColor"
              stroke-opacity="0.16"
              stroke-width="1.8"
            />
            <circle
              class="m-backtop-ring-progress"
              cx="14"
              cy="14"
              :r="ringRadius"
              stroke="var(--evo-info, var(--vp-c-brand-1))"
              stroke-width="2"
              stroke-linecap="round"
              :stroke-dasharray="ringCircumference"
              :stroke-dashoffset="ringOffset"
              transform="rotate(-90 14 14)"
            />
            <path
              d="M14 18.5V9.8M10.2 13.4L14 9.6l3.8 3.8"
              stroke="currentColor"
              stroke-width="1.85"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle
              class="m-backtop-crest"
              cx="21.5"
              cy="6.5"
              r="1.7"
              fill="var(--evo-accent, var(--vp-c-brand-2))"
            />
          </svg>
        </span>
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

.m-backtop-ring-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
}

.m-backtop-ring {
  width: 26px;
  height: 26px;
}

.m-backtop-ring-progress {
  transition: stroke-dashoffset 0.12s linear;
}

.m-backtop-crest {
  opacity: 0.72;
  transition: opacity 0.2s ease, transform 0.2s ease;
  transform-origin: 21.5px 6.5px;
}

.m-backtop:hover .m-backtop-crest {
  opacity: 1;
  transform: scale(1.2);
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
