function reply(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Authorization',
    },
  })
}

export function createRecentPlansHandler({ domain, loadPlans, userInfo = fetch }) {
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
      if (typeof identity.sub !== 'string' || !identity.sub.trim()) {
        return reply(401, { error: 'login_required' })
      }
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
