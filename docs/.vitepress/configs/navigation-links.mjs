// Shared by the header and the server-side directory deduplication.
export const symbiosis = {
  text: '共生计划',
  items: [
    { text: '01　跳跳的诞生', link: '/archiving/2026/12/15/tiaotiao' },
    { text: '02　完整建设进度表', link: '/archiving/2026/12/18/tiaotiao-short' },
  ],
}

export const headerNavigation = [
  { text: '站内导航', link: '/nav/', activeMatch: '^/nav/' },
  { text: 'AI 工具榜', link: '/ai-resources/', activeMatch: '^/ai-resources/' },
  { text: '提示词', link: '/prompts/', activeMatch: '^/prompts/' },
  {
    text: '文章',
    link: '/articles/',
    activeMatch: '^/(articles|workflow|efficiency|elpis|other|relationgraph)(/|$)',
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

// Child destinations already reachable from these header sections.
export const headerContentPrefixes = ['/ai-resources/', '/prompts/']
