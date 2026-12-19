import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { workReportLayout, workReportTraining } from '../scripts/lib/work-report-layout.mjs'
import { restoreWorkReportArticle } from '../scripts/lib/work-report-images.mjs'

test('真实培训清单保留完整链接，纯ID正确转为优酷链接', async () => {
  const source = await readFile(
    new URL('../.private/private-articles/source/me/Swiper.vue', import.meta.url),
    'utf8',
  )
  const items = await workReportTraining(source, async (path) => '/protected' + path)
  assert.equal(items.length, 20)
  const originalUrls = [...source.matchAll(/href:\s*'(https:\/\/[^']+)'/g)].map((match) => match[1])
  assert.equal(originalUrls.length, 3)
  for (const url of originalUrls) assert.ok(items.some((item) => item.youku === url))
  for (const item of items) {
    assert.match(item.youku, /^https:\/\/v\.youku\.com\/v_show\/id_[A-Za-z0-9=]+\.html/)
    assert.match(item.youtube, /^[\w-]{11}$/)
    assert.match(item.image, /^\/protected\/work-report\//)
  }
})

test('保留图片比例和说明，替换旧媒体，原文源文件无需修改', async () => {
  const source = await readFile(
    new URL('../.private/private-articles/source/me/money.md', import.meta.url),
    'utf8',
  )
  const images = [...source.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]).join('\n')
  const html =
    restoreWorkReportArticle(images) +
    '<Swiper /><iframe class="pdf-preview" src="/document.pdf" title="文档" />'
  const rendered = workReportLayout(
    html,
    Array.from({ length: 20 }, () => ({ title: 'test' })),
  )
  assert.match(rendered, /<WorkReportImage[^>]*:width="406"[^>]*:height="535"/)
  assert.match(rendered, /<WorkReportImage[^>]*:width="1940"[^>]*:height="1862"/)
  assert.match(rendered, /历史截图，清晰度有限/)
  assert.match(rendered, /2024 年 9 月旧版/)
  assert.match(rendered, /<WorkReportGallery/)
  assert.match(rendered, /<WorkReportPdf src="\/document.pdf"/)
  assert.doesNotMatch(rendered, /<iframe|<Swiper|<img\b/)
  assert.throws(() => workReportLayout('<p>changed</p>', []), /结构已变化/)
})
