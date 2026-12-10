function json(request, data, status = 200) {
  return new Response(request.method === 'HEAD' ? null : JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...(status === 405 ? { Allow: 'GET, HEAD' } : {}),
    },
  })
}

// Python owns Steam requests and caching; this adapts its response for the blog.
export function createSteamHandler(apiBaseUrl) {
  return async function handler(request) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return json(request, { error: '仅支持 GET 请求' }, 405)
    }
    const limitValue = new URL(request.url).searchParams.get('limit') ?? '100'
    if (!/^(?:[1-9]|[1-9]\d|100)$/.test(limitValue)) {
      return json(request, { error: 'limit 必须是 1 到 100 的整数' }, 400)
    }
    let upstream
    try {
      upstream = new URL('/api/steam/mostplayed', apiBaseUrl)
      if (!['http:', 'https:'].includes(upstream.protocol)) throw new Error('Invalid protocol')
    } catch {
      return json(request, { error: 'Steam Python 接口尚未配置，请设置 STEAM_API_BASE_URL' }, 503)
    }
    upstream.searchParams.set('limit', limitValue)
    try {
      const result = await fetch(upstream, { signal: AbortSignal.timeout(20_000) })
      if (!result.ok) throw new Error(`Python API HTTP ${result.status}`)
      const data = await result.json()
      const positive = (n) => Number.isSafeInteger(n) && n > 0
      const count = (n) => Number.isSafeInteger(n) && n >= 0
      if (
        !Array.isArray(data.data) ||
        data.count !== Number(limitValue) ||
        data.data.length !== data.count ||
        typeof data.updated_at !== 'string' ||
        !Number.isFinite(Date.parse(data.updated_at)) ||
        typeof data.fetched_at !== 'string' ||
        !Number.isFinite(Date.parse(data.fetched_at)) ||
        typeof data.stale !== 'boolean' ||
        data.data.some(
          (g, index) =>
            !g ||
            !positive(g.appid) ||
            g.rank !== index + 1 ||
            !count(g.current_players) ||
            !count(g.peak_players) ||
            !(g.name === null || typeof g.name === 'string') ||
            !(g.image === null || (typeof g.image === 'string' && g.image.startsWith('https://'))),
        ) ||
        new Set(data.data.map((g) => g.appid)).size !== data.count
      )
        throw new Error('Python API returned an invalid leaderboard')
      const games = data.data.map((g) => ({
        rank: g.rank,
        appid: g.appid,
        name: g.name,
        image: g.image,
        currentPlayers: g.current_players,
        peakPlayers: g.peak_players,
        url: `https://store.steampowered.com/app/${g.appid}/?l=schinese&cc=CN`,
      }))
      return json(request, {
        source: 'Steam',
        updatedAt: data.updated_at,
        fetchedAt: data.fetched_at,
        refreshIntervalSeconds: 60,
        stale: data.stale,
        metadataIncomplete: games.some((g) => !g.name),
        count: games.length,
        games,
      })
    } catch (error) {
      console.error('Steam Python service unavailable:', error.message)
      return json(request, { error: '暂时无法获取 Steam 榜单，请稍后重试' }, 502)
    }
  }
}

export default async function handler(request) {
  return createSteamHandler(process.env.STEAM_API_BASE_URL)(request)
}

export const config = { path: '/api/steam/mostplayed' }
