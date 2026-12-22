// Public, reviewed source material only. No private article titles or mock metrics.
export const engineeringNotes = [
  {
    slug: 'steam-resilience',
    title: '上游超时了，榜单要不要清空？',
    project: 'Steam 热玩榜',
    category: '服务与数据',
    summary: '一次请求失败，怎样让旧数据继续有用，又不把它误认为实时数据。',
    stack: ['Vue', 'Netlify Functions', 'FastAPI'],
    evidence: '运行页面与接口契约测试',
    source: '/steam/',
    sourceLabel: '打开 Steam 榜单',
    sections: [
      [
        '背景与限制',
        '游戏榜单经过同域接口访问上游。上游可能超时，也可能返回不足 100 条的数据，页面需要区分这些状态。',
      ],
      [
        '实现范围',
        '本案例说明站内榜单的界面、代理与缓存契约。职责与履历信息不从代码推断，个人分工以本人最终核实为准。',
      ],
      [
        '选项与理由',
        '正常数据短时缓存；刷新失败时仅在约定窗口内继续显示旧榜，并标明时间。没有有效快照时展示失败和重试入口。',
      ],
      [
        '验证依据',
        '仓库包含前端请求契约测试与 Python 服务测试，覆盖字段转换、缓存和失败分支。模拟测试与真实上游联调分别核对。',
      ],
      [
        '结果',
        '界面可以区分正常、旧快照和暂不可用。读者能够知道当前看的是什么时候的数据，而不只是看到一张表。',
      ],
      [
        '局限与下一步',
        '运行数据仍依赖上游与部署环境。网络状态和实时人数以实际页面为准，不把案例中的说明当作实时测量。',
      ],
    ],
  },
  {
    slug: 'build-evidence',
    title: '包太大，先删什么还是先看什么？',
    project: 'AI 构建优化实践',
    category: '前端工程',
    summary: '从一次真实构建记录出发，分清发布目录大小、首屏下载和按需加载。',
    stack: ['Vue', 'Vite', '构建分析'],
    evidence: '已发表的过程记录与产物对比',
    source: '/workflow/ai-build-optimization',
    sourceLabel: '阅读完整优化记录',
    sections: [
      [
        '背景与限制',
        '站内已有文章记录了一次 Vue/Vite 构建优化：发布目录从 61.41 MiB 降到 38.83 MiB。这组数字描述当时的产物，不代表当前首屏传输。',
      ],
      [
        '实现范围',
        '案例围绕体积归因、遗留资源、地图去重和图表按需引入展开。每一步应能回到源文章中的依据。',
      ],
      [
        '选项与理由',
        '先统计文件与引入链路，再选择无损处理、去重或延迟加载。需要业务确认的资源不因为体积大就直接删除。',
      ],
      ['验证依据', '完整文章保留了多轮产物数字、保留依赖的原因和操作边界，可逐条对照阅读。'],
      [
        '结果',
        '优化过程形成了一份可以复用的评估指南。其他项目的收益需要重新测量，不能直接套用这次的比例。',
      ],
      [
        '局限与下一步',
        '产物总量下降不等于用户访问耗时按比例下降。继续优化前，需要在一致环境下测量实际访问路径。',
      ],
    ],
  },
]

export const featuredNotes = [
  {
    title: 'AI 构建优化实践指南 V1：先评估，再动手',
    href: '/workflow/ai-build-optimization',
    label: '前端工程',
    description: '先找到体积来自哪里，再决定哪些值得改。',
  },
  {
    title: 'OpenSpec 与 Codex 短链接实战',
    href: '/efficiency/openspec',
    label: 'AI 协作',
    description: '把模糊需求拆成明确的输入、边界和验收场景。',
  },
  {
    title: 'prompts.chat 使用指南',
    href: '/efficiency/prompts-chat',
    label: '工具实践',
    description: '找到合适的提示词，再把它改成自己的任务。',
  },
]

export const workspaceGroups = [
  {
    title: '阅读与灵感',
    tools: [
      {
        title: '我的收藏',
        href: '/favorites/',
        description: '重读收藏的文章与总结',
        icon: 'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z',
      },
      {
        title: '灵感海洋',
        href: '/inspiration/',
        description: '拾起漂流瓶，回到灵感画布',
        icon: 'M2 11q2.5-4 5 0t5 0 5 0 5 0M2 17q2.5-4 5 0t5 0 5 0 5 0M7 6a5 5 0 0 1 10 0',
      },
    ],
  },
  {
    title: '工作与规划',
    tools: [
      {
        title: '近期规划',
        href: '/todoList/recent',
        description: '查看接下来的安排和待办',
        icon: 'M4 4h16v17H4zM8 2v4m8-4v4M4 9h16M8 15l3 3 5-6',
      },
      {
        title: '工作述职',
        href: '/me/money',
        description: '回看阶段成果与工作总结',
        icon: 'M3 3h18v13H3zM12 16v5m-5 0h10M7 12l4-4 3 2 3-4',
      },
    ],
  },
  {
    title: '记录与复盘',
    tools: [
      {
        title: '博客进化日志',
        href: '/optimization/',
        description: '回顾博客改动与验证结果',
        icon: 'M5 5a9 9 0 1 1-2 10M3 3v5h5M12 7v5l4 2',
      },
      {
        title: '共生计划',
        href: '/archiving/2026/12/15/tiaotiao',
        description: '回顾协作约定与实践记录',
        icon: 'M9 5a7 7 0 1 1 0 14A7 7 0 1 1 9 5M15 5a7 7 0 1 1 0 14A7 7 0 1 1 15 5',
      },
    ],
  },
  {
    title: '工具与休闲',
    tools: [
      {
        title: '装机中心',
        href: '/install/',
        description: '查找软件和开发环境配置',
        icon: 'M2 4h20v13H2zM8 21h8m-4-4v4M8 9l2 2-2 2m5 0h3',
      },
      {
        title: 'Steam 榜单',
        href: '/steam/',
        description: '看看大家正在玩什么',
        icon: 'M7 6h10q4 0 5 12 0 4-6-2H8q-6 6-6 2Q3 6 7 6zM6 11h4m-2-2v4m7-1h.1m2.5-2h.1',
      },
    ],
  },
]
