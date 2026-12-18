import { getStore } from '@netlify/blobs'
import { createProtectedCatalogHandler } from '../lib/protected-prompt-catalog.mjs'

export default createProtectedCatalogHandler({
  openStore: () => getStore({ name: 'prompt-square', consistency: 'strong' }),
})
