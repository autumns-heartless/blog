import test from 'node:test'
import assert from 'node:assert/strict'
import {
  advanceCrawl,
  createCrawlState,
  selectTopBoards,
  crawlResources,
} from '../netlify/functions/lib/ai-resources-top100.mjs'
import { CATEGORIES } from '../netlify/functions/lib/ai-resources-catalog.mjs'

test('separate plugin/MCP top 100 and eight skill boards rank independently', () => {
  const rows = []
  for (const type of ['plugin', 'mcp'])
    for (let i = 0; i < 140; i++)
      rows.push({ id: `${type}:${i}`, name: `Tool ${i}`, type, stars: i, categories: ['其他'] })
  for (const category of CATEGORIES)
    for (let i = 0; i < 130; i++)
      rows.push({
        id: `${category}:${i}`,
        name: `Skill ${i}`,
        type: 'skill',
        stars: i,
        categories: [category],
      })
  rows.push({
    id: 'cross',
    name: 'Shared skill',
    type: 'skill',
    stars: 999,
    categories: ['前端开发', 'UI/UX设计'],
  })
  rows.push({
    id: 'unknown-star',
    type: 'skill',
    name: 'Missing',
    stars: null,
    categories: ['产品'],
  })
  const boards = selectTopBoards(rows)
  assert.equal(boards.plugin.length, 100)
  assert.equal(boards.mcp.length, 100)
  assert.equal(boards.plugin[0].stars, 139)
  for (const category of CATEGORIES) assert.equal(boards.skills[category].length, 100)
  assert.equal(boards.skills['前端开发'][0].id, 'cross')
  assert.equal(boards.skills['UI/UX设计'][0].id, 'cross')
  assert.ok(!boards.skills['产品'].some((x) => x.id === 'unknown-star'))
})

test('directory search uses supported limits, deduplicates mirrored skills, and classifies actual content', async () => {
  const state = createCrawlState()
  state.sources.forEach((s) => {
    if (s.id !== 'skillsmp:frontend') s.status = 'complete'
  })
  state.sourceIndex = state.sources.findIndex((s) => s.id === 'skillsmp:frontend') - 1
  const options = {
    requestBudget: 1,
    fetch: async (input) => {
      const url = new URL(input)
      assert.equal(url.searchParams.get('limit'), '50')
      return Response.json({
        data: {
          skills: [
            {
              name: 'prd-writer',
              description: 'Write product requirements documents and user stories',
              stars: 400,
              githubUrl: 'https://github.com/demo/skills/tree/main/.agents/skills/prd-writer',
            },
            {
              name: 'prd-writer',
              description: 'Write product requirements documents and user stories',
              stars: 400,
              githubUrl: 'https://github.com/demo/skills/tree/main/.claude/skills/prd-writer',
            },
            {
              name: 'vue-components',
              description: 'Build Vue frontend components',
              stars: 100,
              githubUrl: 'https://github.com/demo/skills/tree/main/skills/vue-components',
            },
          ],
          pagination: { hasNext: false },
        },
      })
    },
  }
  await advanceCrawl(state, options)
  const rows = crawlResources(JSON.parse(JSON.stringify(state)))
  assert.equal(rows.length, 2)
  const prd = rows.find((x) => x.name === 'prd-writer')
  assert.deepEqual(prd.categories, ['产品'])
  assert.equal(prd.starScope, '所属仓库 Star')
  assert.equal(selectTopBoards(rows).skills['前端开发'].length, 1)
  assert.equal(selectTopBoards(rows).skills['产品'].length, 1)
})

test('does not stop candidate acquisition just because a board already holds 100', async () => {
  const state = createCrawlState()
  state.sources.forEach((s) => {
    if (s.id !== 'github:topic:mcp-server') s.status = 'complete'
  })
  state.skillTrees = Object.fromEntries(
    ['anthropics/skills', 'openai/skills', 'vercel-labs/agent-skills'].map((repo) => [
      `https://github.com/${repo}`,
      { status: 'complete' },
    ]),
  )
  state.sourceIndex = state.sources.length - 1
  const fetched = []
  const options = {
    requestBudget: 1,
    fetch: async (input) => {
      const page = Number(new URL(input).searchParams.get('page'))
      fetched.push(page)
      return Response.json({
        items: Array.from({ length: 100 }, (_, i) => ({
          name: `Server${page}-${i}`,
          html_url: `https://github.com/demo/server${page}-${i}`,
          stargazers_count: 10000 - page * 100 - i,
          description: 'MCP server for database queries',
        })),
        total_count: 200,
      })
    },
  }
  await advanceCrawl(state, options)
  await advanceCrawl(state, options)
  assert.deepEqual(fetched, [1, 2])
  assert.equal(crawlResources(state).length, 200)
  assert.equal(selectTopBoards(crawlResources(state)).mcp.length, 100)
})

test('unknown skill purposes stay outside all boards and directory/client repositories are excluded from MCP', () => {
  const state = createCrawlState()
  const row = {
    type: 'skill',
    name: 'unknown',
    repository: 'https://github.com/demo/skills',
    skillPath: 'skills/unknown/SKILL.md',
    description: 'An unspecified capability',
    stars: 500,
  }
  state.entries = {
    unknown: row,
    client: {
      name: 'gemini-cli',
      type: 'mcp',
      repository: 'https://github.com/google-gemini/gemini-cli',
      stars: 999,
    },
    directory: {
      name: 'awesome-mcp-servers',
      type: 'mcp',
      repository: 'https://github.com/demo/awesome-mcp-servers',
      stars: 900,
    },
  }
  const rows = crawlResources(state)
  assert.equal(rows.length, 1)
  assert.equal(rows[0].classificationPending, true)
  assert.equal(selectTopBoards(rows).skills['其他'].length, 0)
})

test('rate limits pause all searches on the affected host and preserve retry time', async () => {
  const state = createCrawlState({ now: 0 })
  state.sources.forEach((s) => {
    if (s.kind !== 'skillsmp') s.status = 'complete'
  })
  state.skillTrees = Object.fromEntries(
    ['anthropics/skills', 'openai/skills', 'vercel-labs/agent-skills'].map((repo) => [
      `https://github.com/${repo}`,
      { status: 'complete' },
    ]),
  )
  let requests = 0
  await advanceCrawl(state, {
    now: 0,
    requestBudget: 3,
    fetch: async () => {
      requests++
      return new Response('', { status: 429, headers: { 'retry-after': '120' } })
    },
  })
  assert.equal(requests, 1)
  assert.equal(state.cooldowns['skillsmp.com'], '1970-01-01T00:02:00.000Z')
})

test('refreshes stale ranked repository stars while candidate discovery is still pending', async () => {
  const now = Date.parse('2026-12-18T12:00:00Z')
  const state = createCrawlState({ now })
  state.entries.demo = {
    type: 'mcp',
    name: 'demo',
    repository: 'https://github.com/demo/server',
    stars: 10,
    starsFetchedAt: '2026-12-18T00:00:00Z',
  }
  state.repositories['https://github.com/demo/server'] = {
    repository: 'https://github.com/demo/server',
    stars: 10,
    starsFetchedAt: '2026-12-18T00:00:00Z',
  }
  let requested = ''
  await advanceCrawl(state, {
    now,
    requestBudget: 1,
    fetch: async (url) => {
      requested = url
      return Response.json({ stargazers_count: 25 })
    },
  })
  assert.equal(requested, 'https://api.github.com/repos/demo/server')
  assert.equal(crawlResources(state)[0].stars, 25)
  assert.equal(state.sources.find((s) => s.kind === 'github').status, 'pending')
})
