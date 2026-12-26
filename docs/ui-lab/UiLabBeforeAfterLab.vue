<script setup lang="ts">
import { computed, ref } from 'vue'

const activeTab = ref<'motion' | 'pixel' | 'ux' | 'type'>('motion')

// Motion Principles replay keys
const motionTick = ref(0)
const activeMotionIdx = ref<number | null>(null)
function replayAllMotion() {
  activeMotionIdx.value = null
  motionTick.value++
}
function replaySingleMotion(idx: number) {
  activeMotionIdx.value = idx
  motionTick.value++
}

// Pixel Details: blur switch toggle
const blurLabelIdx = ref(0)
const blurWords = ['宣纸鎏金 · 白天', '黑漆鎏金 · 夜晚', '江南烟雨 · 茶室']
const isBlurring = ref(false)
let blurTimer = 0
function toggleBlurWord() {
  isBlurring.value = true
  window.clearTimeout(blurTimer)
  blurTimer = window.setTimeout(() => {
    blurLabelIdx.value = (blurLabelIdx.value + 1) % blurWords.length
    isBlurring.value = false
  }, 150)
}

// UX Laws interactive mini demos
const smallHitCount = ref(0)
const bigHitCount = ref(0)
const postelInput = ref('  vue 3   vitepress ')
const postelFormatted = computed(() => postelInput.value.trim().replace(/\s+/g, ' ').toUpperCase())

// Poster / Layout Before vs After refactor toggle
const posterFixed = ref(true)
</script>

<template>
  <div class="ba-wrap" data-reveal>
    <div class="ba-head">
      <div>
        <h3>二、改前 vs 改后实景对照实验室（彻底消灭纯文字概念）</h3>
        <p>
          所有动效原则、上线像素细节、交互定律、字标处理与排版改稿全部做成同屏直观对比，点一点一眼看懂高下。
        </p>
      </div>
      <div class="ba-tabs" data-elastic-tabs="pill" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'motion'"
          @click="activeTab = 'motion'"
        >
          9 种动效原则
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'pixel'"
          @click="activeTab = 'pixel'"
        >
          9 个像素细节
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'ux'"
          @click="activeTab = 'ux'"
        >
          6 大交互定律
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'type'"
          @click="activeTab = 'type'"
        >
          9 种字标 + 改稿对照
        </button>
      </div>
    </div>

    <!-- ==================== TAB 1: 9 MOTION PRINCIPLES ==================== -->
    <div v-if="activeTab === 'motion'" class="ba-section">
      <div class="ba-toolbar">
        <span>
          每张卡左边是 ❌ 无原则生硬版，右边是 ✅ 原则版，点「全部重播」或点击单张卡片对比观察。
        </span>
        <button type="button" class="ba-btn primary" @click="replayAllMotion">
          ↻ 全部重播对比
        </button>
      </div>

      <div :key="motionTick" class="ba-grid-3">
        <!-- 1. Squash & Stretch -->
        <article class="ba-card" @click="replaySingleMotion(1)">
          <header>
            <strong>01 · 挤压拉伸</strong>
            <small>Squash & Stretch</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 生硬</span>
              <i class="m-ball m-squash-bad"></i>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 挤压回弹</span>
              <i class="m-ball m-squash-good"></i>
            </div>
          </div>
        </article>

        <!-- 2. Anticipation -->
        <article class="ba-card" @click="replaySingleMotion(2)">
          <header>
            <strong>02 · 预备动作</strong>
            <small>Anticipation</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 突兀起跳</span>
              <i class="m-pill m-ant-bad"></i>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 先蓄力再弹</span>
              <i class="m-pill m-ant-good"></i>
            </div>
          </div>
        </article>

        <!-- 3. Staging / Focus Guide -->
        <article class="ba-card" @click="replaySingleMotion(3)">
          <header>
            <strong>03 · 焦点引导</strong>
            <small>Staging</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 四处乱亮</span>
              <div class="m-dots">
                <i class="m-blink"></i>
                <i class="m-blink d2"></i>
                <i class="m-blink d3"></i>
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 单焦点滑轨</span>
              <div class="m-rail"><i class="m-rail-bar"></i></div>
            </div>
          </div>
        </article>

        <!-- 4. Follow Through -->
        <article class="ba-card" @click="replaySingleMotion(4)">
          <header>
            <strong>04 · 跟随动作</strong>
            <small>Follow Through</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 死板同停</span>
              <div class="m-follow-card m-f-bad">
                <i></i>
                <span></span>
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 子项慢 60ms</span>
              <div class="m-follow-card m-f-good">
                <i class="f-lag1"></i>
                <span class="f-lag2"></span>
              </div>
            </div>
          </div>
        </article>

        <!-- 5. Ease In & Out -->
        <article class="ba-card" @click="replaySingleMotion(5)">
          <header>
            <strong>05 · 缓入缓出</strong>
            <small>Ease In & Out</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 机械 linear</span>
              <div class="m-track"><i class="m-runner m-lin"></i></div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 柔和 ease-out</span>
              <div class="m-track"><i class="m-runner m-ease"></i></div>
            </div>
          </div>
        </article>

        <!-- 6. Arcs -->
        <article class="ba-card" @click="replaySingleMotion(6)">
          <header>
            <strong>06 · 弧线运动</strong>
            <small>Arcs</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 死板直线</span>
              <i class="m-dot m-arc-bad"></i>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 抛物弧线</span>
              <i class="m-dot m-arc-good"></i>
            </div>
          </div>
        </article>

        <!-- 7. Secondary Action -->
        <article class="ba-card" @click="replaySingleMotion(7)">
          <header>
            <strong>07 · 附属动作</strong>
            <small>Secondary Action</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 干巴变亮</span>
              <span class="m-check m-sec-bad">✓</span>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 外环涟漪呼应</span>
              <span class="m-check m-sec-good">✓</span>
            </div>
          </div>
        </article>

        <!-- 8. Timing -->
        <article class="ba-card" @click="replaySingleMotion(8)">
          <header>
            <strong>08 · 动画时长</strong>
            <small>Timing</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 拖沓 1200ms</span>
              <i class="m-bar m-time-slow"></i>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 利落 220ms</span>
              <i class="m-bar m-time-fast"></i>
            </div>
          </div>
        </article>

        <!-- 9. Exaggeration -->
        <article class="ba-card" @click="replaySingleMotion(9)">
          <header>
            <strong>09 · 夸张反馈</strong>
            <small>Exaggeration</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 无反馈</span>
              <span class="m-star">★</span>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 轻跃回弹</span>
              <span class="m-star m-exag-good">★</span>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- ==================== TAB 2: 9 PIXEL DETAILS ==================== -->
    <div v-else-if="activeTab === 'pixel'" class="ba-section">
      <div class="ba-grid-3">
        <!-- 1. Nested Radius -->
        <article class="ba-card">
          <header>
            <strong>01 · 嵌套圆角</strong>
            <small>内圆角 = 外圆角 − 间距</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 同半径发怪</span>
              <div class="px-nest-o" style="border-radius: 16px; padding: 7px">
                <div class="px-nest-i" style="border-radius: 16px">16/16</div>
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 同心弧线</span>
              <div class="px-nest-o" style="border-radius: 16px; padding: 7px">
                <div class="px-nest-i" style="border-radius: 9px">16/9</div>
              </div>
            </div>
          </div>
        </article>

        <!-- 2. Translucent Border -->
        <article class="ba-card">
          <header>
            <strong>02 · 透明描边</strong>
            <small>rgba 融底不发脏</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 死灰实线</span>
              <div class="px-border-demo" style="border: 2px solid #777">Solid #777</div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 透明细边</span>
              <div
                class="px-border-demo"
                style="border: 1px solid color-mix(in srgb, var(--evo-info) 38%, transparent)"
              >
                RGBA Hairline
              </div>
            </div>
          </div>
        </article>

        <!-- 3. Soft Gradient -->
        <article class="ba-card">
          <header>
            <strong>03 · 色彩渐变</strong>
            <small>邻近柔光 vs 硬紫蓝</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 廉价跨色</span>
              <div class="px-grad" style="background: linear-gradient(135deg, #6366f1, #ec4899)">
                AI 模板感
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 同色微光</span>
              <div
                class="px-grad"
                style="
                  background: linear-gradient(135deg, #2a2117, #14110e);
                  border: 1px solid rgba(217, 182, 117, 0.35);
                  color: #e9cfa0;
                "
              >
                温润鎏金
              </div>
            </div>
          </div>
        </article>

        <!-- 4. Icon Stroke Consistency -->
        <article class="ba-card">
          <header>
            <strong>04 · 图标线宽</strong>
            <small>统一 1.75px 圆头</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 粗细杂牌</span>
              <div class="px-icons">
                <svg viewBox="0 0 24 24" stroke-width="0.9"><circle cx="12" cy="12" r="8" /></svg>
                <svg viewBox="0 0 24 24" stroke-width="3.2">
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                </svg>
                <svg viewBox="0 0 24 24" stroke-width="1.3"><path d="M4 12h16M12 4v16" /></svg>
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 统一 1.75px</span>
              <div class="px-icons">
                <svg viewBox="0 0 24 24" stroke-width="1.75"><circle cx="12" cy="12" r="8" /></svg>
                <svg viewBox="0 0 24 24" stroke-width="1.75">
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                </svg>
                <svg viewBox="0 0 24 24" stroke-width="1.75"><path d="M4 12h16M12 4v16" /></svg>
              </div>
            </div>
          </div>
        </article>

        <!-- 5. Edge Fade -->
        <article class="ba-card">
          <header>
            <strong>05 · 边缘渐隐</strong>
            <small>mask-image 暗示可滑</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 刀切生硬</span>
              <div class="px-fade-strip">Vue · VitePress · TS · SCSS · Netlify</div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 左右渐隐</span>
              <div class="px-fade-strip is-masked">Vue · VitePress · TS · SCSS · Netlify</div>
            </div>
          </div>
        </article>

        <!-- 6. Blur Transition -->
        <article class="ba-card">
          <header>
            <strong>06 · 模糊切换</strong>
            <button type="button" class="ba-btn" @click="toggleBlurWord">点我切字</button>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 生硬跳变</span>
              <strong class="px-blur-word">{{ blurWords[blurLabelIdx] }}</strong>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 3px 模糊柔切</span>
              <strong class="px-blur-word is-soft" :class="{ 'is-blur': isBlurring }">
                {{ blurWords[blurLabelIdx] }}
              </strong>
            </div>
          </div>
        </article>

        <!-- 7. Dark Elevation -->
        <article class="ba-card">
          <header>
            <strong>07 · 深色层次</strong>
            <small>越近越亮不靠黑影</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 一片死黑</span>
              <div class="px-dark-bad"><div class="px-dark-bad-in">糊成一团</div></div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 逐级微提亮</span>
              <div class="px-dark-good"><div class="px-dark-good-in">层次清晰</div></div>
            </div>
          </div>
        </article>

        <!-- 8. Multiply Blend -->
        <article class="ba-card">
          <header>
            <strong>08 · 正片叠底</strong>
            <small>白底素材融入宣纸</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 突兀白底框</span>
              <div class="px-paper"><span class="px-stamp">秋印</span></div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ multiply 融纸</span>
              <div class="px-paper"><span class="px-stamp is-mult">秋印</span></div>
            </div>
          </div>
        </article>

        <!-- 9. Dynamic Viewport Height -->
        <article class="ba-card">
          <header>
            <strong>09 · 动态视口高度</strong>
            <small>100vh vs 100dvh</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 100vh 被底栏截半</span>
              <div class="px-phone">
                <span class="px-cta is-cut">底部按钮</span>
                <i class="px-addr">手机底栏</i>
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 100dvh 稳贴底</span>
              <div class="px-phone">
                <span class="px-cta is-safe">底部按钮</span>
                <i class="px-addr">手机底栏</i>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- ==================== TAB 3: 6 UX LAWS ==================== -->
    <div v-else-if="activeTab === 'ux'" class="ba-section">
      <div class="ba-grid-3">
        <!-- 1. Fitts's Law -->
        <article class="ba-card">
          <header>
            <strong>01 · 费茨定律</strong>
            <small>目标越大越近越易点</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 角落小字</span>
              <span class="ux-tiny-btn">提交</span>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 清晰大主钮</span>
              <span class="ux-big-btn">立即提交 →</span>
            </div>
          </div>
        </article>

        <!-- 2. Hit Target -->
        <article class="ba-card">
          <header>
            <strong>02 · 点击热区</strong>
            <small>点一下对比手感</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 14px 难瞄 ({{ smallHitCount }})</span>
              <button type="button" class="ux-hit-bad" @click="smallHitCount++">×</button>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 44px 热区 ({{ bigHitCount }})</span>
              <button type="button" class="ux-hit-good" @click="bigHitCount++">×</button>
            </div>
          </div>
        </article>

        <!-- 3. Hick's Law -->
        <article class="ba-card">
          <header>
            <strong>03 · 希克定律</strong>
            <small>选项越少决策越快</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 9 钮发懵</span>
              <div class="ux-crowded">
                <i v-for="n in 9" :key="n">项{{ n }}</i>
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 聚焦 3 项</span>
              <div class="ux-clean">
                <b>主要</b>
                <i>次要</i>
                <i>更多</i>
              </div>
            </div>
          </div>
        </article>

        <!-- 4. Miller's Law -->
        <article class="ba-card">
          <header>
            <strong>04 · 米勒定律</strong>
            <small>分块控在 5–7 项</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 11 位裸数字</span>
              <code class="ux-code">13800138000</code>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 3 组记忆块</span>
              <code class="ux-code">138 · 0013 · 8000</code>
            </div>
          </div>
        </article>

        <!-- 5. Jakob's Law -->
        <article class="ba-card">
          <header>
            <strong>05 · 雅各布定律</strong>
            <small>顺应已有直觉</small>
          </header>
          <div class="ba-pair">
            <div class="ba-box">
              <span class="ba-tag">❌ 怪异左下关</span>
              <div class="ux-dialog">
                <i class="ux-x-bad">×</i>
                <span>弹窗</span>
              </div>
            </div>
            <div class="ba-box is-good">
              <span class="ba-tag">✅ 惯例右上关</span>
              <div class="ux-dialog">
                <i class="ux-x-good">×</i>
                <span>弹窗</span>
              </div>
            </div>
          </div>
        </article>

        <!-- 6. Postel's Law -->
        <article class="ba-card">
          <header>
            <strong>06 · 波斯特尔定律</strong>
            <small>宽容输入严谨输出</small>
          </header>
          <div class="ux-postel">
            <input v-model="postelInput" type="text" aria-label="测试宽容输入" />
            <div class="ux-postel-out">
              自动清洗输出：
              <strong>{{ postelFormatted || '空' }}</strong>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- ==================== TAB 4: 9 WORDMARKS + POSTER REFACTOR ==================== -->
    <div v-else class="ba-section">
      <!-- Poster / Card Before-After Refactor -->
      <div class="poster-refactor">
        <div class="pr-head">
          <div>
            <strong>改前改后 · 排版三规矩 + 海报 5 个升级小改动（一键切换）</strong>
            <p>直观演示：同类归组、主角放大、四周等宽边距、加纹理层次、低饱和配单跳色。</p>
          </div>
          <button type="button" class="ba-btn primary" @click="posterFixed = !posterFixed">
            {{ posterFixed ? '切回 ❌ 改前杂乱版' : '切到 ✅ 改后高级版' }}
          </button>
        </div>
        <div class="pr-canvas" :class="posterFixed ? 'is-good' : 'is-bad'">
          <div class="pr-group-top">
            <span class="pr-kicker">AUTUMN DEV LOG · 2026</span>
            <h4>{{ posterFixed ? '秋天没有心' : '秋天没有心个人博客首页' }}</h4>
          </div>
          <p class="pr-desc">前端工程、AI 工作流与高审美交互实验</p>
          <span class="pr-cta">进入专栏 →</span>
        </div>
      </div>

      <!-- 9 Brand Wordmark Treatments -->
      <div class="wm-head">
        <strong>9 种品牌字标处理实景标本（以 AUTUMN / 秋 为例）</strong>
      </div>
      <div class="wm-grid">
        <div class="wm-card">
          <small>01 · 字距调整</small>
          <span class="wm-sample" style="letter-spacing: 0.32em">AUTUMN</span>
        </div>
        <div class="wm-card">
          <small>02 · 连字</small>
          <span class="wm-sample">
            A
            <i class="wm-lig">UT</i>
            MN
          </span>
        </div>
        <div class="wm-card">
          <small>03 · 共用笔画</small>
          <span class="wm-sample">
            AU
            <i class="wm-share">T</i>
            MN
          </span>
        </div>
        <div class="wm-card">
          <small>04 · 负形</small>
          <span class="wm-sample wm-neg">AUTUMN</span>
        </div>
        <div class="wm-card">
          <small>05 · 断笔</small>
          <span class="wm-sample wm-cut-line">AUTUMN</span>
        </div>
        <div class="wm-card">
          <small>06 · 切角</small>
          <span class="wm-sample wm-chamfer">AUTUMN</span>
        </div>
        <div class="wm-card">
          <small>07 · 图形替换</small>
          <span class="wm-sample">
            A
            <i class="wm-leaf">✦</i>
            TUMN
          </span>
        </div>
        <div class="wm-card">
          <small>08 · 笔画延伸</small>
          <span class="wm-sample wm-extend">AUTUMN</span>
        </div>
        <div class="wm-card">
          <small>09 · 叠加</small>
          <span class="wm-sample wm-overlap">
            <span>AU</span>
            <em>TU</em>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ba-wrap {
  border: 1px solid var(--evo-line);
  border-radius: 16px;
  background: var(--evo-panel);
  padding: 22px;
  margin-bottom: 22px;
}
.ba-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.ba-head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}
.ba-head p {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--evo-muted);
}
.ba-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
}
.ba-tabs button {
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
.ba-tabs button[aria-selected='true'] {
  color: var(--evo-info);
  font-weight: 600;
}

.ba-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
  font-size: 12.5px;
  color: var(--evo-muted);
}
.ba-btn {
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-size: 12px;
  padding: 5px 12px;
  border-radius: 8px;
  cursor: pointer;
}
.ba-btn.primary {
  background: var(--evo-info);
  border-color: var(--evo-info);
  color: var(--evo-bg);
  font-weight: 600;
}

.ba-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.ba-card {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ba-card header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.ba-card header strong {
  font-size: 13.5px;
}
.ba-card header small {
  font-size: 11px;
  color: var(--evo-muted);
}

.ba-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.ba-box {
  position: relative;
  min-height: 92px;
  border-radius: 9px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  padding: 24px 8px 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.ba-box.is-good {
  border-color: color-mix(in srgb, var(--evo-info) 46%, transparent);
}
.ba-tag {
  position: absolute;
  top: 5px;
  left: 7px;
  font-size: 10px;
  color: var(--evo-muted);
}

/* Motion Principles Animations */
.m-ball {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--evo-info);
  display: block;
}
.m-squash-bad {
  animation: mSqBad 1.3s ease infinite;
}
.m-squash-good {
  animation: mSqGood 1.3s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes mSqBad {
  0%,
  100% {
    transform: translateY(10px);
  }
  50% {
    transform: translateY(-16px);
  }
}
@keyframes mSqGood {
  0%,
  100% {
    transform: translateY(12px) scale(1.24, 0.78);
  }
  22% {
    transform: translateY(-16px) scale(0.86, 1.18);
  }
  55% {
    transform: translateY(-18px) scale(1, 1);
  }
  85% {
    transform: translateY(12px) scale(1.2, 0.82);
  }
}

.m-pill {
  width: 32px;
  height: 18px;
  border-radius: 99px;
  background: var(--evo-info);
  display: block;
}
.m-ant-bad {
  animation: mAntBad 1.4s ease infinite;
}
.m-ant-good {
  animation: mAntGood 1.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes mAntBad {
  0%,
  30% {
    transform: translateX(-16px);
  }
  75%,
  100% {
    transform: translateX(16px);
  }
}
@keyframes mAntGood {
  0% {
    transform: translateX(-14px);
  }
  22% {
    transform: translateX(-24px) scale(0.9, 1.08);
  }
  65%,
  100% {
    transform: translateX(18px);
  }
}

.m-dots {
  display: flex;
  gap: 8px;
}
.m-blink {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--evo-info);
  animation: mBlink 0.7s infinite alternate;
}
.m-blink.d2 {
  animation-delay: 0.2s;
}
.m-blink.d3 {
  animation-delay: 0.4s;
}
@keyframes mBlink {
  from {
    opacity: 0.2;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1.25);
  }
}
.m-rail {
  position: relative;
  width: 72px;
  height: 6px;
  border-radius: 99px;
  background: var(--evo-line);
}
.m-rail-bar {
  position: absolute;
  width: 26px;
  height: 100%;
  border-radius: 99px;
  background: var(--evo-info);
  animation: mRail 1.6s cubic-bezier(0.34, 1.3, 0.64, 1) infinite alternate;
}
@keyframes mRail {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(46px);
  }
}

.m-follow-card {
  display: flex;
  align-items: center;
  gap: 6px;
}
.m-follow-card i {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--evo-info);
  display: block;
}
.m-follow-card span {
  width: 34px;
  height: 8px;
  border-radius: 4px;
  background: var(--evo-line);
  display: block;
}
.m-f-bad {
  animation: mSlideX 1.5s ease infinite alternate;
}
.m-f-good .f-lag1 {
  animation: mSlideX 1.5s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;
}
.m-f-good .f-lag2 {
  animation: mSlideX 1.5s cubic-bezier(0.22, 1, 0.36, 1) 90ms infinite alternate;
}
@keyframes mSlideX {
  from {
    transform: translateX(-14px);
  }
  to {
    transform: translateX(14px);
  }
}

.m-track {
  width: 82%;
  height: 4px;
  border-radius: 99px;
  background: var(--evo-line);
  position: relative;
}
.m-runner {
  position: absolute;
  top: -6px;
  left: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--evo-info);
}
.m-lin {
  animation: mRun 1.4s linear infinite alternate;
}
.m-ease {
  animation: mRun 1.4s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;
}
@keyframes mRun {
  from {
    left: 0;
  }
  to {
    left: calc(100% - 16px);
  }
}

.m-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--evo-info);
  display: block;
}
.m-arc-bad {
  animation: mArcBad 1.4s linear infinite alternate;
}
.m-arc-good {
  animation: mArcGood 1.4s cubic-bezier(0.35, 0, 0.25, 1) infinite alternate;
}
@keyframes mArcBad {
  from {
    transform: translate(-24px, 10px);
  }
  to {
    transform: translate(24px, -10px);
  }
}
@keyframes mArcGood {
  0% {
    transform: translate(-24px, 12px);
  }
  50% {
    transform: translate(0px, -18px);
  }
  100% {
    transform: translate(24px, 12px);
  }
}

.m-check {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--evo-info);
  color: var(--evo-bg);
  font-weight: 700;
  display: grid;
  place-items: center;
  position: relative;
}
.m-sec-bad {
  animation: mBlink 1.2s ease infinite alternate;
}
.m-sec-good::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid var(--evo-info);
  animation: mRingOut 1.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes mRingOut {
  0% {
    transform: scale(0.75);
    opacity: 0.9;
  }
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
}

.m-bar {
  width: 66px;
  height: 12px;
  border-radius: 6px;
  background: var(--evo-info);
  transform-origin: left;
  display: block;
}
.m-time-slow {
  animation: mGrow 2.4s ease infinite alternate;
}
.m-time-fast {
  animation: mGrow 0.45s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate;
}
@keyframes mGrow {
  from {
    transform: scaleX(0.22);
  }
  to {
    transform: scaleX(1);
  }
}

.m-star {
  font-size: 24px;
  color: var(--evo-info);
  display: inline-block;
}
.m-exag-good {
  animation: mExag 1.4s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
}
@keyframes mExag {
  0%,
  100% {
    transform: scale(1) rotate(0deg);
  }
  45% {
    transform: scale(1.42) rotate(16deg);
  }
}

/* Pixel Details */
.px-nest-o {
  width: 86%;
  background: var(--evo-surface);
  border: 1px solid var(--evo-line);
}
.px-nest-i {
  padding: 10px 6px;
  text-align: center;
  font-size: 11px;
  font-family: ui-monospace, monospace;
  background: var(--evo-info-soft);
  color: var(--evo-info);
}
.px-border-demo {
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 11px;
}
.px-grad {
  padding: 12px 14px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: #fff;
}
.px-icons {
  display: flex;
  gap: 10px;
  color: var(--evo-info);
}
.px-icons svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.px-fade-strip {
  width: 100%;
  font-size: 11.5px;
  white-space: nowrap;
  overflow: hidden;
  color: var(--evo-text);
}
.px-fade-strip.is-masked {
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent,
    #000 18px,
    #000 calc(100% - 18px),
    transparent
  );
  mask-image: linear-gradient(90deg, transparent, #000 18px, #000 calc(100% - 18px), transparent);
}
.px-blur-word {
  font-size: 12px;
  transition: filter 0.18s ease, opacity 0.18s ease;
}
.px-blur-word.is-blur {
  filter: blur(4px);
  opacity: 0.25;
}
.px-dark-bad {
  width: 88%;
  padding: 10px;
  border-radius: 8px;
  background: #070707;
}
.px-dark-bad-in {
  padding: 8px;
  border-radius: 6px;
  background: #070707;
  color: #666;
  font-size: 11px;
  text-align: center;
}
.px-dark-good {
  width: 88%;
  padding: 10px;
  border-radius: 8px;
  background: #0a0908;
  border: 1px solid rgba(217, 182, 117, 0.16);
}
.px-dark-good-in {
  padding: 8px;
  border-radius: 6px;
  background: #1d1915;
  border: 1px solid rgba(217, 182, 117, 0.28);
  color: #f2ece1;
  font-size: 11px;
  text-align: center;
}
.px-paper {
  width: 88%;
  height: 50px;
  border-radius: 8px;
  background: #f2ead9;
  display: grid;
  place-items: center;
}
.px-stamp {
  padding: 4px 10px;
  background: #fff;
  color: #b84b2e;
  border: 1.5px solid #b84b2e;
  font-size: 12px;
  font-weight: 700;
}
.px-stamp.is-mult {
  mix-blend-mode: multiply;
}
.px-phone {
  position: relative;
  width: 86px;
  height: 56px;
  border-radius: 8px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  overflow: hidden;
}
.px-cta {
  position: absolute;
  left: 8px;
  right: 8px;
  height: 18px;
  border-radius: 4px;
  background: var(--evo-info);
  color: var(--evo-bg);
  font-size: 9px;
  display: grid;
  place-items: center;
}
.px-cta.is-cut {
  bottom: 2px;
}
.px-cta.is-safe {
  bottom: 18px;
}
.px-addr {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 14px;
  background: rgba(0, 0, 0, 0.68);
  color: #fff;
  font-size: 8px;
  font-style: normal;
  display: grid;
  place-items: center;
}

/* UX Laws */
.ux-tiny-btn {
  font-size: 10px;
  padding: 1px 4px;
  border: 1px solid var(--evo-line);
  color: var(--evo-muted);
}
.ux-big-btn {
  font-size: 12px;
  font-weight: 600;
  padding: 9px 14px;
  border-radius: 8px;
  background: var(--evo-info);
  color: var(--evo-bg);
}
.ux-hit-bad {
  width: 14px;
  height: 14px;
  padding: 0;
  font-size: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  cursor: pointer;
  display: grid;
  place-items: center;
}
.ux-hit-good {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid var(--evo-info);
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-size: 16px;
  cursor: pointer;
  display: grid;
  place-items: center;
}
.ux-crowded {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  justify-content: center;
}
.ux-crowded i {
  font-style: normal;
  font-size: 9px;
  padding: 2px 4px;
  border: 1px solid var(--evo-line);
  border-radius: 3px;
}
.ux-clean {
  display: flex;
  gap: 5px;
}
.ux-clean b {
  font-size: 10.5px;
  padding: 4px 8px;
  border-radius: 5px;
  background: var(--evo-info);
  color: var(--evo-bg);
}
.ux-clean i {
  font-style: normal;
  font-size: 10.5px;
  padding: 4px 7px;
  border-radius: 5px;
  border: 1px solid var(--evo-line);
}
.ux-code {
  font-family: ui-monospace, monospace;
  font-size: 12px;
  color: var(--evo-info);
}
.ux-dialog {
  position: relative;
  width: 76px;
  height: 46px;
  border-radius: 7px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  display: grid;
  place-items: center;
  font-size: 11px;
}
.ux-x-bad {
  position: absolute;
  left: 4px;
  bottom: 2px;
  font-style: normal;
  font-size: 11px;
  color: #e25c5c;
}
.ux-x-good {
  position: absolute;
  right: 5px;
  top: 2px;
  font-style: normal;
  font-size: 11px;
  color: var(--evo-info);
}
.ux-postel {
  display: grid;
  gap: 8px;
}
.ux-postel input {
  width: 100%;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  font-size: 12.5px;
}
.ux-postel-out {
  font-size: 12px;
  color: var(--evo-muted);
}
.ux-postel-out strong {
  color: var(--evo-info);
  font-family: ui-monospace, monospace;
}

/* Poster Refactor + Wordmarks */
.poster-refactor {
  margin-bottom: 18px;
}
.pr-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.pr-head p {
  margin: 4px 0 0;
  font-size: 12.5px;
  color: var(--evo-muted);
}
.pr-canvas {
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.pr-canvas.is-bad {
  padding: 8px 26px 22px 6px;
  background: var(--evo-surface);
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.pr-canvas.is-bad h4 {
  margin: 0;
  font-size: 15px;
  font-weight: 400;
}
.pr-canvas.is-bad .pr-kicker {
  font-size: 13px;
  color: var(--evo-text);
}
.pr-canvas.is-bad .pr-desc {
  margin: 0;
  font-size: 14px;
}
.pr-canvas.is-bad .pr-cta {
  font-size: 13px;
  color: var(--evo-muted);
}

.pr-canvas.is-good {
  padding: 28px;
  background: radial-gradient(circle at 85% 15%, var(--evo-info-soft), transparent 52%),
    var(--evo-panel);
  border-color: color-mix(in srgb, var(--evo-info) 45%, transparent);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}
.pr-canvas.is-good .pr-group-top {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.pr-canvas.is-good .pr-kicker {
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--evo-info);
}
.pr-canvas.is-good h4 {
  margin: 0;
  font: 600 30px/1.2 var(--evo-serif);
  letter-spacing: 0.04em;
}
.pr-canvas.is-good .pr-desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--evo-muted);
}
.pr-canvas.is-good .pr-cta {
  padding: 8px 16px;
  border-radius: 8px;
  background: var(--evo-accent);
  color: #fff;
  font-size: 12.5px;
  font-weight: 600;
}

.wm-head {
  margin-bottom: 10px;
  font-size: 13.5px;
}
.wm-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.wm-card {
  padding: 14px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.wm-card small {
  font-size: 11px;
  color: var(--evo-muted);
}
.wm-sample {
  font: 700 20px/1.2 var(--evo-serif);
  color: var(--evo-text);
  position: relative;
}
.wm-lig {
  font-style: italic;
  letter-spacing: -0.14em;
  color: var(--evo-info);
}
.wm-share {
  font-style: normal;
  display: inline-block;
  transform: scaleX(1.35);
  color: var(--evo-info);
}
.wm-neg {
  padding: 3px 10px;
  background: var(--evo-text);
  color: var(--evo-bg);
  border-radius: 4px;
}
.wm-cut-line::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 52%;
  height: 2.5px;
  background: var(--evo-surface);
}
.wm-chamfer {
  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
  padding: 3px 12px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
}
.wm-leaf {
  font-style: normal;
  color: var(--evo-info);
  margin: 0 2px;
}
.wm-extend::after {
  content: '';
  display: block;
  height: 2px;
  width: 100%;
  background: linear-gradient(90deg, var(--evo-info), transparent);
  margin-top: 2px;
}
.wm-overlap {
  display: inline-flex;
}
.wm-overlap em {
  font-style: normal;
  margin-left: -6px;
  color: var(--evo-info);
  opacity: 0.85;
}

@media (max-width: 960px) {
  .ba-grid-3,
  .wm-grid {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ba-card * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
