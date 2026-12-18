import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import {
  canonical,
  hashSource,
  partitionEntries,
  initQueue,
  statusQueue,
  claimBatch,
  evaluateOutput,
  validateBatch,
  completeBatch,
} from '../scripts/lib/prompt-translation-queue.mjs'

const sourceEntry = (id, overrides = {}) => ({
  id,
  type: 'TEXT',
  title: `Prompt ${id}`,
  originalPrompt: 'Explain ${subject} and {{FORMAT}} in 3 steps. See https://example.com/guide',
  source: {
    title: `Original ${id}`,
    url: `https://example.com/${id}`,
    author: 'A writer',
    votes: 1,
  },
  date: '2026-12-18',
  sourceCreatedAt: '2026-01-01',
  sourceUpdatedAt: '2026-12-01',
  category: '编程与工程',
  translationStatus: 'pending',
  ...overrides,
})
const translated = (id, overrides = {}) => ({
  id,
  title: '中文任务',
  category: '编程与工程',
  tags: ['编程', '解释'],
  summary: '中文任务摘要',
  explanation: ['保留原文要求并以中文说明。'],
  useWhen: '需要中文说明时',
  result: '中文说明结果',
  inputs: ['主题'],
  prompt: '请分 3 步解释 ${subject} 和 {{FORMAT}}，参阅 https://example.com/guide',
  ...overrides,
})
async function fixture(t, entries = [sourceEntry('one')]) {
  const temporary = await mkdtemp(path.join(tmpdir(), 'translation-queue-'))
  t.after(() => rm(temporary, { recursive: true, force: true }))
  const input = path.join(temporary, 'snapshot.json')
  const dir = path.join(temporary, 'queue')
  await writeFile(input, JSON.stringify(entries))
  await initQueue({ input, dir })
  return { input, dir, entries }
}
async function outputFor(claim, rows) {
  await writeFile(claim.outputPath, JSON.stringify(rows))
}
async function reviewFor(claim, entries, overrides = {}) {
  await writeFile(
    claim.reviewPath,
    JSON.stringify({
      batchId: claim.batchId,
      reviewedIds: entries.map((entry) => entry.id),
      notes: [],
      sourceHashes: Object.fromEntries(
        entries.map((entry) => [entry.id, hashSource(entry.originalPrompt)]),
      ),
      outputHash: hashSource(await readFile(claim.outputPath)),
      ...overrides,
    }),
  )
}

test('deterministic practical priorities, votes, ID and both batch bounds', () => {
  const entries = [
    sourceEntry('z', { category: '其他', source: { votes: 999 } }),
    sourceEntry('b', { source: { votes: 4 } }),
    sourceEntry('a', { source: { votes: 4 } }),
    sourceEntry('design', { category: '网页与产品设计', source: { votes: 9 } }),
    sourceEntry('work', { category: '效率与工作', source: { votes: 9 } }),
    sourceEntry('translated', { translationStatus: 'translated' }),
  ]
  assert.deepEqual(
    partitionEntries(entries)
      .flat()
      .map((entry) => entry.id),
    ['a', 'b', 'design', 'work', 'z'],
  )
  assert.equal(
    canonical(partitionEntries(entries)),
    canonical(partitionEntries([...entries].reverse())),
  )
  assert.deepEqual(
    partitionEntries(Array.from({ length: 205 }, (_, i) => sourceEntry(String(i)))).map(
      (batch) => batch.length,
    ),
    [100, 100, 5],
  )
  const large = partitionEntries([
    sourceEntry('a', { originalPrompt: 'a'.repeat(40000) }),
    sourceEntry('b', { originalPrompt: 'b'.repeat(30000) }),
    sourceEntry('c', { originalPrompt: 'c'.repeat(60001) }),
    sourceEntry('d'),
  ])
  assert.deepEqual(
    large.map((batch) => batch.length),
    [1, 1, 1, 1],
  )
  assert.throws(() => partitionEntries([sourceEntry('x'), sourceEntry('x')]), /Duplicate/)
})

test('concurrent claims never duplicate; existing claims are never stolen', async (t) => {
  const { dir } = await fixture(
    t,
    Array.from({ length: 203 }, (_, i) => sourceEntry(String(i))),
  )
  const results = await Promise.all(
    Array.from({ length: 12 }, (_, i) => claimBatch({ dir, owner: `worker-${i}` })),
  )
  const claimed = results.filter((result) => result.batchId)
  assert.equal(claimed.length, 3)
  assert.equal(new Set(claimed.map((result) => result.batchId)).size, 3)
  assert.ok(claimed.every((result) => !JSON.stringify(result).includes('originalPrompt')))
  assert.equal((await claimBatch({ dir, owner: 'new-worker' })).batchId, null)
  assert.deepEqual(
    (({ claimed, available, done }) => ({ claimed, available, done }))(await statusQueue({ dir })),
    { claimed: 3, available: 0, done: 0 },
  )
})

test('resume preserves claims, accepts reorder, refuses changed snapshot', async (t) => {
  const { dir, input, entries } = await fixture(t, [sourceEntry('a'), sourceEntry('b')])
  const claim = await claimBatch({ dir, owner: 'worker' })
  await writeFile(input, JSON.stringify([...entries].reverse()))
  const resumed = await initQueue({ input, dir })
  assert.equal(resumed.resumed, true)
  assert.equal(resumed.claimed, 1)
  assert.equal((await JSON.parse(await readFile(claim.claimPath))).owner, 'worker')
  await writeFile(
    input,
    JSON.stringify([sourceEntry('a', { originalPrompt: 'Changed original' }), sourceEntry('b')]),
  )
  await assert.rejects(initQueue({ input, dir }), /does not match/)
})

test('strict schema rejects malformed output, duplicate/missing IDs and foreign fields', () => {
  const sources = [sourceEntry('a'), sourceEntry('b')]
  assert.equal(evaluateOutput(sources, [translated('a'), translated('b')]).ok, true)
  for (const output of [
    null,
    {},
    { entries: [], unresolved: [], extra: true },
    [translated('a')],
    [translated('a'), translated('a')],
    [translated('a'), translated('b', { originalPrompt: 'override' })],
    [translated('a'), translated('b', { tags: ['only'] })],
    [translated('a'), translated('b', { title: 'English only' })],
  ]) {
    assert.equal(evaluateOutput(sources, output).ok, false)
  }
})

test('only the six supported Chinese categories are accepted', () => {
  const source = sourceEntry('a')
  for (const category of [
    '网页与产品设计',
    '编程与工程',
    '写作与表达',
    '学习与研究',
    '图片与视频',
    '效率与工作',
  ]) {
    assert.equal(evaluateOutput([source], [translated('a', { category })]).ok, true)
  }
  for (const category of ['其他', 'Coding', '', '编程与工程 ']) {
    const result = evaluateOutput([source], [translated('a', { category })])
    assert.equal(result.ok, false)
    assert.ok(result.errors.some((error) => error.code === 'invalid_category' && error.id === 'a'))
  }
})

test('variable and URL counts and unique numeric tokens must survive', () => {
  const source = sourceEntry('a')
  for (const prompt of [
    translated('a').prompt.replace('${subject}', '主题'),
    `${translated('a').prompt} ${'${subject}'}`,
    translated('a').prompt.replace('{{FORMAT}}', '{{OTHER}}'),
    translated('a').prompt.replace('https://example.com/guide', 'https://example.com/other'),
    translated('a').prompt.replace('3', '4'),
  ])
    assert.equal(evaluateOutput([source], [translated('a', { prompt })]).ok, false)
  assert.equal(
    evaluateOutput([source], [translated('a', { prompt: `${translated('a').prompt}，共 3 步。` })])
      .ok,
    true,
  )
  const nested = '${JSON.stringify({name: "}"})}'
  const nestedSource = sourceEntry('a', {
    originalPrompt: `Explain ${nested}. See https://example.com/guide.`,
  })
  assert.equal(
    evaluateOutput(
      [nestedSource],
      [translated('a', { prompt: `请解释 ${nested}，参阅 https://example.com/guide。` })],
    ).ok,
    true,
  )
  assert.equal(
    evaluateOutput(
      [nestedSource],
      [translated('a', { prompt: '请解释主题，参阅 https://example.com/guide。' })],
    ).ok,
    false,
  )
})

test('natural-language placeholder defaults preserve apostrophes and separate boundaries', () => {
  const worries = "${worries:our daughter's nap time}"
  const special = "${special:children's fever medicine}"
  const source = sourceEntry('a', {
    originalPrompt: `Worries: ${worries}\nSpecial needs: ${special}`,
  })
  const prompt = `担心的事项：${worries}\n特殊需求：${special}`
  assert.equal(evaluateOutput([source], [translated('a', { prompt })]).ok, true)
  for (const changed of [
    prompt.replace("daughter's", "son's"),
    prompt.replace(special, ''),
    `${prompt} ${special}`,
  ]) {
    const result = evaluateOutput([source], [translated('a', { prompt: changed })])
    assert.ok(result.errors.some((error) => error.code === 'changed_variables'))
  }
})

test('broken double-brace examples do not consume later valid placeholders', () => {
  const source = sourceEntry('a', {
    originalPrompt: 'Broken example: `{{name}`\nExplain the mismatch, then keep {{gender}} and {{\nlong_name\n}}.',
  })
  const prompt = '损坏示例：`{{name}`\n解释不匹配，然后保留 {{gender}} 和 {{\nlong_name\n}}。'
  assert.equal(evaluateOutput([source], [translated('a', { prompt })]).ok, true)
  for (const changed of [
    prompt.replace('{{gender}}', '{{other}}'),
    prompt.replace('{{\nlong_name\n}}', ''),
    `${prompt} {{gender}}`,
  ]) {
    const result = evaluateOutput([source], [translated('a', { prompt: changed })])
    assert.ok(result.errors.some((error) => error.code === 'changed_variables'))
  }
})

test('named prose placeholders allow spaces and possessives in their labels', () => {
  const slot = "${Brand's core product:chicken bucket, hamburger, donut, roast duck}"
  const source = sourceEntry('a', { originalPrompt: `Show ${slot} in the {brand's primary color}.` })
  const prompt = `展示 ${slot}，使用 {brand's primary color}。`
  assert.equal(evaluateOutput([source], [translated('a', { prompt })]).ok, true)
  for (const changed of [prompt.replace('chicken bucket', '鸡桶'), prompt.replace(slot, '')]) {
    const result = evaluateOutput([source], [translated('a', { prompt: changed })])
    assert.ok(result.errors.some((error) => error.code === 'changed_variables'))
  }
})

test('Chinese punctuation delimits URLs without relaxing URL equality', () => {
  const source = sourceEntry('a', { originalPrompt: 'See https://example.com/guide.' })
  for (const prompt of [
    '参阅（https://example.com/guide）',
    '参阅【https://example.com/guide】',
    '参阅“https://example.com/guide”',
  ]) {
    assert.equal(evaluateOutput([source], [translated('a', { prompt })]).ok, true)
    const result = evaluateOutput([source], [translated('a', { prompt: prompt.replace('/guide', '/other') })])
    assert.ok(result.errors.some(error => error.code === 'changed_urls'))
  }
})

test('URL sentence-ending colons are punctuation while ports and path colons remain significant', () => {
  const source = sourceEntry('a', { originalPrompt: 'Source https://example.com:8443/a:b: instructions' })
  const prompt = '来源 https://example.com:8443/a:b：说明'
  assert.equal(evaluateOutput([source], [translated('a', { prompt })]).ok, true)
  for (const changed of [prompt.replace('8443', '8444'), prompt.replace('/a:b', '/a:c')]) {
    const result = evaluateOutput([source], [translated('a', { prompt: changed })])
    assert.ok(result.errors.some(error => error.code === 'changed_urls'))
  }
})

test('extreme length is a review warning, never a shortening failure', () => {
  const source = sourceEntry('a', { originalPrompt: 'Explain this subject. '.repeat(100) })
  const result = evaluateOutput([source], [translated('a', { prompt: '请解释主题。' })])
  assert.equal(result.ok, true)
  assert.equal(result.reviewRequired, 1)
  assert.equal(result.warnings[0].code, 'length_ratio_review')
})

test('malformed JSON creates report, cannot complete, and does not mark done', async (t) => {
  const { dir } = await fixture(t)
  const claim = await claimBatch({ dir, owner: 'worker' })
  await writeFile(claim.outputPath, '{')
  const report = await validateBatch({ dir, owner: 'worker', batch: claim.batchId })
  assert.equal(report.ok, false)
  assert.equal(JSON.parse(await readFile(claim.reportPath)).errors[0].code, 'invalid_json')
  await assert.rejects(
    completeBatch({ dir, owner: 'worker', batch: claim.batchId }),
    /validation failed/,
  )
  assert.equal((await statusQueue({ dir })).done, 0)
  await assert.rejects(validateBatch({ dir, owner: 'other', batch: claim.batchId }), /not claimed/)
})

test('completion requires full review with original hashes and exact output-byte hash', async (t) => {
  const { dir, entries } = await fixture(t)
  const claim = await claimBatch({ dir, owner: 'worker' })
  const options = { dir, owner: 'worker', batch: claim.batchId }
  await outputFor(claim, [translated('one')])
  await assert.rejects(completeBatch(options), /ENOENT/)
  await reviewFor(claim, entries, { sourceHashes: { one: hashSource('altered source') } })
  await assert.rejects(completeBatch(options), /source hash mismatch/)
  await reviewFor(claim, entries, { reviewedIds: ['one', 'one'] })
  await assert.rejects(completeBatch(options), /exactly once/)
  await reviewFor(claim, entries)
  await writeFile(claim.outputPath, `${await readFile(claim.outputPath)}\n`)
  await assert.rejects(completeBatch(options), /outputHash/)
  await reviewFor(claim, entries)
  const completed = await completeBatch(options)
  assert.equal(completed.completed, true)
  const ready = JSON.parse(await readFile(claim.readyPath))
  assert.equal(ready.entries[0].translationStatus, 'translated')
  assert.equal(ready.entries[0].originalPrompt, entries[0].originalPrompt)
  assert.deepEqual(ready.entries[0].source, entries[0].source)
  assert.equal(ready.entries[0].date, entries[0].date)
  assert.equal(ready.entries[0].sourceCreatedAt, entries[0].sourceCreatedAt)
  assert.equal((await completeBatch(options)).alreadyDone, true)
  assert.equal((await statusQueue({ dir })).translated, 1)
  await writeFile(claim.outputPath, '[]')
  await assert.rejects(completeBatch(options), /Completed output has changed/)
})

test('altered batch source fails integrity even when the review follows alteration', async (t) => {
  const { dir, entries } = await fixture(t)
  const claim = await claimBatch({ dir, owner: 'worker' })
  const altered = [{ ...entries[0], originalPrompt: 'Altered source' }]
  await writeFile(claim.sourcePath, JSON.stringify(altered))
  await outputFor(claim, [translated('one')])
  await reviewFor(claim, altered)
  await assert.rejects(
    completeBatch({ dir, owner: 'worker', batch: claim.batchId }),
    /source integrity mismatch/,
  )
})

test('unresolved policy entries remain explicit and never become translated', async (t) => {
  const { dir, entries } = await fixture(t, [sourceEntry('one'), sourceEntry('unsafe')])
  const claim = await claimBatch({ dir, owner: 'worker' })
  await outputFor(claim, {
    entries: [translated('one')],
    unresolved: [{ id: 'unsafe', reason: '需要安全人工复核，未翻译。' }],
  })
  await reviewFor(claim, entries)
  const result = await completeBatch({ dir, owner: 'worker', batch: claim.batchId })
  assert.equal(result.translated, 1)
  assert.equal(result.unresolved, 1)
  assert.equal(result.reviewRequired, 1)
  const ready = JSON.parse(await readFile(claim.readyPath))
  assert.deepEqual(
    ready.entries.map((entry) => entry.id),
    ['one'],
  )
  assert.equal(ready.unresolved[0].id, 'unsafe')
  assert.equal(ready.unresolved[0].translationStatus, undefined)
  assert.equal((await statusQueue({ dir })).unresolved, 1)
})

test('CLI emits metrics only and exits nonzero on validation failure', async (t) => {
  const { dir } = await fixture(t)
  const cli = path.resolve('scripts/prompt-translation-queue.mjs')
  const claimed = spawnSync(
    process.execPath,
    [cli, 'claim', '--dir', dir, '--owner', 'cli-worker'],
    { encoding: 'utf8' },
  )
  assert.equal(claimed.status, 0, claimed.stderr)
  const claim = JSON.parse(claimed.stdout)
  assert.equal(claim.count, 1)
  assert.equal(claimed.stdout.includes('originalPrompt'), false)
  await outputFor(claim, [])
  const checked = spawnSync(
    process.execPath,
    [cli, 'validate', '--dir', dir, '--batch', claim.batchId, '--owner', 'cli-worker'],
    { encoding: 'utf8' },
  )
  assert.equal(checked.status, 1)
  assert.equal(JSON.parse(checked.stdout).ok, false)
})
