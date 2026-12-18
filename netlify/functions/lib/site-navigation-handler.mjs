const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'Netlify-CDN-Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  Vary: 'Authorization',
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
  validate = validCatalog,
}) {
  return async (request) => {
    if (request.method !== 'GET') return reply(405, { error: 'method_not_allowed' })
    const authorization = request.headers.get('Authorization')
    if (!/^Bearer [^\s]+$/i.test(authorization || ''))
      return reply(401, { error: 'login_required' })
    try {
      const response = await userInfo(`https://${domain}/userinfo`, {
        headers: { Authorization: authorization },
        redirect: 'error',
        signal: AbortSignal.timeout(8000),
      })
      if ([401, 403].includes(response.status)) return reply(401, { error: 'login_required' })
      if (!response.ok) return reply(503, { error: 'temporarily_unavailable' })
      const identity = await response.json()
      if (typeof identity.sub !== 'string' || !identity.sub.trim())
        return reply(401, { error: 'login_required' })
      const catalog = await loadCatalog()
      if (!validate(catalog)) return reply(503, { error: 'temporarily_unavailable' })
      return reply(200, catalog)
    } catch {
      return reply(503, { error: 'temporarily_unavailable' })
    }
  }
}
