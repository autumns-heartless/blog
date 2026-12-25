<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { slugify } from '@mdit-vue/shared'

import { NavLink } from '../types'

const props = defineProps<{
  icon?: NavLink['icon']
  title?: NavLink['title']
  desc?: NavLink['desc']
  badge?: NavLink['badge']
  link: NavLink['link']
  canDownLoad?: NavLink['canDownLoad']
}>()

const formatTitle = computed(() => {
  if (!props.title) {
    return ''
  }
  return slugify(props.title)
})

const svg = computed(() => {
  if (typeof props.icon === 'object') return props.icon.svg
  return ''
})
const imageFailed = ref(false)
watch(
  () => props.icon,
  () => {
    imageFailed.value = false
  },
)
</script>

<template>
  <a
    v-if="link"
    class="m-nav-link"
    data-spotlight
    data-reveal
    :href="link"
    target="_blank"
    rel="noreferrer"
  >
    <article class="box">
      <!-- 下载图标 -->
      <img src="/images/download.svg" class="download-svg" v-if="props.canDownLoad" />
      <div class="box-header">
        <div v-if="svg" class="icon" v-html="svg"></div>
        <div v-else-if="icon && typeof icon === 'string' && !imageFailed" class="icon">
          <img :src="withBase(icon)" alt="" loading="lazy" @error="imageFailed = true" />
        </div>
        <div v-else class="icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v16h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4Z M12 5v16"
            />
          </svg>
        </div>
        <h5 v-if="title" :id="formatTitle" class="title">{{ title }}</h5>
        <span v-if="badge" class="VPBadge info badge">{{ badge }}</span>
      </div>
      <p v-if="desc" class="desc">{{ desc }}</p>
    </article>
  </a>
</template>

<style lang="scss" scoped>
.m-nav-link {
  --m-nav-icon-box-size: 40px;
  --m-nav-icon-size: 24px;
  --m-nav-box-gap: 12px;

  display: block;
  border: 1px solid var(--evo-line, var(--vp-c-divider));
  border-radius: 12px;
  height: 100%;
  text-decoration: inherit;
  background-color: var(--evo-panel, var(--vp-c-bg-alt));
  transition: border-color 0.25s ease, box-shadow 0.28s ease, background-color 0.25s ease;
  &:hover {
    border-color: var(--evo-info, var(--vp-c-brand-1));
    text-decoration: initial;
    .icon {
      transform: scale(1.05);
      background-color: var(--evo-info-soft, var(--vp-c-default-soft));
    }
    .title {
      color: var(--evo-info, var(--vp-c-brand-1));
    }
  }

  .box {
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 1;
    padding: var(--m-nav-box-gap);
    height: 100%;
    color: var(--vp-c-text-1);
    &-header {
      display: flex;
      align-items: center;
    }
  }

  .icon {
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: calc(var(--m-nav-box-gap) - 2px);
    border-radius: 8px;
    width: var(--m-nav-icon-box-size);
    height: var(--m-nav-icon-box-size);
    font-size: var(--m-nav-icon-size);
    background-color: var(--vp-c-default-soft);
    transition: background-color 0.25s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    :deep(svg) {
      width: var(--m-nav-icon-size);
      fill: currentColor;
    }
    :deep(svg[fill='none']) {
      fill: none;
    }
    :deep(img) {
      border-radius: 4px;
      width: var(--m-nav-icon-size);
    }
  }

  .title {
    overflow: hidden;
    flex: 1 1 0;
    min-width: 0;
    white-space: nowrap;
    text-overflow: ellipsis;
    line-height: var(--m-nav-icon-box-size);
    font-size: 16px;
    font-weight: 600;
    transition: color 0.22s ease;
  }

  .desc {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-grow: 1;
    margin: calc(var(--m-nav-box-gap) - 2px) 0 0;
    line-height: 1.5;
    font-size: 12px;
    color: var(--vp-c-text-2);
  }

  .badge {
    flex-shrink: 0;
    margin-left: 8px;
  }

  .VPBadge.info {
    border-color: var(--vp-badge-info-border);
    color: var(--vp-badge-info-text);
    background-color: var(--vp-badge-info-bg);
  }

  .VPBadge {
    display: inline-block;
    // margin-left: 2px;
    border: 1px solid transparent;
    border-radius: 12px;
    padding: 0 10px;
    line-height: 22px;
    font-size: 12px;
    font-weight: 500;
    // transform: translateY(-2px);
  }
}

@media (max-width: 960px) {
  .m-nav-link {
    --m-nav-icon-box-size: 36px;
    --m-nav-icon-size: 20px;
    --m-nav-box-gap: 8px;

    .title {
      font-size: 14px;
    }
  }
}
</style>
