// Public article navigation only. Maintain titles and destinations here.
export const categories = [
  {
    id: 'ai',
    title: 'AI 与提示词',
    shortTitle: 'AI 与提示词',
    series: 'AI & PROMPTS',
    description: '从提示词到 AI 工作流，整理可复用的方法与实践。',
  },
  {
    id: 'vue',
    title: 'Vue 与组件',
    shortTitle: 'Vue 与组件',
    series: 'VUE & COMPONENTS',
    description: '从框架用法到组件细节，让前端开发的经验有迹可循。',
  },
  {
    id: 'css',
    title: 'CSS 与前端技巧',
    shortTitle: 'CSS 技巧',
    series: 'CSS & CRAFT',
    description: '关于页面样式、布局与日常前端技巧的积累。',
  },
  {
    id: 'engineering',
    title: '部署与工程实践',
    shortTitle: '部署与工程',
    series: 'BUILD & DEPLOY',
    description: '记录构建、部署与工程实践中的方法。',
  },
  {
    id: 'tools',
    title: '工具与开发环境',
    shortTitle: '工具与环境',
    series: 'TOOLS & WORKFLOW',
    description: '把日常用到的工具与开发环境整理成可回看的入口。',
  },
  {
    id: 'data',
    title: '图谱与数据展示',
    shortTitle: '图谱与数据',
    series: 'GRAPH & DATA',
    description: '探索关系、地图与数据的可视化表达。',
  },
]

const entries = [
  {
    title: '提示词库：看懂用途，一键复制',
    url: '/prompts/',
    category: 'ai',
    coverTitle: ['提示词库', '看懂用途', '一键复制'],
  },
  {
    title: 'AI 构建优化实践指南 V1',
    url: '/workflow/ai-build-optimization',
    category: 'ai',
    coverTitle: ['AI 构建', '优化实践', '指南'],
  },
  {
    title: 'MoneyPrinterTurbo 短视频入门',
    url: '/efficiency/moneyprinterturbo',
    category: 'ai',
    coverTitle: ['短视频入门'],
  },
  {
    title: 'OpenSpec 与 Codex 短链接实战',
    url: '/efficiency/openspec',
    category: 'ai',
    coverTitle: ['OpenSpec', '× Codex', '短链接实战'],
  },
  {
    title: 'prompts.chat 使用指南',
    url: '/efficiency/prompts-chat',
    category: 'ai',
    coverTitle: ['prompts.chat', '使用指南'],
  },
  {
    title: '搭建内部 AI 提示词管理系统',
    url: '/efficiency/team-prompts',
    category: 'ai',
    coverTitle: ['搭建内部', 'AI 提示词', '管理系统'],
  },
  {
    title: 'DeepSeek R1 本地部署',
    url: '/other/deepseek/index',
    category: 'ai',
    coverTitle: ['DeepSeek R1', '本地部署'],
  },
  {
    title: 'vben 框架的示例页面',
    url: '/other/vben/example-index',
    category: 'vue',
    coverTitle: ['vben 框架', '示例页面'],
  },
  {
    title: 'Vue3 Api 盘点',
    url: '/other/vue3/api-index',
    category: 'vue',
    coverTitle: ['Vue 3', 'API 盘点'],
  },
  {
    title: 'Vue3 教程 - 1',
    url: '/other/vue3/tutorial-1-index',
    category: 'vue',
    coverTitle: ['Vue 3', '入门教程 · 上'],
  },
  {
    title: 'Vue3 教程 - 2',
    url: '/other/vue3/tutorial-2-index',
    category: 'vue',
    coverTitle: ['Vue 3', '入门教程 · 下'],
  },
  {
    title: '写给懒人的 Vue3 速查宝典',
    url: '/other/vue3/quickSearchTreasureBook-index',
    category: 'vue',
    coverTitle: ['写给懒人的', 'Vue 3', '速查宝典'],
  },
  {
    title: 'Vue2 组件封装',
    url: '/other/vue2/componentPackage/index',
    category: 'vue',
    coverTitle: ['Vue2 组件封装'],
  },
  {
    title: 'Vue3 性能优化的 10 个硬核技巧',
    url: '/other/vue3/po',
    category: 'vue',
    coverTitle: ['Vue 3 性能优化', '10 个硬核技巧'],
  },
  {
    title: '组件注册',
    url: '/other/vue3/component-registration',
    category: 'vue',
    coverTitle: ['组件注册'],
  },
  {
    title: '透传 Attributes',
    url: '/other/vue3/fallthrough-attributes',
    category: 'vue',
    coverTitle: ['透传 Attributes'],
  },
  {
    title: 'vben 框架的使用',
    url: '/other/vben/vben-frame-use',
    category: 'vue',
    coverTitle: ['vben 框架的使用'],
  },
  {
    title: '组合式函数',
    url: '/other/vue3/composables',
    category: 'vue',
    coverTitle: ['组合式函数'],
  },
  {
    title: 'vben 框架中如何引入 Modal',
    url: '/other/vben/import-modal',
    category: 'vue',
    coverTitle: ['vben 框架中如何引入 Modal'],
  },
  {
    title: 'vben 框架多表单的展示',
    url: '/other/vben/vben-forms',
    category: 'vue',
    coverTitle: ['vben 框架多表单的展示'],
  },
  {
    title: 'vben 框架富文本的改造',
    url: '/other/vben/rich-text',
    category: 'vue',
    coverTitle: ['vben 框架富文本的改造'],
  },
  {
    title: '100 个 CSS 优化技巧分享！',
    url: '/other/css/100CssSkills',
    category: 'css',
    coverTitle: ['100 个 CSS', '优化技巧'],
  },
  {
    title: '博客进化日志 · 登录后阅读',
    url: '/optimization/',
    category: 'engineering',
    coverTitle: ['博客进化日志'],
    requiresLogin: true,
  },
  {
    title: '打包部署',
    url: '/other/deploy/index',
    category: 'engineering',
    coverTitle: ['打包部署'],
  },
  {
    title: 'Code Inspector',
    url: '/other/codeInspector/index',
    category: 'engineering',
    coverTitle: ['Code Inspector'],
  },
  {
    title: '网页采集工具怎么选',
    url: '/efficiency/web-scraping-tools',
    category: 'tools',
    coverTitle: ['网页采集工具怎么选'],
  },
  {
    title: 'rae 网站接口抓取实战',
    url: '/efficiency/rae-api',
    category: 'tools',
    coverTitle: ['rae 网站接口抓取实战'],
  },
  {
    title: '软件分享',
    url: '/other/soft/SoftwareSharing-index',
    category: 'tools',
    coverTitle: ['软件分享'],
  },
  {
    title: '谷歌分享',
    url: '/other/soft/GoogleSharing-index',
    category: 'tools',
    coverTitle: ['谷歌分享'],
  },
  {
    title: 'VSCode 小技巧',
    url: '/other/vscode/VSCode-Tips-index',
    category: 'tools',
    coverTitle: ['VS Code', '小技巧'],
  },
  {
    title: 'VSCode 插件分享',
    url: '/other/vscode/VSCode-PluginSharing-index',
    category: 'tools',
    coverTitle: ['VS Code', '插件分享'],
  },
  {
    title: 'uniapp 问题记录',
    url: '/other/jwc/app',
    category: 'tools',
    coverTitle: ['uniapp 问题记录'],
  },
  {
    title: 'utools',
    url: '/other/tjq/utools',
    category: 'tools',
    coverTitle: ['utools'],
  },
  {
    title: 'Relation Graph 在线示例 - 会员版',
    url: '/relationgraph/index',
    category: 'data',
    coverTitle: ['Relation Graph', '在线示例'],
  },
  {
    title: 'FnMap',
    url: '/other/tjq/fnMap',
    category: 'data',
    coverTitle: ['FnMap'],
  },
  {
    title: 'Elpis 全栈架构与工程实践',
    url: '/elpis/index',
    category: 'engineering',
    coverTitle: ['Elpis', '全栈架构', '工程实践'],
  },
  {
    title: '电脑软件与插件',
    url: '/other/pcInstall/pcinstall-index',
    category: 'tools',
    coverTitle: ['电脑软件', '与插件'],
    requiresLogin: true,
    contentKind: 'article',
  },
  {
    title: '工作资料与 Office 预览',
    url: '/other/pcInstall/company-index',
    category: 'tools',
    coverTitle: ['工作资料', 'Office 预览'],
    requiresLogin: true,
    contentKind: 'article',
  },
  {
    title: '前端开发装机流程',
    url: '/other/pcInstall/index',
    category: 'tools',
    coverTitle: ['前端开发', '装机流程'],
    collection: false,
    requiresLogin: true,
  },
  {
    title: '性能优化',
    url: '/other/performance/optimization',
    category: 'engineering',
    coverTitle: ['性能优化'],
  },
  {
    title: '自用 VS Code 配置',
    url: '/other/pcInstall/vscode-setting-json',
    category: 'tools',
    coverTitle: ['VS Code', '自用配置'],
  },
  {
    title: 'Node.js 开发环境：nvm 与 Volta',
    url: '/other/pcInstall/nodeInstall',
    category: 'tools',
    coverTitle: ['Node.js 环境', 'nvm 与 Volta'],
  },
]

const palette = [
  ['#bf765b', '#291d1a'],
  ['#263f48', '#e1d1ad'],
  ['#d8c9a9', '#383f37'],
  ['#646f53', '#eee5c9'],
  ['#667989', '#f7e7ca'],
  ['#9b5548', '#f2d6ac'],
  ['#343c5a', '#ded2b3'],
  ['#baa168', '#35372c'],
  ['#486c60', '#e1dfb9'],
  ['#815f70', '#efdfc0'],
]

export const articles = entries.map((entry, id) => ({
  ...entry,
  id,
  series: categories.find((category) => category.id === entry.category).series,
  color: palette[(id + Math.floor(id / 7)) % palette.length],
  spine: [2, 4, 9, 12, 18, 26, 30].includes(id),
  art: ['orbit', 'grid', 'block', 'wave'][id % 4],
  requiresLogin: entry.requiresLogin || false,
}))

export function filterArticles(category = '', query = '') {
  const normalized = query.trim().toLocaleLowerCase()
  return articles.filter(
    (book) =>
      (!category || book.category === category) &&
      book.title.toLocaleLowerCase().includes(normalized),
  )
}
