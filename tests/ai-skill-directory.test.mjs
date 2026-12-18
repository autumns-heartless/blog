import test from 'node:test'
import assert from 'node:assert/strict'
import {
  normalizeSkillHubSkill,
  applyDirectoryEvidence,
  discoverRadarRepositories,
} from '../netlify/functions/lib/ai-skill-directory.mjs'
import {
  advanceCrawl,
  createCrawlState,
  crawlResources,
  crawlCoverage,
  selectTopBoards,
} from '../netlify/functions/lib/ai-resources-top100.mjs'

const description =
  'Creates frontend components with Vue and responsive CSS layouts for web applications.'
const sourceRow = (overrides) => ({
  slug: 'vue-components',
  name: 'Vue components',
  namespace: { handle: 'clawhub_demo' },
  source: 'clawhub',
  upstream_url: 'https://clawhub.ai/demo/vue-components',
  category: 'dev-programming',
  subCategories: [{ key: 'dev-frontend', name: '前端开发' }],
  description,
  description_zh: '开发 Vue 组件与响应式页面布局。',
  stars: 999999,
  downloads: 1000,
  installs: 40,
  ...overrides,
})
const githubSkill = (overrides) => ({
  id: 'skill:demo',
  name: 'vue-components',
  type: 'skill',
  repository: 'https://github.com/demo/skills',
  homepage: 'https://github.com/demo/skills/tree/main/skills/vue-components',
  skillPath: 'skills/vue-components/SKILL.md',
  description,
  stars: 12,
  ...overrides,
})

test('marketplace statistics remain separate and never create GitHub identities', () => {
  const record = normalizeSkillHubSkill(sourceRow(), { now: 0 })
  assert.equal(record.repository, null)
  assert.equal(record.githubUrl, null)
  assert.equal(record.sourceMetrics.stars, 999999)
  assert.equal(record.stars, undefined)
  assert.equal(record.sourceSubcategories[0].key, 'dev-frontend')
  assert.equal(normalizeSkillHubSkill(sourceRow({ namespace: { handle: '../evil' } })), null)
})

test('same name alone and ambiguous identical copies do not transfer directory labels', () => {
  const record = normalizeSkillHubSkill(sourceRow())
  const different = {
    a: githubSkill({ description: 'A different skill with the same public name' }),
  }
  assert.equal(applyDirectoryEvidence(record, different), false)
  const ambiguous = {
    a: githubSkill(),
    b: githubSkill({ id: 'other', repository: 'https://github.com/other/skills' }),
  }
  assert.equal(applyDirectoryEvidence(record, ambiguous), false)
  assert.equal(ambiguous.a.directoryEvidence, undefined)
})

test('unique complete description links evidence without replacing GitHub Stars', () => {
  const entries = { a: githubSkill() }
  assert.equal(applyDirectoryEvidence(normalizeSkillHubSkill(sourceRow()), entries), true)
  assert.equal(entries.a.stars, 12)
  const rows = crawlResources({ ...createCrawlState(), entries })
  assert.equal(rows[0].stars, 12)
  assert.equal(rows[0].summary, '开发 Vue 组件与响应式页面布局。')
  assert.ok(rows[0].purposeTags.length)
  assert.ok(rows[0].classificationEvidence.some((x) => x.includes('来源')))
  assert.equal(rows[0].directoryEvidence[0].sourceMetrics.stars, 999999)
})

test('directory collection resumes pages, preserves unknown origins, and keeps ranking on GitHub Stars', async () => {
  const state = createCrawlState({ now: 0 })
  state.entries.a = githubSkill()
  state.repositories['https://github.com/demo/skills'] = { stars: 12 }
  state.sources.forEach((s) => {
    if (s.id !== 'skillhub:dev-programming') s.status = 'complete'
  })
  const pages = []
  const fetch = async (input) => {
    const url = new URL(input)
    assert.equal(url.hostname, 'api.skillhub.cn')
    pages.push(url.searchParams.get('page'))
    return Response.json({
      code: 0,
      data: {
        skills:
          pages.length === 1
            ? [sourceRow(), sourceRow({ slug: 'unknown-origin', name: 'Unknown origin' })]
            : [],
        total: 75,
      },
    })
  }
  await advanceCrawl(state, { now: 0, requestBudget: 1, sourceKinds: ['skillhub'], fetch })
  const restored = JSON.parse(JSON.stringify(state))
  await advanceCrawl(restored, { now: 0, requestBudget: 1, sourceKinds: ['skillhub'], fetch })
  assert.deepEqual(pages, ['1', '2'])
  assert.equal(Object.keys(restored.directoryEntries).length, 2)
  assert.equal(crawlCoverage(restored).linkedDirectoryCandidates, 1)
  assert.equal(crawlCoverage(restored).unrankable, 1)
  assert.equal(selectTopBoards(crawlResources(restored)).skills['前端开发'][0].stars, 12)
})

test('an explicit GitHub path can add a Skill but marketplace Stars stay unknown', async () => {
  const state = createCrawlState({ now: 0 })
  state.sources.forEach((s) => {
    if (s.id !== 'skillhub:dev-programming') s.status = 'complete'
  })
  await advanceCrawl(state, {
    now: 0,
    requestBudget: 1,
    sourceKinds: ['skillhub'],
    fetch: async () =>
      Response.json({
        code: 0,
        data: {
          skills: [
            sourceRow({
              upstream_url: 'https://github.com/demo/skills/tree/main/skills/vue-components',
            }),
          ],
          total: 1,
        },
      }),
  })
  const rows = crawlResources(state)
  assert.equal(rows.length, 1)
  assert.equal(rows[0].stars, null)
  assert.equal(selectTopBoards(rows).skills['前端开发'].length, 0)
  assert.equal(rows[0].directoryEvidence.length, 1)
})

test('curated discovery takes repository links but never copies recommendation ranks or stars', () => {
  const repos = discoverRadarRepositories(
    '<a href="https://github.com/demo/skills/tree/main/skills/foo">999 stars</a><a href="https://github.com/demo/skills">1</a><a href="https://github.com.evil.test/demo/no">fake</a><a href="https://other.test/">2</a>',
  )
  assert.deepEqual(repos, ['https://github.com/demo/skills'])
})
