import assert from 'node:assert/strict'
import test from 'node:test'
import {
  getWorkReportImageEntries,
  restoreWorkReportImages,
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
