import type { DefaultTheme } from 'vitepress'
import { symbiosis } from './symbiosis'

export const nav: DefaultTheme.Config['nav'] = [
  { text: '站内导航', link: '/nav/', activeMatch: '^/nav/' },
  { text: 'AI 工具榜', link: '/ai-resources/', activeMatch: '^/ai-resources/' },
  { text: '提示词', link: '/prompts/', activeMatch: '^/prompts/' },
  {
    text: '文章',
    link: '/articles/',
    activeMatch: '^/(articles|workflow|efficiency|other|relationgraph)(/|$)',
  },
  {
    text: '内容索引',
    activeMatch: '^/(tag|archiving)/?(?:index(?:\\.html)?)?$',
    items: [
      { text: '标签浏览', link: '/tag/' },
      { text: '时间归档', link: '/archiving/' },
    ],
  },
  {
    text: symbiosis.text,
    link: symbiosis.items[0].link,
    activeMatch: `^(?:${symbiosis.items.map(({ link }) => link).join('|')})$`,
  },
  { text: '灵感海洋', link: '/inspiration/', activeMatch: '^/inspiration/' },
  { text: '关于我', link: '/me/', activeMatch: '^/me/' },
]
