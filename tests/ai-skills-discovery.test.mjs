import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  classifySkill,
  discoverRepositorySkills,
  enrichSkillContent,
  listRepositorySkills,
  normalizeDirectorySkill,
} from '../netlify/functions/lib/ai-skills-discovery.mjs'

const sha = 'a'.repeat(40)
const repo = { full_name: 'demo/bundle', stargazers_count: 99, default_branch: 'main' }
const blob = (text) =>
  Response.json({ encoding: 'base64', content: Buffer.from(text).toString('base64') })

test('discovers individual skills including root and hidden install locations, excluding examples and fixtures', async () => {
  const paths = [
    'SKILL.md',
    'skills/frontend-design/SKILL.md',
    '.agents/skills/product/SKILL.md',
    '.claude/skills/ux/SKILL.md',
    'examples/fake/SKILL.md',
    'tests/fixture/SKILL.md',
    'skills/templates/fake/SKILL.md',
    'fixtures/SKILL.md',
    'samples/nope/SKILL.md',
    'README.md',
  ]
  const result = await listRepositorySkills(repo, {
    token: 'secret',
    now: 0,
    fetch: async (url, options) => {
      assert.match(url, /\/repos\/demo\/bundle\/git\/trees\/main\?recursive=1$/)
      assert.equal(options.headers.Authorization, 'Bearer secret')
      return Response.json({
        tree: paths.map((path) => ({ path, type: 'blob', sha })),
        truncated: true,
      })
    },
  })
  assert.equal(result.skills.length, 4)
  assert.equal(result.truncated, true)
  assert.equal(new Set(result.skills.map((skill) => skill.id)).size, 4)
  assert.equal(result.skills[0].skillPath, 'SKILL.md')
  assert.equal(result.skills[0].stars, 99)
  assert.equal(result.skills[0].starsFetchedAt, new Date(0).toISOString())
})

test('reads exact public blob and parses multiline frontmatter per individual skill', async () => {
  const skills = await listRepositorySkills(repo, {
    now: 0,
    fetch: async () =>
      Response.json({ tree: [{ path: 'skills/prd/SKILL.md', type: 'blob', sha }] }),
  })
  const content =
    '---\nname: product-spec\ndescription: >\n  Write product requirements documents and user stories.\n  Build product prototypes from requirements.\n---\n# Workflow\nInterview users and clarify PRD acceptance criteria.'
  const enriched = await enrichSkillContent(skills.skills[0], {
    fetch: async (url) => {
      assert.ok(url.endsWith(`/git/blobs/${sha}`))
      return blob(content)
    },
  })
  assert.equal(enriched.name, 'product-spec')
  assert.deepEqual(enriched.categories, ['产品'])
  assert.match(enriched.summary, /PRD/)
  assert.match(enriched.description, /user stories/)
  assert.equal(enriched.explanationAvailable, true)
})

test('classifies professions using actual functionality without broad coding or GitHub shortcuts', () => {
  const cases = [
    ['react-widget', 'Build React and CSS components', ['前端开发']],
    ['backend-schema', 'Design PostgreSQL database and REST API', ['后端开发']],
    ['qa', 'Write integration tests with Playwright', ['测试']],
    ['release', 'Manage Terraform infrastructure and Kubernetes deployments', ['运维']],
    ['wireframe', 'Write PRD and create product prototypes', ['产品']],
    ['visual', 'Figma visual design, typography and color palette', ['UI/UX设计']],
    ['manager', 'Project management, milestone planning and resource allocation', ['项目管理']],
    ['review', 'Review code changes and GitHub pull request review', ['其他']],
    ['coding', 'A coding assistant for any task', []],
    ['writing', 'Marketing copywriting', ['其他']],
  ]
  for (const [name, description, categories] of cases)
    assert.deepEqual(classifySkill({ name, description }).categories, categories, name)
  assert.equal(
    classifySkill({ name: 'coding', description: 'A coding assistant for any task' })
      .explanationAvailable,
    false,
  )
  assert.deepEqual(
    classifySkill({ name: 'visual-prd', description: 'PRD and Figma visual design' }).categories,
    ['产品', 'UI/UX设计'],
  )
})

test('uses focused body only when description has no capability and ignores example code or negative instructions', () => {
  const unknown = classifySkill({
    name: 'helper',
    description: '',
    body: '```js\n// React PostgreSQL deployment\n```\nDo not use for project management or testing.',
  })
  assert.equal(unknown.explanationAvailable, false)
  const result = classifySkill({
    name: 'helper',
    description: '',
    body: '# What this skill does\nCreate product requirements and user stories.',
  })
  assert.deepEqual(result.categories, ['产品'])
  const precise = classifySkill({
    name: 'visual',
    description: 'Create a Figma visual design',
    body: 'Examples: React PostgreSQL testing deployment',
  })
  assert.deepEqual(precise.categories, ['UI/UX设计'])
})

test('batch wrapper limits content reads while retaining the full discovered list', async () => {
  let calls = 0
  const result = await discoverRepositorySkills(repo, {
    now: 0,
    offset: 1,
    maxContents: 1,
    fetch: async (url) => {
      calls++
      if (url.includes('/git/trees/'))
        return Response.json({
          tree: ['one', 'two', 'three'].map((name) => ({
            type: 'blob',
            sha,
            path: `skills/${name}/SKILL.md`,
          })),
        })
      return blob(
        '---\nname: test-helper\ndescription: Write unit tests\n---\nUse the testing workflow.',
      )
    },
  })
  assert.equal(calls, 2)
  assert.equal(result.requestsUsed, 2)
  assert.equal(result.skills.length, 3)
  assert.equal(result.skills[0].explanationAvailable, false)
  assert.equal(result.skills[1].explanationAvailable, true)
  assert.equal(result.nextOffset, 2)
})

test('normalizes directory records to stable per-skill identity and preserves original description', () => {
  const record = {
    name: 'prd',
    githubUrl: 'https://github.com/demo/bundle/tree/main/skills/prd',
    stars: 0,
    description: 'Write product requirements and user stories',
  }
  const skill = normalizeDirectorySkill(record, { now: 0 })
  assert.equal(skill.id, 'skill:https://github.com/demo/bundle#skills/prd/SKILL.md')
  assert.equal(skill.stars, 0)
  assert.deepEqual(skill.categories, ['产品'])
  assert.equal(skill.description, record.description)
  assert.equal(
    normalizeDirectorySkill({
      ...record,
      githubUrl: 'https://evil.example/demo/repo/tree/main/skills/prd',
    }),
    null,
  )
  assert.equal(
    normalizeDirectorySkill({
      ...record,
      githubUrl: 'https://github.com/demo/bundle/tree/main/examples/prd',
    }),
    null,
  )
})

test('rejects malformed data and returns rate-limit metadata without leaking credentials', async () => {
  await assert.rejects(
    listRepositorySkills({ repository: 'https://evil.example/repo' }),
    /public HTTPS GitHub/,
  )
  await assert.rejects(
    listRepositorySkills(repo, { fetch: async () => Response.json({}) }),
    /Invalid GitHub tree/,
  )
  await assert.rejects(
    listRepositorySkills(repo, {
      token: 'never-log-this',
      fetch: async () => new Response('', { status: 429, headers: { 'Retry-After': '60' } }),
    }),
    (error) =>
      error.status === 429 &&
      error.retryAfter === '60' &&
      !error.message.includes('never-log-this'),
  )
})

test('uses specific functional explanations for database migrations and separate testing types', () => {
  for (const [name, description, category, detail] of [
    [
      'schema-migration',
      'Plan database migrations with Prisma Migrate and backward compatibility',
      '后端开发',
      /数据库.*迁移/,
    ],
    [
      'nestjs-patterns',
      'NestJS modules, controllers, providers and DTO validation for TypeScript backends',
      '后端开发',
      /NestJS/,
    ],
    ['integration-check', 'Verify integration tests and API contract tests', '测试', /集成.*契约/],
    ['cpp-testing', 'Configure GoogleTest and CTest for C++ tests', '测试', /C\+\+/],
    ['load-check', 'Design load testing with k6', '测试', /负载/],
    ['pipeline', 'Configure CI/CD deployment automation', '运维', /流水线/],
  ]) {
    const result = classifySkill({ name, description })
    assert.ok(result.categories.includes(category), name)
    assert.match(result.summary, detail, name)
    assert.match(result.summary, new RegExp(`^${name}`))
    assert.equal(result.classificationPending, false)
  }
})

test('classifies product discovery, PRD, prototypes, metrics and strategy as product work', () => {
  for (const [name, description, detail] of [
    [
      'product-strategy-canvas',
      'Create a product strategy with value propositions, trade-offs and business case',
      /产品策略/,
    ],
    ['product-metrics', 'Define North Star metric, funnel and instrumentation spec', /指标.*埋点/],
    ['product-experiment-design', 'Plan an A/B test with a computed sample size', /实验/],
    [
      'prototype',
      'Build a throwaway prototype to answer a design question and explore a UI',
      /原型/,
    ],
    ['product-requirements', 'Write a PRD with acceptance criteria', /PRD/],
    [
      'product-getting-started',
      'Set up product work from goals, users, feedback sources and metrics',
      /产品目标/,
    ],
  ]) {
    const result = classifySkill({ name, description })
    assert.deepEqual(result.categories, ['产品'], name)
    assert.match(result.summary, detail, name)
  }
})

test('recognizes project manager responsibilities without confusing DevOps tools or bare dependencies', () => {
  for (const [name, description, detail] of [
    [
      'gantt',
      'Design Gantt charts and project schedules with dependencies, milestones, capacity timelines and Azure DevOps iterations',
      /排期/,
    ],
    [
      'story-lifecycle',
      'Manage epics, user stories and sprints with Kanban delivery tracking',
      /迭代/,
    ],
    [
      'status-update',
      'Generate a stakeholder update and weekly status with risks and blockers',
      /干系人/,
    ],
    [
      'risk-plan',
      'Manage project risk register, resource allocation and schedule dependencies',
      /风险/,
    ],
    [
      'team-agent-orchestration',
      'Coordinate agent squads with work items with owners and Kanban states',
      /协作|看板/,
    ],
  ]) {
    const result = classifySkill({ name, description })
    assert.ok(result.categories.includes('项目管理'), name)
    assert.equal(result.categories.includes('运维'), false, name)
    assert.match(result.summary, detail)
  }
  assert.deepEqual(
    classifySkill({
      name: 'dependency-inventory',
      description: 'Inventory direct, transitive and container dependencies',
    }).categories,
    ['其他'],
  )
  assert.deepEqual(
    classifySkill({ name: 'review', description: 'Review GitHub pull request code changes' })
      .categories,
    ['其他'],
  )
})

test('keeps design, product, resumes and negative clauses distinct, even for previously known names', () => {
  const visual = classifySkill({
    name: 'impeccable',
    description:
      'Improve frontend interface typography and UX review. Not for backend-only or non-UI tasks.',
  })
  assert.equal(visual.categories.includes('后端开发'), false)
  assert.ok(visual.categories.includes('UI/UX设计'))
  const resume = classifySkill({
    name: 'tech-resume-optimizer',
    description: 'Optimize resumes for software engineering, product management and DevOps roles.',
  })
  assert.deepEqual(resume.categories, ['其他'])
  assert.match(resume.summary, /简历/)
  const misleadingName = classifySkill({
    name: 'frontend-design',
    description: 'Marketing copywriting for email campaigns',
  })
  assert.deepEqual(misleadingName.categories, ['其他'])
  const unknown = classifySkill({ name: 'helper', description: 'General purpose assistant' })
  assert.deepEqual(unknown.categories, [])
  assert.equal(unknown.classificationPending, true)
  const knownOther = classifySkill({
    name: 'discord-chat',
    description: 'Talk to a Discord-backed agent session',
  })
  assert.deepEqual(knownOther.categories, ['其他'])
  assert.equal(knownOther.classificationPending, false)
  assert.match(knownOther.summary, /会话/)
})

test('explains real sampled unknowns by purpose rather than forcing them into a profession', () => {
  const examples = [
    [
      'inspector-trace',
      'Discover and analyze CPU captures, .cpuprofile files and flame charts',
      ['其他'],
      /CPU.*火焰图/,
    ],
    [
      'dependency-inventory',
      'Build an inventory of direct, transitive and container dependencies',
      ['其他'],
      /依赖清单/,
    ],
    [
      'n8n-content-design',
      'Product content designer for UI copy: button labels, error messages and empty states',
      ['UI/UX设计'],
      /界面文案/,
    ],
    [
      'rune-ui',
      'Show a UI mockup and product flow with native frames and controls',
      ['产品', 'UI/UX设计'],
      /原型/,
    ],
    [
      'module-regression',
      'Run cross-module regression and downstream verification after a change',
      ['测试'],
      /下游.*回归/,
    ],
    [
      'i18n-sync',
      'Translate and synchronize application JSON locale files',
      ['前端开发'],
      /语言资源/,
    ],
    [
      'auto-qa',
      'Continuously audit and live-test the codebase with autonomous QA and soak testing',
      ['测试'],
      /回归检查/,
    ],
  ]
  for (const [name, description, categories, detail] of examples) {
    const result = classifySkill({ name, description })
    assert.deepEqual(result.categories, categories, name)
    assert.match(result.summary, detail)
    assert.equal(result.classificationPending, false)
  }
})

test('exports concrete purpose tags and traceable classification evidence', () => {
  const result = classifySkill({
    name: 'db-migrate',
    description: 'Plan database migrations and schema compatibility',
    sourceSubcategories: [{ key: 'dev-backend', name: '后端开发' }],
    sourceCategory: 'development',
  })
  assert.deepEqual(result.categories, ['后端开发'])
  assert.ok(result.purposeTags.includes('数据库迁移'))
  assert.ok(result.classificationEvidence.some((line) => line.includes('用途说明支持')))
  assert.ok(result.classificationEvidence.some((line) => line.includes('与用途说明一致')))
  assert.ok(result.classificationEvidence.some((line) => line.includes('大类')))
})

test('specific source tags can classify unclear content but broad categories cannot', () => {
  for (const [key, category] of [
    ['dev-frontend', '前端开发'],
    ['dev-backend', '后端开发'],
    ['dev-test-gen', '测试'],
    ['design-ui', 'UI/UX设计'],
    ['itops-log-analysis', '运维'],
    ['itops-monitoring', '运维'],
    ['itops-server', '运维'],
    ['itops-troubleshooting', '运维'],
    ['itops-config', '运维'],
    ['itops-devops', '运维'],
    ['biz-project-management', '项目管理'],
  ]) {
    const result = classifySkill({ name: 'helper', sourceSubcategories: [{ key, name: key }] })
    assert.deepEqual(result.categories, [category], key)
    assert.equal(result.classificationPending, false)
    assert.ok(result.purposeTags.length)
    assert.match(result.descriptionSource, /来源目录/)
  }
  for (const sourceCategory of ['business-ops', 'design-media']) {
    const result = classifySkill({ name: 'helper', sourceCategory })
    assert.deepEqual(result.categories, [])
    assert.equal(result.classificationPending, true)
    assert.deepEqual(result.purposeTags, [])
  }
})

test('source categories do not override resumes, marketing or project-folder management', () => {
  for (const [description, key, expectedPurpose] of [
    ['Optimize resumes for product managers and frontend engineers', 'dev-frontend', '简历'],
    ['Marketing copywriting for product campaigns', 'biz-project-management', '营销'],
    ['Manage project folders and rename files', 'biz-project-management', '目录'],
  ]) {
    const result = classifySkill({ name: 'helper', description, sourceSubcategories: [{ key }] })
    assert.deepEqual(result.categories, ['其他'])
    assert.ok(result.purposeTags.some((tag) => tag.includes(expectedPurpose)))
    assert.ok(result.classificationEvidence.some((line) => line.includes('未被采用')))
  }
})

test('retrieving documentation and migration examples do not pollute professional categories', () => {
  const documentation = classifySkill({
    name: 'docs-search',
    description:
      'Search documentation and fetch answers. For example: React and Vue component guides.',
    sourceSubcategories: [{ key: 'dev-frontend' }],
  })
  assert.deepEqual(documentation.categories, ['其他'])
  assert.deepEqual(documentation.purposeTags, ['文档与知识库检索'])
  const migration = classifySkill({
    name: 'db-migrate',
    description:
      'Plan database migrations and rollback. For example, update a front-end React screen afterward.',
    sourceSubcategories: [{ key: 'dev-backend' }, { key: 'dev-frontend' }],
  })
  assert.deepEqual(migration.categories, ['后端开发'])
  assert.ok(migration.purposeTags.includes('数据库迁移'))
  assert.ok(migration.classificationEvidence.some((line) => line.includes('忽略')))
})

test('product requires PRD or prototype evidence and remains separate from visual design', () => {
  const product = classifySkill({
    name: 'product-spec',
    description: 'Write PRD and wireframes for user flows',
    sourceCategory: 'business-ops',
  })
  assert.deepEqual(product.categories, ['产品'])
  assert.ok(product.purposeTags.some((tag) => /PRD|原型/.test(tag)))
  const visual = classifySkill({
    name: 'figma-design',
    description: 'Figma visual design and typography',
    sourceSubcategories: [{ key: 'design-ui' }],
    sourceCategory: 'design-media',
  })
  assert.deepEqual(visual.categories, ['UI/UX设计'])
  assert.equal(visual.categories.includes('产品'), false)
})

test('technical architecture diagrams remain technical drawing despite a wrong backend label', () => {
  const result = classifySkill({
    name: '架构图与流程图绘制专家',
    description:
      '专业架构图与流程图绘制 skill。绘制系统架构图、微服务架构、网络拓扑图、业务流程图、数据流图、时序图、状态机、ER图等。支持 show_widget 内联 SVG 渲染与 Mermaid 代码块两种方式。',
    sourceSubcategories: [{ key: 'dev-backend', name: '后端开发' }],
  })
  assert.deepEqual(result.categories, ['其他'])
  assert.deepEqual(result.purposeTags, ['技术架构与流程绘图'])
  assert.ok(result.classificationEvidence.some((line) => line.includes('未被采用')))
  assert.equal(result.classificationPending, false)
})

test('primary task overrides incidental frontend, design and deployment vocabulary', () => {
  const browserQa = classifySkill({
    name: 'browser-qa',
    description:
      'Run automated post-deploy UI verification with Playwright: console-error smoke checks, form interaction tests, screenshot visual regression and accessibility audits. Use when checking responsive layout before shipping frontend changes.',
    sourceSubcategories: [{ key: 'dev-frontend' }, { key: 'design-ui' }, { key: 'itops-devops' }],
  })
  assert.deepEqual(browserQa.categories, ['测试'])
  assert.deepEqual(browserQa.purposeTags, ['软件与界面验证'])
  assert.equal(
    browserQa.classificationEvidence.filter((line) => line.includes('未被采用')).length,
    3,
  )
  const releaseQa = classifySkill({
    name: 'release-qa',
    description:
      'Plan and run pre-release plugin validation across package artifacts, Docker E2E and gateway startup.',
  })
  assert.deepEqual(releaseQa.categories, ['测试'])
})

test('standards, task boards and skill authoring retain their actual purpose', () => {
  const standards = classifySkill({
    name: 'coding-standards',
    description:
      'Baseline cross-project coding conventions for naming and code-quality review. Use detailed frontend or backend skills for framework-specific patterns.',
  })
  assert.deepEqual(standards.categories, ['其他'])
  assert.match(standards.summary, /代码规范/)
  const trello = classifySkill({
    name: 'trello',
    description: 'Manage Trello boards, lists, and cards via the Trello REST API.',
  })
  assert.deepEqual(trello.categories, ['项目管理'])
  assert.match(trello.summary, /看板/)
  const author = classifySkill({
    name: 'writing-skills',
    description:
      'Use when creating new skills, editing existing skills, or verifying skills work before deployment',
  })
  assert.deepEqual(author.categories, ['其他'])
  assert.match(author.summary, /Skill/)
})

test('code review and aesthetic review are distinct and referenced skills do not add professions', () => {
  const code = classifySkill({
    name: 'flutter-review',
    description:
      'Library-agnostic Flutter/Dart code review checklist covering widget best practices, state management, performance, accessibility and clean architecture.',
  })
  assert.deepEqual(code.categories, ['前端开发'])
  assert.deepEqual(code.purposeTags, ['前端代码评审'])
  const design = classifySkill({
    name: 'design-review',
    description: 'Review visual design, typography, color palette and interface design.',
  })
  assert.deepEqual(design.categories, ['UI/UX设计'])
  const reasoning = classifySkill({
    name: 'grilling',
    description:
      'Grill the user relentlessly about a plan, decision, or idea. Use to stress-test their thinking.',
  })
  assert.deepEqual(reasoning.categories, ['其他'])
  const research = classifySkill({
    name: 'mom-test',
    description:
      'Prepare customer interviews and user research. For rapid validation, see design-sprint.',
  })
  assert.deepEqual(research.categories, ['产品'])
})

test('keeps multilingual backend descriptions out of the frontend board and marketing out of product', () => {
  const backend = classifySkill({
    name: 'backend-patterns',
    description:
      'Node.js, Express, Next.js API 라우트를 위한 백엔드 아키텍처 패턴, API 설계, 데이터베이스 최적화',
  })
  assert.deepEqual(backend.categories, ['后端开发'])
  const marketing = classifySkill({
    name: 'marketing-campaign',
    description: 'End-to-end marketing campaign planning and execution for product launches',
  })
  assert.deepEqual(marketing.categories, ['其他'])
})
