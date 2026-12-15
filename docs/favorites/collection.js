// 新收藏放在最前面。同一天按录入顺序排列，分类和标签直接从条目生成。
// id 用作本机状态的键，请保持唯一且稳定。封面可省略，站内链接从 / 开始。
export const statuses = ['待体验', '已体验', '使用中']

export const favorites = [
  {
    id: 'moneyprinterturbo',
    name: 'MoneyPrinterTurbo',
    category: 'AI 视频制作',
    date: '2026-12-15',
    status: '待体验',
    cover: '/favorites/city.svg',
    tags: ['自动剪辑', 'AI 配音', 'Windows'],
    summary: '输入主题或文案，自动找素材、配旁白、加字幕，剪成一条短视频。',
    note: '以后做一系列科普短视频时，可以先拿一篇博客试剪，看看能省下多少找素材的时间。',
    links: [
      { label: '我的入门教程', url: '/efficiency/moneyprinterturbo' },
      { label: 'GitHub', url: 'https://github.com/harry0703/MoneyPrinterTurbo' },
      { label: '下载桌面版', url: 'https://github.com/harry0703/MoneyPrinterTurbo/releases' },
    ],
  },
  {
    id: 'openfilm',
    name: 'OpenFilm',
    category: 'AI 视频制作',
    date: '2026-12-15',
    status: '已体验',
    cover: '/favorites/autumn.svg',
    tags: ['动态设计', '宣传片', 'AI Skill'],
    summary: '让 AI 编程助手用网页技术做动画，能逐个调整镜头、文字和转场。',
    note: '《秋天没有心》那支 15 秒博客宣传片就是用它做的。下次录产品演示，还能用它给代码和界面加动效。',
    links: [
      { label: '官网', url: 'https://openfilm.dev/' },
      { label: 'GitHub', url: 'https://github.com/openfilm/openfilm' },
      { label: '查看 Skill', url: 'https://www.skills.sh/openfilm/openfilm/openfilm' },
    ],
  },
]

export function filterFavorites(items, { query, category, tag, status, oldest }) {
  const words = query.toLowerCase().trim().split(/\s+/)
  const matches = items.filter((item) => {
    if (
      (category && item.category !== category) ||
      (tag && !item.tags.includes(tag)) ||
      (status && item.status !== status)
    )
      return false
    const text = [item.name, item.category, item.summary, item.note, ...item.tags]
      .join(' ')
      .toLowerCase()
    return words.every((word) => text.includes(word))
  })
  matches.sort((a, b) => b.date.localeCompare(a.date))
  return oldest ? matches.reverse() : matches
}
