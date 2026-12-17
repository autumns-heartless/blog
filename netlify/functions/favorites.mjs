import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'

export const digest = '82b1844423b9fee375992809ae325ed66ab603d3ab2359b540db74fb3592f287'

export const favorites = (request, openStore, userInfo, version = digest) =>
  privateJson(request, openStore, userInfo, version)

export default (request) =>
  favorites(request, () => getStore({ name: 'login-favorites', consistency: 'strong' }), fetch)
