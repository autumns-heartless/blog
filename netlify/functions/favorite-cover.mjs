import { getStore } from '@netlify/blobs'
import { createDeliveryRuntime, deliverAsset } from '../lib/favorites-delivery.mjs'
import { digest } from './favorites.mjs'

export const favoriteCover = (
  request,
  openManifest,
  openCovers,
  userInfo,
  version = digest,
  runtime,
) => deliverAsset('cover', request, openManifest, openCovers, userInfo, version, runtime)

const runtime = createDeliveryRuntime()
export default (request) =>
  favoriteCover(
    request,
    () => getStore({ name: 'login-favorites', consistency: 'strong' }),
    () => getStore({ name: 'login-favorite-covers', consistency: 'strong' }),
    fetch,
    digest,
    runtime,
  )
