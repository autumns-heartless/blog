import type { Plugin } from 'vite'

export function tagQueryPlugin(): Plugin {
  let base = '/'
  return {
    name: 'tag-query-dev',
    apply: 'serve',
    enforce: 'pre',
    configResolved(config) {
      base = config.base
    },
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        const url = request.url || ''
        const queryIndex = url.indexOf('?')
        const pathname = queryIndex < 0 ? url : url.slice(0, queryIndex)
        const query = new URLSearchParams(url.slice(queryIndex + 1))
        const destination = request.headers['sec-fetch-dest']
        if (
          (request.method === 'GET' || request.method === 'HEAD') &&
          request.headers.accept
            ?.split(',')
            .some((type) => type.trim().split(';')[0] === 'text/html') &&
          [base + 'tag/', base + 'tag', base + 'tag/index.html'].includes(pathname) &&
          !['import', 'raw', 'url', 'worker', 'sharedworker'].some((key) => query.has(key)) &&
          !request.headers.upgrade &&
          (!destination || destination === 'document' || destination === 'iframe') &&
          queryIndex >= 0
        ) {
          try {
            decodeURI(url.slice(queryIndex + 1))
          } catch {
            // VitePress decodes the whole request; the client still reads the untouched address bar.
            request.url = pathname
            request.originalUrl = pathname
          }
        }
        next()
      })
    },
  }
}
