import { getStore } from '@netlify/blobs'
import { createDeliveryRuntime, deliverAsset } from '../lib/favorites-delivery.mjs'
import { digest } from './favorites.mjs'

export const favoriteDetail = (
  request,
  openManifest,
  openDetails,
  userInfo,
  version = digest,
  runtime,
) => deliverAsset('detail', request, openManifest, openDetails, userInfo, version, runtime)

const runtime = createDeliveryRuntime()
export default (request) =>
  favoriteDetail(
    request,
    () => getStore({ name: 'login-favorites', consistency: 'strong' }),
    () => getStore({ name: 'login-favorite-details', consistency: 'strong' }),
    fetch,
    digest,
    runtime,
  )
