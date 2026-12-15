import { macApps } from '../../docs/install/mac-catalog.js'
import { windowsApps } from '../../docs/install/windows-catalog.js'
import { resolveLatest } from '../lib/install-sources.mjs'

// Only resolve known public sources. No account, private store or request-supplied URL.
export async function software(request, resolve = resolveLatest) {
  if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405 })
  const query = new URL(request.url).searchParams
  const mac = query.has('mac')
  const key = query.get(mac ? 'mac' : 'app')
  const source = (mac ? macApps : windowsApps).find((item) => item.key === key)
  const chip = query.get('chip')
  const file = mac && ['arm', 'intel'].includes(chip) ? source?.[chip + 'File'] : source?.file
  if (!source || !file) return new Response(null, { status: 404 })
  return new Response(null, {
    status: 302,
    headers: {
      Location: await resolve({ ...source, file }),
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
    },
  })
}
export default (request) => software(request)
