import { getStore } from '@netlify/blobs'
import { createDeliveryRuntime, deliverAsset } from '../lib/favorites-delivery.mjs'
import { digest } from './favorites.mjs'

export const favoriteBackup = (
  request,
  openManifest,
  openBackups,
  userInfo,
  version = digest,
  runtime,
) => deliverAsset('backup', request, openManifest, openBackups, userInfo, version, runtime)

const runtime = createDeliveryRuntime()
export default (request) =>
  favoriteBackup(
    request,
    () => getStore({ name: 'login-favorites', consistency: 'strong' }),
    () => getStore({ name: 'login-favorite-backups', consistency: 'strong' }),
    fetch,
    digest,
    runtime,
  )
