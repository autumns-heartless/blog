import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'

export const digest = '45527f03ff85bdc9eca55b70b5cd9b213cce6b9316f757fdba2b3793468d4a49'

export const favorites = (request, openStore, userInfo, version = digest) =>
  privateJson(request, openStore, userInfo, version)

export default (request) =>
  favorites(request, () => getStore({ name: 'login-favorites', consistency: 'strong' }), fetch)
