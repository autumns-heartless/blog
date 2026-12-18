import assert from 'node:assert/strict'
import test from 'node:test'
import {
  advanceCrawl,
  createCrawlState,
  crawlResources,
  selectTopBoards,
} from '../netlify/functions/lib/ai-resources-top100.mjs'
import { AGENTSKILLSHUB_INDEX_URL } from '../netlify/functions/lib/agentskillshub-directory.mjs'
import { buildCrawlBoard } from '../netlify/functions/ai-resources.mjs'

const time = Date.parse('2026-12-19T00:00:00Z')
const index = (skills) => ({ v: 1, generated_at: new Date(time).toISOString(), skills })
const row = (f, extra = {}) => ({ f, n: f.split('/')[1], s: 999999, c: 'agent-tool', ...extra })

function stateForSource() {
  const state = createCrawlState({ now: time })
  for (const source of state.sources)
    if (source.kind !== 'agentskillshub') source.status = 'complete'
  for (const repo of ['anthropics/skills', 'openai/skills', 'vercel-labs/agent-skills'])
    state.skillTrees[`https://github.com/${repo}`] = { status: 'complete' }
  return state
}

test('AgentSkillsHub discovers every repository type once without importing directory stars or analysis', async (context) => {
  const timeoutCalls = []
  context.mock.method(AbortSignal, 'timeout', (timeout) => {
    timeoutCalls.push(timeout)
    return new AbortController().signal
  })
  const state = stateForSource()
  state.repositories['https://github.com/demo/existing'] = {
    repository: 'https://github.com/demo/existing',
    stars: 7,
    starsFetchedAt: 'kept',
  }
  const result = await advanceCrawl(state, {
    now: time,
    token: 'private-test-token',
    timeoutMs: 4500,
    requestBudget: 1,
    sourceKinds: ['agentskillshub'],
    fetch: async (url, options) => {
      assert.equal(url, AGENTSKILLSHUB_INDEX_URL)
      assert.equal(options.headers.Authorization, undefined)
      return Response.json(
        index([
          row('demo/new', { d: 'DIRECTORY DESCRIPTION MUST NOT BE STORED', q: 99, g: 'safe' }),
          row('DEMO/NEW'),
          row('demo/server', { c: 'mcp-server' }),
          row('demo/plugin', { c: 'llm-plugin' }),
          row('demo/existing'),
          row('../invalid'),
        ]),
      )
    },
  })
  assert.equal(result.requestsUsed, 1)
  assert.deepEqual(timeoutCalls, [15000])
  assert.equal(state.sources.find((source) => source.kind === 'agentskillshub').scanned, 4)
  assert.equal(state.sources.find((source) => source.kind === 'agentskillshub').status, 'complete')
  for (const name of ['new', 'server', 'plugin']) {
    const key = `https://github.com/demo/${name}`
    assert.deepEqual(state.repositories[key], { repository: key, stars: null })
    assert.equal(state.skillTrees[key].status, 'pending')
    assert.deepEqual(state.skillTrees[key].provenance, ['agentskillshub'])
  }
  assert.equal(state.repositories['https://github.com/demo/existing'].stars, 7)
  assert.equal(state.repositories['https://github.com/demo/existing'].starsFetchedAt, 'kept')
  assert.deepEqual(crawlResources(state), [])
  assert.doesNotMatch(
    JSON.stringify(state),
    /DIRECTORY DESCRIPTION|999999|quality_score|security_grade/,
  )
  assert.equal(state.sources.find((source) => source.kind === 'skill-files').status, 'pending')
  assert.equal(state.sources.find((source) => source.kind === 'repo-details').status, 'pending')
  assert.ok(
    buildCrawlBoard(state).sources.some(
      (source) => source.url === 'https://agentskillshub.top/?tab=explore',
    ),
  )
})

test('a repository with no SKILL.md never becomes a leaderboard skill, even after GitHub stars resolve', async () => {
  const state = stateForSource()
  await advanceCrawl(state, {
    now: time,
    requestBudget: 1,
    sourceKinds: ['agentskillshub'],
    fetch: async () => Response.json(index([row('demo/no-skill')])),
  })
  const tree = await advanceCrawl(state, {
    now: time,
    requestBudget: 1,
    sourceKinds: ['skill-files'],
    fetch: async (url) => {
      assert.match(url, /demo\/no-skill\/git\/trees\/HEAD/)
      return Response.json({ tree: [{ type: 'blob', path: 'README.md' }] })
    },
  })
  assert.equal(tree.requestsUsed, 1)
  await advanceCrawl(state, {
    now: time,
    requestBudget: 1,
    sourceKinds: ['repo-details'],
    fetch: async () => Response.json({ stargazers_count: 12, default_branch: 'main' }),
  })
  assert.deepEqual(crawlResources(state), [])
  assert.deepEqual(selectTopBoards(crawlResources(state)).skills['前端开发'], [])
})

test('independent GitHub files and repository stars determine a discovered skill and preserve its source', async () => {
  const state = stateForSource()
  await advanceCrawl(state, {
    now: time,
    requestBudget: 1,
    sourceKinds: ['agentskillshub'],
    fetch: async () => Response.json(index([row('demo/components')])),
  })
  const first = await advanceCrawl(state, {
    now: time,
    requestBudget: 1,
    sourceKinds: ['skill-files'],
    fetch: async () =>
      Response.json({ tree: [{ type: 'blob', path: 'skills/vue/SKILL.md', sha: 'a'.repeat(40) }] }),
  })
  assert.equal(first.requestsUsed, 1)
  assert.equal(crawlResources(state).length, 0)
  const saved = JSON.parse(JSON.stringify(state))
  await advanceCrawl(saved, {
    now: time,
    requestBudget: 1,
    sourceKinds: ['skill-files'],
    fetch: async (url) => {
      assert.match(url, /git\/blobs\//)
      return Response.json({
        encoding: 'base64',
        content: Buffer.from(
          '---\nname: vue-components\ndescription: Build Vue frontend components\n---\nCreate Vue components.',
        ).toString('base64'),
      })
    },
  })
  assert.equal(crawlResources(saved)[0].stars, null)
  assert.equal(selectTopBoards(crawlResources(saved)).skills['前端开发'].length, 0)
  await advanceCrawl(saved, {
    now: time,
    requestBudget: 1,
    sourceKinds: ['repo-details'],
    fetch: async () => Response.json({ stargazers_count: 7, default_branch: 'main' }),
  })
  const selected = selectTopBoards(crawlResources(saved)).skills['前端开发']
  assert.equal(selected.length, 1)
  assert.equal(selected[0].stars, 7)
  assert.equal(selected[0].name, 'vue-components')
  assert.ok(selected[0].provenance.includes('agentskillshub'))
})

test('old checkpoints append the new source once without spending a zero budget or resetting history', async () => {
  const state = stateForSource()
  state.sources = state.sources.filter((source) => source.kind !== 'agentskillshub')
  state.requests = 123
  state.sources[0].scanned = 42
  const options = { now: time, requestBudget: 0, fetch: async () => assert.fail('zero budget') }
  await advanceCrawl(state, options)
  await advanceCrawl(state, options)
  assert.equal(state.sources.filter((source) => source.kind === 'agentskillshub').length, 1)
  assert.equal(state.sources[0].scanned, 42)
  assert.equal(state.requests, 123)
})

test('failed index retries after its source cooldown and malformed index does not mark discovery complete', async () => {
  const state = stateForSource()
  const settings = { requestBudget: 1, sourceKinds: ['agentskillshub'] }
  await advanceCrawl(state, {
    ...settings,
    now: time,
    fetch: async () => new Response('', { status: 429, headers: { 'retry-after': '120' } }),
  })
  const source = state.sources.find((entry) => entry.kind === 'agentskillshub')
  assert.equal(source.status, 'error')
  assert.equal(state.cooldowns['agentskillshub.top'], new Date(time + 120000).toISOString())
  const paused = await advanceCrawl(state, {
    ...settings,
    now: time + 60000,
    fetch: async () => assert.fail('cooldown must skip requests'),
  })
  assert.equal(paused.requestsUsed, 0)
  await advanceCrawl(state, {
    ...settings,
    now: time + 120000,
    fetch: async () => Response.json({ skills: [] }),
  })
  assert.equal(source.status, 'error')
  assert.match(source.error, /索引格式/)
  await advanceCrawl(state, {
    ...settings,
    now: time + 180000,
    fetch: async () => Response.json(index([row('demo/recovered')])),
  })
  assert.equal(source.status, 'complete')
  assert.equal(source.scanned, 1)
})
