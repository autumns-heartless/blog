import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'

const digest = '9be90cb86119891cf008ec8837bd7a69f040b44b76bb2ee01c8f4d183aaec922'

export const favorites = (request, openStore, userInfo, version = digest) =>
  privateJson(request, openStore, userInfo, version)

export default (request) =>
  favorites(request, () => getStore({ name: 'login-favorites', consistency: 'strong' }), fetch)
