import { THOUGHT_CATEGORIES, excerpt } from '../ocean-layout.js'
import { data as credits } from './credits.data'
import pond from '../../.vitepress/theme/components/jiangnan-home/assets/scene-pond.webp'
import pavilion from '../../.vitepress/theme/components/jiangnan-home/assets/scene-pavilion.webp'
import osmanthus from '../../.vitepress/theme/components/jiangnan-home/assets/scene-osmanthus.webp'

export const boards = [...THOUGHT_CATEGORIES, '脑洞实验']
export const kinds = ['图片', '链接', '文字', '配色', '代码'] as const
export type Point = { x: number; y: number }
export type Rect = Point & { width: number; height: number }
export type Thought = { id: string; cat: string; text: string; title: string; settled: boolean }
type Base = {
  id: string
  boardId: string
  title: string
  summary: string
  tags: string[]
  sourceName?: string
  sourceUrl?: string
  body?: string
  position?: Point
  width?: number
  rotation?: number
  demo?: boolean
}
export type Card = Base &
  (
    | { kind: '图片'; image: string; alt: string; sourceName: string; licenseUrl?: string }
    | { kind: '链接'; sourceName: string; sourceUrl: string; image?: string; alt?: string }
    | { kind: '文字'; body: string }
    | { kind: '配色'; hex: string }
    | { kind: '代码'; language: string; body: string }
  )
const [ai, desk, study, life, lab] = boards

function photo(key: string) {
  const credit = credits.find((item) => item.name === key)!
  return {
    image: credit.asset,
    sourceName: credit.author + ' · ' + credit.license,
    sourceUrl: credit.page,
    licenseUrl: credit.licenseUrl,
  }
}
const home = { sourceName: '博客首页', sourceUrl: '/' }

// These examples use existing site artwork and credited photographs, never private text.
const examples: Card[] = [
  {
    kind: '图片',
    id: 'keys',
    boardId: ai,
    ...photo('video'),
    title: '键盘上的分区',
    alt: '彩色剪辑键盘与调音台',
    summary: '把一组常用指令做成容易辨认的色块。',
    tags: ['快捷键', '交互'],
    rotation: -4,
  },
  {
    kind: '代码',
    id: 'unique',
    boardId: ai,
    title: '去掉重复标签',
    summary: '保留标签第一次出现的顺序。',
    language: 'JavaScript',
    body: 'function unique(tags) {\n  return [...new Set(tags)]\n}',
    tags: ['数组', '标签'],
  },
  {
    kind: '配色',
    id: 'red',
    boardId: ai,
    title: '朱砂印泥',
    hex: '#D9442E',
    summary: '给需要一眼看到的动作留一抹朱红。',
    tags: ['红色', '强调色'],
  },
  {
    kind: '链接',
    id: 'tools',
    boardId: ai,
    title: '浏览智能工具',
    summary: '从工具目录寻找适合手头任务的助手。',
    sourceName: '站内导航',
    sourceUrl: '/nav/',
    tags: ['索引'],
  },
  {
    kind: '图片',
    id: 'pavilion',
    boardId: desk,
    ...home,
    image: pavilion,
    title: '临水茶轩',
    alt: '水边的茶轩与雨幕',
    summary: '用屋檐框住远景，让画面留出呼吸的地方。',
    tags: ['江南', '构图'],
    rotation: 3,
  },
  {
    kind: '配色',
    id: 'green',
    boardId: desk,
    title: '松针绿',
    hex: '#225D48',
    summary: '适合长时间铺在纸张背后的绿色。',
    tags: ['绿', '底板'],
  },
  {
    kind: '链接',
    id: 'archive',
    boardId: desk,
    title: '沿时间回看',
    summary: '试着把一组文章放回写作当天。',
    sourceName: '博客归档',
    sourceUrl: '/archiving/',
    tags: ['归档', '日历'],
  },
  {
    kind: '图片',
    id: 'chess',
    boardId: study,
    ...photo('thinking'),
    title: '落子之前',
    alt: '从侧面看国际象棋棋局',
    summary: '同样的棋局，换一个角度就会看到不同的线索。',
    tags: ['思考', '棋局'],
  },
  {
    kind: '配色',
    id: 'honey',
    boardId: study,
    title: '桂花蜜',
    hex: '#E9AC43',
    summary: '为值得重读的句子画一道暖黄色下划线。',
    tags: ['暖黄'],
  },
  {
    kind: '图片',
    id: 'autumn',
    boardId: life,
    ...home,
    image: osmanthus,
    title: '桂花时节',
    alt: '江南庭院里的桂花树',
    summary: '雨中的暖色，正好让目光停一停。',
    tags: ['江南', '秋天'],
    rotation: -3,
  },
  {
    kind: '图片',
    id: 'pond',
    boardId: life,
    ...home,
    image: pond,
    title: '池上听雨',
    alt: '细雨下的江南池塘',
    summary: '水纹可以表现时间，也能给静态画面留白。',
    tags: ['江南', '雨水'],
    rotation: 4,
  },
  {
    kind: '图片',
    id: 'pencils',
    boardId: lab,
    ...photo('design'),
    title: '色铅笔的次序',
    alt: '呈渐变排列的彩色铅笔',
    summary: '把颜色按冷暖排序，观察相邻颜色的变化。',
    tags: ['色彩', '渐变'],
    position: { x: 0, y: 0 },
    rotation: -4,
  },
  {
    kind: '代码',
    id: 'tilt',
    boardId: lab,
    title: '纸张轻轻抬起',
    language: 'CSS',
    summary: '用阴影与角度表现纸张的厚度。',
    body: '.paper:hover {\n  transform: rotate(-2deg);\n  box-shadow: 0 8px 18px #182e2855;\n}',
    tags: ['阴影', '交互'],
  },
  {
    kind: '配色',
    id: 'blue',
    boardId: lab,
    title: '深海蓝',
    hex: '#285A80',
    summary: '用冷色衬托偏黄的纸面。',
    tags: ['蓝色'],
  },
  {
    kind: '链接',
    id: 'tags',
    boardId: lab,
    title: '试试标签云',
    sourceName: '博客标签',
    sourceUrl: '/tag/',
    summary: '换一种方式，发现内容之间的联系。',
    tags: ['标签', '空间'],
  },
]

export function makeCards(records: Thought[]): Card[] {
  return [
    ...examples.map((card) => ({ ...card, demo: true })),
    ...records.map(({ id, cat, title, text, settled }): Card => {
      const url = text.match(/https?:\/\/[^\s，。；！？、）】<>"]+/i)?.[0]
      const base = {
        id,
        boardId: cat,
        title,
        summary: excerpt(text, 75),
        body: text,
        tags: settled ? ['已沉淀'] : [],
      }
      if (url && URL.canParse(url)) {
        const site = new URL(url).hostname
        return {
          ...base,
          kind: '链接',
          title: title === '灵感碎片' ? site : title,
          sourceName: site,
          sourceUrl: url,
        }
      }
      const remainder = text.trim().startsWith(title)
        ? text
            .trim()
            .slice(title.length)
            .replace(/^[，。！？：；、\s]+/, '')
        : text
      return { ...base, kind: '文字', summary: excerpt(remainder, 75) }
    }),
  ]
}
