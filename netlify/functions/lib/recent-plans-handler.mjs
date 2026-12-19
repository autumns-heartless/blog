import { authorizeSiteRequest } from '../../lib/site-auth.mjs'
function reply(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Cookie, Authorization',
      'CDN-Cache-Control': 'no-store',
    },
  })
}

export function createRecentPlansHandler({
  domain,
  loadPlans,
  userInfo = fetch,
  resource = 'recent-plans:read',
  authorize = authorizeSiteRequest,
}) {
  return async (request) => {
    if (request.method !== 'GET') return reply(405, { error: 'method_not_allowed' })
    try {
      const status = await authorize(request, resource, { domain, userInfo })
      if (status !== 200)
        return reply(status, {
          error:
            status === 403
              ? 'permission_denied'
              : status === 401
              ? 'login_required'
              : 'temporarily_unavailable',
        })
      const plans = await loadPlans()
      if (!Array.isArray(plans?.items) || !plans.items.every((item) => typeof item === 'string')) {
        return reply(503, { error: 'temporarily_unavailable' })
      }
      return reply(200, { items: plans.items })
    } catch {
      return reply(503, { error: 'temporarily_unavailable' })
    }
  }
}
