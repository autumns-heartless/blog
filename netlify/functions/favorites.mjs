import { getStore } from '@netlify/blobs'
import { createDeliveryRuntime, deliverFavorites } from '../lib/favorites-delivery.mjs'

export const digest = '7d546f8df42068362b6fac229475813e39dba968cf5f3b5622ba34df24a9f73e'

export const favorites = (request, openStore, userInfo, version = digest, runtime) =>
  deliverFavorites(request, openStore, userInfo, version, runtime)

const runtime = createDeliveryRuntime()
export default (request) =>
  favorites(
    request,
    () => getStore({ name: 'login-favorites', consistency: 'strong' }),
    fetch,
    digest,
    runtime,
  )
