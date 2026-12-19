export interface JiangnanScene {
  id: string
  name: string
  poem: string
  image: string
  rainIntensity: number
  tint: [number, number, number]
  toneGradient: string
}

export interface HaloPortal {
  id: 'tea' | 'scroll' | 'umbrella' | 'bamboo' | 'lantern'
  label: string
  subtitle: string
  href: string
  angleDeg: number
  accent: string
}

export interface FeaturedArticle {
  title: string
  summary: string
  date: string
  category: string
  tags: string[]
  href: string
}

export interface TeaMenuLink {
  label: string
  note: string
  href: string
}

export const JIANGNAN_SCENES: JiangnanScene[] = [
  {
    id: 'pavilion',
    name: '临水茶轩',
    poem: '黛瓦滴雨成帘，轩窗一盏暖灯映池烟',
    image: '/images/jiangnan-home/scene-pavilion.jpg',
    rainIntensity: 0.55,
    tint: [0.05, 0.13, 0.14],
    toneGradient:
      'radial-gradient(circle at 72% 42%, rgba(227, 181, 110, 0.12), transparent 44%), radial-gradient(circle at 26% 62%, rgba(92, 174, 168, 0.14), transparent 54%)',
  },
  {
    id: 'osmanthus',
    name: '桂雨轩窗',
    poem: '细雨润瓦金桂落，暮色微澜暖茶烟',
    image: '/images/jiangnan-home/scene-osmanthus.jpg',
    rainIntensity: 0.48,
    tint: [0.08, 0.12, 0.13],
    toneGradient:
      'radial-gradient(circle at 78% 58%, rgba(232, 178, 98, 0.16), transparent 46%), radial-gradient(circle at 22% 32%, rgba(84, 146, 166, 0.13), transparent 52%)',
  },
  {
    id: 'pond',
    name: '雨打荷池',
    poem: '青石拱桥锁薄雾，千点微澜散碧波',
    image: '/images/jiangnan-home/scene-pond.jpg',
    rainIntensity: 0.65,
    tint: [0.04, 0.12, 0.14],
    toneGradient:
      'radial-gradient(circle at 66% 36%, rgba(128, 212, 206, 0.14), transparent 48%), radial-gradient(circle at 82% 48%, rgba(224, 186, 122, 0.09), transparent 36%)',
  },
]

export const HALO_PORTALS: HaloPortal[] = [
  {
    id: 'tea',
    label: '煮茶 · 收藏',
    subtitle: '留住好文与灵感',
    href: '/favorites/',
    angleDeg: -144,
    accent: '#9bd5cf',
  },
  {
    id: 'bamboo',
    label: '赏竹 · 工具榜',
    subtitle: '精选 AI 工具与资源',
    href: '/ai-resources/',
    angleDeg: -46,
    accent: '#8ed6bd',
  },
  {
    id: 'scroll',
    label: '读卷 · 文章',
    subtitle: 'AI、前端与工程实践',
    href: '/articles/',
    angleDeg: 28,
    accent: '#9ccbe0',
  },
  {
    id: 'umbrella',
    label: '听雨 · 提示词',
    subtitle: '看懂用途，一键复用',
    href: '/prompts/',
    angleDeg: 94,
    accent: '#b4e0db',
  },
  {
    id: 'lantern',
    label: '寻灯 · 关于',
    subtitle: '秋天没有心，即无忧愁',
    href: '/me/',
    angleDeg: 152,
    accent: '#e3b56e',
  },
]

export const FEATURED_ARTICLES: FeaturedArticle[] = [
  {
    title: 'AI 构建优化实践指南 V1：先评估，再动手',
    summary:
      '从一次真实 Vue/Vite 项目瘦身整理出的构建优化方法，覆盖可行性评估、遗留资源清理、数据去重、按需引入与生产验收。',
    date: '2026-12-16',
    category: '工程实践',
    tags: ['AI 编程', 'Vite', '性能优化'],
    href: '/workflow/ai-build-optimization',
  },
  {
    title: '用 OpenSpec 和 Codex 做短链接，先写清楚怎么验收',
    summary:
      '同一网址提交两次该拿到几个短码？从需求边界出发，用 OpenSpec 写提案与五个验收场景，再由自动化测试闭环核验。',
    date: '2026-12-13',
    category: '提效工具',
    tags: ['OpenSpec', 'Codex', '规范驱动'],
    href: '/efficiency/openspec',
  },
  {
    title: 'prompts.chat 使用指南：把社区模板改写为可验证任务',
    summary:
      '从网页查找高质量提示词，到通过 MCP 接入开发流，演示如何把泛泛的模板拆解为带边界条件的可执行检查项。',
    date: '2026-12-13',
    category: '提效工具',
    tags: ['提示词', 'MCP', '工作流'],
    href: '/efficiency/prompts-chat',
  },
]

export const TEA_MENU_LINKS: TeaMenuLink[] = [
  { label: '站内导航', note: '全站与关注博客', href: '/nav/' },
  { label: '装机中心', note: '软件与环境配置', href: '/install/' },
  { label: 'Steam 榜单', note: '实时在线人数', href: '/steam/' },
  { label: '灵感海洋', note: '私藏片段与念头', href: '/inspiration/' },
  { label: '时间归档', note: '按年回望旧篇', href: '/archiving/' },
]

export const RAIN_TAGS = [
  { label: 'AI 编程', href: '/tag/' },
  { label: '前端工程化', href: '/tag/' },
  { label: 'VitePress', href: '/tag/' },
  { label: '提效工具', href: '/tag/' },
  { label: '随笔茶记', href: '/archiving/' },
]

export const TEA_ROOM_NOTE = {
  title: '茶室随笔',
  body: '窗外细雨微凉，案头一盏清茶。写代码与煮茶相仿——火候要稳，心境要静，把重复的事交给工具，把时间留给值得琢磨的问题。',
}
