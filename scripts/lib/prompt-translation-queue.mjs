import { createHash, randomUUID } from 'node:crypto'
import { mkdir, open, readFile, rename, unlink } from 'node:fs/promises'
import path from 'node:path'

export const MAX_ENTRIES = 100
export const MAX_SOURCE_CHARS = 60000
const FORMAT = 1
const fields = [
  'id',
  'title',
  'category',
  'tags',
  'summary',
  'explanation',
  'useWhen',
  'result',
  'inputs',
  'prompt',
]
const chineseFields = ['title', 'summary', 'prompt', 'useWhen', 'result']
const categories = new Set([
  '网页与产品设计',
  '编程与工程',
  '写作与表达',
  '学习与研究',
  '图片与视频',
  '效率与工作',
])
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const text = (value) => typeof value === 'string' && value.trim().length > 0
const lexical = (a, b) => (a < b ? -1 : a > b ? 1 : 0)
export const sha256 = (value) => createHash('sha256').update(value).digest('hex')
export const hashSource = sha256
export function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`
  if (isObject(value))
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`)
      .join(',')}}`
  return JSON.stringify(value)
}
const digest = (value) => sha256(canonical(value))
const readJSON = async (file) => JSON.parse(await readFile(file, 'utf8'))
async function optionalJSON(file) {
  try {
    return await readJSON(file)
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}
async function atomicJSON(file, value) {
  await mkdir(path.dirname(file), { recursive: true })
  const temporary = `${file}.${randomUUID()}.tmp`
  let handle
  try {
    handle = await open(temporary, 'wx')
    await handle.writeFile(`${JSON.stringify(value, null, 2)}\n`, 'utf8')
    await handle.sync()
    await handle.close()
    handle = null
    await rename(temporary, file)
  } finally {
    await handle?.close()
    await unlink(temporary).catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
  }
}
async function exclusiveJSON(file, value) {
  let handle
  try {
    handle = await open(file, 'wx')
    await handle.writeFile(`${JSON.stringify(value)}\n`)
    await handle.sync()
    return true
  } catch (error) {
    if (error.code === 'EEXIST') return false
    throw error
  } finally {
    await handle?.close()
  }
}
function priority(entry) {
  const category = `${entry.category || ''} ${entry.source?.category || ''}`
  if (/编程|工程|coding|develop|software|program|devops/i.test(category)) return 0
  if (/设计|design|\bui\b|\bux\b/i.test(category)) return 1
  if (/效率|工作|work|productivity|business/i.test(category)) return 2
  return 3
}
export function partitionEntries(snapshot) {
  if (!Array.isArray(snapshot)) throw new Error('Snapshot must be an array')
  const ids = new Set()
  for (const entry of snapshot) {
    if (
      !isObject(entry) ||
      !text(entry.id) ||
      !text(entry.originalPrompt) ||
      !text(entry.title) ||
      !isObject(entry.source)
    )
      throw new Error('Invalid normalized source entry')
    if (ids.has(entry.id)) throw new Error('Duplicate snapshot ID')
    ids.add(entry.id)
  }
  const pending = snapshot
    .filter((entry) => entry.translationStatus === 'pending')
    .sort(
      (a, b) =>
        priority(a) - priority(b) ||
        (Number(b.source.votes) || 0) - (Number(a.source.votes) || 0) ||
        lexical(a.id, b.id),
    )
  const batches = []
  let entries = [],
    chars = 0
  for (const entry of pending) {
    const size = entry.originalPrompt.length
    if (entries.length && (entries.length >= MAX_ENTRIES || chars + size > MAX_SOURCE_CHARS)) {
      batches.push(entries)
      entries = []
      chars = 0
    }
    entries.push(entry)
    chars += size
  }
  if (entries.length) batches.push(entries)
  return batches
}
function snapshotHash(snapshot) {
  return digest([...snapshot].sort((a, b) => lexical(a.id, b.id)))
}
function batchPaths(dir, id) {
  return {
    sourcePath: path.join(dir, 'batches', `${id}-source.json`),
    outputPath: path.join(dir, 'outputs', `${id}.json`),
    reviewPath: path.join(dir, 'reviews', `${id}.json`),
    reportPath: path.join(dir, 'reports', `${id}.json`),
    readyPath: path.join(dir, 'ready', `${id}.json`),
    claimPath: path.join(dir, 'claims', `${id}.json`),
    donePath: path.join(dir, 'done', `${id}.json`),
  }
}
async function manifestAt(dir) {
  const manifest = await readJSON(path.join(dir, 'manifest.json'))
  if (manifest.format !== FORMAT || !Array.isArray(manifest.batches))
    throw new Error('Invalid queue manifest')
  return manifest
}
export async function initQueue({ input, dir }) {
  dir = path.resolve(dir)
  const snapshot = await readJSON(input)
  const batches = partitionEntries(snapshot)
  const sourceHash = snapshotHash(snapshot)
  await mkdir(dir, { recursive: true })
  const lock = path.join(dir, '.init.lock')
  if (!(await exclusiveJSON(lock, { startedAt: new Date().toISOString() })))
    throw new Error('Queue initialization is locked; no automatic lock stealing')
  try {
    const existing = await optionalJSON(path.join(dir, 'manifest.json'))
    if (existing) {
      if (existing.format !== FORMAT || existing.snapshotHash !== sourceHash)
        throw new Error('Existing queue snapshot does not match input')
      // Reinitialization is a read-only resume; verify rather than overwrite source files.
      for (const batch of existing.batches) {
        const entries = await readJSON(batchPaths(dir, batch.id).sourcePath)
        if (digest(entries) !== batch.sourceHash)
          throw new Error('Existing queue source integrity mismatch')
      }
      return { resumed: true, ...(await statusQueue({ dir })) }
    }
    for (const folder of ['batches', 'outputs', 'reviews', 'reports', 'ready', 'claims', 'done'])
      await mkdir(path.join(dir, folder), { recursive: true })
    const metadata = []
    for (const [index, entries] of batches.entries()) {
      const id = String(index + 1).padStart(4, '0')
      await atomicJSON(batchPaths(dir, id).sourcePath, entries)
      metadata.push({
        id,
        count: entries.length,
        chars: entries.reduce((n, entry) => n + entry.originalPrompt.length, 0),
        sourceHash: digest(entries),
      })
    }
    await atomicJSON(path.join(dir, 'manifest.json'), {
      format: FORMAT,
      createdAt: new Date().toISOString(),
      snapshotHash: sourceHash,
      snapshotCount: snapshot.length,
      pendingCount: metadata.reduce((n, batch) => n + batch.count, 0),
      maxEntries: MAX_ENTRIES,
      maxSourceChars: MAX_SOURCE_CHARS,
      batches: metadata,
    })
    return { resumed: false, ...(await statusQueue({ dir })) }
  } finally {
    await unlink(lock)
  }
}
export async function statusQueue({ dir }) {
  dir = path.resolve(dir)
  const manifest = await manifestAt(dir)
  const result = {
    dir,
    batches: manifest.batches.length,
    entries: manifest.pendingCount,
    done: 0,
    claimed: 0,
    available: 0,
    translated: 0,
    unresolved: 0,
    reviewRequired: 0,
  }
  for (const batch of manifest.batches) {
    const paths = batchPaths(dir, batch.id)
    const done = await optionalJSON(paths.donePath)
    if (done) {
      result.done++
      result.translated += done.translated
      result.unresolved += done.unresolved
      result.reviewRequired += done.reviewRequired
    } else if (await optionalJSON(paths.claimPath)) result.claimed++
    else result.available++
  }
  return result
}
function validOwner(owner) {
  if (!text(owner) || owner.length > 200)
    throw new Error('A nonempty owner (at most 200 characters) is required')
}
export async function claimBatch({ dir, owner }) {
  dir = path.resolve(dir)
  validOwner(owner)
  const manifest = await manifestAt(dir)
  for (const batch of manifest.batches) {
    const paths = batchPaths(dir, batch.id)
    if (await optionalJSON(paths.donePath)) continue
    if (
      !(await exclusiveJSON(paths.claimPath, {
        batchId: batch.id,
        owner,
        claimedAt: new Date().toISOString(),
      }))
    )
      continue
    return { batchId: batch.id, count: batch.count, chars: batch.chars, ...paths }
  }
  return { batchId: null, available: 0 }
}
function tokenCounts(tokens) {
  const counts = new Map()
  for (const token of tokens) counts.set(token, (counts.get(token) || 0) + 1)
  return [...counts].sort(([a], [b]) => lexical(a, b))
}
function variableTokens(value) {
  const tokens = []
  for (let index = 0; index < value.length; index++) {
    if (value.startsWith('{{', index)) {
      const end = value.indexOf('}}', index + 2)
      const nextOpening = value.indexOf('{{', index + 2)
      // An unclosed example must not swallow prose and the next valid token.
      if (end !== -1 && (nextOpening === -1 || nextOpening > end)) {
        tokens.push(value.slice(index, end + 2))
        index = end + 1
      }
    } else if (value.startsWith('${', index)) {
      const proseDefault = /^\$\{[\p{L}_][\p{L}\p{N}_ '\u2019-]*:/u.test(value.slice(index))
      let depth = 1,
        quote = '',
        end = index + 2
      for (; end < value.length; end++) {
        const character = value[end]
        if (quote) {
          if (character === '\\') end++
          else if (character === quote) quote = ''
        } else if (
          character === "'" &&
          proseDefault &&
          /[\p{L}\p{N}]/u.test(value[end - 1])
        ) {
          // A possessive or contraction in a named prose default is not a JS string opener.
          continue
        } else if (character === '"' || character === "'" || character === '`') quote = character
        else if (character === '{') depth++
        else if (character === '}' && --depth === 0) break
      }
      if (depth === 0) {
        tokens.push(value.slice(index, end + 1))
        index = end
      }
    }
  }
  return tokens
}
function preservedTokens(source, translated) {
  const urls = /https?:\/\/[^\s<>"'`\[\]{}()（）【】「」『』“”‘’，。；：！？、]+/g
  const numbers = /[+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g
  const urlTokens = (value) =>
    (value.match(urls) || []).map((token) => token.replace(/[.,;!:]+$/, ''))
  return {
    variables:
      canonical(tokenCounts(variableTokens(source))) ===
      canonical(tokenCounts(variableTokens(translated))),
    urls:
      canonical(tokenCounts(urlTokens(source))) === canonical(tokenCounts(urlTokens(translated))),
    numbers:
      canonical(tokenCounts(source.match(numbers) || []).map(([token]) => token)) ===
      canonical(tokenCounts(translated.match(numbers) || []).map(([token]) => token)),
  }
}
export function evaluateOutput(sourceEntries, output) {
  const errors = [],
    warnings = []
  const fail = (code, id) => errors.push(id === undefined ? { code } : { code, id })
  let entries, unresolved
  if (Array.isArray(output)) {
    entries = output
    unresolved = []
  } else if (
    isObject(output) &&
    Object.keys(output).every((key) => ['entries', 'unresolved'].includes(key)) &&
    Array.isArray(output.entries) &&
    Array.isArray(output.unresolved)
  ) {
    entries = output.entries
    unresolved = output.unresolved
  } else {
    fail('invalid_output_shape')
    entries = []
    unresolved = []
  }
  const expected = new Map(sourceEntries.map((entry) => [entry.id, entry]))
  const seen = new Set()
  for (const [kind, rows] of [
    ['entry', entries],
    ['unresolved', unresolved],
  ]) {
    for (const row of rows) {
      if (!isObject(row) || !text(row.id)) {
        fail('invalid_id')
        continue
      }
      const id = row.id
      if (!expected.has(id)) fail('unknown_id', id)
      if (seen.has(id)) fail('duplicate_id', id)
      seen.add(id)
      if (kind === 'unresolved') {
        if (Object.keys(row).some((key) => !['id', 'reason'].includes(key)) || !text(row.reason))
          fail('invalid_unresolved', id)
        continue
      }
      if (
        Object.keys(row).some((key) => !fields.includes(key)) ||
        fields.some((key) => !Object.hasOwn(row, key))
      )
        fail('invalid_entry_fields', id)
      for (const key of ['title', 'category', 'summary', 'useWhen', 'result', 'prompt']) {
        if (!text(row[key])) fail(`invalid_${key}`, id)
      }
      for (const key of chineseFields) {
        if (typeof row[key] !== 'string' || !/\p{Script=Han}/u.test(row[key]))
          fail(`not_chinese_${key}`, id)
      }
      if (!categories.has(row.category)) fail('invalid_category', id)
      if (
        !Array.isArray(row.tags) ||
        row.tags.some((tag) => !text(tag)) ||
        new Set(row.tags).size < 2
      )
        fail('invalid_tags', id)
      if (
        !Array.isArray(row.explanation) ||
        row.explanation.length === 0 ||
        row.explanation.some((item) => !text(item))
      )
        fail('invalid_explanation', id)
      if (!Array.isArray(row.inputs) || row.inputs.some((item) => !text(item)))
        fail('invalid_inputs', id)
      if (expected.has(id) && typeof row.prompt === 'string') {
        const sourceEntry = expected.get(id)
        const source = sourceEntry.originalPrompt
        const repair = sourceEntry.editorialRepair
        const reviewedRepair = isObject(repair) && repair.format === 1 &&
          ['editorial_repair', 'safe_alternative'].includes(repair.kind) &&
          repair.authorization === 'user:2026-12-19:repair-64' &&
          repair.sourceHash === hashSource(source) &&
          repair.promptHash === hashSource(row.prompt) &&
          Array.isArray(repair.changes) && repair.changes.length > 0 && repair.changes.every(text) &&
          typeof row.title === 'string' && row.title.includes('修订版') &&
          Array.isArray(row.explanation) && row.explanation.some(item => typeof item === 'string' && item.includes('非原文直译'))
        if (repair !== undefined && !reviewedRepair) fail('invalid_editorial_repair', id)
        for (const [name, preserved] of Object.entries(preservedTokens(source, row.prompt))) {
          if (!preserved) {
            if (reviewedRepair) warnings.push({ id, code: 'reviewed_editorial_change', dimension: name })
            else fail(`changed_${name}`, id)
          }
        }
        const ratio = row.prompt.length / source.length
        if (ratio < 0.2 || ratio > 1.6)
          warnings.push({
            id,
            code: 'length_ratio_review',
            ratio: Math.round(ratio * 10000) / 10000,
          })
      }
    }
  }
  for (const id of expected.keys()) if (!seen.has(id)) fail('missing_id', id)
  return {
    ok: errors.length === 0,
    errors,
    warnings,
    translated: entries.length,
    unresolved: unresolved.length,
    reviewRequired: new Set([
      ...warnings.map((row) => row.id),
      ...unresolved.map((row) => row?.id).filter(Boolean),
    ]).size,
    entries,
    unresolvedEntries: unresolved,
  }
}
async function context({ dir, batch, owner }) {
  dir = path.resolve(dir)
  validOwner(owner)
  if (typeof batch !== 'string' || !/^\d{4,}$/.test(batch)) throw new Error('Invalid batch ID')
  const manifest = await manifestAt(dir)
  const metadata = manifest.batches.find((entry) => entry.id === batch)
  if (!metadata) throw new Error('Unknown batch ID')
  const paths = batchPaths(dir, batch)
  const claim = await optionalJSON(paths.claimPath)
  if (claim?.owner !== owner || claim?.batchId !== batch)
    throw new Error('Batch is not claimed by this owner')
  const entries = await readJSON(paths.sourcePath)
  if (digest(entries) !== metadata.sourceHash) throw new Error('Batch source integrity mismatch')
  return { dir, batch, owner, metadata, paths, entries }
}
async function inspectOutput(ctx) {
  const bytes = await readFile(ctx.paths.outputPath)
  let result
  try {
    result = evaluateOutput(ctx.entries, JSON.parse(bytes.toString('utf8')))
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    result = {
      ok: false,
      errors: [{ code: 'invalid_json' }],
      warnings: [],
      translated: 0,
      unresolved: 0,
      reviewRequired: 0,
      entries: [],
      unresolvedEntries: [],
    }
  }
  const { entries, unresolvedEntries, ...report } = result
  const saved = {
    batchId: ctx.batch,
    checkedAt: new Date().toISOString(),
    sourceHash: ctx.metadata.sourceHash,
    outputHash: sha256(bytes),
    ...report,
  }
  await atomicJSON(ctx.paths.reportPath, saved)
  return { report: saved, entries, unresolvedEntries }
}
function metrics(ctx, report) {
  return {
    batchId: ctx.batch,
    ok: report.ok,
    count: ctx.metadata.count,
    translated: report.translated,
    unresolved: report.unresolved,
    reviewRequired: report.reviewRequired,
    errors: report.errors.length,
    warnings: report.warnings.length,
    outputHash: report.outputHash,
    reportPath: ctx.paths.reportPath,
  }
}
export async function validateBatch(options) {
  const ctx = await context(options)
  return metrics(ctx, (await inspectOutput(ctx)).report)
}
export function validateReview(review, sourceEntries, batchId, outputHash) {
  if (
    !isObject(review) ||
    review.batchId !== batchId ||
    review.outputHash !== outputHash ||
    !Array.isArray(review.reviewedIds) ||
    !Array.isArray(review.notes) ||
    review.notes.some((note) => typeof note !== 'string') ||
    !isObject(review.sourceHashes)
  )
    throw new Error(
      'Review must include matching batchId, outputHash, reviewedIds, notes and sourceHashes',
    )
  const ids = sourceEntries.map((entry) => entry.id).sort(lexical)
  if (
    canonical([...review.reviewedIds].sort(lexical)) !== canonical(ids) ||
    canonical(Object.keys(review.sourceHashes).sort(lexical)) !== canonical(ids)
  )
    throw new Error('Review must cover every source ID exactly once')
  for (const entry of sourceEntries)
    if (review.sourceHashes[entry.id] !== hashSource(entry.originalPrompt))
      throw new Error('Review source hash mismatch')
}
export async function completeBatch(options) {
  const ctx = await context(options)
  const lock = path.join(ctx.dir, 'claims', `${ctx.batch}.complete.lock`)
  if (!(await exclusiveJSON(lock, { owner: ctx.owner })))
    throw new Error('Batch completion is locked; no automatic lock stealing')
  try {
    const done = await optionalJSON(ctx.paths.donePath)
    if (done) {
      if (sha256(await readFile(ctx.paths.outputPath)) !== done.outputHash)
        throw new Error('Completed output has changed; preserve the reviewed output')
      return {
        batchId: ctx.batch,
        completed: true,
        alreadyDone: true,
        translated: done.translated,
        unresolved: done.unresolved,
        reviewRequired: done.reviewRequired,
      }
    }
    const { report, entries, unresolvedEntries } = await inspectOutput(ctx)
    if (!report.ok) throw new Error(`Output validation failed; see ${ctx.paths.reportPath}`)
    const reviewPath = options.review ? path.resolve(options.review) : ctx.paths.reviewPath
    const review = await readJSON(reviewPath)
    validateReview(review, ctx.entries, ctx.batch, report.outputHash)
    const source = new Map(ctx.entries.map((entry) => [entry.id, entry]))
    const normalized = entries.map((entry) => ({
      ...source.get(entry.id),
      ...entry,
      originalPrompt: source.get(entry.id).originalPrompt,
      source: source.get(entry.id).source,
      date: source.get(entry.id).date || new Date().toISOString().slice(0, 10),
      sourceHash: hashSource(source.get(entry.id).originalPrompt),
      translationStatus: 'translated',
    }))
    await atomicJSON(ctx.paths.readyPath, {
      batchId: ctx.batch,
      outputHash: report.outputHash,
      entries: normalized,
      unresolved: unresolvedEntries.map((entry) => ({
        ...entry,
        sourceHash: hashSource(source.get(entry.id).originalPrompt),
      })),
    })
    await atomicJSON(ctx.paths.donePath, {
      batchId: ctx.batch,
      owner: ctx.owner,
      completedAt: new Date().toISOString(),
      sourceHash: ctx.metadata.sourceHash,
      outputHash: report.outputHash,
      translated: report.translated,
      unresolved: report.unresolved,
      reviewRequired: report.reviewRequired,
    })
    return { ...metrics(ctx, report), completed: true, readyPath: ctx.paths.readyPath }
  } finally {
    await unlink(lock)
  }
}
