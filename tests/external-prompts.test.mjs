import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { filterPrompts } from '../docs/prompts/prompts.mjs'
import { prompts } from '../.private/personal-prompts/content.mjs'
import { entries as externalPrompts } from '../scripts/data/prompt-translations.mjs'
import { entries as trialPrompts } from '../scripts/data/prompt-translations-trial-100.mjs'
import { evaluateOutput } from '../scripts/lib/prompt-translation-queue.mjs'

const externalPromptCategories = [
  '编程与工程',
  '网页与产品设计',
  '写作与表达',
  '学习与研究',
  '效率与工作',
  '图片与视频',
]

test('外部目录保留原有 140 条并允许追加已审核中文批次', () => {
  assert.ok(externalPrompts.length >= 140)
  assert.equal(new Set(externalPrompts.map((entry) => entry.id)).size, externalPrompts.length)
  for (const entry of externalPrompts) {
    assert.match(entry.id, /^[a-zA-Z0-9_-]+$/)
    assert.ok(externalPromptCategories.includes(entry.category), entry.category)
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/)
    for (const field of ['title', 'summary', 'prompt', 'useWhen', 'result']) {
      assert.match(entry[field], /[\u3400-\u9fff]/, `${entry.id}.${field}`)
      assert.doesNotMatch(entry[field], /^(?:待翻译|待补充)[。.!！]?$/)
      assert.doesNotMatch(entry[field], /^Lorem ipsum[.!]?$/)
    }
    assert.ok(entry.tags.length >= 2)
    assert.ok(entry.explanation.length > 0)
    assert.ok(Array.isArray(entry.inputs))
    assert.ok(entry.originalPrompt.length > 0)
    assert.match(entry.source.url, /^https:\/\/prompts\.chat\/prompts\//)
    assert.ok(entry.source.url.includes(entry.id))
    assert.ok(entry.source.author && entry.source.title)
    assert.ok(Number.isInteger(entry.source.votes) && entry.source.votes >= 0)
  }
})

test('100 条试译保留原文变量、链接和代码示例', () => {
  assert.equal(trialPrompts.length, 100)
  for (const entry of trialPrompts) {
    const variables = entry.originalPrompt.match(/\$\{[^}]+\}|\{\{[^}]+\}\}/g) || []
    for (const variable of variables)
      assert.ok(entry.prompt.includes(variable), `${entry.id} ${variable}`)
    const urls = entry.originalPrompt.match(/https?:\/\/[^\s)\]>"']+/g) || []
    for (const url of urls) assert.ok(entry.prompt.includes(url), `${entry.id} ${url}`)
    const code = [
      ...entry.originalPrompt.matchAll(
        /```(?:javascript|js|typescript|ts|bash|sh|python)\s*\n([\s\S]*?)```/g,
      ),
    ]
    for (const [, body] of code) assert.ok(entry.prompt.includes(body), `${entry.id} code example`)
  }
})

test('试译中的 JSON 保留字段结构、参数类型及数值约束', () => {
  // Two source templates indent with NBSP. Normalize indentation for parsing
  // without changing the original text retained in the catalog.
  const parseSource = (text) =>
    JSON.parse(text.replace(/^[\t \u00a0]+/gm, (space) => space.replace(/\u00a0/g, ' ')))
  const jsonBlocks = (text) =>
    text.trim().startsWith('{')
      ? [parseSource(text)]
      : [...text.matchAll(/^```json\s*\n([\s\S]*?)^```/gm)].map(([, body]) => parseSource(body))
  const compare = (original, translated, path) => {
    assert.equal(typeof translated, typeof original, path)
    if (Array.isArray(original)) {
      assert.ok(Array.isArray(translated), path)
      assert.equal(translated.length, original.length, path)
      original.forEach((value, i) => compare(value, translated[i], `${path}[${i}]`))
    } else if (original && typeof original === 'object') {
      assert.deepEqual(Object.keys(translated).sort(), Object.keys(original).sort(), path)
      for (const key of Object.keys(original))
        compare(original[key], translated[key], `${path}.${key}`)
    } else if (typeof original !== 'string') assert.equal(translated, original, path)
  }
  for (const entry of trialPrompts) {
    const original = jsonBlocks(entry.originalPrompt)
    const translated = jsonBlocks(entry.prompt)
    assert.equal(translated.length, original.length, entry.id)
    original.forEach((value, i) => compare(value, translated[i], `${entry.id}[${i}]`))
  }
})

test('个人精选的正文、数量和搜索结果不含广场内容', async () => {
  assert.equal(prompts.length, 1)
  assert.equal(prompts[0].id, 'agent-instruction-audit')
  assert.equal(filterPrompts(prompts, { query: 'prompts.chat' }).length, 0)
  assert.equal(
    externalPrompts.some((entry) => entry.id === prompts[0].id),
    false,
  )
  const personalSource = await readFile(
    new URL('../docs/prompts/prompts.mjs', import.meta.url),
    'utf8',
  )
  assert.doesNotMatch(personalSource, /external-prompts|prompts-chat/)
})

test('广场通过云端接口加载，前端源码不再引入本地提示词目录', async () => {
  const source = await readFile(
    new URL('../docs/prompts/PromptSquare.vue', import.meta.url),
    'utf8',
  )
  assert.doesNotMatch(source, /from ['"].*(?:external-prompts|prompts-chat|prompt-translations)/)
  assert.match(source, /prompt-catalog/)
})

test('设计提案保留审阅约束，直译保留数字，编辑修订必须与批准内容一致', () => {
  const proposal = externalPrompts.find((entry) => entry.source.title.includes('Kickstart Prompt'))
  assert.match(proposal.prompt, /不要.*(?:编写|写|生成).*代码|(?:暂时|先).*不.*(?:编写|写).*代码/)
  assert.match(proposal.prompt, /字体|排版/)
  for (const entry of externalPrompts) {
    if (entry.editorialRepair) {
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
      const output = Object.fromEntries(fields.map((key) => [key, entry[key]]))
      const result = evaluateOutput([entry], [output])
      assert.equal(result.ok, true, `${entry.id}: ${JSON.stringify(result.errors)}`)
      continue
    }
    const significantNumbers = [...new Set(entry.originalPrompt.match(/\b\d+(?:\.\d+)?\b/g) || [])]
    for (const number of significantNumbers) {
      // Chinese list punctuation may replace English list punctuation, not values.
      assert.ok(entry.prompt.includes(number), `${entry.id} missing source number ${number}`)
    }
  }
})
