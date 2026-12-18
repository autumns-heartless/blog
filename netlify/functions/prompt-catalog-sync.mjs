import { getStore } from '@netlify/blobs'
import { syncStep } from '../lib/prompt-catalog.mjs'

export const config = { schedule: '*/10 * * * *' }

export default async () => {
  // Scheduled Functions have a hard 30 second limit. Abort every network hop at 25s,
  // leaving room for unwinding; syncStep checkpoints its bounded work before then.
  const deadline = AbortSignal.timeout(25000)
  const boundedFetch = (url, options = {}) =>
    fetch(url, {
      ...options,
      signal: options.signal ? AbortSignal.any([deadline, options.signal]) : deadline,
    })
  const result = await syncStep(
    getStore({ name: 'prompt-square', consistency: 'strong', fetch: boundedFetch }),
    { fetch: boundedFetch, maxDurationMs: 18000 },
  )
  console.log(JSON.stringify({ task: 'prompt-catalog-sync', ...result }))
  return new Response(null, { status: result.status === 'error' ? 503 : 200 })
}
