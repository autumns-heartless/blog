import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getWorkReportImageEntries,
  restoreWorkReportImages,
  restoreWorkReportArticle,
} from '../scripts/lib/work-report-images.mjs'

const source = `<template>
  <img :src="\`https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/\${bigImage}.png\`" />
  <img :src="\`https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/\${item.url}.png\`" />
  <img :src="\`https://fastly.jsdelivr.net/gh/autumns-heartless/DrawBoard@main/money/\${item.githubUrl}.png\`" onerror="https://fastly.jsdelivr.net/gh/autumns-heartless/DrawBoard@main/money/\${item.githubUrl}.png" />
</template>
<script setup>
const bigImage = ref('old-a')
const imagesList = reactive([
  { url: 'old-a', active: true, githubUrl: '123%E5%BC%80%E5%8F%91' },
  { url: 'old-b', active: false, githubUrl:
    '456%E7%BB%84%E4%BB%B6' },
])
</script>
<style>.bigBox { background: url(https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/old-a.png) no-repeat center / cover; }</style>`

const article = `<div style="display:flex">
<img src="https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/code-old.png" style="max-height:800px" />
<img src="https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/code-new.png" style="max-height:800px" />
</div><img src="https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/%E5%89%8D%E7%AB%AF%E8%A7%84%E5%88%92_v1.svg" style="height:500px" />`

test('经用户确认的截图替代两张代码图，历史高清PNG替代失效SVG', () => {
  const html = restoreWorkReportArticle(article)
  assert.doesNotMatch(html, /zx-picture-bed|code-old|code-new|_v1\.svg/)
  assert.equal((html.match(/<img\b/g) || []).length, 2)
  assert.match(html, /src="\/work-report\/code-comparison.png"/)
  assert.match(html, /src="\/work-report\/frontend-plan-20240908.png"/)
  assert.match(html, /历史截图，清晰度有限/)
  assert.match(html, /2024 年 9 月旧版/)
  assert.match(html, /max-width: 100%/)
  assert.match(html, /height: auto/)
})

test('正文替代源缺失或重复时停止构建，避免静默遗漏图片', () => {
  assert.throws(
    () => restoreWorkReportArticle(article.replace('code-new.png', 'missing.png')),
    /代码对比/,
  )
  assert.throws(() => restoreWorkReportArticle(article + article), /代码对比/)
})

test('工作述职使用现有逐项备份关系，保留百分号编码的旧图片键', () => {
  assert.deepEqual(getWorkReportImageEntries(source), [
    { key: 'old-a', fileName: '123开发.png' },
    { key: 'old-b', fileName: '456组件.png' },
  ])
})

test('大图、两种视频模式缩略图和背景均使用受保护的本地备份', async () => {
  const paths = []
  const restored = await restoreWorkReportImages(source, async (path) => {
    paths.push(path)
    return `/.netlify/functions/private-article-asset?id=${paths.length}`
  })
  assert.deepEqual(paths, ['/work-report/123开发.png', '/work-report/456组件.png'])
  assert.doesNotMatch(restored, /zx-picture-bed|fastly\.jsdelivr/)
  assert.match(restored, /:src="workReportImages\[bigImage\]"/)
  assert.equal(restored.match(/:src="workReportImages\[item.url\]"/g).length, 2)
  assert.match(restored, /background: url\("\/\.netlify\/functions\/private-article-asset\?id=1"\)/)
  assert.match(restored, /const bigImage = ref\('old-a'\)/)
})

test('缺失本地原图时构建失败，不输出仍然损坏的图片地址', async () => {
  await assert.rejects(
    restoreWorkReportImages(source, async () => {
      throw new Error('Missing local private asset')
    }),
    /Missing local private asset/,
  )
})

test('备份清单拒绝重复键、路径穿越和不完整映射', () => {
  assert.throws(
    () => getWorkReportImageEntries(source.replace("url: 'old-b'", "url: 'old-a'")),
    /重复/,
  )
  assert.throws(
    () => getWorkReportImageEntries(source.replace('456%E7%BB%84%E4%BB%B6', '..%2Fsecret')),
    /文件名/,
  )
  assert.throws(() => getWorkReportImageEntries(source.replace('githubUrl:', 'missing:')), /缺少/)
})

test('源组件结构变化时明确失败，避免静默遗漏某个图片模式', async () => {
  await assert.rejects(
    restoreWorkReportImages(source.replace('${bigImage}', '${different}'), async () => '/safe'),
    /大图/,
  )
})
