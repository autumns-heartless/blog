import pavilionDesktop from './assets/scene-pavilion.webp'
import pavilionMobile from './assets/scene-pavilion-mobile.webp'
import osmanthusDesktop from './assets/scene-osmanthus.webp'
import osmanthusMobile from './assets/scene-osmanthus-mobile.webp'
import pondDesktop from './assets/scene-pond.webp'
import pondMobile from './assets/scene-pond-mobile.webp'

export interface JiangnanScene {
  id: string
  name: string
  poem: string
  image: string
  mobileImage: string
  lqip: string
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

interface NetworkInfoLike {
  saveData?: boolean
  effectiveType?: string
}

export function isConstrainedNetwork(): boolean {
  if (typeof navigator === 'undefined') return false
  const conn = (navigator as Navigator & { connection?: NetworkInfoLike }).connection
  if (!conn) return false
  if (conn.saveData) return true
  return /^(slow-2g|2g|3g)$/i.test(conn.effectiveType || '')
}

export function resolveSceneImage(scene: JiangnanScene, viewportWidth?: number): string {
  if (isConstrainedNetwork()) return scene.mobileImage
  const w = viewportWidth ?? (typeof window !== 'undefined' ? window.innerWidth : 1440)
  return w <= 820 ? scene.mobileImage : scene.image
}

export const JIANGNAN_SCENES: JiangnanScene[] = [
  {
    id: 'pavilion',
    name: '临水茶轩',
    poem: '黛瓦滴雨成帘，轩窗一盏暖灯映池烟',
    image: pavilionDesktop,
    mobileImage: pavilionMobile,
    lqip: 'data:image/webp;base64,UklGRpICAABXRUJQVlA4WAoAAAAgAAAAHwAAEQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggpAAAAHAFAJ0BKiAAEgA+yViiTKelIyIwGAgA8BkJZwC4MDISqGxzU5qfdYFocF+qaixve1tSAEAA/u8/rXHta1u+cKrj85IGs7ZaUTR6y56m0a1S9DNEHxHTluEhqO1XjwFB/D/Fpmet7XNCMWxWMHTa9z+1ndhjPOmL9+v3U5VFn453ayztCBQg4cz4rwaXhufD4r2YqFDvLI9i4ZR0XwMYcGXKFyAA',
    rainIntensity: 0.55,
    tint: [0.05, 0.13, 0.14],
    toneGradient:
      'radial-gradient(circle at 72% 42%, rgba(227, 181, 110, 0.12), transparent 44%), radial-gradient(circle at 26% 62%, rgba(92, 174, 168, 0.14), transparent 54%)',
  },
  {
    id: 'osmanthus',
    name: '桂雨轩窗',
    poem: '细雨润瓦金桂落，暮色微澜暖茶烟',
    image: osmanthusDesktop,
    mobileImage: osmanthusMobile,
    lqip: 'data:image/webp;base64,UklGRoYCAABXRUJQVlA4WAoAAAAgAAAAHwAAEQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggmAAAAFAFAJ0BKiAAEgA+vVChSyclIyGwDADgF4ljALTtssFz20ld9dVP6fPwGGv80+nBBFTMoADOKb1YpQrRgwhe5zmmTj2Ln276B+B4+WMNEe9IwT/r/dwsT4hCTQOfh00tkDqZDfq7RQqKle6wOZKkPKIiNQGKtVnJEB1GZNXN3+4y9MUt4R1mYurYFWp6QCDnEAYuPXARdgAA',
    rainIntensity: 0.48,
    tint: [0.08, 0.12, 0.13],
    toneGradient:
      'radial-gradient(circle at 78% 58%, rgba(232, 178, 98, 0.16), transparent 46%), radial-gradient(circle at 22% 32%, rgba(84, 146, 166, 0.13), transparent 52%)',
  },
  {
    id: 'pond',
    name: '雨打荷池',
    poem: '青石拱桥锁薄雾，千点微澜散碧波',
    image: pondDesktop,
    mobileImage: pondMobile,
    lqip: 'data:image/webp;base64,UklGRpYCAABXRUJQVlA4WAoAAAAgAAAAHwAAEQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggqAAAABAFAJ0BKiAAEgA+yVqnTaelI6IoCqjwGQllAL1YMHpDYJ58SRX/DOB3MAgmfISVVygA/ve+i38Q53/bv34Ntqzu/gdNmZtP/eHuXKrD0+8ExmZh9CIbHZ8rbQmaJeXGVfSPgpXwMbO//0KpoGD7b05IH0cPmjRNUT4JqP0gGKlwpYCekStF4n1xGdxqYrTwDTNk/1HOQAukIQlh4qBk6OwTJgmlmqAAAA==',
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
