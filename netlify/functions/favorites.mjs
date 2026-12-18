import { getStore } from '@netlify/blobs'
import { createDeliveryRuntime, deliverFavorites } from '../lib/favorites-delivery.mjs'

export const digest = 'dbba31377039894a174e35135882a090a97ea5e67b5ec29b9edf4c061ae19ec1'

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
