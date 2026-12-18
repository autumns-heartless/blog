import { authorizeSiteRequest } from './site-auth.mjs'
import { createCatalogHandler } from './prompt-catalog.mjs'

export function createProtectedCatalogHandler({
  authorize = authorizeSiteRequest,
  catalogHandler,
  ...options
} = {}) {
  const catalog = catalogHandler || createCatalogHandler(options)
  return async (request) => {
    const privateHeaders = {
      'Cache-Control': 'private, no-store',
      'CDN-Cache-Control': 'no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      Vary: 'Cookie, Authorization',
      'X-Content-Type-Options': 'nosniff',
    }
    try {
      const status = await authorize(request, 'prompts:read')
      if (status !== 200)
        return Response.json(
          {
            error:
              status === 403
                ? 'permission_denied'
                : status === 401
                ? 'login_required'
                : 'temporarily_unavailable',
          },
          { status, headers: privateHeaders },
        )
      // Authorization precedes both the catalog's warm cache and its Blob reads.
      const result = await catalog(request)
      const headers = new Headers(result.headers)
      for (const [name, value] of Object.entries(privateHeaders)) headers.set(name, value)
      return new Response(result.body, { status: result.status, headers })
    } catch {
      return Response.json(
        { error: 'temporarily_unavailable' },
        { status: 503, headers: privateHeaders },
      )
    }
  }
}
