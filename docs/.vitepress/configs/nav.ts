import type { DefaultTheme } from 'vitepress'

export const nav: DefaultTheme.Config['nav'] = [
  { text: '导航网站', link: '/nav/', activeMatch: '^/nav/' },
  {
    text: '文章',
    link: '/articles/',
    activeMatch: '^/(articles|workflow|efficiency|other|relationgraph)(/|$)',
  },
  { text: '灵感海洋', link: '/inspiration/', activeMatch: '^/inspiration/' },
  { text: '关于我', link: '/me/', activeMatch: '^/me/' },
]
