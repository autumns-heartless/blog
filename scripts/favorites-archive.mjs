import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import { Readability } from '@mozilla/readability'
import { JSDOM } from 'jsdom'

export const MAX_IMAGE_BYTES = 768 * 1024
export const MAX_BACKUP_BYTES = 3 * 1024 * 1024
const imageTypes = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/avif'])
const tracking = /^(utm_.+|fbclid|gclid|igshid|spm|share_source|share_from)$/i

export function canonicalUrl(value) {
  const url = new URL(value)
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
    throw new Error('只接受不带账号密码的 HTTP / HTTPS 链接。')
  if (!/^#(?:\/|!)/.test(url.hash)) url.hash = ''
  for (const key of [...url.searchParams.keys()])
    if (tracking.test(key)) url.searchParams.delete(key)
  url.searchParams.sort()
  return url.href
}

function isPublicAddress(value) {
  const address = value.toLowerCase().replace(/^\[|\]$/g, '')
  if (isIP(address) === 4) {
    const [a, b] = address.split('.').map(Number)
    return !(
      a === 0 ||
      a === 10 ||
      a === 127 ||
      a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && [0, 168].includes(b)) ||
      (a === 198 && [18, 19].includes(b))
    )
  }
  // Restrict IPv6 requests to global unicast, excluding mapped/local/tunnel addresses.
  return isIP(address) === 6 && /^[23]/.test(address) && !address.startsWith('2001:db8:')
}

export async function assertPublicUrl(value, resolve = lookup) {
  canonicalUrl(value)
  const url = new URL(value)
  const hostname = url.hostname.replace(/^\[|\]$/g, '')
  if (url.port && !['80', '443'].includes(url.port)) throw new Error('不支持非标准端口。')
  if (!hostname.includes('.') && !isIP(hostname)) throw new Error('不支持本机或内网地址。')
  const addresses = isIP(hostname)
    ? [{ address: hostname }]
    : await resolve(hostname, { all: true })
  if (!addresses.length || addresses.some(({ address }) => !isPublicAddress(address)))
    throw new Error('不支持本机或内网地址。')
  return url
}

export async function fetchResource(
  value,
  { fetchImpl = fetch, resolve = lookup, maxBytes = MAX_BACKUP_BYTES } = {},
) {
  let url = value
  for (let redirects = 0; redirects <= 4; redirects++) {
    const checked = await assertPublicUrl(url, resolve)
    const response = await fetchImpl(checked.href, {
      redirect: 'manual',
      signal: AbortSignal.timeout(12000),
      headers: {
        'User-Agent': 'PersonalReadingArchive/1.0',
        Accept: 'text/html,image/*;q=0.8,*/*;q=0.5',
      },
    })
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      await response.body?.cancel()
      const location = response.headers.get('location')
      if (!location) throw new Error('原站跳转地址缺失。')
      url = new URL(location, checked).href
      continue
    }
    if (!response.ok) {
      await response.body?.cancel()
      throw new Error(`原站返回 HTTP ${response.status}。`)
    }
    const size = Number(response.headers.get('content-length'))
    if (Number.isFinite(size) && size > maxBytes) {
      await response.body?.cancel()
      throw new Error('内容超过备份大小限制。')
    }
    const chunks = []
    let length = 0
    const reader = response.body?.getReader()
    if (!reader) throw new Error('原站未返回内容。')
    try {
      while (true) {
        const { value: chunk, done } = await reader.read()
        if (done) break
        length += chunk.byteLength
        if (length > maxBytes) throw new Error('内容超过备份大小限制。')
        chunks.push(Buffer.from(chunk))
      }
    } catch (error) {
      await reader.cancel()
      throw error
    }
    return {
      bytes: Buffer.concat(chunks),
      type: response.headers.get('content-type')?.split(';')[0].trim().toLowerCase(),
      url: checked.href,
      headers: Object.fromEntries(response.headers),
    }
  }
  throw new Error('原站跳转次数过多。')
}

export function rasterImage(bytes, type) {
  if (!imageTypes.has(type) || bytes.length > MAX_IMAGE_BYTES)
    throw new Error('图片类型或大小不支持。')
  const valid =
    (type === 'image/png' &&
      bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) ||
    (type === 'image/jpeg' && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) ||
    (type === 'image/gif' && /^GIF8[79]a$/.test(bytes.subarray(0, 6).toString())) ||
    (type === 'image/webp' &&
      bytes.subarray(0, 4).toString() === 'RIFF' &&
      bytes.subarray(8, 12).toString() === 'WEBP') ||
    (type === 'image/avif' &&
      bytes.subarray(4, 8).toString() === 'ftyp' &&
      /avif|avis/.test(bytes.subarray(8, 32).toString()))
  if (!valid) throw new Error('图片格式与文件类型不匹配。')
  return `data:${type};base64,${bytes.toString('base64')}`
}

function date(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T|$)/.test(value)) return undefined
  const timestamp = Date.parse(value)
  return Number.isFinite(timestamp) ? value : undefined
}

function metadata(document) {
  const get = (...keys) =>
    keys
      .map((key) => document.querySelector(`meta[property="${key}"],meta[name="${key}"]`)?.content)
      .find(Boolean)
  let linked = {}
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(script.textContent)
      const candidates = Array.isArray(data) ? data : [data, ...(data['@graph'] || [])]
      const article = candidates.find((item) =>
        /Article|BlogPosting|NewsArticle/.test(String(item?.['@type'])),
      )
      if (article) {
        linked = article
        break
      }
    } catch {
      /* Invalid publisher metadata is optional. */
    }
  }
  const author = Array.isArray(linked.author) ? linked.author[0] : linked.author
  return {
    name: get('og:title') || linked.headline || document.title,
    author: get('author', 'article:author') || (typeof author === 'string' ? author : author?.name),
    publishedAt: date(get('article:published_time', 'datePublished') || linked.datePublished),
    modifiedAt: date(get('article:modified_time', 'dateModified') || linked.dateModified),
  }
}

export async function previewFromResource(resource, options = {}) {
  const now = options.now || new Date().toISOString()
  const dom = new JSDOM(resource.bytes.toString('utf8'), { url: resource.url })
  try {
    const doc = dom.window.document
    const url = new URL(resource.url)
    const visibleText = doc.body?.textContent || ''
    const gated =
      /\/(?:login|signin|auth|captcha|wappoc_appmsgcaptcha)(?:\/|$)/i.test(url.pathname) ||
      /^(登录|登陆|扫码|安全验证|访问受限|页面不存在|内容已删除|sign in|log in|access denied|just a moment)/i.test(
        doc.title.trim(),
      ) ||
      !!doc.querySelector('input[type="password"],#captcha,#verify-form,.paywall') ||
      /当前环境异常.{0,40}验证/.test(visibleText)
    const headers = new Headers(resource.headers || {})
    const xFrame = headers.get('x-frame-options') || ''
    const ancestors = headers
      .get('content-security-policy')
      ?.match(/(?:^|;)\s*frame-ancestors\s+([^;]+)/i)?.[1]
    // An explicit refusal wins. A login/challenge page is never an article preview.
    const blocked = gated || /deny|sameorigin/i.test(xFrame) || !!ancestors
    const presentation = {
      embed: blocked ? 'blocked' : 'allowed',
      reason: gated
        ? '来源要求登录或验证，未取得原文，不能在本站直接读取。'
        : blocked
        ? '来源通过浏览器安全策略限制其他网站内嵌。'
        : '检查时未发现禁止内嵌的响应策略，实际能否显示仍由原站决定。',
      checkedAt: now,
    }
    if (gated) return { presentation, coverStatus: 'unavailable' }
    const selectors = [
      ['meta[property="og:image:secure_url"]', 'open-graph'],
      ['meta[property="og:image"],meta[name="og:image"]', 'open-graph'],
      ['meta[name="twitter:image"],meta[property="twitter:image"]', 'twitter'],
      ['link[rel="image_src"]', 'schema'],
    ]
    let candidate, kind
    for (const [selector, sourceKind] of selectors) {
      const element = doc.querySelector(selector)
      candidate = element?.getAttribute('content') || element?.getAttribute('href')
      if (candidate) {
        kind = sourceKind
        break
      }
    }
    if (!candidate) {
      const image = [
        ...doc.querySelectorAll('#js_content img[data-src],article img[data-src],article img[src]'),
      ].find((img) => {
        const src = img.getAttribute('data-src') || img.getAttribute('src') || ''
        const width = Number(img.getAttribute('width')),
          height = Number(img.getAttribute('height'))
        return (
          src &&
          !/avatar|logo|tracking|pixel/i.test(src) &&
          (!width || width >= 128) &&
          (!height || height >= 80)
        )
      })
      candidate = image?.getAttribute('data-src') || image?.getAttribute('src')
      if (candidate) kind = 'article-image'
    }
    if (!candidate) return { presentation, coverStatus: 'unavailable' }
    try {
      const imageUrl = new URL(candidate, url).href
      const image = await fetchResource(imageUrl, { ...options, maxBytes: 120 * 1024 })
      return {
        presentation,
        cover: rasterImage(image.bytes, image.type),
        coverSource: { kind, url: image.url, capturedAt: now },
        coverStatus: 'saved',
      }
    } catch {
      return { presentation, coverStatus: 'unavailable' }
    }
  } finally {
    dom.window.close()
  }
}

export async function capturePreviewUrl(url, options = {}) {
  try {
    const resource = await fetchResource(url, options)
    if (!['text/html', 'application/xhtml+xml'].includes(resource.type)) throw new Error('非网页')
    return await previewFromResource(resource, options)
  } catch {
    return {
      coverStatus: 'unavailable',
      presentation: {
        embed: 'unknown',
        reason: '暂时无法读取原站，尚未确认能否内嵌。',
        checkedAt: options.now || new Date().toISOString(),
      },
    }
  }
}

export async function captureHtml(html, sourceUrl, options = {}) {
  const dom = new JSDOM(html, { url: sourceUrl })
  try {
    const document = dom.window.document
    const meta = metadata(document)
    const blocked =
      /^(登录|登陆|扫码|安全验证|访问受限|页面不存在|内容已删除|sign in|log in|access denied|just a moment)/i.test(
        document.title.trim(),
      ) || !!document.querySelector('input[type="password"],#captcha,#verify-form,.paywall')
    // WeChat and other publishers commonly keep the real image URL in a lazy attribute.
    for (const img of document.querySelectorAll('img')) {
      const real = img.getAttribute('data-src') || img.getAttribute('data-original')
      if (real) img.setAttribute('src', real)
    }
    const article = blocked ? null : new Readability(document.cloneNode(true)).parse()
    const content = article ? new JSDOM(article.content, { url: sourceUrl }) : null
    if (content)
      for (const block of content.window.document.querySelectorAll(
        'p,h1,h2,h3,h4,li,pre,blockquote,tr',
      ))
        block.append('\n\n')
    const text = (content?.window.document.body.textContent || '')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n\s*\n\s*\n/g, '\n\n')
      .trim()
    const capturedAt = options.now || new Date().toISOString()
    if (!article || text.length < 120) {
      content?.window.close()
      return {
        ...meta,
        backup: {
          status: 'link-only',
          capturedAt,
          sourceUrl,
          message: '未能提取可靠正文，请补充文本、HTML 或图片。',
        },
      }
    }
    const images = []
    let incomplete = false
    let used = Buffer.byteLength(text)
    const candidates = [...content.window.document.querySelectorAll('img[src]')]
    const unique = [...new Map(candidates.map((img) => [img.src, img])).values()]
    for (const img of unique.slice(0, 24)) {
      try {
        let src
        if (img.src.startsWith('data:')) {
          const match = img.src.match(/^data:(image\/[a-z]+);base64,([\s\S]+)$/)
          if (!match) throw new Error('无法读取内嵌图片。')
          src = rasterImage(Buffer.from(match[2], 'base64'), match[1])
        } else {
          const image = await fetchResource(img.src, { ...options, maxBytes: MAX_IMAGE_BYTES })
          src = rasterImage(image.bytes, image.type)
        }
        const nextUsed = used + Buffer.byteLength(src)
        if (nextUsed > MAX_BACKUP_BYTES) throw new Error('图片总量超限。')
        used = nextUsed
        images.push({ src, alt: img.alt || '' })
      } catch {
        incomplete = true
      }
    }
    content.window.close()
    incomplete ||= unique.length > 24 || !!document.querySelector('video,iframe,audio')
    return {
      ...meta,
      name: meta.name || article.title,
      author: meta.author || article.byline || undefined,
      backup: {
        status: incomplete ? 'partial' : 'saved',
        capturedAt,
        sourceUrl,
        text,
        images,
        message: incomplete
          ? '已保存提取的正文；部分图片、视频或嵌入内容未保存。'
          : '已保存提取的正文和其中可识别的图片；不包含原站交互。',
      },
    }
  } finally {
    dom.window.close()
  }
}

export async function captureUrl(url, options = {}) {
  canonicalUrl(url)
  const sourceUrl = new URL(url).href
  try {
    const resource = await fetchResource(sourceUrl, options)
    if (!['text/html', 'application/xhtml+xml'].includes(resource.type))
      throw new Error('暂不支持这种内容类型，请手动补充文本或图片。')
    const [article, preview] = await Promise.all([
      captureHtml(resource.bytes.toString('utf8'), resource.url, options),
      previewFromResource(resource, options),
    ])
    return { ...article, ...preview }
  } catch (error) {
    return {
      backup: {
        status: 'link-only',
        sourceUrl,
        capturedAt: options.now || new Date().toISOString(),
        message:
          error.name === 'TimeoutError'
            ? '原站读取超时，请稍后重试或补充文件。'
            : '自动备份未完成，请补充文本、HTML 或图片。',
      },
    }
  }
}

export function upsertFavorite(collection, entry) {
  const key = canonicalUrl(entry.originalUrl)
  const existing = collection.favorites.find((item) =>
    [item.originalUrl, ...item.links.map(({ url }) => url)].some((url) => {
      try {
        return canonicalUrl(url) === key
      } catch {
        return false
      }
    }),
  )
  if (!existing) {
    collection.favorites.unshift(entry)
    return { item: entry, created: true }
  }
  for (const field of ['author', 'publishedAt', 'modifiedAt'])
    if (!existing[field] && entry[field]) existing[field] = entry[field]
  for (const field of ['cover', 'coverSource', 'presentation'])
    if (entry[field]) existing[field] = entry[field]
  const rank = { 'link-only': 0, partial: 1, saved: 2 }
  if (existing.backup && entry.backup.status === 'partial' && entry.backup.images?.length) {
    const previous = existing.backup
    existing.backup = {
      ...previous,
      ...entry.backup,
      status: 'partial',
      text:
        previous.status === 'saved'
          ? previous.text || entry.backup.text
          : entry.backup.text || previous.text,
      images: [
        ...new Map(
          [...(previous.images || []), ...entry.backup.images].map((image) => [image.src, image]),
        ).values(),
      ],
      message: '已合并补充图片并保留原备份，尚未核对是否覆盖原文全部内容。',
    }
  } else if (!existing.backup || rank[entry.backup.status] >= rank[existing.backup.status]) {
    const previous = existing.backup
    existing.backup = entry.backup
    // A manual image-only supplement must not erase text already saved offline.
    if (previous && entry.backup.status === 'partial') {
      existing.backup = {
        ...entry.backup,
        text: entry.backup.text || previous.text,
        images: [
          ...new Map(
            [...(previous.images || []), ...(entry.backup.images || [])].map((image) => [
              image.src,
              image,
            ]),
          ).values(),
        ],
      }
    }
  }
  existing.originalUrl ||= entry.originalUrl
  return { item: existing, created: false }
}
