import { createHash } from 'node:crypto'
import { readFile, writeFile, rename, mkdir } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, extname, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import {
  canonicalUrl,
  captureHtml,
  captureUrl,
  rasterImage,
  upsertFavorite,
  MAX_BACKUP_BYTES,
} from './favorites-archive.mjs'
import { buildFavoritesBundle } from './favorites-bundle.mjs'

const defaultFile = fileURLToPath(new URL('../.private/favorites/collection.json', import.meta.url))
const types = ['tool', 'project', 'article', 'video', 'inspiration']

function platform(url) {
  const host = new URL(url).hostname
  if (host === 'mp.weixin.qq.com') return '微信公众号'
  if (/(^|\.)xiaohongshu\.com$|(^|\.)xhslink\.com$/.test(host)) return '小红书'
  if (/(^|\.)douyin\.com$/.test(host)) return '抖音'
  if (host === 'github.com') return 'GitHub'
  return host.replace(/^www\./, '')
}

export async function collect(
  values,
  { collectionPath = defaultFile, capture = captureUrl, now = new Date().toISOString() } = {},
) {
  if (!values.url) throw new Error('请提供 --url 原始链接。')
  const normalized = canonicalUrl(values.url)
  const type = values.type || 'article'
  if (!types.includes(type))
    throw new Error('--type 仅支持 tool、project、article、video、inspiration。')
  let result
  if (values.file) {
    const bytes = await readFile(resolve(values.file))
    if (bytes.length > MAX_BACKUP_BYTES) throw new Error('导入文件超过 3 MB，请拆分或压缩后再试。')
    if (/^\.html?$/i.test(extname(values.file)))
      result = await captureHtml(bytes.toString('utf8'), values.url, { now })
    else if (/^\.(txt|md)$/i.test(extname(values.file)))
      result = {
        backup: {
          status: 'partial',
          capturedAt: now,
          sourceUrl: values.url,
          text: bytes.toString('utf8').trim(),
          images: [],
          message: '已导入本地文本，尚未核对是否覆盖原文全部内容。',
        },
      }
    else throw new Error('--file 支持 HTML、TXT、Markdown 文件。')
  } else result = await capture(values.url, { now })
  if (values.image?.length) {
    const images = [...(result.backup.images || [])]
    for (const file of values.image) {
      const mime = {
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.webp': 'image/webp',
        '.avif': 'image/avif',
      }[extname(file).toLowerCase()]
      images.push({ src: rasterImage(await readFile(resolve(file)), mime), alt: '' })
    }
    result.backup.images = images
    result.backup.status = 'partial'
    result.backup.message = '已保存补充图片，尚未核对是否覆盖原文全部内容。'
  }
  if (!result.backup.text && !result.backup.images?.length) result.backup.status = 'link-only'
  if (Buffer.byteLength(JSON.stringify(result.backup)) > MAX_BACKUP_BYTES)
    throw new Error('单条备份超过 3 MB，请减少图片或压缩后再试。')
  const entry = {
    id: 'saved-' + createHash('sha256').update(normalized).digest('hex').slice(0, 16),
    name: values.name || result.name || new URL(values.url).hostname,
    category: values.category || '待整理',
    date: now.slice(0, 10),
    status:
      type === 'video' ? '待看' : ['article', 'inspiration'].includes(type) ? '待读' : '待体验',
    type,
    platform: platform(values.url),
    tags: values.tag || [],
    summary: values.summary || '',
    note: values.reason || '',
    links: [{ label: '查看原文', url: values.url }],
    originalUrl: values.url,
    ...(result.author ? { author: result.author } : {}),
    ...(result.publishedAt ? { publishedAt: result.publishedAt } : {}),
    ...(result.modifiedAt ? { modifiedAt: result.modifiedAt } : {}),
    ...(result.cover ? { cover: result.cover, coverSource: result.coverSource } : {}),
    ...(result.presentation ? { presentation: result.presentation } : {}),
    backup: result.backup,
  }
  let collection
  try {
    collection = JSON.parse(await readFile(collectionPath, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    collection = {
      tip: {
        intro: '把值得保存的链接发给 Codex，再说一句',
        command: '「帮我收藏到博客。」',
        description: '文章、视频和工具统一整理；可读取的内容会尝试保存备份。',
      },
      favorites: [],
    }
  }
  if (!Array.isArray(collection.favorites)) throw new Error('收藏数据格式不正确，未覆盖原文件。')
  const outcome = upsertFavorite(collection, entry)
  if (Buffer.byteLength(JSON.stringify(outcome.item.backup)) > MAX_BACKUP_BYTES)
    throw new Error('合并后的备份超过 3 MB，请减少图片或压缩后再试。原文件未修改。')
  await mkdir(dirname(collectionPath), { recursive: true })
  const temp = `${collectionPath}.${process.pid}.tmp`
  await writeFile(temp, JSON.stringify(collection, null, 2) + '\n', { flag: 'wx' })
  await rename(temp, collectionPath)
  return {
    created: outcome.created,
    backup: outcome.item.backup.status,
    count: collection.favorites.length,
  }
}

export async function main(args = process.argv.slice(2)) {
  const { values } = parseArgs({
    args,
    options: {
      url: { type: 'string' },
      file: { type: 'string' },
      image: { type: 'string', multiple: true },
      name: { type: 'string' },
      type: { type: 'string' },
      category: { type: 'string' },
      reason: { type: 'string' },
      summary: { type: 'string' },
      tag: { type: 'string', multiple: true },
      export: { type: 'string' },
      help: { type: 'boolean' },
    },
  })
  if (values.help) {
    console.log(
      '收藏: node scripts/favorites-collect.mjs --url URL [--name 标题 --type article --category 分类 --reason 理由 --tag 标签]',
    )
    console.log(
      '补档: 在上面的命令后追加 --file 正文.txt/页面.html 或 --image 图片.png（可重复）。',
    )
    console.log(
      '导出: node scripts/favorites-collect.mjs --export 私人目录/收藏备份.json（含私有全文与图片）。',
    )
    return
  }
  if (values.export) {
    const input = JSON.parse(await readFile(defaultFile, 'utf8'))
    const { collection, backups } = buildFavoritesBundle(input)
    for (const item of collection.favorites) {
      if (item.backup?.ref) item.backup = JSON.parse(backups.get(item.backup.ref))
      if (item.cover?.startsWith('/images/favorites-topic/')) {
        const bytes = await readFile(new URL('../docs/public' + item.cover, import.meta.url))
        item.cover = rasterImage(bytes, 'image/jpeg')
      }
    }
    const target = resolve(values.export)
    if (target === resolve(defaultFile)) throw new Error('导出目标不能覆盖收藏源文件。')
    await mkdir(dirname(target), { recursive: true })
    await writeFile(
      target,
      JSON.stringify(
        { schemaVersion: 1, exportedAt: new Date().toISOString(), ...collection },
        null,
        2,
      ) + '\n',
      { flag: 'wx' },
    )
    console.log('已导出私有收藏与备份；请保存在私人目录。')
    return
  }
  const outcome = await collect(values)
  console.log(
    `${outcome.created ? '已新增' : '已合并重复链接'}；备份状态：${outcome.backup}；收藏总数：${
      outcome.count
    }。尚未发布。`,
  )
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
