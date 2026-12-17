import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { auditFavorites, assertFavoritesPolicy } from '../scripts/favorites-audit.mjs'
import { digestOf } from '../scripts/favorites-bundle.mjs'

function fixture() {
  return {
    tip: { intro: '收藏', command: '加入', description: '说明' },
    favorites: [
      {
        id: 'example',
        name: '一篇教程',
        category: '前端开发',
        tags: [],
        date: '2026-12-17',
        status: '待读',
        type: 'article',
        links: [{ label: '原文', url: 'https://example.com/article' }],
        originalUrl: 'https://example.com/article',
        backup: { status: 'partial', text: '可靠正文', message: '部分正文' },
        aiSummary: {
          format: 'adaptive-v1',
          lead: '先明确验收条件。',
          points: ['保留真实检查结果。'],
          basis: 'partial-text',
          sourceKind: 'article-text',
          evidence: { imagesRead: 0, note: '已读取部分文字，未核对图片。' },
          generatedAt: '2026-12-17T08:00:00Z',
          sourceHash: digestOf('可靠正文'),
        },
      },
    ],
  }
}

test('新格式能通过；未知日期、缺标签等如实报告，不强迫编造', () => {
  const input = fixture()
  const before = JSON.stringify(input)
  const report = assertFavoritesPolicy(input)
  assert.equal(report.totals.summaries, 1)
  assert.equal(report.totals.unknownPublishedDates, 1)
  assert.equal(report.totals.missingCovers, 1)
  assert.equal(JSON.stringify(input), before)
})

test('固定三问仍可在旧界面阅读，但不能作为新发布总结', () => {
  const input = fixture()
  input.favorites[0].aiSummary = {
    what: '工具',
    why: '用途',
    how: ['使用'],
    basis: 'partial-text',
    generatedAt: '2026-12-17T08:00:00Z',
    sourceHash: digestOf('可靠正文'),
  }
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'summary-format'))
  assert.throws(() => assertFavoritesPolicy(input), /收藏规范检查失败/)
})

test('改动正文后旧摘要失效；缺少来源和阅读范围也不能发布', () => {
  const input = fixture()
  input.favorites[0].backup.text = '更新的正文'
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'invalid-bundle'))
  input.favorites[0].aiSummary.sourceHash = digestOf('更新的正文')
  delete input.favorites[0].aiSummary.sourceKind
  delete input.favorites[0].aiSummary.evidence
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'summary-source-missing'))
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'summary-evidence-missing'))
})

test('图片数量要真实，部分图未读时不能宣称全文依据', () => {
  const input = fixture()
  const summary = input.favorites[0].aiSummary
  summary.sourceKind = 'article-images'
  summary.evidence = { imagesRead: 2, imagesTotal: 3, note: '已读三张中的两张。' }
  assert.equal(auditFavorites(input).passed, true)
  summary.basis = 'full-text'
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'incomplete-full-summary'))
  summary.evidence.imagesRead = 0
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'image-evidence-missing'))
})

test('分享参数变化的重复文章也会被拦截，普通网页的内容参数仍保留', () => {
  const input = fixture()
  const first = input.favorites[0]
  first.originalUrl = 'https://www.xiaohongshu.com/explore/1234567890abcdef12345678?xsec_token=one'
  input.favorites.push({
    ...structuredClone(first),
    id: 'duplicate',
    originalUrl: first.originalUrl.replace('one', 'two'),
  })
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'duplicate-source'))
  first.originalUrl = 'https://example.com/?article=one'
  input.favorites[1].originalUrl = 'https://example.com/?article=two'
  assert.equal(auditFavorites(input).passed, true)
})

test('读不到内容可以保留待补充，必须有原因；封面需要来源', () => {
  const input = fixture()
  const item = input.favorites[0]
  delete item.aiSummary
  item.backup = { status: 'link-only', message: '来源需要登录，尚未取得正文。' }
  assert.equal(assertFavoritesPolicy(input).pending.length, 1)
  delete item.backup.message
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'pending-reason-missing'))
  item.backup.message = '来源需要登录。'
  item.cover = 'data:image/png;base64,iVBORw0KGgo='
  assert.ok(auditFavorites(input).errors.some((error) => error.code === 'cover-source-missing'))
})

test('命令只读取输入，格式错误时返回非零状态，不修改私有文件', () => {
  const directory = mkdtempSync(join(tmpdir(), 'favorites-audit-'))
  try {
    const path = join(directory, 'collection.json')
    const input = fixture()
    delete input.favorites[0].aiSummary.evidence
    const text = JSON.stringify(input)
    writeFileSync(path, text)
    const result = spawnSync(
      process.execPath,
      ['scripts/favorites-audit.mjs', '--input', path, '--json'],
      { cwd: new URL('../', import.meta.url), encoding: 'utf8' },
    )
    assert.equal(result.status, 1)
    assert.equal(JSON.parse(result.stdout).passed, false)
    assert.equal(readFileSync(path, 'utf8'), text)
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})
