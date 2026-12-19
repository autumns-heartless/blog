const oss = 'https://zx-picture-bed.oss-cn-beijing.aliyuncs.com/images/'
const backup = 'https://fastly.jsdelivr.net/gh/autumns-heartless/DrawBoard@main/money/'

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
