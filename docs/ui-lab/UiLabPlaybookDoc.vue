<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { LAB_BENCHMARK_SITES, LAB_CATALOG, LAB_COLOR_PALETTES } from './lab-catalog'
import {
  applyCustomPalette,
  clearCustomPalette,
  skinState,
} from '../.vitepress/theme/composables/useSiteSkin'

const chapters = [
  { id: 'pb-consensus', num: '01', label: '底层共识与反 AI 味' },
  { id: 'pb-dict', num: '02', label: '46 词点菜词典' },
  { id: 'pb-palettes', num: '03', label: '12 组可试穿色卡' },
  { id: 'pb-guardrails', num: '04', label: '博客落地与避坑' },
  { id: 'pb-sources', num: '05', label: '40 源学习档案' },
  { id: 'pb-sites', num: '06', label: '32 标杆站与灵感库' },
] as const

const activeChapter = ref<(typeof chapters)[number]['id']>('pb-consensus')
const isCompactHeader = ref(false)
const activeIndex = computed(() =>
  Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapter.value),
  ),
)

function jumpTo(id: (typeof chapters)[number]['id']) {
  activeChapter.value = id
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onScroll() {
  const y = window.scrollY
  if (!isCompactHeader.value && y >= 220) isCompactHeader.value = true
  else if (isCompactHeader.value && y <= 160) isCompactHeader.value = false

  let current: (typeof chapters)[number]['id'] = chapters[0].id
  for (const ch of chapters) {
    const el = document.getElementById(ch.id)
    if (el && el.getBoundingClientRect().top <= 190) current = ch.id
  }
  activeChapter.value = current
}

const coreConsensus = [
  {
    num: '01',
    title: '先立规范，再写页面',
    desc: '直接让 AI“做高级一点”只会换来紫蓝渐变和堆卡片。正确三步：先定信息结构 → 再固化色彩比例、四级字阶与 8px 间距 Token → 最后补动效。',
  },
  {
    num: '02',
    title: '名字叫对了，AI 才做得对',
    desc: '把“滑过去好看点”换成「鼠标追踪聚光灯」「弹性下划线」「滚动交错渐显」「引导式空状态」，一次命中率大幅提升。',
  },
  {
    num: '03',
    title: '动效服务反馈与连贯性',
    desc: '只解决三件事：让视线跟上变化（焦点引导）、让点击有物理阻尼（弹簧曲线）、让阅读翻页有呼吸感（滚动渐显）。',
  },
  {
    num: '04',
    title: '一页只有一个主角，周边克制降噪',
    desc: '核心按钮或代表作卡片可以精致出彩，其余辅助模块必须主动退后。留白与克制本身就是高级感。',
  },
]

const hallmarkLayers = [
  {
    badge: 'FLOOR · 硬底线',
    title: '不达标绝不上线',
    items: [
      '文字对比度 AA+',
      '键盘 Focus 可见态',
      '尊重 prefers-reduced-motion',
      '移动端零横向溢出',
      '绝不捏造假数据',
    ],
  },
  {
    badge: 'REFLEX · 去 AI 味',
    title: '专治 AI 惯性坏毛病',
    items: [
      '拒绝每卡硬堆小圆点眉标',
      '拒绝标题硬插彩虹高亮词',
      '拒绝清一色蓝紫霓虹渐变',
      '拒绝页尾强塞邮件订阅框',
      '拒绝无意义占位假图',
    ],
  },
  {
    badge: 'FINISH · 像素收尾',
    title: '真实浏览器验收',
    items: [
      '字重与 8px 间距对齐',
      '桌面 + 390px 窄屏双测',
      'Before / After 截图对照',
      '优先使用真实项目截图',
      '严查滚动与热区抖动',
    ],
  },
]

// Chapter 2: 46-term searchable & filterable dictionary
const dictCategories = [
  '全部',
  '卡片工艺',
  '空间画廊',
  '苹果微交互',
  '导航与氛围',
  '全源补全',
] as const
const activeDictCat = ref<(typeof dictCategories)[number]>('全部')
const dictSearch = ref('')
const copiedTermId = ref('')
let copyTermTimer = 0

const filteredTerms = computed(() => {
  const q = dictSearch.value.trim().toLowerCase()
  return LAB_CATALOG.filter((item) => {
    if (activeDictCat.value !== '全部' && item.actLabel !== activeDictCat.value) return false
    if (!q) return true
    return [item.num, item.name, item.en, item.source, item.where, item.tip, item.status]
      .join(' ')
      .toLowerCase()
      .includes(q)
  })
})

function resetDictFilters() {
  dictSearch.value = ''
  activeDictCat.value = '全部'
}

async function copyTerm(id: string, name: string, en: string) {
  try {
    await navigator.clipboard?.writeText(`${name}（${en}）`)
  } catch {
    // ignore
  }
  copiedTermId.value = id
  window.clearTimeout(copyTermTimer)
  copyTermTimer = window.setTimeout(() => {
    copiedTermId.value = ''
  }, 1500)
}

// Chapter 3: 12 Palettes with Hex copy + Live full-site try-on
const copiedHex = ref('')
let hexTimer = 0
async function copyHex(hex: string) {
  try {
    await navigator.clipboard?.writeText(hex)
  } catch {
    // ignore
  }
  copiedHex.value = hex
  window.clearTimeout(hexTimer)
  hexTimer = window.setTimeout(() => {
    copiedHex.value = ''
  }, 1400)
}

function isTryingPalette(id: string) {
  return skinState.customPalette?.id === id
}

async function toggleTryPalette(palette: (typeof LAB_COLOR_PALETTES)[number], event: MouseEvent) {
  if (isTryingPalette(palette.id)) {
    await clearCustomPalette(event)
    return
  }
  await applyCustomPalette(
    {
      id: palette.id,
      name: palette.name,
      group: palette.group,
      swatches: [palette.swatches[0].hex, palette.swatches[1].hex, palette.swatches[2].hex],
    },
    event,
  )
}

// Chapter 5: 40-source archive (Batch 1 + Batch 2)
const archiveTab = ref<'batch1' | 'batch2'>('batch1')

const batch1Sources = [
  {
    num: '01',
    author: '公众号 · 周学学',
    topic: 'Pinterest 找参考 + 7 维审美拆解表',
    takeaway: '按品牌/包装/UI 三维喂图，立调性/色彩/字阶/栅格/留白/配图/组件规范。',
  },
  {
    num: '02',
    author: '公众号 · 周学学',
    topic: '品牌 IP 贯穿 UI 破除同质化',
    takeaway: '不把 IP 当贴纸，而是融进主按钮、空状态与专属微标识。',
  },
  {
    num: '03',
    author: '公众号 · 周学学',
    topic: '9 年 UI 经验沉淀为可执行 Skill',
    takeaway: '四要素：任务说明 + 输入材料 + 执行步骤 + 负面约束。',
  },
  {
    num: '04',
    author: '公众号 · 前端Hardy',
    topic: '21st.dev 高级前端组件生态',
    takeaway: '精选动效组件思路参考；警惕直接硬搬导致多作者缝合感。',
  },
  {
    num: '05',
    author: '公众号 · 零号观测站',
    topic: '液态玻璃 UI 技术与交互拆解',
    takeaway: '借鉴按压透明滑块、按钮内部状态合并（Deploy→✓）、周边降噪。',
  },
  {
    num: '06',
    author: '抖音 · 夏夏的AI灵感',
    topic: '16 种浮光 UI（已开源）',
    takeaway: '低透毛玻璃 + 可切主题色氛围光斑 + 低端机降级模糊策略。',
  },
  {
    num: '07',
    author: '抖音 · 西瓜同学',
    topic: 'AI 做 UI 设计的 2 个 Skill',
    takeaway:
      '术语 Skill + 规范 Skill：视觉动线、四级字阶、8px 间距、44px 热区、骨架屏、引导式空状态。',
  },
  {
    num: '08',
    author: '抖音 · 阿帅实验室',
    topic: '网页卡片的 6 种高级设计',
    takeaway: '鼠标追踪聚光灯、3D 倾斜、流光边框、悬停展开、多层视差、Bento 联动。',
  },
  {
    num: '09',
    author: '抖音 · BeiYu 北煜',
    topic: '顶栏 6 种丝滑交互 + 苹果曲线',
    takeaway: '弹性下划线、边缘渐隐、大标题收缩、毛玻璃吸顶、搜索展开、顶栏取色。',
  },
  {
    num: '10',
    author: '抖音 · 夏夏的AI灵感',
    topic: '6 种卡片动效（已开源）',
    takeaway:
      '弧形画廊、环形画廊、聚光轮播、堆叠换卡、液态滑块、科技对比卡；先静态规范后动效规范。',
  },
  {
    num: '11',
    author: '抖音 · 朝朝AI工坊',
    topic: '开源 UI 工作台 ScreenBench',
    takeaway: '成套多屏联动 + tokens.css + 36 种苹果级微交互。',
  },
  {
    num: '12',
    author: '抖音 · 西瓜同学',
    topic: '3 个 UI 设计 Skills 工作流',
    takeaway: '三步分工：内容定义 → 视觉风格系统 → 术语精修细节。',
  },
  {
    num: '13',
    author: '抖音 · Leo边减边设计',
    topic: '网站设计师必懂的 9 种动效',
    takeaway: '视差、吸顶、滚动渐显、悬停菜单、开场动画、跑马灯、横滚、遮罩展开、滚动叙事。',
  },
  {
    num: '14',
    author: '抖音 · 菜心设计灵感库',
    topic: '13 个高审美灵感网站清单',
    takeaway: '覆盖 SiteInspire、CSSDA、日本 81-web、Mobbin 等分类坐标。',
  },
  {
    num: '15',
    author: '公众号 · hugh学AI',
    topic: '10 个 VibeCoding 审美参考站',
    takeaway: '审美坐标层（Curated/Showreel）+ 落地层（ReactBits/MotionSites）双层闭环。',
  },
  {
    num: '16',
    author: '公众号 · 大飞的AI赋能笔记',
    topic: 'Nutlope/Hallmark 反 AI 味技能',
    takeaway: 'Floor / Reflex / Finish 三层质检防线与反模板规范。',
  },
  {
    num: '17',
    author: '小红书 · 鹿仔',
    topic: 'UI 动效图鉴第 01 期（8 种）',
    takeaway: '动态岛先宽后高 80ms 错峰变形、径向主题切换 300ms、果冻回弹、流光边框。',
  },
  {
    num: '18',
    author: '小红书 · 秘书Ai事务长',
    topic: 'AI 写前端 17 个免费开源库',
    takeaway: '审美 Skill → 组件骨架 → 动效小件 → Playwright 浏览器实测四步装配线。',
  },
  {
    num: '19',
    author: '标杆实站 · Elpis 官网',
    topic: '产品演示与阅读交互拆解',
    takeaway: '顶部极细进度条、鼠标聚光灯边框、12 页大图灯箱连翻。',
  },
]

const batch2Groups = [
  {
    title: '一、10 种进阶特效与 6/9/9 核心法则（4 条作品）',
    items: [
      '10 种网站特效第 1 期：实装前后对比滑块、图片手风琴、磁力毒液按钮、ASCII 动态画、螺旋画廊；主动淘汰重 3D 爆炸视图与高耗 WebGL 粒子。',
      '6 大交互定律：费茨定律、>=44px 点击热区、希克定律、米勒定律（5–7 项）、雅各布定律、波斯特尔定律。',
      '9 种动效原则：挤压拉伸、预备动作、焦点引导、跟随动作、缓入缓出、弧线运动、附属动作、动画时长、夸张反馈。',
      '9 个上线像素细节：嵌套圆角、透明描边、柔和渐变、图标统一线宽、边缘渐隐、模糊切换、深色逐级提亮、正片叠底、100dvh 动态视口。',
    ],
  },
  {
    title: '二、字标工艺与改前改后排版法则（4 条作品）',
    items: [
      '9 种品牌字标处理：字距调整、连字、共用笔画、负形、断笔、切角、图形替换、笔画延伸、叠加。',
      '3 条排版硬规矩：亲密性归组、四周等宽边距、同层级统一间距数值。',
      '4 + 5 个画面升级动作：乱→归组、单调→放大主角拉字阶、太平→补微纹理层次、没焦点→单跳色收束、太简单→克制字体变化。',
    ],
  },
  {
    title: '三、奢侈品牌配色心法与 12 组完整 Hex（11 条作品）',
    items: [
      '60-30-10 黄金比例：主底 60%、辅助承载 30%、高记忆跳色 10%。',
      '显贵公式：双色和平相处，第三个跳色只给核心按钮（如 #F3EEE3 / #111111 / #D9541E）。',
      '深色收尾法：强调色不必更亮，深色同样能稳住整个浅色页面；冷暖互补让画面高级耐看。',
    ],
  },
  {
    title: '四、32 个顶配标杆站拆解（2 条作品）',
    items: [
      '16 个显贵品牌官网（Byredo / LOEWE / KINTO / The Row / Diptyque 等）：首屏一大图、Logo 极小、全站 <= 3 色、文案克制。',
      '16 个 Awwwards SOTD 获奖站（Monet 100 / Opal Tadpole / A24 Concept 等）：画面宏大、一屏只讲一件事。',
    ],
  },
]

// Chapter 6: Benchmark sites & inspiration links
const siteTab = ref<'brand' | 'awwwards'>('brand')
const currentSites = computed(() => LAB_BENCHMARK_SITES.filter((s) => s.category === siteTab.value))

const inspirationGroups = [
  {
    title: '动效与微交互源码灵感',
    links: [
      { name: '60fps.design', url: 'https://60fps.design/', note: '顶配微交互案例库' },
      { name: '21st.dev', url: 'https://21st.dev/', note: '精选前端动效思路' },
      { name: 'ReactBits', url: 'https://reactbits.dev/', note: '239 个动效拆解转 Vue' },
      {
        name: 'ScreenBench Studio',
        url: 'https://screenbench.dev/studio/',
        note: '37 套风格 + 36 微动效',
      },
      { name: 'Showreel.design', url: 'https://showreel.design/', note: '高帧率动效合集' },
    ],
  },
  {
    title: '真实上线高审美网页坐标',
    links: [
      { name: 'Curated.design', url: 'https://curated.design/', note: '近 3000 个真实站点' },
      { name: 'SiteInspire', url: 'https://www.siteinspire.com/', note: '国际排版标杆' },
      {
        name: 'CSS Design Awards',
        url: 'https://www.cssdesignawards.com/',
        note: '欧洲前沿网页奖项',
      },
      { name: '81-web.com', url: 'https://81-web.com/', note: '日本精致排版参考' },
      {
        name: 'Framer Gallery',
        url: 'https://www.framer.com/community/gallery/',
        note: '现代 SaaS 与工作室站',
      },
    ],
  },
  {
    title: '界面组件、情绪板与图标',
    links: [
      { name: 'Mobbin', url: 'https://mobbin.com/', note: '真实产品交互流' },
      { name: 'Landingfolio', url: 'https://www.landingfolio.com/', note: '落地页组件拆解' },
      { name: 'Pinterest', url: 'https://www.pinterest.com/', note: '品牌/包装/UI 跨界情绪板' },
      { name: 'iOS Icon Gallery', url: 'https://www.iosicongallery.com/', note: '图标光影与质感' },
    ],
  },
]

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.clearTimeout(copyTermTimer)
  window.clearTimeout(hexTimer)
})
</script>

<template>
  <div class="pb-doc">
    <!-- Sticky shrinking sub-ribbon -->
    <div class="pb-ribbon-slot">
      <div class="pb-ribbon" :class="{ 'is-compact': isCompactHeader }">
        <div class="pb-ribbon-left">
          <span class="pb-ribbon-tag">40 源全档案</span>
          <strong>UI / 交互 / 动效灵感手册与点菜词典</strong>
        </div>
        <div class="pb-ribbon-actions">
          <a class="pb-ribbon-link" :href="withBase('/ui-lab/design-rules')">读《执行规范》</a>
          <a class="pb-ribbon-link is-accent" :href="withBase('/ui-lab/')">进实景展馆 ↗</a>
        </div>
      </div>
    </div>

    <div class="pb-layout">
      <article class="pb-main">
        <!-- Chapter 01: Core Consensus & Anti-AI-Slop -->
        <section id="pb-consensus" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 01</span>
            <h2>40 个参考源的 5 条底层共识（告别“AI 塑料感”）</h2>
            <p>
              无论看哪个博主、哪种动效，背后反复出现的底层规律只有这几条：先立规范再写页面，叫准术语，用克制与三层质检挡住“塑料感”。
            </p>
          </header>

          <div class="consensus-grid">
            <div v-for="item in coreConsensus" :key="item.num" class="consensus-card">
              <span class="c-num">{{ item.num }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </div>
          </div>

          <div class="hallmark-row">
            <div v-for="layer in hallmarkLayers" :key="layer.badge" class="hallmark-card">
              <span class="hl-badge">{{ layer.badge }}</span>
              <h4>{{ layer.title }}</h4>
              <ul>
                <li v-for="pt in layer.items" :key="pt">{{ pt }}</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Chapter 02: 46-Term Searchable Dictionary -->
        <section id="pb-dict" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 02</span>
            <h2>46 词专属「UI 与动效点菜词典」</h2>
            <p>
              以后想改博客任何位置，不用费劲形容——在这里搜一下，点词条一键复制准确术语发给我即可直达效果。
            </p>
          </header>

          <div class="dict-toolbar">
            <label class="dict-search-box">
              <span class="sr-only">搜索 UI 与动效术语</span>
              <input
                v-model="dictSearch"
                type="search"
                placeholder="搜术语、英文名或场景（如：聚光灯 / 弹性下划线 / 作品集）…"
              />
            </label>
            <div class="dict-tabs" data-elastic-tabs="pill" role="tablist">
              <button
                v-for="cat in dictCategories"
                :key="cat"
                type="button"
                role="tab"
                :aria-selected="activeDictCat === cat"
                @click="activeDictCat = cat"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <div v-if="filteredTerms.length" class="dict-grid">
            <div v-for="item in filteredTerms" :key="item.id" class="dict-card">
              <div class="dict-card-top">
                <span class="dict-num">#{{ item.num }} · {{ item.actLabel }}</span>
                <span class="dict-status" :class="{ 'is-live': item.status === '已全站落地' }">
                  {{ item.status }}
                </span>
              </div>
              <h3>{{ item.name }}</h3>
              <small class="dict-en">{{ item.en }} · {{ item.source }}</small>
              <p class="dict-tip">{{ item.tip }}</p>
              <div class="dict-foot">
                <span class="dict-where">适用：{{ item.where }}</span>
                <button
                  type="button"
                  class="dict-copy-btn"
                  :class="{ 'is-copied': copiedTermId === item.id }"
                  @click="copyTerm(item.id, item.name, item.en)"
                >
                  {{ copiedTermId === item.id ? '已复制 ✓' : '复制词名' }}
                </button>
              </div>
            </div>
          </div>

          <div v-else class="dict-empty">
            <p>没有匹配到包含「{{ dictSearch }}」的术语词条。</p>
            <button type="button" class="mini-reset-btn" @click="resetDictFilters">
              清空筛选，查看全部 46 词
            </button>
          </div>
        </section>

        <!-- Chapter 03: 12 Curated Hex Palettes + Live Full-Site Try-On -->
        <section id="pb-palettes" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 03</span>
            <h2>12 组奢侈品牌 60-30-10 色卡（支持一键全站试穿）</h2>
            <p>
              点任意色块即可复制 Hex；点右下角「
              <strong>✨ 试穿全站</strong>
              」，可立刻把这组配色实时套用到整个博客体验（随时可在顶栏换肤按钮或此处恢复内置皮肤）。
            </p>
          </header>

          <div class="palettes-grid">
            <div
              v-for="pal in LAB_COLOR_PALETTES"
              :key="pal.id"
              class="pal-card"
              :class="{ 'is-trying': isTryingPalette(pal.id) }"
            >
              <div class="pal-strip" aria-hidden="true">
                <i :style="{ flex: 6, backgroundColor: pal.swatches[0].hex }"></i>
                <i :style="{ flex: 3, backgroundColor: pal.swatches[1].hex }"></i>
                <i :style="{ flex: 1, backgroundColor: pal.swatches[2].hex }"></i>
              </div>
              <div class="pal-meta">
                <small>{{ pal.group }}</small>
                <h3>{{ pal.name }}</h3>
                <p>{{ pal.rule }}</p>
              </div>
              <div class="pal-swatches">
                <button
                  v-for="sw in pal.swatches"
                  :key="sw.hex"
                  type="button"
                  class="hex-chip"
                  @click="copyHex(sw.hex)"
                >
                  <i :style="{ backgroundColor: sw.hex }"></i>
                  <span>{{ copiedHex === sw.hex ? '已复制 ✓' : sw.hex }}</span>
                </button>
              </div>
              <button
                type="button"
                class="try-skin-btn"
                :class="{ 'is-active': isTryingPalette(pal.id) }"
                @click="toggleTryPalette(pal, $event)"
              >
                {{
                  isTryingPalette(pal.id) ? '正在全站试穿 · 点击恢复内置' : '✨ 一键试穿为全站皮肤'
                }}
              </button>
            </div>
          </div>
        </section>

        <!-- Chapter 04: Guardrails & Anti-Patterns -->
        <section id="pb-guardrails" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 04</span>
            <h2>博客落地原则与明确避开的 3 个坑</h2>
            <p>
              学 40 个源不是为了把博客做成“动效缝合怪”，而是挑最匹配 Vue 3 + VitePress
              阅读体验的工艺来用。
            </p>
          </header>

          <div class="pitfall-grid">
            <div class="pitfall-card">
              <span class="pf-tag">避坑 01</span>
              <h3>不硬搬 React 组件库与重 WebGL</h3>
              <p>
                博客是 Vue 3 + VitePress 体系，直接塞 React 版 21st.dev
                或高耗实时玻璃折射既拖垮帧率又会产生强烈缝合感；正确做法是学设计语言，用轻量 Vue +
                原生 CSS/JS 重写。
              </p>
            </div>
            <div class="pitfall-card">
              <span class="pf-tag">避坑 02</span>
              <h3>正文阅读区禁止炫技重动效</h3>
              <p>
                技术博客第一优先级是“读得久、找得快”。3D
                倾斜、视差和跑马灯只留在作品集/关于我等展示页当记忆点，长文章区永远安静。
              </p>
            </div>
            <div class="pitfall-card">
              <span class="pf-tag">避坑 03</span>
              <h3>移动端自动降级光标与大面积模糊</h3>
              <p>
                手机没有 hover，低端机大面积高斯模糊容易掉帧；全站严格用
                <code>@media (hover: hover)</code>
                和
                <code>prefers-reduced-motion</code>
                做无感兜底。
              </p>
            </div>
          </div>
        </section>

        <!-- Chapter 05: 40-Source Deep Learning Archive -->
        <section id="pb-sources" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 05</span>
            <h2>40 源深度学习档案（按批次分层收纳）</h2>
            <p>
              完整记录两批共 40 份来源（第一批 18 源 + Elpis 官网，第二批 21 条 Leo
              边减边设计深度拆解），随时回溯出处。
            </p>
          </header>

          <div class="archive-tabs" data-elastic-tabs="pill" role="tablist">
            <button
              type="button"
              role="tab"
              :aria-selected="archiveTab === 'batch1'"
              @click="archiveTab = 'batch1'"
            >
              第一批 · 19 源（公众号 / 抖音 / 小红书 / Elpis）
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="archiveTab === 'batch2'"
              @click="archiveTab = 'batch2'"
            >
              第二批 · 21 条 Leo 边减边设计深度专题
            </button>
          </div>

          <div v-if="archiveTab === 'batch1'" class="table-scroll-wrap">
            <table class="archive-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>来源与作者</th>
                  <th>核心主题</th>
                  <th>提炼出的关键干货</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in batch1Sources" :key="row.num">
                  <td class="col-num">{{ row.num }}</td>
                  <td class="col-author">{{ row.author }}</td>
                  <td class="col-topic">{{ row.topic }}</td>
                  <td>{{ row.takeaway }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-else class="batch2-grid">
            <div v-for="grp in batch2Groups" :key="grp.title" class="batch2-card">
              <h3>{{ grp.title }}</h3>
              <ul>
                <li v-for="line in grp.items" :key="line">{{ line }}</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Chapter 06: 32 Benchmark Sites & Inspiration Directory -->
        <section id="pb-sites" class="doc-section">
          <header class="sec-head">
            <span class="sec-num">CHAPTER 06</span>
            <h2>32 个高审美标杆站 &amp; 灵感网站速查库</h2>
            <p>以后做新项目找情绪板、版式坐标或微交互灵感，直接从下面这批高纯度入口挑。</p>
          </header>

          <div class="site-head-row">
            <strong>32 个顶配审美标杆站</strong>
            <div class="archive-tabs" data-elastic-tabs="pill" role="tablist">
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

          <div class="bench-grid">
            <div v-for="site in currentSites" :key="site.category + site.num" class="bench-card">
              <span class="bench-num">{{ site.num }}</span>
              <div>
                <strong>{{ site.name }}</strong>
                <p>{{ site.note }}</p>
              </div>
            </div>
          </div>

          <div class="insp-groups">
            <div v-for="group in inspirationGroups" :key="group.title" class="insp-card">
              <h3>{{ group.title }}</h3>
              <div class="insp-links">
                <a
                  v-for="link in group.links"
                  :key="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>{{ link.name }} ↗</strong>
                  <small>{{ link.note }}</small>
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- Cross-manual footer -->
        <footer class="manual-footer">
          <a class="manual-nav-card" :href="withBase('/ui-lab/design-rules')">
            <small>← 上一篇馆藏手册</small>
            <strong>AI 高级感网页执行规范</strong>
          </a>
          <a class="manual-nav-card is-next" :href="withBase('/ui-lab/')">
            <small>返回展馆实景 →</small>
            <strong>交互灵感馆 · 46 项实景特效陈列</strong>
          </a>
        </footer>
      </article>

      <!-- Right sticky elastic TOC -->
      <aside class="pb-aside" aria-label="档案章节目录">
        <div class="toc-box">
          <span class="toc-title">档案目录</span>
          <div class="toc-list">
            <span
              class="toc-indicator"
              :style="{ transform: `translateY(${activeIndex * 38}px)` }"
              aria-hidden="true"
            ></span>
            <button
              v-for="ch in chapters"
              :key="ch.id"
              type="button"
              class="toc-link"
              :class="{ 'is-active': activeChapter === ch.id }"
              @click="jumpTo(ch.id)"
            >
              <span>{{ ch.num }}</span>
              {{ ch.label }}
            </button>
          </div>
          <div class="toc-extra">
            <a :href="withBase('/ui-lab/design-rules')">读《执行规范》 →</a>
            <a :href="withBase('/ui-lab/')">回展馆试特效 ↗</a>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.pb-doc {
  position: relative;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}

.pb-ribbon-slot {
  position: sticky;
  top: 66px;
  z-index: 16;
  height: 54px;
  margin-bottom: 24px;
}

.pb-ribbon {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 16px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-nav-bg, var(--evo-panel));
  backdrop-filter: blur(14px);
  transition: box-shadow 0.2s ease;
}

.pb-ribbon.is-compact {
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
}

.pb-ribbon-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.pb-ribbon-tag {
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-size: 11px;
  font-weight: 600;
  flex: 0 0 auto;
}

.pb-ribbon-left strong {
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.pb-ribbon-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
}

.pb-ribbon-link {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
}

.pb-ribbon-link.is-accent {
  border-color: var(--evo-info);
  color: var(--evo-info);
}

.pb-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 236px;
  gap: 32px;
  align-items: start;
}

.doc-section {
  scroll-margin-top: 134px;
  padding-bottom: 40px;
  margin-bottom: 40px;
  border-bottom: 1px solid var(--evo-line);
}

.doc-section:last-of-type {
  border-bottom: 0;
  margin-bottom: 16px;
}

.sec-head {
  margin-bottom: 22px;
}

.sec-num {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--evo-info);
  margin-bottom: 6px;
}

.sec-head h2 {
  margin: 0;
  font: 500 clamp(22px, 2.8vw, 30px) / 1.32 var(--evo-serif);
  border: 0;
  padding: 0;
}

.sec-head p {
  margin: 8px 0 0;
  font-size: 14.5px;
  line-height: 1.85;
  color: var(--evo-muted);
}

.consensus-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}

.consensus-card,
.hallmark-card,
.pitfall-card,
.batch2-card,
.insp-card {
  border: 1px solid var(--evo-line);
  border-radius: 14px;
  background: var(--evo-panel);
  padding: 18px;
}

.c-num,
.pf-tag,
.hl-badge {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  font-weight: 600;
  color: var(--evo-info);
  margin-bottom: 6px;
}

.consensus-card h3,
.pitfall-card h3,
.batch2-card h3,
.insp-card h3 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
}

.consensus-card p,
.pitfall-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.78;
  color: var(--evo-muted);
}

.hallmark-row,
.pitfall-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.hallmark-card h4 {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 600;
}

.hallmark-card ul,
.batch2-card ul {
  margin: 0;
  padding-left: 16px;
  display: grid;
  gap: 6px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--evo-muted);
}

/* Dictionary toolbar & cards */
.dict-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 18px;
}

.dict-search-box input {
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-text);
  font-size: 14px;
}

.dict-search-box input:focus {
  outline: 2px solid var(--evo-info);
  outline-offset: 2px;
}

.dict-tabs,
.archive-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dict-tabs button,
.archive-tabs button {
  min-height: 36px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  color: var(--evo-muted);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}

.dict-tabs button[aria-selected='true'],
.archive-tabs button[aria-selected='true'] {
  border-color: var(--evo-info);
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-weight: 600;
}

.dict-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.dict-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--evo-line);
  border-radius: 14px;
  background: var(--evo-panel);
  padding: 15px;
  transition: border-color 0.16s ease, transform 0.16s ease;
}

.dict-card:hover {
  border-color: var(--evo-info);
  transform: translateY(-1px);
}

.dict-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.dict-num {
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  color: var(--evo-info);
}

.dict-status {
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--evo-line);
  font-size: 10.5px;
  color: var(--evo-muted);
}

.dict-status.is-live {
  border-color: var(--evo-info);
  background: var(--evo-info-soft);
  color: var(--evo-info);
}

.dict-card h3 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 600;
}

.dict-en {
  display: block;
  margin-top: 3px;
  font-size: 11.5px;
  color: var(--evo-muted);
}

.dict-tip {
  margin: 8px 0 12px;
  font-size: 13px;
  line-height: 1.72;
  color: var(--evo-muted);
  flex: 1;
}

.dict-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--evo-line);
}

.dict-where {
  font-size: 11.5px;
  color: var(--evo-muted);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dict-copy-btn {
  flex: 0 0 auto;
  min-height: 30px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}

.dict-copy-btn:hover {
  border-color: var(--evo-info);
}

.dict-copy-btn.is-copied {
  border-color: var(--evo-accent);
  background: var(--evo-accent);
  color: var(--evo-accent-ink, #fff);
}

.dict-empty {
  text-align: center;
  padding: 36px 20px;
  border-radius: 14px;
  border: 1px dashed var(--evo-line);
  background: var(--evo-panel);
}

.dict-empty p {
  margin: 0 0 12px;
  color: var(--evo-muted);
  font-size: 14px;
}

.mini-reset-btn {
  min-height: 38px;
  padding: 0 14px;
  border-radius: 9px;
  border: 1px solid var(--evo-info);
  background: var(--evo-info-soft);
  color: var(--evo-info);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

/* 12 Palettes + Try-on */
.palettes-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.pal-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}

.pal-card.is-trying {
  border-color: var(--evo-accent);
  box-shadow: 0 0 0 1px var(--evo-accent);
}

.pal-strip {
  display: flex;
  height: 22px;
  border-radius: 7px;
  overflow: hidden;
  border: 1px solid rgba(127, 127, 127, 0.2);
}

.pal-meta small {
  font-size: 11px;
  color: var(--evo-info);
}

.pal-meta h3 {
  margin: 3px 0 4px;
  font-size: 14.5px;
  font-weight: 600;
}

.pal-meta p {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--evo-muted);
}

.pal-swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.hex-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 7px;
  border-radius: 6px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 10.5px;
  cursor: pointer;
}

.hex-chip i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  border: 1px solid rgba(127, 127, 127, 0.25);
}

.try-skin-btn {
  margin-top: auto;
  min-height: 36px;
  padding: 0 10px;
  border-radius: 9px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  color: var(--evo-text);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}

.try-skin-btn:hover {
  border-color: var(--evo-accent);
  color: var(--evo-accent);
}

.try-skin-btn.is-active {
  border-color: var(--evo-accent);
  background: var(--evo-accent);
  color: var(--evo-accent-ink, #fff);
  font-weight: 600;
}

/* Archive table with horizontal edge fade */
.table-scroll-wrap {
  margin-top: 14px;
  overflow-x: auto;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}

.archive-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.archive-table th {
  text-align: left;
  padding: 12px 14px;
  background: var(--evo-surface);
  color: var(--evo-text);
  font-weight: 600;
  border-bottom: 1px solid var(--evo-line);
  white-space: nowrap;
}

.archive-table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--evo-line);
  color: var(--evo-muted);
  line-height: 1.7;
  vertical-align: top;
}

.archive-table tbody tr:nth-child(even) {
  background: var(--evo-surface);
}

.archive-table tbody tr:last-child td {
  border-bottom: 0;
}

.col-num {
  font-family: ui-monospace, SFMono-Regular, monospace;
  color: var(--evo-info) !important;
  font-weight: 600;
}

.col-author {
  white-space: nowrap;
  color: var(--evo-text) !important;
  font-weight: 500;
}

.col-topic {
  min-width: 170px;
  color: var(--evo-text) !important;
}

.batch2-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

/* Benchmark sites & inspiration links */
.site-head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.site-head-row strong {
  font-size: 16px;
}

.bench-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

.bench-card {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}

.bench-num {
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  color: var(--evo-info);
  margin-top: 2px;
}

.bench-card strong {
  display: block;
  font-size: 13px;
}

.bench-card p {
  margin: 3px 0 0;
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--evo-muted);
}

.insp-groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.insp-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.insp-links a {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 9px 11px;
  border-radius: 10px;
  border: 1px solid var(--evo-line);
  background: var(--evo-surface);
  text-decoration: none;
  color: var(--evo-text);
  transition: border-color 0.16s ease;
}

.insp-links a:hover {
  border-color: var(--evo-info);
}

.insp-links strong {
  font-size: 13px;
  color: var(--evo-info);
}

.insp-links small {
  font-size: 11.5px;
  color: var(--evo-muted);
}

.manual-footer {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 28px;
}

.manual-nav-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
  text-decoration: none;
  color: var(--evo-text);
  transition: border-color 0.18s ease, transform 0.18s ease;
}

.manual-nav-card:hover {
  border-color: var(--evo-info);
  transform: translateY(-2px);
}

.manual-nav-card.is-next {
  text-align: right;
}

.manual-nav-card small {
  font-size: 12px;
  color: var(--evo-info);
}

.manual-nav-card strong {
  font-size: 15px;
  font-weight: 600;
}

/* Right sticky elastic TOC */
.pb-aside {
  position: sticky;
  top: 136px;
}

.toc-box {
  padding: 16px;
  border-radius: 14px;
  border: 1px solid var(--evo-line);
  background: var(--evo-panel);
}

.toc-title {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--evo-muted);
  margin-bottom: 10px;
}

.toc-list {
  position: relative;
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--evo-line);
  padding-left: 10px;
}

.toc-indicator {
  position: absolute;
  left: -1.5px;
  top: 5px;
  width: 2.5px;
  height: 28px;
  border-radius: 999px;
  background: var(--evo-accent);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.toc-link {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 8px;
  border: 0;
  background: transparent;
  color: var(--evo-muted);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
  transition: color 0.16s ease, background-color 0.16s ease;
}

.toc-link span {
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 11px;
  opacity: 0.7;
}

.toc-link:hover,
.toc-link.is-active {
  color: var(--evo-text);
  font-weight: 600;
  background: var(--evo-info-soft);
}

.toc-extra {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--evo-line);
}

.toc-extra a {
  font-size: 12.5px;
  color: var(--evo-info);
  text-decoration: none;
  padding: 4px 0;
}

.toc-extra a:hover {
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .pb-layout {
    grid-template-columns: 1fr;
  }
  .pb-aside {
    display: none;
  }
  .bench-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .consensus-grid,
  .hallmark-row,
  .dict-grid,
  .palettes-grid,
  .pitfall-grid,
  .batch2-grid,
  .insp-groups,
  .manual-footer {
    grid-template-columns: 1fr;
  }
  .bench-grid {
    grid-template-columns: 1fr;
  }
  .pb-ribbon-left strong {
    display: none;
  }
  .manual-nav-card.is-next {
    text-align: left;
  }
}
</style>
