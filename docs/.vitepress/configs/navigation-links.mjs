// Shared by the header and the server-side directory deduplication.
export const symbiosis = {
  text: '共生计划',
  items: [
    { text: '01　跳跳的诞生', link: '/archiving/2026/12/15/tiaotiao' },
    { text: '02　完整建设进度表', link: '/archiving/2026/12/18/tiaotiao-short' },
  ],
}

export const headerNavigation = [
  { text: '作品集', link: '/works/', activeMatch: '^/works/' },
  {
    text: '笔记',
    activeMatch: '^/(notes|articles|tag|archiving|workflow|efficiency|elpis|other|relationgraph)(/|$)',
    items: [
      { text: '文章书架', link: '/articles/' },
      { text: '标签浏览', link: '/tag/' },
      { text: '时间归档', link: '/archiving/' },
      ...symbiosis.items,
    ],
  },
  {
    text: 'AI 实验室',
    activeMatch: '^/(ai|ai-resources|prompts|ui-lab)(/|$)',
    items: [
      { text: '实践与工作流', link: '/ai/' },
      { text: 'AI 工具榜', link: '/ai-resources/' },
      { text: '提示词', link: '/prompts/' },
      { text: '交互灵感馆', link: '/ui-lab/' },
    ],
  },
  { text: '前沿雷达', link: '/radar/', activeMatch: '^/radar/' },
  { text: '成长', link: '/growth/', activeMatch: '^/growth/' },
  { text: '关于我', link: '/me/', activeMatch: '^/me/' },
  {
    text: '传送门',
    activeMatch: '^/(portals|nav|inspiration)(/|$)',
    items: [
      { text: '站内导航与友链', link: '/portals/' },
      { text: '灵感海洋', link: '/inspiration/' },
    ],
  },
]

// Child destinations already reachable from these header sections.
export const headerContentPrefixes = ['/ai-resources/', '/prompts/']
