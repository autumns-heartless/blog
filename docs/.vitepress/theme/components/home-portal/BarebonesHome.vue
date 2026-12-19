<script setup lang="ts">
import { withBase } from 'vitepress'
import { openSiteLogin } from '../../composables/useSiteSession'

const FEATURES = [
  {
    icon: '✳️',
    title: '提示词',
    details: '看懂用途，一键复制，把好用的 AI 提示词收在这里',
    link: '/prompts/',
    linkText: '浏览提示词',
  },
  {
    icon: '📚',
    title: '文章',
    details: '按主题浏览 AI、前端开发、工程实践与工具使用文章',
    link: '/articles/',
    linkText: '浏览文章',
  },
  {
    icon: '🔖',
    title: '我的收藏夹',
    details: '值得留住的文章、工具与灵感',
    link: '/favorites/',
    linkText: '打开收藏夹',
  },
  {
    icon: '🧰',
    title: '装机中心',
    details: '查找装机软件与环境配置',
    link: '/install/',
    linkText: '进入装机中心',
  },
  {
    icon: '🎮',
    title: 'Steam 榜单',
    details: '查看 Steam 游戏在线人数榜单',
    link: '/steam/',
    linkText: '查看榜单',
  },
  {
    icon: '💯',
    title: '秋天没有心，即没有忧愁',
    details: '永远会被技术所折服',
    link: '/me/',
    linkText: '关于我',
  },
]

function handleOpenLogin() {
  openSiteLogin('friend')
}
</script>

<template>
  <div class="bare-home" data-home-mode="barebones">
    <section class="bare-hero">
      <div class="bare-hero__inner">
        <div class="bare-hero__main">
          <h1 class="bare-hero__heading">
            <span class="bare-hero__name">秋天没有心的</span>
            <span class="bare-hero__text">个人博客</span>
          </h1>
          <p class="bare-hero__tagline">所谓秋天没有心，希望所有的前端工程师没有忧愁</p>

          <div class="bare-hero__actions">
            <a class="bare-btn bare-btn--brand" :href="withBase('/articles/')">浏览文章</a>
            <a class="bare-btn bare-btn--alt" :href="withBase('/prompts/')">浏览提示词</a>
          </div>

          <button type="button" class="bare-unlock-hint" @click="handleOpenLogin">
            <span class="bare-unlock-hint__dot" aria-hidden="true"></span>
            <span>登录解锁「烟雨茶室」实景首页</span>
            <span class="bare-unlock-hint__arrow" aria-hidden="true">→</span>
          </button>
        </div>

        <div class="bare-hero__visual">
          <div class="bare-hero__image-wrap">
            <div class="bare-hero__image-bg" aria-hidden="true"></div>
            <img
              class="bare-hero__image"
              :src="withBase('/images/logo-hero.webp')"
              alt="秋天没有心"
              width="256"
              height="256"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="bare-features" aria-label="快捷入口">
      <div class="bare-features__grid">
        <a v-for="item in FEATURES" :key="item.link" class="bare-card" :href="withBase(item.link)">
          <div class="bare-card__icon" aria-hidden="true">{{ item.icon }}</div>
          <h2 class="bare-card__title">{{ item.title }}</h2>
          <p class="bare-card__details">{{ item.details }}</p>
          <span class="bare-card__link">
            {{ item.linkText }}
            <span aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.bare-home {
  width: 100%;
  padding: 0 24px 72px;
  color: var(--vp-c-text-1);
}

.bare-hero {
  max-width: 1152px;
  margin: 0 auto;
  padding: 48px 0 44px;
}

.bare-hero__inner {
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  text-align: center;
  gap: 28px;
}

.bare-hero__main {
  flex: 1 1 0;
  min-width: 0;
}

.bare-hero__heading {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: clamp(32px, 5vw, 52px);
  line-height: 1.18;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.bare-hero__name {
  background: var(--vp-home-hero-name-background, linear-gradient(120deg, #00a98e 20%, #3b82f6));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bare-hero__text {
  color: var(--vp-c-text-1);
}

.bare-hero__tagline {
  margin: 14px 0 0;
  font-size: clamp(16px, 2vw, 20px);
  line-height: 1.6;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.bare-hero__actions {
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.bare-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 20px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid transparent;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.bare-btn--brand {
  background: var(--vp-button-brand-bg, var(--vp-c-brand-3));
  color: var(--vp-button-brand-text, #fff);

  &:hover {
    background: var(--vp-button-brand-hover-bg, var(--vp-c-brand-2));
  }
}

.bare-btn--alt {
  background: var(--vp-button-alt-bg, var(--vp-c-default-soft));
  border-color: var(--vp-button-alt-border, var(--vp-c-divider));
  color: var(--vp-button-alt-text, var(--vp-c-text-1));

  &:hover {
    background: var(--vp-button-alt-hover-bg, var(--vp-c-bg-soft));
    border-color: var(--vp-c-brand-1);
  }
}

.bare-unlock-hint {
  margin-top: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  line-height: 1.4;
  cursor: pointer;
  transition: border-color 0.22s ease, color 0.22s ease, background-color 0.22s ease;

  &:hover {
    border-color: var(--vp-c-brand-1);
    color: var(--vp-c-text-1);
    background: var(--vp-c-default-soft);
  }

  &:focus-visible {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 2px;
  }
}

.bare-unlock-hint__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  box-shadow: 0 0 8px var(--vp-c-brand-1);
  flex-shrink: 0;
}

.bare-unlock-hint__arrow {
  transition: transform 0.2s ease;
}

.bare-unlock-hint:hover .bare-unlock-hint__arrow {
  transform: translateX(3px);
}

.bare-hero__visual {
  flex-shrink: 0;
}

.bare-hero__image-wrap {
  position: relative;
  width: 184px;
  height: 184px;
  display: grid;
  place-items: center;
}

.bare-hero__image-bg {
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 169, 142, 0.24), transparent 72%);
  filter: blur(22px);
}

.bare-hero__image {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 1px solid var(--vp-c-divider);
}

.bare-features {
  max-width: 1152px;
  margin: 0 auto;
}

.bare-features__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

.bare-card {
  display: flex;
  flex-direction: column;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-bg-soft);
  background: var(--vp-c-bg-soft);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.22s ease, background-color 0.22s ease, transform 0.22s ease;

  &:hover {
    border-color: var(--vp-c-brand-1);
    transform: translateY(-2px);
  }
}

.bare-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-bottom: 16px;
  border-radius: 8px;
  background: var(--vp-c-default-soft);
  font-size: 22px;
}

.bare-card__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--vp-c-text-1);
}

.bare-card__details {
  margin: 8px 0 0;
  flex-grow: 1;
  font-size: 14px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.bare-card__link {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

@media (min-width: 640px) {
  .bare-home {
    padding: 0 40px 80px;
  }

  .bare-features__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .bare-hero {
    padding: 64px 0 56px;
  }

  .bare-hero__inner {
    flex-direction: row;
    text-align: left;
    gap: 64px;
  }

  .bare-hero__actions {
    justify-content: flex-start;
  }

  .bare-hero__image-wrap {
    width: 248px;
    height: 248px;
  }

  .bare-features__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
