import { getStore } from '@netlify/blobs'
import { privateJson } from '../lib/private-json.mjs'

const digest = 'c534cc8cc7c1b4d21f00212563d6fa77e01d29fa5b7aa8746e644dc6bd006cc4'

export default (request) =>
  privateJson(
    request,
    () => getStore({ name: 'login-install', consistency: 'strong' }),
    fetch,
    digest,
  )
