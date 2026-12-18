import catalog from '../../.generated/content-index.mjs'
import { authConfig } from '../../docs/.vitepress/theme/utils/auth/auth_config.js'
import { createContentIndexHandler } from './lib/content-index-handler.mjs'

export default createContentIndexHandler({
  domain: authConfig.domain,
  loadCatalog: async () => catalog,
})
