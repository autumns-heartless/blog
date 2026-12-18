import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'

export const digest = '3f3f4e73197837c87c62e1422bb3338bd2713517ed79dc22ccac2416ad6a783b'

export const favorites = (request, openStore, userInfo, version = digest) =>
  privateJson(request, openStore, userInfo, version)

export default (request) =>
  favorites(request, () => getStore({ name: 'login-favorites', consistency: 'strong' }), fetch)
