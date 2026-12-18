import { getStore } from '@netlify/blobs'
import { createCatalogHandler } from '../lib/prompt-catalog.mjs'

export default createCatalogHandler({
  openStore: () => getStore({ name: 'prompt-square', consistency: 'strong' }),
})
