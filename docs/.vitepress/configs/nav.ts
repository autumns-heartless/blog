import type { DefaultTheme } from 'vitepress'

export const nav: DefaultTheme.Config['nav'] = [
  // { text: '白酒找我', link: 'https://www.baidu.com' },
  { text: '导航网站', link: '/nav/', activeMatch: '^/nav/' },
  { text: '我的收藏夹', link: '/favorites/', activeMatch: '^/favorites/' },
  { text: '装机中心', link: '/install/', activeMatch: '^/install/' },
  { text: 'Steam 榜单', link: '/steam/', activeMatch: '^/steam/' },
  { text: '近期规划', link: '/todoList/recent', activeMatch: '^/todoList/recent' },
  // { text: '待办清单', link: '/todoList/', activeMatch: '^/todoList/' },
  {
    text: '前端物语',
    items: [
      { text: 'JavaScript 基础知识', link: '/fe/javascript/types' },
      { text: 'ES6 常用知识', link: '/fe/es6/' },
      { text: 'TypeScript 基础知识', link: '/fe/typescript/base' },
      { text: '浏览器相关知识', link: '/fe/browser/' },
    ],
    activeMatch: '^/fe',
  },
  {
    text: 'Workflow',
    items: [
      { text: 'AI 构建优化实践指南 V1', link: '/workflow/ai-build-optimization' },
      {
        text: '常用工具/方法',
        items: [
          { text: '工具库整理', link: '/workflow/utils/library' },
          { text: '常用正则整理', link: '/workflow/utils/regexp' },
          { text: '常用方法整理', link: '/workflow/utils/function' },
        ],
      },
      {
        text: 'CSS 相关',
        items: [
          { text: 'CSS 语法', link: '/workflow/css/spec' },
          { text: 'CSS 奇淫技巧', link: '/workflow/css/tricks' },
          { text: 'Sass 常用技巧', link: '/workflow/sass/' },
        ],
      },
      {
        text: 'Vue 小技巧',
        link: '/workflow/vue/',
      },
      { text: 'npm 常用命令', link: '/workflow/node/npm' },
      {
        text: '终端相关',
        items: [
          { text: 'Zsh 配置', link: '/workflow/terminal/zsh' },
          { text: '命令行工具', link: '/workflow/terminal/toolkit' },
          { text: 'Shell 命令', link: '/workflow/terminal/shell' },
        ],
      },
      { text: 'Git 相关技巧', link: '/workflow/git/' },
      { text: 'Git 命令清单', link: '/workflow/git/command' },
    ],
    activeMatch: '^/workflow',
  },
  { text: '踩坑记录', link: '/pit/npm', activeMatch: '^/pit' },
  {
    text: '提效工具',
    items: [
      {
        text: '软件推荐与配置',
        items: [
          { text: '多平台软件', link: '/efficiency/software/cross-platform' },
          { text: 'Mac 平台', link: '/efficiency/software/mac' },
          { text: 'Windows 平台', link: '/efficiency/software/windows' },
          { text: '浏览器设置与扩展', link: '/efficiency/software/browser' },
          { text: 'Visual Studio Code 配置', link: '/efficiency/software/vscode' },
          { text: 'WebStorm 配置', link: '/efficiency/software/webstorm' },
        ],
      },
      { text: '在线工具', link: '/efficiency/online-tools' },
      { text: 'MoneyPrinterTurbo 短视频入门', link: '/efficiency/moneyprinterturbo' },
      { text: 'OpenSpec 与 Codex 短链接实战', link: '/efficiency/openspec' },
      { text: '网页采集工具怎么选', link: '/efficiency/web-scraping-tools' },
      { text: 'rae 网站接口抓取实战', link: '/efficiency/rae-api' },
      { text: 'prompts.chat 使用指南', link: '/efficiency/prompts-chat' },
      { text: '搭建内部 AI 提示词管理系统', link: '/efficiency/team-prompts' },
      { text: '书签脚本', link: '/efficiency/bookmark-scripts' },
    ],
    activeMatch: '^/efficiency',
  },
  {
    text: '其他成员',
    items: [
      {
        text: '张开朗呀~',
        items: [
          { text: '打包部署', link: '/other/deploy/index' },
          { text: 'Code Inspector', link: '/other/codeInspector/index' },
          { text: 'vben框架的示例页面', link: '/other/vben/example-index' },
          { text: '100个CSS优化技巧分享！', link: '/other/css/100CssSkills' },
          { text: 'Vue3 Api盘点', link: '/other/vue3/api-index' },
          { text: 'Vue3教程 - 1', link: '/other/vue3/tutorial-1-index' },
          { text: 'Vue3教程 - 2', link: '/other/vue3/tutorial-2-index' },
          { text: '写给懒人的Vue3速查宝典', link: '/other/vue3/quickSearchTreasureBook-index' },
          { text: '软件分享', link: '/other/soft/SoftwareSharing-index' },
          { text: '谷歌分享', link: '/other/soft/GoogleSharing-index' },
          { text: 'VSCode小技巧', link: '/other/vscode/VSCode-Tips-index' },
          { text: 'VSCode插件分享', link: '/other/vscode/VSCode-PluginSharing-index' },
          { text: 'Vue2 组件封装', link: '/other/vue2/componentPackage/index' },
          { text: 'Relation Graph 在线示例 - 会员版', link: '/relationgraph/index' },
          { text: '后台管理系统模板', link: '/other/openSource/vue-admin-template/index' },
          { text: 'DeepSeek R1 本地部署', link: '/other/deepseek/index' },
          { text: 'Vue3 性能优化的 10 个硬核技巧', link: '/other/vue3/po' },
        ],
      },
      {
        text: 'ejll',
        items: [
          { text: '组件注册', link: '/other/vue3/component-registration' },
          { text: '透传 Attributes', link: '/other/vue3/fallthrough-attributes' },
          { text: 'vben框架的使用', link: '/other/vben/vben-frame-use' },
        ],
      },
      {
        text: '井文超',
        items: [
          { text: '组合式函数', link: '/other/vue3/composables' },
          { text: 'uniapp问题记录', link: '/other/jwc/app' },
        ],
      },
      {
        text: '章家龙',
        items: [
          { text: '安宝', link: '/other/zjl/PhotoWall' },
          { text: 'vben框架中如何引入Modal', link: '/other/vben/import-modal' },
          { text: 'vben框架多表单的展示', link: '/other/vben/vben-forms' },
          { text: 'vben框架富文本的改造', link: '/other/vben/rich-text' },
        ],
      },
      {
        text: '唐佳琪',
        items: [
          { text: 'FnMap', link: '/other/tjq/fnMap' },
          { text: 'utools', link: '/other/tjq/utools' },
        ],
      },
    ],
    activeMatch: '^/other/',
  },
  { text: '关于我', link: '/me/', activeMatch: '^/me/' },
]
