import { createHash, randomUUID } from 'node:crypto'

export const PROMPT_TYPES = {
  TEXT: '文字提示词',
  IMAGE: '图片提示词',
  VIDEO: '视频提示词',
  AUDIO: '音频提示词',
  STRUCTURED: '结构化提示词',
  SKILL: '技能',
  TASTE: '设计风格',
  BOT: '智能体',
  CLASSIFIER: '分类器',
}
const TYPES = Object.keys(PROMPT_TYPES)
const PAGE_SIZE = 100
const LEASE_MS = 120000
const SAFE_ID = /^[a-zA-Z0-9_-]{1,120}$/
const json = (store, key) => store.get(key, { type: 'json' })
export const hashSource = (text) => createHash('sha256').update(text).digest('hex')
const iso = (now) => new Date(now()).toISOString()
const restartScan = (message) => Object.assign(new Error(message), { restartScan: true })

function categoryLabel(source) {
  const name = source.category?.name || source.category?.parent?.name || ''
  if (/design|web development|ui|ux/i.test(name)) return '网页与产品设计'
  if (/cod|develop|devops|workflow|technology|security/i.test(name)) return '编程与工程'
  if (/writ|marketing|email|communicat|social|content/i.test(name)) return '写作与表达'
  if (/learn|teach|education|research|academic|language/i.test(name)) return '学习与研究'
  if (['IMAGE', 'VIDEO', 'AUDIO'].includes(source.type)) return '图片与视频'
  return '效率与工作'
}

export function normalizePrompt(source, translations = {}, syncedAt = new Date().toISOString()) {
  if (
    !source ||
    !SAFE_ID.test(source.id) ||
    !TYPES.includes(source.type) ||
    typeof source.title !== 'string' ||
    typeof source.content !== 'string'
  ) {
    throw restartScan('来源条目结构不完整')
  }
  const translation = translations[source.id]
  const translated =
    translation?.sourceHash === hashSource(source.content) &&
    typeof translation.prompt === 'string' &&
    translation.prompt.length > 0
  const sourceTags = (source.tags || [])
    .map((item) => item.tag?.name || item.name || '')
    .filter((item) => typeof item === 'string' && item.length > 0)
    .slice(0, 30)
  const entry = {
    id: source.id,
    type: source.type,
    title: translated ? translation.title : source.title,
    category: translated ? translation.category : categoryLabel(source),
    tags: translated ? translation.tags : sourceTags,
    date: syncedAt.slice(0, 10),
    summary: translated ? translation.summary : (source.description || '').slice(0, 600),
    explanation: translated
      ? translation.explanation
      : ['这条内容已从来源站同步，中文整理尚未完成。可先阅读或复制原文。'],
    useWhen: translated ? translation.useWhen : '',
    result: translated ? translation.result : '',
    inputs: translated ? translation.inputs : [],
    prompt: translated ? translation.prompt : source.content,
    originalPrompt: source.content,
    translationStatus: translated ? 'translated' : 'pending',
    sourceUpdatedAt: source.updatedAt || source.createdAt || syncedAt,
    sourceCreatedAt: source.createdAt || syncedAt,
    source: {
      title: source.title,
      url: `https://prompts.chat/prompts/${source.id}_${encodeURIComponent(source.slug || '')}`,
      author: source.author?.name || source.author?.username || 'prompts.chat',
      votes: Math.max(0, Number(source.voteCount ?? source._count?.votes) || 0),
    },
  }
  return entry
}

function summarize(entry, shardKey) {
  const { prompt, originalPrompt, explanation, inputs, ...summary } = entry
  return {
    ...summary,
    shardKey,
    searchText: [
      entry.title,
      entry.summary,
      entry.category,
      ...entry.tags,
      entry.source.title,
      entry.source.author,
      entry.useWhen,
      entry.result,
    ]
      .join(' ')
      .toLocaleLowerCase(),
  }
}

async function fetchPage(fetcher, type, page, timeoutMs = 10000) {
  const url = new URL('https://prompts.chat/api/prompts')
  url.search = new URLSearchParams({
    type,
    page: String(page),
    perPage: String(PAGE_SIZE),
    sort: 'oldest',
  })
  const response = await fetcher(url.href, {
    signal: AbortSignal.timeout(Math.max(1, Math.min(10000, Math.floor(timeoutMs)))),
    redirect: 'error',
  })
  if (!response.ok) throw new Error(`来源请求失败（HTTP ${response.status}）`)
  const data = await response.json()
  if (
    !Array.isArray(data.prompts) ||
    !Number.isInteger(data.total) ||
    data.total < 0 ||
    data.total > 100000 ||
    data.page !== page ||
    data.perPage !== PAGE_SIZE ||
    data.totalPages !== Math.ceil(data.total / PAGE_SIZE)
  )
    throw restartScan('来源分页结构不完整')
  const expected = Math.min(PAGE_SIZE, Math.max(0, data.total - (page - 1) * PAGE_SIZE))
  if (data.prompts.length !== expected || data.prompts.some((item) => item.type !== type)) {
    throw restartScan('来源分页缺少条目或类型不匹配')
  }
  return data
}

function versionKeys(version) {
  if (!version || !/^[a-f0-9-]{36}$/.test(version.version)) return []
  const prefix = `versions/${version.version}/`
  return [
    version.indexKey || `${prefix}index`,
    ...(version.shards || []).flatMap((shard) => {
      const key = typeof shard === 'string' ? shard : shard.key
      return [key, `${key}-summary`]
    }),
    ...(version.assemblyKeys || []),
  ].filter((key) => typeof key === 'string' && key.startsWith(prefix))
}

async function queueCleanup(store, version) {
  const keys = versionKeys(version)
  if (!keys.length) return
  const queued = (await json(store, 'cleanup-queue')) || []
  await store.setJSON('cleanup-queue', [...new Set([...queued, ...keys])])
}

async function drainCleanup(store, now, maxDurationMs = 5000) {
  const queued = (await json(store, 'cleanup-queue')) || []
  if (!queued.length) return
  const snapshot = await json(store, 'snapshot')
  const protectedVersions = [snapshot?.version, snapshot?.previous?.version].filter(Boolean)
  const started = now()
  let remaining = queued.filter(
    (key) =>
      /^versions\/[a-f0-9-]{36}\//.test(key) &&
      !protectedVersions.some((version) => key.startsWith(`versions/${version}/`)),
  )
  while (remaining.length && now() - started < maxDurationMs - 1000) {
    const batch = remaining.slice(0, 8)
    const results = await Promise.allSettled(batch.map((key) => store.delete(key)))
    const failed = batch.filter((_, index) => results[index].status === 'rejected')
    remaining = [...remaining.slice(batch.length), ...failed]
    await store.setJSON('cleanup-queue', remaining)
    if (failed.length) break
  }
}

async function takeLease(store, now) {
  const previous = await store.getWithMetadata('sync-lease', { type: 'json' })
  if (previous?.data?.expiresAt > now()) return null
  const token = randomUUID()
  const result = await store.setJSON(
    'sync-lease',
    { token, expiresAt: now() + LEASE_MS },
    previous ? { onlyIfMatch: previous.etag } : { onlyIfNew: true },
  )
  return result.modified ? { token, etag: result.etag } : null
}

async function renewLease(store, lease, now) {
  const current = await store.getWithMetadata('sync-lease', { type: 'json' })
  if (current?.data?.token !== lease.token || current.data.expiresAt <= now()) {
    throw new Error('同步租约已失效')
  }
  const result = await store.setJSON(
    'sync-lease',
    { token: lease.token, expiresAt: now() + LEASE_MS },
    { onlyIfMatch: lease.etag },
  )
  if (!result.modified) throw new Error('同步租约已失效')
  lease.etag = result.etag
}

/** Resume a bounded, fenced sync. Only a complete validated scan replaces the published snapshot. */
export async function syncStep(
  store,
  { fetch: fetcher = globalThis.fetch, now = Date.now, maxPages = 8, maxDurationMs = 18000 } = {},
) {
  const lease = await takeLease(store, now)
  if (!lease) return { status: 'locked' }
  let progress
  let processedPages = 0
  const started = now()
  // The local CLI can tolerate slow remote storage startup. Scheduled callers
  // retain their explicit short budget and independent request deadline.
  const budget = Math.min(LEASE_MS / 2, Math.max(1000, maxDurationMs))
  const remainingMs = () => budget - (now() - started)
  const workLimit = Math.max(1, Math.min(maxPages, 1000))
  const publishedBefore = await store.getWithMetadata('snapshot', { type: 'json' })
  try {
    await drainCleanup(store, now, Math.min(5000, Math.max(0, remainingMs() - 3000)))
    progress = await json(store, 'sync-progress')
    if (progress && progress.version === publishedBefore?.data?.version) {
      // A previous invocation committed successfully before its checkpoint cleanup timed out.
      await store.setJSON('sync-progress', null)
      await store.setJSON('sync-status', { status: 'ready', lastAttemptAt: iso(now) })
      return {
        status: 'ready',
        version: progress.version,
        total: publishedBefore.data.total,
        translated: publishedBefore.data.translated,
        processedPages: 0,
      }
    }
    if (!progress) {
      progress = {
        version: randomUUID(),
        startedAt: iso(now),
        typeIndex: 0,
        page: 1,
        totals: {},
        ids: {},
        shards: [],
        verifyIndex: 0,
      }
    }
    // Existing live checkpoints predate the assembly phase. Resume them in place.
    progress.verifyIndex ??= 0
    progress.assemblyCursor ??= 0
    progress.assemblyKeys ??= []
    progress.assembledCount ??= 0
    progress.translatedCount ??= 0
    await store.setJSON('sync-progress', progress)
    const translations = (await json(store, 'translations')) || {}
    await store.setJSON('sync-status', { status: 'syncing', lastAttemptAt: iso(now) })
    while (
      progress.typeIndex < TYPES.length &&
      processedPages < workLimit &&
      remainingMs() > 4000
    ) {
      const type = TYPES[progress.typeIndex]
      const data = await fetchPage(fetcher, type, progress.page, remainingMs() - 3000)
      if (progress.totals[type] !== undefined && data.total < progress.totals[type]) {
        throw restartScan('来源条目减少，将重新扫描以核对下架内容')
      }
      // Oldest-first pages let a cycle use the initial target count. New tail entries
      // are deliberately deferred to the next cycle, rather than starving this one.
      progress.totals[type] ??= data.total
      const target = progress.totals[type]
      const needed = Math.min(PAGE_SIZE, Math.max(0, target - (progress.page - 1) * PAGE_SIZE))
      const entries = data.prompts
        .slice(0, needed)
        .map((source) => normalizePrompt(source, translations, iso(now)))
      for (const entry of entries) {
        if (progress.ids[entry.id]) throw restartScan('来源分页包含重复条目，将重新扫描')
        progress.ids[entry.id] = true
      }
      const key = `versions/${progress.version}/${type}-${progress.page}`
      await renewLease(store, lease, now)
      await store.setJSON(key, entries)
      await store.setJSON(
        `${key}-summary`,
        entries.map((entry) => summarize(entry, key)),
      )
      progress.shards.push({ key, count: entries.length, type })
      processedPages++
      if (progress.page >= Math.ceil(target / PAGE_SIZE)) {
        const count = progress.shards
          .filter((item) => item.type === type)
          .reduce((n, item) => n + item.count, 0)
        if (count !== target) throw restartScan('来源条目数量校验失败')
        progress.typeIndex++
        progress.page = 1
      } else progress.page++
      await store.setJSON('sync-progress', progress)
    }
    if (progress.typeIndex < TYPES.length)
      return {
        status: 'syncing',
        version: progress.version,
        processedPages,
        total: Object.keys(progress.ids).length,
      }

    // Revalidation is resumable too: final source checks count toward the invocation budget.
    while (
      progress.verifyIndex < TYPES.length &&
      processedPages < workLimit &&
      remainingMs() > 4000
    ) {
      const type = TYPES[progress.verifyIndex]
      const check = await fetchPage(fetcher, type, 1, remainingMs() - 3000)
      if (check.total < progress.totals[type])
        throw restartScan('来源条目减少，将重新扫描以核对下架内容')
      await renewLease(store, lease, now)
      progress.verifyIndex++
      processedPages++
      await store.setJSON('sync-progress', progress)
    }
    if (progress.verifyIndex < TYPES.length)
      return {
        status: 'syncing',
        version: progress.version,
        processedPages,
        total: Object.keys(progress.ids).length,
      }
    while (
      progress.assemblyCursor < progress.shards.length &&
      processedPages < workLimit &&
      remainingMs() > 5000
    ) {
      const batch = progress.shards.slice(progress.assemblyCursor, progress.assemblyCursor + 5)
      const groups = await Promise.all(
        batch.map(async (shard) => {
          const rows = await json(store, `${shard.key}-summary`)
          if (!Array.isArray(rows) || rows.length !== shard.count)
            throw restartScan('云端分片校验失败')
          return rows
        }),
      )
      const rows = groups.flat()
      const key = `versions/${progress.version}/assembly-${progress.assemblyKeys.length}`
      await renewLease(store, lease, now)
      await store.setJSON(key, rows)
      progress.assemblyKeys.push(key)
      progress.assembledCount += rows.length
      progress.translatedCount += rows.filter(
        (item) => item.translationStatus === 'translated',
      ).length
      progress.assemblyCursor += batch.length
      processedPages++
      await store.setJSON('sync-progress', progress)
    }
    if (progress.assemblyCursor < progress.shards.length || remainingMs() < 8000)
      return {
        status: 'syncing',
        version: progress.version,
        processedPages,
        total: Object.keys(progress.ids).length,
      }
    if (progress.assembledCount !== Object.keys(progress.ids).length)
      throw restartScan('索引条目数量校验失败')
    const summaries = []
    for (let offset = 0; offset < progress.assemblyKeys.length; offset += 5) {
      const groups = await Promise.all(
        progress.assemblyKeys.slice(offset, offset + 5).map((key) => json(store, key)),
      )
      if (groups.some((rows) => !Array.isArray(rows))) throw restartScan('云端索引组校验失败')
      summaries.push(...groups.flat())
      if (remainingMs() < 5000)
        return {
          status: 'syncing',
          version: progress.version,
          processedPages,
          total: Object.keys(progress.ids).length,
        }
    }
    if (summaries.length !== progress.assembledCount) throw restartScan('云端索引组计数不匹配')
    const indexKey = `versions/${progress.version}/index`
    await store.setJSON(indexKey, summaries)
    await renewLease(store, lease, now)
    const snapshot = {
      version: progress.version,
      startedAt: progress.startedAt,
      indexKey,
      lastSyncedAt: iso(now),
      total: summaries.length,
      translated: progress.translatedCount,
      totals: progress.totals,
      shards: progress.shards.map((item) => item.key),
      assemblyKeys: progress.assemblyKeys,
      previous: publishedBefore?.data
        ? {
            version: publishedBefore.data.version,
            indexKey: publishedBefore.data.indexKey,
            shards: publishedBefore.data.shards || [],
            assemblyKeys: publishedBefore.data.assemblyKeys || [],
          }
        : null,
    }
    const result = await store.setJSON(
      'snapshot',
      snapshot,
      publishedBefore ? { onlyIfMatch: publishedBefore.etag } : { onlyIfNew: true },
    )
    if (!result.modified) throw new Error('已有更新的同步结果，保留已发布版本')
    await store.setJSON('sync-progress', null)
    await store.setJSON('sync-status', { status: 'ready', lastAttemptAt: iso(now) })
    // Queue retention work for later invocations; publishing never waits for bulk deletes.
    await queueCleanup(store, publishedBefore?.data?.previous)
    return {
      status: 'ready',
      version: progress.version,
      processedPages,
      total: snapshot.total,
      translated: snapshot.translated,
    }
  } catch (error) {
    const current = await store.getWithMetadata('sync-lease', { type: 'json' })
    if (current?.data?.token === lease.token) {
      await store.setJSON('sync-status', {
        status: 'error',
        lastAttemptAt: iso(now),
        error: String(error.message).slice(0, 180),
      })
      if (error.restartScan) {
        await store.setJSON('sync-progress', null)
        if (progress && progress.version !== (await json(store, 'snapshot'))?.version)
          await queueCleanup(store, progress)
      }
      // Transient upstream/storage failures retain only the last persisted checkpoint.
      // Do not save `progress` here: it may have advanced in memory past failed writes.
    }
    return {
      status: 'error',
      processedPages,
      retryable: !error.restartScan,
      error: String(error.message).slice(0, 180),
    }
  } finally {
    await store.setJSON(
      'sync-lease',
      { token: lease.token, expiresAt: 0 },
      { onlyIfMatch: lease.etag },
    )
  }
}

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'public, max-age=0, must-revalidate',
  'Netlify-CDN-Cache-Control': 'public, max-age=60',
}
const reply = (status, value) =>
  Response.json(value, {
    status,
    headers:
      status === 200
        ? headers
        : {
            ...headers,
            'Cache-Control': 'no-store',
            'Netlify-CDN-Cache-Control': 'no-store',
          },
  })

export function createCatalogHandler({ openStore, now = Date.now }) {
  let cached
  return async (request) => {
    if (request.method !== 'GET') return reply(405, { error: '仅支持读取' })
    const params = new URL(request.url).searchParams
    const id = params.get('id')
    if (id !== null && !SAFE_ID.test(id)) return reply(400, { error: '条目标识无效' })
    const page = Number(params.get('page') || 1)
    const pageSize = Number(params.get('pageSize') || 12)
    const q = (params.get('q') || '').trim()
    const category = params.get('category') || ''
    const type = params.get('type') || ''
    const translated = params.get('translated') || ''
    const sort = params.get('sort') || 'votes'
    if (
      !Number.isInteger(page) ||
      page < 1 ||
      page > 10000 ||
      !Number.isInteger(pageSize) ||
      pageSize < 1 ||
      pageSize > 48 ||
      q.length > 200 ||
      category.length > 100 ||
      (type && !TYPES.includes(type)) ||
      !['', 'translated', 'pending'].includes(translated) ||
      !['votes', 'newest', 'title'].includes(sort)
    )
      return reply(400, { error: '筛选参数无效' })
    try {
      const store = openStore()
      const [snapshot, status] = await Promise.all([
        json(store, 'snapshot'),
        json(store, 'sync-status'),
      ])
      if (!snapshot)
        return reply(503, {
          error: '内容正在首次同步，请稍后重试',
          sync: {
            status: status?.status || 'syncing',
            lastAttemptAt: status?.lastAttemptAt || null,
            lastSyncedAt: null,
            total: 0,
            translated: 0,
            pending: 0,
            translationConfigured: false,
          },
        })
      if (!cached || cached.version !== snapshot.version || now() - cached.loadedAt > 60000) {
        const entries = await json(store, snapshot.indexKey)
        if (!Array.isArray(entries) || entries.length !== snapshot.total)
          throw new Error('目录暂不可用')
        cached = { version: snapshot.version, entries, loadedAt: now() }
      }
      const sync = {
        lastSyncedAt: snapshot.lastSyncedAt,
        startedAt: snapshot.startedAt || snapshot.lastSyncedAt,
        total: snapshot.total,
        translated: snapshot.translated,
        pending: snapshot.total - snapshot.translated,
        status: status?.status || 'ready',
        lastAttemptAt: status?.lastAttemptAt || snapshot.lastSyncedAt,
        translationConfigured: false,
        ...(status?.error ? { error: status.error } : {}),
      }
      if (id) {
        const summary = cached.entries.find((entry) => entry.id === id)
        if (!summary) return reply(404, { error: '该内容已下架或不存在', sync })
        const rows = await json(store, summary.shardKey)
        const entry = rows?.find((item) => item.id === id)
        return entry
          ? reply(200, { entry, sync })
          : reply(503, { error: '正文暂不可用，请重试', sync })
      }
      const facets = (field, labels = {}) => {
        const counts = new Map()
        for (const entry of cached.entries)
          counts.set(entry[field], (counts.get(entry[field]) || 0) + 1)
        return [...counts].map(([value, count]) => ({
          value,
          label: labels[value] || value,
          count,
        }))
      }
      const words = q.toLocaleLowerCase().split(/\s+/).filter(Boolean)
      const filtered = cached.entries.filter(
        (entry) =>
          (!type || entry.type === type) &&
          (!category || entry.category === category) &&
          (!translated || entry.translationStatus === translated) &&
          words.every((word) => entry.searchText.includes(word)),
      )
      filtered.sort((a, b) =>
        sort === 'title'
          ? a.title.localeCompare(b.title, 'zh-CN')
          : sort === 'newest'
          ? b.sourceCreatedAt.localeCompare(a.sourceCreatedAt)
          : b.source.votes - a.source.votes || a.id.localeCompare(b.id),
      )
      const entries = filtered
        .slice((page - 1) * pageSize, page * pageSize)
        .map(({ shardKey, searchText, ...entry }) => entry)
      return reply(200, {
        entries,
        total: filtered.length,
        page,
        pageSize,
        totalPages: Math.ceil(filtered.length / pageSize),
        categories: facets('category'),
        types: facets('type', PROMPT_TYPES),
        sync,
      })
    } catch {
      return reply(503, { error: '内容服务暂不可用，请稍后重试' })
    }
  }
}
