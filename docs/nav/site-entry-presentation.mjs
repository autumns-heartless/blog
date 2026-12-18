const svg = (paths) => ({
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`,
})
const entries = {
  '/favorites/': [
    '收藏的文章、网站与阅读资料',
    '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/>',
  ],
  '/install/': [
    '安装软件，整理自己的开发环境',
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4m-3-10 2 2 4-4"/>',
  ],
  '/install/share/': [
    '查看共享的软件与装机配置',
    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8m-4-4v4m0-13v6m-3-3 3 3 3-3"/>',
  ],
  '/steam/': [
    '浏览 Steam 热门游戏与在线人数',
    '<path d="M7 7h10c3 0 5 11 2 12-2 1-4-3-5-3h-4c-1 0-3 4-5 3-3-1-1-12 2-12Z"/><path d="M7 10v4m-2-2h4m6-1h.01M18 13h.01"/>',
  ],
  '/todoList/': [
    '按周回看学习主题与进度',
    '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 3v3m8-3v3M4 9h16m-12 5 2 2 5-4"/>',
  ],
  '/todoList/recent': [
    '记录近期目标与待办事项',
    '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6m-6 4h6"/>',
  ],
  '/me/money-index': [
    '阶段工作回顾与述职资料',
    '<path d="M3 7h18v13H3zM8 7V4h8v3m-13 5h18m-11-2v4h4v-4"/>',
  ],
  '/me/resume/': [
    '个人经历、技能与项目介绍',
    '<path d="M14 3H5v18h14V8Z M14 3v5h5M8 16h8"/><circle cx="10" cy="11" r="2"/>',
  ],
  '/other/': [
    '认识更多朋友与个人站点',
    '<path d="m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0"/>',
  ],
  '/firework/': [
    '点亮烟花，看看不一样的夜空',
    '<path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3"/><circle cx="12" cy="12" r="2"/>',
  ],
  '/test-index': [
    '站内功能与交互效果试验',
    '<path d="M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10"/>',
  ],
  '/other/homeApp/': [
    '家电参数、装修选择与生活记录',
    '<path d="m3 11 9-8 9 8M5 10v11h14V10m-10 11v-7h6v7"/>',
  ],
  '/access/': [
    '管理站内阅读权限与访问设置',
    '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z M8 12l3 3 5-6"/>',
  ],
}
const fallback = [
  '打开页面，查看相关内容',
  '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
]
export function presentSiteEntry(entry) {
  const [desc, paths] = entries[entry.href] || fallback
  return { title: entry.title, link: entry.href, desc, icon: svg(paths) }
}
