function reply(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'Netlify-CDN-Cache-Control': 'no-store',
      'CDN-Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Cookie, Authorization',
    },
  })
}

export function createPersonalPromptsHandler({ authorize, loadPrompts }) {
  return async (request) => {
    if (request.method !== 'GET') return reply(405, { error: 'method_not_allowed' })
    try {
      const status = await authorize(request, 'prompts:read')
      if (status !== 200)
        return reply(status, {
          error:
            status === 401
              ? 'login_required'
              : status === 403
              ? 'forbidden'
              : 'temporarily_unavailable',
        })
      const entries = await loadPrompts()
      if (!Array.isArray(entries)) return reply(503, { error: 'temporarily_unavailable' })
      return reply(200, { entries })
    } catch {
      return reply(503, { error: 'temporarily_unavailable' })
    }
  }
}
