import { getStore } from '@netlify/blobs'
import { createDeliveryRuntime, deliverFavorites } from '../lib/favorites-delivery.mjs'

export const digest = '39d8bc03b5a2e069c55cfa1b933ed5d9db112e56401d73ea071975714c73c187'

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
