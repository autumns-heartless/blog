import test from 'node:test'
import assert from 'node:assert/strict'
import { parseLinklyCsv } from '../netlify/functions/lib/linkly-directory.mjs'
import { createDirectoryHandler } from '../netlify/functions/ai-resource-directory.mjs'

test('Linkly CSV handles quoted commas, newlines and escaped quotes without positional column assumptions', () => {
  const rows = parseLinklyCsv(
    '\uFEFFskill,rank,wis,skill_key,description\r\nexample,1,81.4,sh:example,"line one, ""quoted""\nline two"\r\n',
  )
  assert.equal(rows[0].wis, '81.4')
  assert.equal(rows[0].description, 'line one, "quoted"\nline two')
  assert.throws(() => parseLinklyCsv('skill,rank\na,1'))
})

test('Linkly shows source rank, decimal WIS and Chinese detail, separately from GitHub Stars', async () => {
  const csv =
    'rank,skill,skill_key,wis,category,platform,vendor,repo_url,description\n1,frontend-design,ss:test-linkly/repo/frontend-design,78.4,design-media,skills.sh,Vendor,https://github.com/test-linkly/repo,\n2,server-tool,sh:test-server,60,dev-programming,skillhub-cn,Team,,Develop backend APIs\n'
  const handler = createDirectoryHandler({
    now: 0,
    fetch: async (url) => {
      assert.equal(new URL(url).hostname, 'raw.githubusercontent.com')
      if (url.endsWith('.csv')) return new Response(csv)
      return Response.json({
        date: '2026-12-18',
        github: { stars: 999999 },
        about: { zh: { tagline: '设计清晰易用的界面。' } },
      })
    },
  })
  const data = await (
    await handler(new Request('https://example.test/api/ai-resource-directory?source=linkly'))
  ).json()
  assert.equal(data.items[0].metricValue, 78.4)
  assert.equal(data.items[0].metricLabel, 'Linkly 综合评分 WIS')
  assert.equal(data.items[0].rank, 1)
  assert.equal(data.items[0].description, '设计清晰易用的界面。')
  assert.equal(
    data.items[0].sourceUrl,
    'https://linkly.ai/zh/skills/s/test-linkly/repo/frontend-design',
  )
  assert.match(data.notice, /CC BY 4.0/)
  const filtered = await (
    await handler(
      new Request(
        'https://example.test/api/ai-resource-directory?source=linkly&category=' +
          encodeURIComponent('后端开发'),
      ),
    )
  ).json()
  assert.equal(filtered.items.length, 1)
  assert.equal(filtered.items[0].rank, 2)
})

test('Linkly source errors use the directory error contract', async () => {
  const handler = createDirectoryHandler({ fetch: async () => new Response('', { status: 503 }) })
  const response = await handler(
    new Request('https://example.test/api/ai-resource-directory?source=linkly'),
  )
  assert.equal(response.status, 502)
  assert.match((await response.json()).error, /Linkly AI/)
})
