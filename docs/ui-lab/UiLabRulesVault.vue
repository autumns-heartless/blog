<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { LAB_BENCHMARK_SITES, LAB_COLOR_PALETTES } from './lab-catalog'
import UiLabBeforeAfterLab from './UiLabBeforeAfterLab.vue'
import {
  applyCustomPalette,
  clearCustomPalette,
  skinState,
} from '../.vitepress/theme/composables/useSiteSkin'

const activePaletteId = ref(LAB_COLOR_PALETTES[0].id)
const activePalette = computed(
  () => LAB_COLOR_PALETTES.find((p) => p.id === activePaletteId.value) || LAB_COLOR_PALETTES[0],
)

const copiedHex = ref('')
let hexTimer = 0

async function copyHex(hex: string) {
  try {
    await navigator.clipboard?.writeText(hex)
  } catch {
    // ignore clipboard fallback
  }
  copiedHex.value = hex
  window.clearTimeout(hexTimer)
  hexTimer = window.setTimeout(() => {
    copiedHex.value = ''
  }, 1400)
}

function isLightHex(hex: string) {
  const clean = hex.replace('#', '')
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 155
}

const siteTab = ref<'brand' | 'awwwards'>('brand')
const currentSites = computed(() =>
  LAB_BENCHMARK_SITES.filter((site) => site.category === siteTab.value),
)

const isTryingActivePalette = computed(() => skinState.customPalette?.id === activePalette.value.id)

async function toggleTryActivePalette(event: MouseEvent) {
  const pal = activePalette.value
  if (isTryingActivePalette.value) {
    await clearCustomPalette(event)
    return
  }
  await applyCustomPalette(
    {
      id: pal.id,
      name: pal.name,
      group: pal.group,
      swatches: [pal.swatches[0].hex, pal.swatches[1].hex, pal.swatches[2].hex],
    },
    event,
  )
}

onBeforeUnmount(() => {
  window.clearTimeout(hexTimer)
})
</script>

<template>
  <section id="act-6" class="vault-act">
    <header class="vault-head">
      <span class="vault-num">ACT 06</span>
      <h2>设计法则、12 组交互色卡墙与 32 标杆站</h2>
      <p>
        所有非动效类审美资产（奢侈品牌 60-30-10 色卡、6 大交互定律、9 种动效原则、9 个上线像素细节与
        32 个顶配标杆站）全部沉淀于此，且已同步写入 AI 强制自检规则库。
      </p>
    </header>

    <!-- A. 12 Interactive Color Palettes + 60-30-10 Live Preview -->
    <div class="vault-block" data-reveal>
      <div class="block-head">
        <div>
          <h3>一、奢侈品牌 60-30-10 高阶试色墙（12 组完整 Hex）</h3>
          <p>点任意一组色卡，右侧迷你网页立刻套色预览；点任意色块即可一键复制 Hex。</p>
        </div>
        <span class="block-tag">主色 60% · 辅色 30% · 跳色 10%</span>
      </div>

      <div class="palette-layout">
        <div class="palette-grid" role="listbox" aria-label="12 组高阶网站配色">
          <button
            v-for="item in LAB_COLOR_PALETTES"
            :key="item.id"
            type="button"
            role="option"
            class="palette-chip"
            :class="{ 'is-active': activePalette.id === item.id }"
            :aria-selected="activePalette.id === item.id"
            @click="activePaletteId = item.id"
          >
            <span class="palette-bars" aria-hidden="true">
              <i :style="{ backgroundColor: item.swatches[0].hex, flex: 6 }"></i>
              <i :style="{ backgroundColor: item.swatches[1].hex, flex: 3 }"></i>
              <i :style="{ backgroundColor: item.swatches[2].hex, flex: 1 }"></i>
            </span>
            <strong>{{ item.name }}</strong>
            <small>{{ item.group }}</small>
          </button>
        </div>

        <aside class="palette-stage">
          <div
            class="mock-site"
            :style="{
              backgroundColor: activePalette.swatches[0].hex,
              color: isLightHex(activePalette.swatches[0].hex) ? '#181512' : '#f7f4ee',
              borderColor: activePalette.swatches[1].hex,
            }"
          >
            <div class="mock-nav">
              <span>秋天没有心</span>
              <span :style="{ color: activePalette.swatches[1].hex }">60 · 30 · 10 试色</span>
            </div>
            <div
              class="mock-card"
              :style="{
                backgroundColor: activePalette.swatches[1].hex,
                color: isLightHex(activePalette.swatches[1].hex) ? '#181512' : '#f7f4ee',
              }"
            >
              <small>{{ activePalette.group }}</small>
              <h4>{{ activePalette.name }}</h4>
              <p>{{ activePalette.rule }}</p>
              <span
                class="mock-cta"
                :style="{
                  backgroundColor: activePalette.swatches[2].hex,
                  color: isLightHex(activePalette.swatches[2].hex) ? '#181512' : '#ffffff',
                }"
              >
                10% 跳色主按钮 →
              </span>
            </div>
          </div>

          <button
            type="button"
            class="try-fullsite-btn"
            :class="{ 'is-active': isTryingActivePalette }"
            @click="toggleTryActivePalette"
          >
            {{
              isTryingActivePalette
                ? '✓ 正在全站试穿此色卡 · 点击恢复内置皮肤'
                : '✨ 将这组色卡一键试穿到整个博客'
            }}
          </button>

          <div class="swatch-copy-row">
            <button
              v-for="sw in activePalette.swatches"
              :key="sw.hex"
              type="button"
              class="swatch-btn"
              @click="copyHex(sw.hex)"
            >
              <i class="swatch-dot" :style="{ backgroundColor: sw.hex }"></i>
              <div>
                <strong>{{ sw.name }}</strong>
                <span>{{ copiedHex === sw.hex ? '已复制 ✓' : `${sw.hex} · ${sw.role}` }}</span>
              </div>
            </button>
          </div>
        </aside>
      </div>
    </div>

    <!-- B. Interactive Before vs After Lab (9 Motion + 9 Pixel + 6 UX + 9 Wordmarks + Poster) -->
    <UiLabBeforeAfterLab />

    <!-- C. 32 Benchmark Sites -->
    <div class="vault-block" data-reveal>
      <div class="block-head">
        <div>
          <h3>三、32 个顶配审美标杆站清单</h3>
          <p>
            {{
              siteTab === 'brand'
                ? '共同点：首屏一张大图，Logo 小而克制，全站颜色不超过三种，文案极少。'
                : '共同点：Awwwards SOTD 获奖站，画面宏大、字数克制、一屏只讲一件事。'
            }}
          </p>
        </div>
        <div class="vault-tabs" data-elastic-tabs="pill" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="siteTab === 'brand'"
            @click="siteTab = 'brand'"
          >
            16 个显贵品牌官网
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="siteTab === 'awwwards'"
            @click="siteTab = 'awwwards'"
          >
            16 个 Awwwards 获奖站
          </button>
        </div>
      </div>

      <div class="sites-grid">
        <div v-for="site in currentSites" :key="site.category + site.num" class="site-card">
          <span class="site-num">{{ site.num }}</span>
          <div>
            <strong>{{ site.name }}</strong>
            <p>{{ site.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.vault-act {
  position: relative;
  z-index: 1;
  scroll-margin-top: 136px;
  margin-bottom: 40px;
}

.vault-head {
  margin-bottom: 24px;
}

.vault-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--evo-info);
  margin-bottom: 6px;
}

.vault-head h2 {
  margin: 0;
  font: 500 clamp(24px, 3vw, 32px) / 1.3 var(--evo-serif);
  border: 0;
  padding: 0;
}

.vault-head p {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--evo-muted);
  line-height: 1.75;
}

.vault-block {
  border: 1px solid var(--evo-line);
  border-radius: 16px;
  background: var(--evo-panel);
  padding: 22px;
  margin-bottom: 22px;
}

.block-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.block-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.block-head p {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--evo-muted);
}

.block-tag {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
  border: 1px solid var(--evo-line);
}

.vault-tabs {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
}

.vault-tabs button {
  min-height: 36px;
  padding: 6px 12px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--evo-muted);
  font-size: 12.5px;
  font-weight: 500;
  border-radius: 7px;
  cursor: pointer;
}

.vault-tabs button[aria-selected='true'] {
  color: var(--evo-info);
  font-weight: 600;
}

/* Color Palettes */
.palette-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 18px;
  align-items: start;
}

.palette-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.palette-chip {
  text-align: left;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 5px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.palette-chip:hover,
.palette-chip.is-active {
  border-color: var(--evo-info);
  transform: translateY(-2px);
}

.palette-bars {
  display: flex;
  height: 22px;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid rgba(128, 128, 128, 0.2);
}

.palette-chip strong {
  font-size: 12.5px;
  line-height: 1.35;
}

.palette-chip small {
  font-size: 11px;
  color: var(--evo-muted);
}

.palette-stage {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.mock-site {
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  padding: 16px;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.mock-nav {
  display: flex;
  justify-content: space-between;
  font-size: 11.5px;
  font-weight: 600;
  margin-bottom: 14px;
  opacity: 0.88;
}

.mock-card {
  border-radius: 10px;
  padding: 18px;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.mock-card small {
  font-size: 11px;
  opacity: 0.78;
}

.mock-card h4 {
  margin: 4px 0 6px;
  font: 600 18px/1.3 var(--evo-serif);
}

.mock-card p {
  margin: 0 0 14px;
  font-size: 12.5px;
  opacity: 0.86;
}

.mock-cta {
  display: inline-block;
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
}

.swatch-copy-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.swatch-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.swatch-btn:hover {
  border-color: var(--evo-info);
}

.swatch-dot {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  flex: none;
  border: 1px solid rgba(128, 128, 128, 0.25);
}

.swatch-btn strong {
  display: block;
  font-size: 12px;
}

.swatch-btn span {
  display: block;
  font-family: ui-monospace, monospace;
  font-size: 10.5px;
  color: var(--evo-muted);
}

/* Rules Grid */
.rules-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.rule-card {
  padding: 14px 16px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
}

.rule-top {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.rule-num {
  font-family: ui-monospace, monospace;
  font-size: 11.5px;
  color: var(--evo-info);
}

.rule-top strong {
  font-size: 14px;
}

.rule-top small {
  font-size: 11px;
  color: var(--evo-muted);
}

.rule-card p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--evo-muted);
}

/* Sites Grid */
.sites-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.site-card {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
}

.site-num {
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: var(--evo-info);
  margin-top: 2px;
}

.site-card strong {
  display: block;
  font-size: 13.5px;
}

.site-card p {
  margin: 3px 0 0;
  font-size: 11.5px;
  color: var(--evo-muted);
  line-height: 1.5;
}

.try-fullsite-btn {
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 11px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease;
}

.try-fullsite-btn:hover {
  border-color: var(--evo-accent);
  color: var(--evo-accent);
}

.try-fullsite-btn.is-active {
  border-color: var(--evo-accent);
  background: var(--evo-accent);
  color: var(--evo-accent-ink, #ffffff);
}

@media (max-width: 960px) {
  .palette-layout,
  .rules-grid {
    grid-template-columns: 1fr;
  }
  .sites-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .palette-grid,
  .swatch-copy-row,
  .sites-grid {
    grid-template-columns: 1fr;
  }
}
</style>
