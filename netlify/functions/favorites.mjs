import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'

export const digest = 'fb15472ef48b3c8cf2ff8a98464fa1830e98552594a5aeb303082293abf946ee'

export const favorites = (request, openStore, userInfo, version = digest) =>
  privateJson(request, openStore, userInfo, version)

export default (request) =>
  favorites(request, () => getStore({ name: 'login-favorites', consistency: 'strong' }), fetch)
