import { getRequestAccess } from '../../lib/site-auth.mjs'
import { filterNavigation } from '../../lib/site-route-permissions.mjs'

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  Vary: 'Cookie, Authorization',
  'CDN-Cache-Control': 'no-store',
}
const reply = (status, body) => new Response(JSON.stringify(body), { status, headers })
export function validCatalog(value) {
  return (
    Array.isArray(value?.groups) &&
    value.groups.every(
      (group) =>
        typeof group.id === 'string' &&
        typeof group.title === 'string' &&
        Array.isArray(group.items) &&
        group.items.every(
          (item) =>
            typeof item.title === 'string' &&
            typeof item.href === 'string' &&
            /^\/(?!\/)[^\s]*$/.test(item.href),
        ),
    )
  )
}
export function createSiteNavigationHandler({
  domain,
  loadCatalog,
  userInfo = fetch,
  getAccess = getRequestAccess,
  validate = validCatalog,
}) {
  return async (request) => {
    if (request.method !== 'GET') return reply(405, { error: 'method_not_allowed' })
    try {
      const access = await getAccess(request, {
        domain,
        userInfo,
        resource: 'site-navigation:read',
      })
      if (access.status !== 200)
        return reply(access.status, {
          error:
            access.status === 403
              ? 'permission_denied'
              : access.status === 401
              ? 'login_required'
              : 'temporarily_unavailable',
        })
      const catalog = await loadCatalog()
      if (!validate(catalog)) return reply(503, { error: 'temporarily_unavailable' })
      return reply(200, filterNavigation(catalog, access))
    } catch {
      return reply(503, { error: 'temporarily_unavailable' })
    }
  }
}
