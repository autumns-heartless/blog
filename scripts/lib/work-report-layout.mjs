import { getWorkReportImageEntries } from './work-report-images.mjs'

// Keep the archived Markdown immutable; modernize only its delivered presentation.
export async function workReportTraining(source, protectAsset) {
  const entries = getWorkReportImageEntries(source)
  const objects = [
    ...source
      .match(/const imagesList\s*=\s*reactive\(\[([\s\S]*?)\]\)/)[1]
      .matchAll(/\{([^{}]*)\}/g),
  ]
  return Promise.all(
    entries.map(async (entry, index) => {
      const field = (name) => objects[index][1].match(new RegExp(`\\b${name}:\\s*'([^']+)'`))?.[1]
      const decoded = decodeURIComponent(entry.key)
      const date = decoded.slice(0, 8)
      return {
        title: decoded.slice(9).replaceAll('_', ' · '),
        date: `${date.slice(0, 4)}-${date.slice(4, 6)}-${date.slice(6, 8)}`,
        image: await protectAsset(`/work-report/${entry.fileName}`, 'me/money.md'),
        youku: field('href').startsWith('https://')
          ? field('href')
          : `https://v.youku.com/v_show/id_${field('href')}==.html`,
        youtube: field('tubeId'),
      }
    }),
  )
}

export function workReportLayout(html, items) {
  const pdf = html.match(
    /<iframe\b[^>]*class="pdf-preview"[^>]*src="([^"]+)"[^>]*(?:\/>|>\s*<\/iframe>)/,
  )
  if (!pdf || items.length !== 20) throw new Error('工作述职媒体结构已变化')
  let result = html
    .replace(/<BackTop\s*\/>/g, '')
    .replace(/<Font\s+content="([^"]+)"\s*\/>/, '<p class="report-intro">$1</p>')
    .replace(/<small>\(建议在 PC 端观看\)<\/small>/, '')
    .replace(/⭐️\s*|🚀\s*|⏰\s*/g, '')
    .replace(/(?:&nbsp;\s*)+/g, '')
    .replace(/style="text-indent: [^"]+"/g, 'class="report-copy"')
    .replace(/<b>·<\/b>\s*/g, '')
    .replace(/style="color: red"/g, 'class="report-emphasis"')
    .replace(
      /(<p>\s*使用前[\s\S]*?)(<div style="display: flex; justify-content: center;">[\s\S]*?<\/div>)\s*<\/p>/,
      '$1</p>$2',
    )
    .replace(
      /<Swiper\s*\/>/,
      `<WorkReportGallery :items='${JSON.stringify(items).replaceAll("'", '&#39;')}' />`,
    )
    .replace(pdf[0], `<WorkReportPdf src="${pdf[1]}" title="前端所规划待办事项" />`)
  // Interactive image components own their focus, loading and zoom lifecycle.
  result = result.replace(
    /<img\b[^>]*src="([^"]+)"[^>]*alt="([^"]+)"[^>]*\/?\s*>/g,
    (tag, src, alt) => {
      const width = tag.match(/\bwidth="(\d+)"/)?.[1]
      const height = tag.match(/\bheight="(\d+)"/)?.[1]
      return `<WorkReportImage src="${src}" alt="${alt}"${
        width && height ? ` :width="${width}" :height="${height}"` : ''
      } />`
    },
  )
  return `<WorkReport>${result}</WorkReport>`
}
