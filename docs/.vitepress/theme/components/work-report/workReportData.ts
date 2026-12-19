export interface KpiItem {
  value: string
  label: string
  accent: 'phosphor' | 'orange'
  target: string
}

export interface DockItem {
  id: string
  num: string
  label: string
  shortLabel: string
}

export interface CartridgeProject {
  id: string
  name: string
  status: string
  note: string
}

export interface RoadmapNode {
  id: string
  title: string
  accent: 'orange' | 'phosphor' | 'ink' | 'dark'
  tags?: string[]
  items: string[]
}

export interface TodoCard {
  id: string
  title: string
  badge: string
  badgeTone: 'neutral' | 'phosphor' | 'orange'
  featured?: boolean
  pageIndex: number
  summary: string
}

export interface PdfSection {
  heading: string
  status: string
  items: { text: string; done: boolean }[]
}

export interface PdfChipGroup {
  label: string
  chips: string[]
}

export interface PdfPageData {
  page: number
  shortTitle: string
  header: string
  title: string
  note?: string
  sections?: PdfSection[]
  chipGroups?: PdfChipGroup[]
}

export const ONLINE_DOC_URL = 'https://qtmyx.netlify.app/other/vben/example'

export const REPORT_META = {
  osName: 'LJRS_OS 2024',
  archiveBadge: '工作档案 · 2024',
  subtitleTag: '工业风空间控制台',
  roleTransition: '开发 → 主管',
  tenureRange: '2024/03/12 ~ 2024/10/12',
  badgeRange: '2024.03.12 ~ 2024.10.12',
  title: '工作述职',
  footerNote: '本文为 2024 年工作述职记录，保留当时的内容与时间表述。',
}

export const KPIS: KpiItem[] = [
  { value: '4 个', label: '组件库落地项目', accent: 'phosphor', target: '#section-components' },
  { value: '6 维', label: '前端规划体系', accent: 'orange', target: '#section-roadmap' },
  { value: '20 场', label: '完整培训记录', accent: 'phosphor', target: '#section-training' },
  { value: '7 项', label: '5 页待办路线图', accent: 'orange', target: '#section-todos' },
]

export const DOCK_ITEMS: DockItem[] = [
  { id: 'section-role', num: '01', label: '职级变化（开发→主管）', shortLabel: '01 职级' },
  { id: 'section-components', num: '02', label: '组件库', shortLabel: '02 组件' },
  { id: 'section-roadmap', num: '03', label: '前端规划', shortLabel: '03 规划' },
  { id: 'section-training', num: '04', label: '培训', shortLabel: '04 培训' },
  { id: 'section-todos', num: '05', label: '前端所规划待办事项', shortLabel: '05 待办' },
]

export const COMPONENT_LIBRARY = {
  desc: '为公司 Jeeplus 所搭建的 1 套前端组件库',
  effect: '能够极大地提升前端同学的开发效率',
  legacyCode: `<el-form ref="form" :model="form" :rules="rules" label-width="120px">
  <el-row :gutter="20">
    <el-col :span="12">
      <el-form-item label="项目名称" prop="name">
        <el-input v-model="form.name" placeholder="请输入项目名称" clearable />
      </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="所属部门" prop="deptId">
        <el-select v-model="form.deptId" filterable>
          <el-option v-for="d in deptList" :key="d.id" :label="d.name" :value="d.id" />
        </el-select>
      </el-form-item>
    </el-col>
    <!-- 重复数十个 el-col / el-form-item / rules 校验模板代码 …… -->
  </el-row>
</el-form>`,
  modernCode: `<JeeFormItem
  :form="form"
  :column="2"
  :config="formConfig"
  setLabelWidth="120px"
>
  <template #coverPic>
    <!-- 封面图上传插槽 -->
  </template>
</JeeFormItem>`,
  projects: [
    {
      id: 'CART-01',
      name: '《公安厅》',
      status: 'DEPLOYED',
      note: '核心业务表单全面接入 JeeFormItem 配置化封装，大幅降低联调与维护成本。',
    },
    {
      id: 'CART-02',
      name: '《宣传部》',
      status: 'DEPLOYED',
      note: '复用统一查询表单、表格与审核弹窗能力，页面开发周期显著缩短。',
    },
    {
      id: 'CART-03',
      name: '《社区矫正》',
      status: 'DEPLOYED',
      note: '复杂多字段联动表单统一沉淀，并配套录制团队演示培训视频。',
    },
    {
      id: 'CART-04',
      name: '《农事服务》',
      status: 'DEPLOYED',
      note: '开箱复用组件库体系，保持跨项目交互规范与视觉一致性。',
    },
  ] as CartridgeProject[],
}

export const ROADMAP_NODES: RoadmapNode[] = [
  {
    id: 'NODE-01',
    title: '1. 产品研发',
    accent: 'orange',
    items: [
      '框架研发：通用后台管理模板、RuoYi-Vue-Plus 单点登录与主题改造、JeePlus 黑暗模式 / 布局切换 / utils 整合 / 自定义指令与过滤器',
      '公共组件清单与能力补全：表单联动与条件必选、表格分页显隐与批量条件勾选、文件图片上传、下拉选择树懒加载、PDF / Excel 预览、富文本、ECharts、弹窗与 Tab',
      '公共样式与 UnoCSS 原子化引入、提交代码后自动化部署流水线探索',
    ],
  },
  {
    id: 'NODE-02',
    title: '2. 技术培训',
    accent: 'phosphor',
    items: [
      '培训前：分享人机制（按顺序 / 抽奖）、选题方向（团队诉求 / 自主选题）与文档+录屏载体',
      '培训中：投屏或线上会议讲解，全程录屏沉淀培训成果',
      '培训后：收集团队反馈优化成效；后续重点方向聚焦 Vue3 + TS',
    ],
  },
  {
    id: 'NODE-03',
    title: '3. 规范建设',
    accent: 'phosphor',
    items: [
      '代码评审（真实业务场景代码共创优化）',
      '代码提交规范 / 代码格式化规范 / 代码编写规范 / 项目建设规范',
    ],
  },
  {
    id: 'NODE-04',
    title: '4. 人员熟悉与配合',
    accent: 'ink',
    items: [
      '团队内部：人员划分、项目分工与挑战意愿沟通、团建协作',
      '跨角色配合改进：产品需求前期敲定、UI 交互细节统一、测试 Bug 描述与指向规范、后端字段与请求方式统一、运维自动化部署',
    ],
  },
  {
    id: 'NODE-05',
    title: '5. 为知笔记的运用',
    accent: 'ink',
    items: [
      '每次技术培训的完整笔记分享与长期归档',
      '日常项目疑难问题与踩坑方案记录复用',
    ],
  },
  {
    id: 'NODE-06',
    title: '6. 未来技术发展方向',
    accent: 'dark',
    tags: ['AI', 'Three.js', 'GIS', '低代码'],
    items: ['围绕前端前沿方向提前做团队技术储备与业务切入点探索'],
  },
]

export const TODO_CARDS: TodoCard[] = [
  {
    id: 'CARD 01',
    title: '1. 前端代码规范建设',
    badge: 'WIP',
    badgeTone: 'neutral',
    pageIndex: 0,
    summary:
      '命名规范、代码编写规范（v-if/v-for、props 单向数据流、async/await、定时器销毁）、项目目录建设规范、注释规范、Vue 文件顺序规范。',
  },
  {
    id: 'CARD 02',
    title: '2. JeePlus 初版优化',
    badge: '3 DONE',
    badgeTone: 'phosphor',
    pageIndex: 0,
    summary:
      '已完成：框架目录结构优化、引入 UnoCSS、.editorconfig 配置。规划中：黑暗模式与布局切换、单点登录配置、utils 整合、自定义指令与过滤器、husky + commitlint + Prettier + ESLint + Stylelint。',
  },
  {
    id: 'CARD 03',
    title: '3. 公共组件优化',
    badge: '1 DONE',
    badgeTone: 'phosphor',
    pageIndex: 1,
    summary:
      '已完成：表格批量操作条件勾选。规划中：表单 n 项联动与条件禁用/必选、表格分页显隐控制、图片上传超限隐藏 + 号、下拉树懒加载、Excel/PDF/Word 在线预览、弹窗组件化。',
  },
  {
    id: 'CARD 04',
    title: '4. UnoCSS 探索',
    badge: '1 DONE / WIP',
    badgeTone: 'phosphor',
    pageIndex: 2,
    summary: '已完成：Vue2 Webpack 项目引入与配置。规划中：Vue3 Vite 项目引入及工程化配置。',
  },
  {
    id: 'CARD 05',
    title: '5. VitePress 文档探索',
    badge: 'PLAN',
    badgeTone: 'neutral',
    pageIndex: 2,
    summary: '探索搭建团队专属技术文档站与博客体系，打通自动构建与发布流程。',
  },
  {
    id: 'CARD 06',
    title: '6. RuoYi-Vue-Plus 框架实施方案',
    badge: 'PLAN',
    badgeTone: 'neutral',
    pageIndex: 2,
    summary: '对接公司后端服务，完成框架正常启动联通与团队落地使用文档沉淀。',
  },
  {
    id: 'CARD 07',
    title: '7. Vue3 + TS 全员学习规划',
    badge: '49 TOPICS',
    badgeTone: 'orange',
    featured: true,
    pageIndex: 3,
    summary:
      '全员参与，用「自己的大白话」编写学习文档降低学习成本：Vue3 共 28 项 + TS 共 21 项专题认领。',
  },
]

export const PDF_PAGES: PdfPageData[] = [
  {
    page: 1,
    shortTitle: '代码规范 & JeePlus 初版',
    header: 'FRONTEND TODO ROADMAP // PAGE 01 OF 05',
    title: '待办事项 · 代码规范建设与 JeePlus 初版优化',
    sections: [
      {
        heading: '1. 前端代码规范建设',
        status: '推进中',
        items: [
          { text: '命名规范（组件、文件、变量、样式统一语义化约定）', done: false },
          {
            text: '代码编写规范：v-if 与 v-for 顺序、key 唯一性、props 单向数据流、避免 if-else 地狱、async/await 请求、beforeDestroy 销毁定时器、静态数据外部导入',
            done: false,
          },
          { text: '项目目录建设规范与模块分层', done: false },
          { text: '注释规范与 Vue 单文件结构顺序规范', done: false },
        ],
      },
      {
        heading: '2. JeePlus 初版优化（基础骨架）',
        status: '3 项已落地',
        items: [
          { text: '框架目录结构优化', done: true },
          { text: '引入 UnoCSS 原子化样式体系', done: true },
          { text: '.editorconfig 编辑器格式统一配置', done: true },
          { text: '黑暗模式、导航菜单布局与一键设置布局大小', done: false },
          { text: '单点登录（SSO）配置与 utils 常用/字典方法整合', done: false },
        ],
      },
    ],
  },
  {
    page: 2,
    shortTitle: '工程化工具链 & 公共组件',
    header: 'FRONTEND TODO ROADMAP // PAGE 02 OF 05',
    title: '工程化工具链完善与公共组件能力补全',
    sections: [
      {
        heading: '2. JeePlus 初版优化（工程质量工具链）',
        status: '待落地',
        items: [
          { text: '自定义指令优化与过滤器整合', done: false },
          { text: 'husky + commitlint + commitizen 提交规范体系', done: false },
          { text: '.prettierrc.js / .eslintrc.js / .stylelintrc 统一代码检查', done: false },
          { text: 'vue.config.js 构建与打包配置优化', done: false },
        ],
      },
      {
        heading: '3. 公共组件优化（8 项核心能力）',
        status: '1 项已落地',
        items: [
          { text: '表格批量操作条件勾选（如仅待审核状态允许勾选）', done: true },
          { text: '表单支持 n 项联动 1 项或 n 项，及条件禁用 / 条件必选', done: false },
          { text: '表格分页器显隐控制（按条数自动隐藏）', done: false },
          { text: '图片上传超限自动隐藏 + 号、下拉选择树支持懒加载', done: false },
          { text: 'Excel / PDF / Word 文件在线预览与弹窗组件化探索', done: false },
        ],
      },
    ],
  },
  {
    page: 3,
    shortTitle: 'UnoCSS · VitePress · RuoYi',
    header: 'FRONTEND TODO ROADMAP // PAGE 03 OF 05',
    title: '新技术探索与框架落地实施方案',
    sections: [
      {
        heading: '4. UnoCSS 探索',
        status: '1 项已落地',
        items: [
          { text: 'Vue2 + Webpack 项目引入、配置与实践沉淀', done: true },
          { text: 'Vue3 + Vite 项目引入与最佳实践配置', done: false },
        ],
      },
      {
        heading: '5. VitePress 文档探索',
        status: '规划中',
        items: [{ text: '搭建团队文档站与自动化部署流程，沉淀可检索的工程知识库', done: false }],
      },
      {
        heading: '6. RuoYi-Vue-Plus 框架实施方案',
        status: '规划中',
        items: [{ text: '完成与公司后端服务的正常启动联通与框架使用文档编写', done: false }],
      },
    ],
  },
  {
    page: 4,
    shortTitle: 'Vue3 全员学习（28 项）',
    header: 'FRONTEND TODO ROADMAP // PAGE 04 OF 05',
    title: '7. Vue3 + TS 全员学习规划 · Vue3（28 项专题）',
    note: '要求：全员参与，用「自己的话术（大白话）」编写文档，显著降低团队学习门槛；每人（非组长）最少认领 2 项 Vue3 专题。',
    chipGroups: [
      {
        label: 'Vue3 核心专题清单（共 28 项）',
        chips: [
          '响应式基础',
          '计算属性',
          '类与样式绑定',
          '条件渲染',
          '列表渲染',
          '事件处理',
          '表单输入绑定',
          '生命周期',
          '侦听器',
          '模版引用',
          '组件基础',
          '注册',
          'props',
          '事件',
          'v-model',
          '透传 Attributes',
          '插槽',
          '依赖注入',
          '异步组件',
          '组合式函数',
          '自定义指令',
          '插件',
          '路由',
          'Pinia',
          'KeepAlive',
          'Teleport',
          'Transition',
          'TransitionGroup',
        ],
      },
    ],
  },
  {
    page: 5,
    shortTitle: 'TypeScript 全员学习（21 项）',
    header: 'FRONTEND TODO ROADMAP // PAGE 05 OF 05',
    title: '7. Vue3 + TS 全员学习规划 · TypeScript（21 项专题）',
    note: '要求：每人（非组长）最少认领 1 项 TypeScript 专题，结合业务代码案例输出通俗文档。',
    chipGroups: [
      {
        label: 'TypeScript 核心专题清单（共 21 项）',
        chips: [
          '基础类型',
          '变量声明',
          '接口',
          '类',
          '函数',
          '泛型',
          '枚举',
          '类型推断',
          '类型兼容性',
          '高级类型',
          'Symbol',
          '迭代器和生成器',
          '模块',
          '命名空间',
          '命名空间和模块',
          '模块解析',
          '声明合并',
          'JSX',
          '装饰器',
          'Mixins',
          '三斜线指令',
        ],
      },
    ],
  },
]
