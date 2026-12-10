const sections = {
  home: '首页',
  work: '作品集',
  notes: '开发笔记',
  lab: 'AI 实验室',
  roadmap: '成长路线',
  about: '关于我',
  links: '友链',
}

const drafts = [
  ['复盘', '从 HTTP 转圈到 Auth0 登录', '记录安全上下文、登录回调和错误反馈三个排查点。', 'auth'],
  ['实战', '我的博客如何打包与部署', '记录本地构建、Docker 与发布时需要核对的配置。', 'deploy'],
  ['灵感', '给个人技能做一张证据地图', '用项目和复盘支撑技能描述，沿着作品追踪能力来源。', 'idea'],
]

const experiments = [
  [
    'AI 开发',
    '用 AI 辅助排查一个真实问题',
    '记录输入上下文、AI 的假设、实际验证结果以及人工判断。',
  ],
  [
    'ADE 使用',
    '同一个任务如何在不同环境中完成',
    '选一个可复现的小任务，对比环境准备、变更范围和验收。',
  ],
  ['趋势与观察', '给技术新闻做一条验证链', '每条记录保留日期、一手来源、应用场景和自己的结论。'],
]

const skills = [
  [
    '前端开发',
    '从 Vue 页面与组件开始',
    '展示涉及表单、列表、地图或移动端交互的实际贡献，并附上对应案例。',
    'work',
  ],
  [
    '工程交付',
    '从本地运行走向可复现部署',
    '把构建、环境配置、发布过程和排障整理成可复用记录。',
    'notes',
  ],
  [
    'AI 协作',
    '把模型建议变成能验证的结果',
    '在 AI 实验室记录如何提供上下文、核对改动与验证结果。',
    'lab',
  ],
  [
    '成长方向',
    '从前端延伸到接口、数据和部署',
    '按可交付的小任务记录进展，完成后关联作品或笔记。',
    'roadmap',
  ],
]

const linkGroups = [
  [
    '个人博客',
    [
      ['茂神的博客', '前端笔记与个人知识整理', 'https://maomao1996.github.io/mm-notes/'],
      ['Goalonez 的博客', '个人技术博客', 'https://blog.goalonez.site'],
      ['jokereven 的博客', '个人博客与页面表达', 'https://blog.code520.com.cn/'],
      ['粥里有勺糖的博客', '个人站与博客主题', 'https://sugarat.top/'],
    ],
  ],
  [
    '工具与资料',
    [
      ['OhMyLive2D', '网页 Live2D 组件', 'https://oml2d.com/'],
      ['@sugarat/theme', 'VitePress 博客主题', 'https://theme.sugarat.top/'],
    ],
  ],
]

const link = (id, label = sections[id]) => `<a href="#${id}">${label}</a>`
const button = (id, label, primary = false) =>
  `<a class="btn ${primary ? 'primary' : ''}" href="#${id}">${label}</a>`
const head = (id, title, desc) =>
  `<div class="page-head"><span class="eyebrow">${sections[id]}</span><h1>${title}</h1><p>${desc}</p></div>`
const breadcrumb = (id) =>
  `<div class="breadcrumbs">${link('home')} / <span>${sections[id]}</span></div>`
const map = () =>
  `<div class="map"><canvas class="map-art" width="680" height="420" aria-hidden="true"></canvas><div class="map-info"><strong>河道巡查与移动端工作流</strong><span>作品案例草稿 · 河道示意图</span></div></div>`
const rail = (title, href, label) =>
  `<div class="rail"><h2>${title}</h2>${href ? link(href, label) : ''}</div>`

function studioHome() {
  return `<section class="hero"><div><span class="eyebrow">秋天没有心 / 前端开发</span>
    <h1>从页面到<br>完整交付。</h1><p>记录我做过的项目、排查过的问题，以及如何把 AI 带进日常开发。</p>
    <div class="actions">${button('work', '查看作品集', true)}${button('about', '了解我')}</div>
    </div><a href="#work" aria-label="查看河道巡查案例">${map()}</a></section>
    ${rail('我在写什么', 'notes', '查看全部笔记')}
    <div class="flow">${drafts
      .map(
        ([type, title, desc, id]) =>
          `<a href="#${id}"><span class="kicker">${type}</span><h3>${title}</h3><p>${desc}</p></a>`,
      )
      .join('')}</div>`
}

function journalHome() {
  return `<section class="journal"><div><span class="eyebrow">秋天没有心</span><h1>开发者<br>手记</h1>
    <p>写我做过的事，留下以后还能用上的记录。</p>
    <aside><span class="meta">从这里开始</span>${link('work', '代表作品 ↗')}${link(
    'lab',
    'AI 开发实验 ↗',
  )}${link('roadmap', '近期学习计划 ↗')}</aside></div>
    <div><h2 class="lead">项目里的问题和想法</h2>${drafts
      .map(
        ([type, title, desc, id]) =>
          `<a class="journal-entry" href="#${id}"><span class="kicker">${type}</span><h3>${title}</h3><p>${desc}</p></a>`,
      )
      .join('')}</div></section>`
}

function characterProfile(home = false) {
  return `<section class="profile"><div class="console"><div class="character"><img src="./avatar.webp" alt="秋天没有心的站点头像" width="120" height="120"></div>
    <h1>秋天没有心</h1><p>前端开发者。正在把页面开发延伸到接口联调、工程交付和 AI 辅助开发。</p>
    <div class="actions">${button('work', '查看代表作品', true)}${button(
    home ? 'about' : 'roadmap',
    home ? '打开个人档案' : '查看成长路线',
  )}</div></div>
    <div class="console"><span class="eyebrow">角色档案</span><h2>技能与实战</h2><p>点选技能，查看可以用来说明它的项目或笔记。</p>
    <div class="skill-controls" aria-label="技能">${skills
      .map(
        ([label], i) =>
          `<button type="button" data-skill="${i}" aria-pressed="${i === 0}">${label}</button>`,
      )
      .join('')}</div>
    <div class="skill-panel" id="skill-panel" aria-live="polite"></div>
    <div class="rail"><h3>正在推进</h3></div><p>学习把接口、部署和验证串进同一个小项目。</p></div></section>`
}

function work() {
  return `${breadcrumb('work')}${head(
    'work',
    '项目案例',
    '面试时可以沿着背景、个人分工、技术取舍、验证结果讲完整个项目。',
  )}
  <div class="case-grid">${map()}<div class="box"><span class="eyebrow">案例草稿</span><h2>河道巡查移动端</h2><h3>要解决的问题</h3><p>现场操作需要照顾窄屏和网络波动。</p><h3>可以展开的决策</h3><p>如何组织手机端表单与列表，如何设计离线保存和恢复同步。</p><h3>准备补充</h3><p>个人分工、脱敏截图、验收记录与可公开的结果。</p></div></div>`
}

function categoryList(items, scope, filters, intro) {
  return `${breadcrumb(scope)}${intro}<div class="chips" aria-label="内容筛选">${filters
    .map(
      (label, i) =>
        `<button type="button" data-filter="${label}" aria-pressed="${i === 0}">${label}</button>`,
    )
    .join('')}</div>
  <div>${items
    .map(
      ([type, title, desc, id]) =>
        `<article class="list-entry" data-type="${type}"><span class="meta">${type}</span><div><h3>${
          id ? link(id, title) : title
        }</h3><p>${desc}</p></div></article>`,
    )
    .join('')}</div>`
}

const learningDays = new Map()
let learningNotice = ''
const learningTypes = [
  ['学习笔记', 10],
  ['动手练习', 20],
  ['项目复盘', 20],
]

function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}

function learningPanel() {
  const today = dateKey()
  const current = learningDays.get(today)
  const records = [...learningDays.values()].filter((day) => day.record)
  const xp = records.reduce((total, day) => total + day.record.xp, 0)
  const level = Math.floor(xp / 20) + 1
  const progress = xp % 20
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - 6 + index)
    const key = dateKey(date)
    return `<li class="${learningDays.has(key) ? 'checked' : ''}" ${
      key === today ? 'aria-current="date"' : ''
    }>
      <span>${key === today ? '今天' : `${date.getMonth() + 1}/${date.getDate()}`}</span>
      <strong>${learningDays.has(key) ? '✓' : '·'}</strong>
      <span class="visually-hidden">${learningDays.has(key) ? '已签到' : '未签到'}</span>
    </li>`
  }).join('')
  return `<section class="learning" aria-labelledby="learning-title">
    <div class="box">
      <h2 id="learning-title">每日学习</h2>
      <p>先签到，再用一句话记下今天学到了什么。</p>
      <ol class="learning-week" aria-label="最近七天签到">${week}</ol>
      <button class="btn primary" type="button" data-check-in ${current ? 'disabled' : ''}>${
    current ? '今日已签到' : '今日签到'
  }</button>
      <form class="learning-form" id="learning-form" ${!current || current.record ? 'hidden' : ''}>
        <label for="learning-type">学习类型</label>
        <select id="learning-type" name="type">${learningTypes
          .map(
            ([label, points], index) => `<option value="${index}">${label} · ${points} XP</option>`,
          )
          .join('')}</select>
        <label for="learning-note">今天学到了什么？</label>
        <textarea id="learning-note" name="note" required maxlength="160" rows="2" placeholder="例如：用 localhost 复现 Auth0 登录，确认了安全上下文的影响。"></textarea>
        <button type="submit" class="btn">保存今日记录</button>
      </form>
      ${
        current?.record
          ? '<div class="learning-record"><h3>今天的学习记录</h3><p id="saved-learning-note"></p></div>'
          : ''
      }
    </div>
    <div class="box">
      <span class="eyebrow">成长档案</span>
      <h2>Lv. ${level} <span class="learning-rank">${level > 1 ? '实践者' : '探索者'}</span></h2>
      <progress aria-label="升到下一级的经验进度" value="${progress}" max="20"></progress>
      <p>距下一级 ${20 - progress} XP · 已完成 ${records.length} 次学习记录</p>
      <div class="learning-record"><h3>里程碑 · 第一份学习记录</h3><p>${
        records.length
          ? '已达成。可以把这次笔记扩写成一篇复盘。'
          : '留下一条可回顾的学习记录后达成。'
      }</p></div>
      <p class="meta learning-demo">体验数据在刷新后重置。</p>
    </div>
  </section>`
}

function roadmap() {
  const stages = [
    [
      '当前重点',
      '前端与工程交付',
      '整理可展示项目、移动端适配与真实排障。交付一篇带复现步骤的案例。',
    ],
    [
      '下一阶段',
      '接口与数据',
      '从一个小功能练习请求校验、数据持久化与错误处理。交付一个端到端示例。',
    ],
    ['后续探索', '上线与 AI 协作', '练习发布、日志和回滚，记录哪些开发环节适合交给 AI、怎样验收。'],
  ]
  return `${breadcrumb('roadmap')}${head(
    'roadmap',
    '从前端向完整交付延伸',
    '按能做出来的东西安排学习，阶段和内容都可以随着实践调整。',
  )}
  ${learningPanel()}<p id="learning-status" role="status" tabindex="-1"></p>
  ${rail('学习路线')}
  <div class="matrix">${stages
    .map(
      ([status, title, desc]) =>
        `<section class="box"><span class="eyebrow">${status}</span><h3>${title}</h3><p>${desc}</p></section>`,
    )
    .join('')}</div>`
}

function friends() {
  return `${breadcrumb('links')}${head(
    'links',
    '我关注的站点',
    '这里收录常读博客、工具和资料。点击站点名可访问原站。',
  )}
  ${linkGroups
    .map(
      ([group, links]) =>
        `${rail(group)}<div class="link-grid">${links
          .map(
            ([name, desc, url]) =>
              `<a class="box" href="${url}" target="_blank" rel="noopener noreferrer"><h3>${name} ↗</h3><p>${desc}</p></a>`,
          )
          .join('')}</div>`,
    )
    .join('')}`
}

function article(id) {
  const [, title, desc] = drafts.find((row) => row[3] === id)
  const content = {
    auth: [
      '现象',
      '页面一直显示 Loading，Console 报 Auth0 需要安全来源。',
      '验证与解决',
      '使用 localhost 或 HTTPS 打开，在 Console 用 window.isSecureContext 验证。后续可补上初始化失败时的页面提示。',
    ],
    deploy: [
      '构建',
      '记录开发环境、构建命令与产物目录。',
      '发布验收',
      '核对域名、HTTPS、站点资源和 Auth0 回调地址。部署命令待补。',
    ],
    idea: [
      '想法',
      '在个人档案里点开技能，可以追踪到适合展示的作品或复盘。',
      '怎么验证',
      '请一位读者从技能出发，看看能否找到具体的实践证据。',
    ],
  }[id]
  return `<div class="breadcrumbs">${link('home')} / ${link(
    'notes',
  )} / <span>文章草稿</span></div>${head('notes', title, desc)}
  <article class="box"><h2>${content[0]}</h2><p>${content[1]}</p><h3>${content[2]}</h3><p>${
    content[3]
  }</p></article>`
}

const fieldStops = [
  ['work', '代表作品', '河道巡查移动端', '看看一条现场工作流如何被搬进手机。'],
  ['notes', '开发笔记', '从 HTTP 转圈到 Auth0 登录', '从控制台的一行报错追到安全上下文。'],
  ['lab', 'AI 实验室', '把 AI 建议带回验证现场', '开发实践、ADE 使用和技术趋势观察。'],
  ['roadmap', '每日学习', '签到与成长', '写下一句收获，给成长路线留个坐标。'],
]

function fieldHome() {
  return `<section class="field-hero">
    <div class="field-intro"><h1>开发<span>有迹可循。</span></h1>
      <p>我是秋天没有心。从前端出发，记录做过的项目、追过的 bug，以及把 AI 带进开发的过程。</p>
      <div class="actions">${button('work', '查看代表作品', true)}${button(
    'about',
    '打开角色档案',
  )}</div>
    </div>
    <div class="field-map" aria-label="开发地形图">
      <canvas class="field-art" width="960" height="740" aria-hidden="true"></canvas>
      <div class="field-coords" aria-hidden="true"><span>Y +</span><span>X +</span></div>
      ${fieldStops
        .map(
          ([, label], i) =>
            `<button class="field-marker" type="button" data-stop="${i}" aria-pressed="${
              i === 0
            }" aria-controls="field-caption"><span class="field-dot"></span><span>${label}</span></button>`,
        )
        .join('')}
    </div>
    <div class="field-caption" id="field-caption" aria-live="polite"></div>
  </section>
  <section class="field-index" aria-label="探索入口">
    ${fieldStops
      .map(
        ([id, label, title]) =>
          `<a href="#${id}"><span>${label}</span><strong>${title}</strong><span class="field-arrow" aria-hidden="true">↗</span></a>`,
      )
      .join('')}
  </section>`
}

function selectStop(index) {
  const [id, label, title, desc] = fieldStops[index]
  screen
    .querySelectorAll('[data-stop]')
    .forEach((marker) => marker.setAttribute('aria-pressed', Number(marker.dataset.stop) === index))
  screen.querySelector(
    '#field-caption',
  ).innerHTML = `<div><span>${label}</span><h2>${title}</h2><p>${desc}</p></div>${button(
    id,
    '进入栏目',
    true,
  )}`
}

function drawField(canvas) {
  const ctx = canvas.getContext('2d')
  const project = (x, y, z) => [485 + (x - y) * 2.04, 375 + (x + y) * 0.94 - z * 2.25]
  const height = (x, y) => {
    const peak = (a, b, width, altitude) =>
      altitude * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / width)
    return (
      peak(-32, -54, 3600, 96) +
      peak(53, 20, 2300, 73) +
      peak(-63, 53, 1700, 55) +
      Math.sin(x * 0.095 + y * 0.05) * Math.cos(y * 0.076) * 5
    )
  }
  const line = (points, color, width = 1) => {
    ctx.beginPath()
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.lineWidth = width
    ctx.strokeStyle = color
    ctx.stroke()
  }
  for (let k = -120; k <= 120; k += 20) {
    line([project(k, -120, -14), project(k, 120, -14)], '#43605465')
    line([project(-120, k, -14), project(120, k, -14)], '#43605465')
  }
  for (let y = -106; y <= 106; y += 3) {
    const ridge = []
    for (let x = -106; x <= 106; x += 2) {
      const z = height(x, y)
      ridge.push(project(x, y, z))
    }
    const depth = Math.max(0, Math.sin((y + 110) * 0.026))
    line(
      ridge,
      `rgba(${Math.round(67 + 60 * depth)},${Math.round(119 + 48 * depth)},${Math.round(
        104 + 36 * depth,
      )},.84)`,
      y % 4 === 0 ? 1.65 : 1.04,
    )
  }
  const trail = []
  for (let x = -103; x <= 100; x += 2) {
    const y = 28 * Math.sin(x * 0.038) - 6
    trail.push(project(x, y, height(x, y) + 2))
  }
  ctx.save()
  ctx.lineCap = 'round'
  ctx.shadowColor = '#dcfa79'
  ctx.shadowBlur = 13
  line(trail, '#ddf882', 4)
  ctx.restore()
}

const aiSteps = [
  ['给上下文', '把控制台报错和登录入口交给 AI，限定在可复现的现象里。'],
  ['查假设', '沿着 Auth0 初始化调用栈查代码，定位安全上下文检查。'],
  ['做验证', '切换到 localhost，再用 window.isSecureContext 核对。'],
]

function aiSpace() {
  const record = learningDays.get(dateKey())
  return `<section class="ai-space">
    <canvas class="inference-art" width="1000" height="850" aria-hidden="true"></canvas>
    <div class="space-intro">
      <h1>把想法<br>跑起来<span>。</span></h1>
      <p>我是秋天没有心。写前端、做项目，也记录 AI 建议怎样走到真实验证。</p>
      <div class="actions">${button('work', '浏览作品', true)}${button(
    'about',
    '打开角色档案',
  )}</div>
    </div>
    <section class="space-lab" aria-labelledby="space-lab-title">
      <h2 id="space-lab-title">${link('lab', 'AI 实验室')}</h2>
      <p>用 Auth0 排障演示 AI 协作流程</p>
      <div class="space-stages" aria-label="查看排障步骤">
        ${aiSteps
          .map(
            ([label], i) =>
              `<button type="button" data-ai-step="${i}" aria-pressed="${
                i === 0
              }" aria-controls="space-result">${label}</button>`,
          )
          .join('')}
      </div>
      <div class="space-result" id="space-result" aria-live="polite">${aiSteps[0][1]}</div>
      ${link('auth', '阅读排障记录 ↗')}
    </section>
    <a class="space-project" href="#work">
      <div class="space-project-media"><canvas class="map-art" width="680" height="420" aria-hidden="true"></canvas></div>
      <div><span>作品案例</span><h2>河道巡查移动端</h2><p>把现场巡查工作流搬进手机。</p></div>
    </a>
    <a class="space-learning" href="#roadmap">
      <div><span>成长路线</span><h2>每日学习</h2></div>
      <span class="space-learning-status">${record ? '今日已签到' : '今日待签到'} ↗</span>
    </a>
  </section>`
}

function drawInference(canvas) {
  const ctx = canvas.getContext('2d')
  const strands = 21
  const segments = []
  const count = 340
  const tilt = 0.58
  for (let j = 0; j < strands; j++) {
    let previous
    for (let i = 0; i <= count; i++) {
      const t = (i / count) * Math.PI * 2
      const phase = (j / strands) * Math.PI * 2 + t * 5
      const radius = 170 + 70 * Math.cos(3 * t) + 28 * Math.cos(phase)
      const x = radius * Math.cos(2 * t)
      const y = radius * Math.sin(2 * t)
      const z = 81 * Math.sin(3 * t) + 26 * Math.sin(phase)
      const depth = y * Math.sin(tilt) + z * Math.cos(tilt)
      const scale = 1.32 + depth * 0.002
      const point = [500 + x * scale, 420 + (y * Math.cos(tilt) - z * Math.sin(tilt)) * scale]
      if (previous)
        segments.push({ previous, point, depth, hue: 207 + 61 * (0.5 + 0.5 * Math.sin(t * 2)) })
      previous = point
    }
  }
  segments.sort((a, b) => a.depth - b.depth)
  for (const { previous, point, depth, hue } of segments) {
    const near = Math.max(0, Math.min(1, (depth + 153) / 290))
    ctx.strokeStyle = `hsla(${hue}, 100%, ${53 + near * 27}%, ${0.32 + near * 0.62})`
    ctx.lineWidth = 1 + near * 1.5
    ctx.beginPath()
    ctx.moveTo(...previous)
    ctx.lineTo(...point)
    ctx.stroke()
  }
}

function selectAiStep(index) {
  screen
    .querySelectorAll('[data-ai-step]')
    .forEach((button) =>
      button.setAttribute('aria-pressed', Number(button.dataset.aiStep) === index),
    )
  screen.querySelector('#space-result').textContent = aiSteps[index][1]
}

const renderers = {
  home: (variant) =>
    ({
      A: studioHome,
      B: journalHome,
      C: () => characterProfile(true),
      D: fieldHome,
      E: aiSpace,
      F: () => window.playgroundPrototype.render(learningDays.has(dateKey())),
    }[variant]()),
  work,
  roadmap,
  links: friends,
  notes: () =>
    categoryList(
      drafts,
      'notes',
      ['全部', '复盘', '实战', '灵感'],
      head('notes', '问题与想法', '记录开发现场的具体问题、做过的验证与值得继续探索的想法。'),
    ),
  lab: () =>
    categoryList(
      experiments,
      'lab',
      ['全部', 'AI 开发', 'ADE 使用', '趋势与观察'],
      head(
        'lab',
        'AI 怎么进开发流程',
        '实验条目草案。每条可以补上任务、工具版本、过程、结果和一手来源。',
      ),
    ),
  about: () => breadcrumb('about') + characterProfile(),
  auth: () => article('auth'),
  deploy: () => article('deploy'),
  idea: () => article('idea'),
}

function drawMap(canvas) {
  const ctx = canvas.getContext('2d')
  const { width, height } = canvas
  ctx.fillStyle = '#233333'
  ctx.fillRect(0, 0, width, height)
  for (let i = 0; i < 19; i++) {
    ctx.beginPath()
    for (let x = 0; x <= width; x += 4) {
      const y = i * 23 + Math.sin(x * 0.011 + i * 0.35) * 20 + Math.cos(x * 0.021 - i * 0.2) * 9
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = i % 4 === 0 ? '#708276' : '#485b51'
    ctx.stroke()
  }
  const river = new Path2D(
    'M -10 90 C 105 35 158 80 224 150 S 330 235 405 190 S 508 113 566 171 S 624 270 690 260',
  )
  ctx.lineCap = 'round'
  for (const [width, color] of [
    [43, '#425e5d'],
    [30, '#72a7a4'],
    [3, '#b8d8c9'],
  ]) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke(river)
  }
  ctx.font = '14px Microsoft YaHei UI'
  for (const [x, y, label] of [
    [112, 69, '巡查起点'],
    [284, 200, '巡查河段'],
    [554, 160, '记录点'],
  ]) {
    ctx.beginPath()
    ctx.arc(x, y, 7, 0, Math.PI * 2)
    ctx.fillStyle = '#f2cc80'
    ctx.fill()
    ctx.fillStyle = '#1b282a'
    ctx.fillRect(x + 11, y - 31, 78, 22)
    ctx.fillStyle = '#f6e0af'
    ctx.fillText(label, x + 17, y - 15)
  }
}

const screen = document.querySelector('#screen')
const nav = document.querySelector('#nav')
const dialog = document.querySelector('dialog')
const query = document.querySelector('#query')
const results = document.querySelector('#results')
const variants = ['F', 'E', 'D', 'A', 'B', 'C']
let disposePlayground = () => {}
const currentVariant = () => {
  const value = new URLSearchParams(location.search).get('variant')
  return variants.includes(value) ? value : 'F'
}
const currentPage = () => {
  const value = location.hash.slice(1)
  return Object.hasOwn(renderers, value) ? value : 'home'
}

function selectSkill(index) {
  const [, title, desc, page] = skills[index]
  screen
    .querySelectorAll('[data-skill]')
    .forEach((button) =>
      button.setAttribute('aria-pressed', Number(button.dataset.skill) === index),
    )
  screen.querySelector('#skill-panel').innerHTML = `<h3>${title}</h3><p>${desc}</p>${link(
    page,
    '查看' + sections[page] + ' ↗',
  )}`
}

function render() {
  disposePlayground()
  disposePlayground = () => {}
  const variant = currentVariant()
  const page = currentPage()
  document.body.dataset.page = page
  document.body.dataset.theme =
    page === 'about' && !['D', 'E', 'F'].includes(variant) ? 'C' : variant
  nav.innerHTML = Object.entries(sections)
    .map(
      ([id, name]) =>
        `<a href="#${id}" ${
          id === page || (id === 'notes' && drafts.some((row) => row[3] === page))
            ? 'aria-current="page"'
            : ''
        }>${name}</a>`,
    )
    .join('')
  document.querySelector('.mobile').open = false
  screen.innerHTML = renderers[page](variant)
  if (page === 'roadmap') updateLearningText()
  screen.querySelectorAll('.map-art').forEach(drawMap)
  if (variant === 'F' && page === 'home') {
    disposePlayground = window.playgroundPrototype.mount(screen)
  }
  const terrain = screen.querySelector('.field-art')
  const inference = screen.querySelector('.inference-art')
  if (inference) drawInference(inference)
  if (terrain) {
    drawField(terrain)
    selectStop(0)
  }
  if (screen.querySelector('#skill-panel')) selectSkill(0)
  document.querySelectorAll('[data-variant]').forEach((anchor) => {
    if (anchor.dataset.variant === variant) anchor.setAttribute('aria-current', 'true')
    else anchor.removeAttribute('aria-current')
  })
  window.scrollTo(0, 0)
}

function showResults() {
  const items = [...Object.entries(sections), ...drafts.map(([, name, , id]) => [id, name])]
  const key = query.value.trim().toLowerCase()
  const matches = items.filter(([, name]) => name.toLowerCase().includes(key))
  results.innerHTML = matches.length
    ? matches.map(([id, name]) => `<li>${link(id, name)}</li>`).join('')
    : '<li>没有匹配内容</li>'
}

function changeVariant(variant) {
  history.pushState(null, '', `?variant=${variant}#home`)
  render()
}

document.querySelector('.switch').addEventListener('click', (event) => {
  const menu = event.target.closest('.variant-menu')
  if (menu) {
    const expanded = menu.getAttribute('aria-expanded') !== 'true'
    menu.setAttribute('aria-expanded', String(expanded))
    menu.parentElement.dataset.open = String(expanded)
    return
  }
  const anchor = event.target.closest('[data-variant]')
  if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()
  changeVariant(anchor.dataset.variant)
  document.querySelector('.variant-menu').setAttribute('aria-expanded', 'false')
  document.querySelector('.switch').dataset.open = 'false'
})
screen.addEventListener('click', (event) => {
  const { skill, filter } = event.target.dataset
  const stop = event.target.closest('[data-stop]')
  if (stop) selectStop(Number(stop.dataset.stop))
  const aiStep = event.target.closest('[data-ai-step]')
  if (aiStep) selectAiStep(Number(aiStep.dataset.aiStep))
  if (event.target.matches('[data-check-in]') && !learningDays.has(dateKey())) {
    learningDays.set(dateKey(), {})
    refreshLearning('签到完成。可以记录今天学到的内容了。')
    screen.querySelector('#learning-type').focus()
  }
  if (skill !== undefined) selectSkill(Number(skill))
  if (filter) {
    screen
      .querySelectorAll('[data-type]')
      .forEach((entry) => (entry.hidden = filter !== '全部' && entry.dataset.type !== filter))
    screen
      .querySelectorAll('[data-filter]')
      .forEach((button) => button.setAttribute('aria-pressed', button.dataset.filter === filter))
  }
})

function updateLearningText() {
  screen.querySelector('#learning-status').textContent = learningNotice
  const savedNote = screen.querySelector('#saved-learning-note')
  if (savedNote) savedNote.textContent = learningDays.get(dateKey()).record.note
}

function refreshLearning(message) {
  learningNotice = message
  screen.querySelector('.learning').outerHTML = learningPanel()
  updateLearningText()
}

screen.addEventListener('submit', (event) => {
  if (event.target.id !== 'learning-form') return
  event.preventDefault()
  const current = learningDays.get(dateKey())
  if (!current || current.record) return
  const input = event.target.elements.note
  const note = input.value.trim()
  if (!note) {
    learningNotice = '写下一句学习收获后再保存。'
    updateLearningText()
    input.focus()
    return
  }
  const [, xp] = learningTypes[Number(event.target.elements.type.value)]
  const total = [...learningDays.values()].reduce((sum, day) => sum + (day.record?.xp ?? 0), 0)
  current.record = { note, xp }
  const level = Math.floor((total + xp) / 20) + 1
  const milestone = total === 0 ? '，达成第一份学习记录' : ''
  const upgrade = level > Math.floor(total / 20) + 1 ? `，升到 Lv. ${level}` : ''
  refreshLearning(`已保存学习记录，获得 ${xp} XP${milestone}${upgrade}。`)
  screen.querySelector('#learning-status').focus()
})
const openSearch = () => {
  showResults()
  dialog.showModal()
  query.focus()
}
document.querySelector('.search').addEventListener('click', openSearch)
query.addEventListener('input', showResults)
results.addEventListener('click', (event) => {
  if (event.target.closest('a')) dialog.close()
})
window.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (!dialog.open) openSearch()
  }
  if (dialog.open || event.target.closest('input, textarea, select, [contenteditable]')) return
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
  if (step)
    changeVariant(
      variants[(variants.indexOf(currentVariant()) + step + variants.length) % variants.length],
    )
})
window.addEventListener('hashchange', render)
window.addEventListener('popstate', render)
render()
