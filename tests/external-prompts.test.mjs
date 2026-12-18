import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { prompts, filterPrompts } from '../docs/prompts/prompts.mjs'
import { entries as externalPrompts } from '../scripts/data/prompt-translations.mjs'

const externalPromptCategories = [
  '编程与工程',
  '网页与产品设计',
  '写作与表达',
  '学习与研究',
  '效率与工作',
  '图片与视频',
]

test('外部目录有 40 条完整中文整理和可核对的英文来源', () => {
  assert.equal(externalPrompts.length, 40)
  assert.equal(new Set(externalPrompts.map((entry) => entry.id)).size, 40)
  for (const entry of externalPrompts) {
    assert.match(entry.id, /^[a-z0-9-]+$/)
    assert.ok(externalPromptCategories.includes(entry.category), entry.category)
    assert.equal(entry.date, '2026-12-18')
    for (const field of ['title', 'summary', 'prompt', 'useWhen', 'result']) {
      assert.match(entry[field], /[\u3400-\u9fff]/, `${entry.id}.${field}`)
      assert.doesNotMatch(entry[field], /待翻译|待补充|Lorem ipsum/)
    }
    assert.ok(entry.tags.length >= 2)
    assert.ok(entry.explanation.length > 0)
    assert.ok(Array.isArray(entry.inputs))
    assert.ok(entry.originalPrompt.length > 100)
    assert.match(entry.source.url, /^https:\/\/prompts\.chat\/prompts\//)
    assert.ok(entry.source.url.includes(entry.id))
    assert.ok(entry.source.author && entry.source.title)
    assert.ok(Number.isInteger(entry.source.votes) && entry.source.votes >= 0)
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

test('设计提案保留先审阅后写代码的约束，所有翻译保留来源数字', () => {
  const proposal = externalPrompts.find((entry) => entry.source.title.includes('Kickstart Prompt'))
  assert.match(proposal.prompt, /不要.*(?:编写|写|生成).*代码|(?:暂时|先).*不.*(?:编写|写).*代码/)
  assert.match(proposal.prompt, /字体|排版/)
  for (const entry of externalPrompts) {
    const significantNumbers = [...new Set(entry.originalPrompt.match(/\b\d+(?:\.\d+)?\b/g) || [])]
    for (const number of significantNumbers) {
      // Chinese list punctuation may replace English list punctuation, not values.
      assert.ok(entry.prompt.includes(number), `${entry.id} missing source number ${number}`)
    }
  }
})
