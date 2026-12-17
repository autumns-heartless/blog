/** Keep the existing search UI/index builder, deferring only its eager engine loader. */
export function deferPagefind(html: string) {
  return html.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/g, (tag, body: string) => {
    // VitePress minifies inline head scripts before calling transformHtml.
    if (!/window\.__pagefind__\s*=/.test(body) || !/\.init\(\)/.test(body))
      return tag
    const path = body.match(/import\(['"]([^'"]*\/pagefind\/pagefind\.js)['"]\)/)?.[1]
    if (!path) return tag
    const src = path.replace(/pagefind\/pagefind\.js$/, 'js/pagefind-lazy.js')
    return `<script type="module" src="${src}"></script>`
  })
}
