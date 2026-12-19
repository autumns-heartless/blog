const oss = 'https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/'
const backup = 'https://fastly.jsdelivr.net/gh/autumns-heartless/DrawBoard@main/money/'

// Approved substitutes: a crop of the user's historical screenshot and the
// original PNG recovered from the blog's 2024-09-08 history. Keep originals intact.
export function restoreWorkReportArticle(html) {
  const images = [...html.matchAll(/<img\b[^>]*>/g)]
  const locate = (name) => images.filter(([tag]) => tag.includes(`${oss}${name}`))
  const old = locate('code-old.png')
  const recent = locate('code-new.png')
  const plan = images.filter(
    ([tag]) =>
      tag.includes(oss) && /(?:%E5%89%8D%E7%AB%AF%E8%A7%84%E5%88%92|前端规划)_v1\.svg/i.test(tag),
  )
  if (old.length !== 1 || recent.length !== 1) throw new Error('工作述职代码对比图片结构已变化')
  if (plan.length !== 1) throw new Error('工作述职规划图片结构已变化')
  return html
    .replace(
      old[0][0],
      '<figure style="margin: 24px auto; max-width: 100%; text-indent: 0; text-align: center;"><img src="/work-report/code-comparison.png" alt="组件封装前后的代码量对比（历史截图）" width="406" height="535" style="max-width: 100%; height: auto; margin: 0 auto;" /><figcaption style="margin-top: 8px; font-size: 13px; opacity: 0.7;">历史截图，清晰度有限</figcaption></figure>',
    )
    .replace(recent[0][0], '')
    .replace(
      plan[0][0],
      '<figure style="margin: 30px auto; width: 80%; max-width: 100%; text-indent: 0; text-align: center;"><img src="/work-report/frontend-plan-20240908.png" alt="前端规划（2024 年 9 月旧版）" width="1940" height="1862" style="width: 100%; height: auto; display: block;" /><figcaption style="margin-top: 8px; font-size: 13px; opacity: 0.7;">前端规划 · 2024 年 9 月旧版</figcaption></figure>',
    )
}

// Read the backup mapping already maintained by the original gallery. Never guess
// a replacement image by its subject or alter the preserved article source.
export function getWorkReportImageEntries(source) {
  const list = source.match(/const imagesList\s*=\s*reactive\(\[([\s\S]*?)\]\)/)?.[1]
  if (!list) throw new Error('工作述职缺少原始图片清单')
  const entries = []
  const keys = new Set()
  for (const object of list.matchAll(/\{([^{}]*)\}/g)) {
    const key = object[1].match(/\burl:\s*'([^']+)'/)?.[1]
    const name = object[1].match(/\bgithubUrl:\s*'([^']+)'/)?.[1]
    if (!key || !name) throw new Error('工作述职图片缺少备份映射')
    if (keys.has(key)) throw new Error('工作述职图片键重复')
    const fileName = `${decodeURIComponent(name)}.png`
    if (/[\\/\0]/.test(fileName) || fileName.startsWith('.')) throw new Error('无效的备份文件名')
    keys.add(key)
    entries.push({ key, fileName })
  }
  if (!entries.length) throw new Error('工作述职图片清单为空')
  return entries
}

export async function restoreWorkReportImages(source, protectAsset) {
  const entries = getWorkReportImageEntries(source)
  const images = Object.fromEntries(
    await Promise.all(
      entries.map(async ({ key, fileName }) => [
        key,
        await protectAsset(`/work-report/${fileName}`),
      ]),
    ),
  )
  const replacements = [
    ['`' + oss + '${bigImage}.png`', 'workReportImages[bigImage]', '大图'],
    ['`' + oss + '${item.url}.png`', 'workReportImages[item.url]', '优酷缩略图'],
    ['`' + backup + '${item.githubUrl}.png`', 'workReportImages[item.url]', 'Tube缩略图'],
  ]
  let result = source
  for (const [from, to, label] of replacements) {
    if (result.split(from).length !== 2) throw new Error(`工作述职${label}结构已变化，请重新核对`)
    result = result.replace(from, to)
  }
  result = result.replace(`onerror="${backup}\${item.githubUrl}.png"`, '')
  const anchor = 'const bigImage = ref('
  if (result.split(anchor).length !== 2) throw new Error('工作述职图片状态结构已变化')
  result = result.replace(anchor, `const workReportImages = ${JSON.stringify(images)}\n\n${anchor}`)
  result = result.replace(
    /url\(https:\/\/zx-picture-bed\.oss-cn-beijing\.aliyuncs\.com\/images\/([^\s)]+)\.png\)/g,
    (_, key) => {
      if (!images[key]) throw new Error('工作述职背景图片缺少备份映射')
      return `url(${JSON.stringify(images[key])})`
    },
  )
  if (result.includes(oss)) throw new Error('工作述职仍存在未替换的欠费图床地址')
  return result
}
