import { createHash, createPublicKey, verify } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { parseExtras, snapshotKey } from '../lib/install-extras.mjs'

const issuer = 'https://token.actions.githubusercontent.com'
const target = 'https://qtmyx.netlify.app/.netlify/functions/install-sync'
const repo = 'autumns-heartless/InstallationPackage'
const digest = (s) => createHash('sha256').update(s).digest('hex')
const decode = (s) => JSON.parse(Buffer.from(s, 'base64url').toString())
const openStore = () => getStore({ name: 'login-install', consistency: 'strong' })
const empty = (status) => new Response(null, { status })

async function authenticate(request, sha, readKeys) {
  const match = request.headers
    .get('authorization')
    ?.match(/^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/i)
  if (!match) return
  let header, claims
  try {
    header = decode(match[1])
    claims = decode(match[2])
  } catch {
    return
  }
  const now = Date.now() / 1000
  if (
    header?.alg !== 'RS256' ||
    !header.kid ||
    claims?.iss !== issuer ||
    claims.aud !== target + '#' + sha ||
    claims.repository !== repo ||
    String(claims.repository_id) !== '1497472120' ||
    claims.repository_visibility !== 'private' ||
    (claims.workflow_ref !== repo + '/.github/workflows/sync.yml@' + claims.ref &&
      claims.workflow_ref !== repo + '/.github/workflows/sync.yml@refs/heads/main') ||
    !(
      claims.ref === 'refs/heads/main' ||
      (claims.event_name === 'release' && claims.ref?.startsWith('refs/tags/'))
    ) ||
    !['push', 'workflow_dispatch', 'schedule', 'release'].includes(claims.event_name) ||
    !(
      claims.exp > now &&
      claims.nbf <= now + 30 &&
      claims.iat > now - 600 &&
      claims.iat < now + 30
    ) ||
    !/^\d+$/.test(claims.run_id) ||
    !/^\d+$/.test(claims.run_attempt)
  )
    return
  const response = await readKeys(issuer + '/.well-known/jwks', {
    redirect: 'error',
    signal: AbortSignal.timeout(7000),
  })
  if (!response.ok) throw Error()
  const key = (await response.json()).keys.find((k) => k.kid === header.kid && k.kty === 'RSA')
  if (
    !key ||
    !verify(
      'RSA-SHA256',
      Buffer.from(match[1] + '.' + match[2]),
      createPublicKey({ key, format: 'jwk' }),
      Buffer.from(match[3], 'base64url'),
    )
  )
    return
  return { run: Number(claims.run_id), attempt: Number(claims.run_attempt) }
}

export async function sync(request, store = openStore, readKeys = fetch) {
  if (request.method !== 'POST') return empty(405)
  if (!request.headers.has('authorization')) return empty(401)
  try {
    const body = await request.text()
    if (Buffer.byteLength(body) > 3000000) return empty(413)
    const sha = digest(body)
    const identity = await authenticate(request, sha, readKeys)
    if (!identity) return empty(403)
    let assets
    try {
      assets = parseExtras(body)
    } catch {
      return empty(400)
    }
    const db = store()
    const prev = await db.getWithMetadata(snapshotKey, { type: 'json' })
    const old = prev?.data
    if (
      old &&
      (identity.run < old.run || (identity.run === old.run && identity.attempt < old.attempt))
    )
      return empty(409)
    if (old && identity.run === old.run && identity.attempt === old.attempt && old.body !== body)
      return empty(409)
    const next = JSON.stringify({ ...identity, body, updated: new Date().toISOString() })
    if (!old || old.run !== identity.run || old.attempt !== identity.attempt) {
      const result = await db.set(
        snapshotKey,
        next,
        prev ? { onlyIfMatch: prev.etag } : { onlyIfNew: true },
      )
      if (!result.modified) return empty(503)
    }
    const saved = JSON.parse(await db.get(snapshotKey))
    if (saved.body !== body) return empty(503)
    return Response.json(
      { sha256: sha, count: assets.length },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch {
    return empty(503)
  }
}
export default (request) => sync(request)
