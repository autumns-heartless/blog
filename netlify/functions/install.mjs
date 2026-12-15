import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'
import { addSources, readSources, resolveLatest } from '../lib/install-sources.mjs'

const digest = 'c534cc8cc7c1b4d21f00212563d6fa77e01d29fa5b7aa8746e644dc6bd006cc4'

const sourcesDigest = 'a4003ba7d488dcaaae7fc9657dc1f3d8bc0059449255dcc48556d2c251d16d8c'
const openStore = () => getStore({ name: 'login-install', consistency: 'strong' })

export async function install(
  request,
  store = openStore,
  verify = fetch,
  latest = resolveLatest,
  pin = sourcesDigest,
) {
  const params = new URL(request.url).searchParams
  if (request.method === 'PUT' && params.has('sources'))
    return privateJson(request, store, verify, pin)

  // A native download link can redirect only to a public vendor, never to a backup.
  if (request.method === 'GET' && params.has('latest')) {
    const key = params.get('latest')
    if (!/^[a-f0-9]{64}$/.test(key)) return new Response(null, { status: 404 })
    const rules = await readSources(store(), pin)
    const rule = Object.values(rules).find((item) => item.id === key)
    if (!rule) return new Response(null, { status: 404 })
    return new Response(null, {
      status: 302,
      headers: {
        Location: await latest(rule),
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer',
      },
    })
  }

  const response = await privateJson(request, store, verify, digest)
  if (request.method !== 'GET' || !response.ok) return response
  try {
    const rules = await readSources(store(), pin)
    const catalog = addSources(await response.clone().json(), rules)
    return Response.json(catalog, { headers: response.headers })
  } catch {
    // A failed metadata update must not interrupt access to existing backups.
    return response
  }
}

export default (request) => install(request)
