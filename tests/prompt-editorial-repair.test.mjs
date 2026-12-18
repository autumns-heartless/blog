import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { evaluateOutput, hashSource, initQueue, claimBatch, completeBatch } from '../scripts/lib/prompt-translation-queue.mjs'
import { loadCompletedBatches } from '../scripts/publish-prompt-translation-batches.mjs'

const source = { id: 'repair-one', originalPrompt: 'Broken ${target} in 3 phases.' }
const entry = {
  id: source.id, title: '任务（修订版）', category: '效率与工作', tags: ['修订', '流程'],
  summary: '补充缺失步骤的修订任务', explanation: ['编辑修订，非原文直译：明确待填写输入。'],
  useWhen: '需要修订流程时', result: '可执行的中文流程', inputs: ['任务目标'],
  prompt: '编辑修订：请先提供目标，再制定 2 个阶段的工作流程。',
}
const repair = () => ({
  format: 1, kind: 'editorial_repair', authorization: 'user:2026-12-19:repair-64',
  sourceHash: hashSource(source.originalPrompt), promptHash: hashSource(entry.prompt),
  changes: ['将损坏的输入变量改为待填写目标，并重新组织步骤。'],
})

test('ordinary translations retain strict variable and number checks', () => {
  const result = evaluateOutput([source], [entry])
  assert.ok(result.errors.some(x => x.code === 'changed_variables'))
  assert.ok(result.errors.some(x => x.code === 'changed_numbers'))
})

test('explicitly reviewed editorial repair is bound to both exact texts and remains review-required', () => {
  const result = evaluateOutput([{ ...source, editorialRepair: repair() }], [entry])
  assert.equal(result.ok, true)
  assert.equal(result.reviewRequired, 1)
  assert.ok(result.warnings.some(x => x.code === 'reviewed_editorial_change' && x.dimension === 'variables'))
  assert.ok(result.warnings.some(x => x.code === 'reviewed_editorial_change' && x.dimension === 'numbers'))
})

test('stale repair approval never permits altered output or changed original', () => {
  assert.equal(evaluateOutput([{ ...source, editorialRepair: repair() }], [{ ...entry, prompt: entry.prompt + '新增。' }]).ok, false)
  assert.equal(evaluateOutput([{ ...source, originalPrompt: source.originalPrompt + 'Other', editorialRepair: repair() }], [entry]).ok, false)
})

test('repair requires visible disclosure, an explicit authorized mode and a change log', () => {
  for (const stamp of [{ ...repair(), changes: [] }, { ...repair(), authorization: '' }, { ...repair(), kind: 'translation' }]) {
    assert.equal(evaluateOutput([{ ...source, editorialRepair: stamp }], [entry]).ok, false)
  }
  assert.equal(evaluateOutput([{ ...source, editorialRepair: repair() }], [{ ...entry, title: '任务' }]).ok, false)
  assert.equal(evaluateOutput([{ ...source, editorialRepair: repair() }], [{ ...entry, explanation: ['普通译文。'] }]).ok, false)
})

test('completion and publisher retain original text, review provenance and disclosed repaired prompt', async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), 'editorial-repair-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const input = path.join(dir, 'source.json')
  const original = { ...source, title: 'Source', category: '效率与工作', date: '2026-12-19', translationStatus: 'pending', source: { url: 'https://example.com/original' }, editorialRepair: repair() }
  await writeFile(input, JSON.stringify([original]))
  const queue = path.join(dir, 'queue')
  await initQueue({ input, dir: queue })
  const claim = await claimBatch({ dir: queue, owner: 'reviewer' })
  await writeFile(claim.outputPath, JSON.stringify([entry]))
  await writeFile(claim.reviewPath, JSON.stringify({ batchId: claim.batchId, reviewedIds: [source.id], notes: ['已复核全部修订差异'], sourceHashes: { [source.id]: hashSource(source.originalPrompt) }, outputHash: hashSource(await readFile(claim.outputPath)) }))
  await completeBatch({ dir: queue, batch: claim.batchId, owner: 'reviewer' })
  const [published] = await loadCompletedBatches(queue)
  assert.equal(published.entries[0].originalPrompt, source.originalPrompt)
  assert.equal(published.entries[0].sourceHash, hashSource(source.originalPrompt))
  assert.equal(published.entries[0].prompt, entry.prompt)
  assert.deepEqual(published.entries[0].editorialRepair, repair())
})
